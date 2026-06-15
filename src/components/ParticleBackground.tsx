import React, { useEffect, useRef, useState } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Mouse move listener for glow effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Minimal Floating Shape class
    class Shape {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      color: string;
      opacity: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2 - 0.1; // Gentle float
        this.opacity = Math.random() * 0.4 + 0.1;

        // Clean Tech Palette
        const colors = [
          'rgba(250, 204, 21, ',   // #FACC15 Primary Yellow
          'rgba(234, 179, 8, ',    // #EAB308 Secondary Yellow
          'rgba(64, 64, 64, ',     // #404040 Borders
          'rgba(250, 250, 250, ',  // White #FAFAFA
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Loop screen gently
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;
        if (this.y < -10) this.y = height + 10;
        if (this.y > height + 10) this.y = -10;
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = `${this.color}${this.opacity})`;
        context.fill();
      }
    }

    const shapeCount = Math.min(40, Math.floor((width * height) / 35000));
    const shapesArray: Shape[] = [];
    for (let i = 0; i < shapeCount; i++) {
      shapesArray.push(new Shape());
    }

    // Minimal Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      shapesArray.forEach((shape) => {
        shape.update();
        shape.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div className="fixed inset-0 bg-transparent -z-30 overflow-hidden">
        {/* Extremely subtle, modern background wash */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[var(--color-primary)]/5 blur-[120px] pointer-events-none -z-20" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[var(--color-secondary)]/5 blur-[120px] pointer-events-none -z-20" />

        {/* Minimal cursor light tracking */}
        {isHovering && (
          <div
            className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] opacity-40 transition-opacity duration-500 -z-15"
            style={{
              left: `${mousePosition.x}px`,
              top: `${mousePosition.y}px`,
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(250,204,21,0.08) 0%, rgba(234,179,8,0.03) 50%, transparent 70%)',
            }}
          />
        )}
      </div>

      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none -z-20 opacity-60"
      />
    </>
  );
}
