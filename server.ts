import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enhance payload limit for handling larger profile photo uploads
  app.use(express.json({ limit: "15mb" }));

  const profileImagePath = path.join(process.cwd(), "profile_image_encoded.txt");

  // Keep a clean health-check route
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // GET: Fetch the server-persisted profile image
  app.get("/api/profile-image", (req, res) => {
    try {
      if (fs.existsSync(profileImagePath)) {
        const imageBase64 = fs.readFileSync(profileImagePath, "utf8");
        return res.json({ image: imageBase64 });
      }
      return res.json({ image: null });
    } catch (err) {
      console.error("Error reading profile image:", err);
      return res.status(500).json({ error: "Failed to read image" });
    }
  });

  // POST: Persist the base64-encoded profile image to server filesystem
  app.post("/api/profile-image", (req, res) => {
    try {
      const { image } = req.body;
      if (image === undefined) {
        return res.status(400).json({ error: "Missing image data" });
      }
      if (image === null || image === "") {
        if (fs.existsSync(profileImagePath)) {
          fs.unlinkSync(profileImagePath);
        }
        return res.json({ success: true, image: null });
      }
      fs.writeFileSync(profileImagePath, image, "utf8");
      return res.json({ success: true });
    } catch (err) {
      console.error("Error saving profile image:", err);
      return res.status(500).json({ error: "Failed to save image" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
