import * as fs from 'fs';
import * as path from 'path';

function replaceInDir(dir: string) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      content = content.replace(/border-white\/10/g, 'border-[var(--border-color)]');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('Fixed hardcoded border-white/10!');
