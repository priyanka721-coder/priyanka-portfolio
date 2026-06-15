import * as fs from 'fs';
import * as path from 'path';

function replaceInDir(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/#111827/gi, '#0A0A0A');
      content = content.replace(/#2563EB/gi, '#FACC15');
      content = content.replace(/#06B6D4/gi, '#EAB308');
      content = content.replace(/#FFFFFF/gi, '#FAFAFA');
      content = content.replace(/#CBD5E1/gi, '#404040');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('New Yellow/Black Colors replaced globally');
