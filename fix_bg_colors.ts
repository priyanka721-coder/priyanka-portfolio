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
      
      content = content.replace(/bg-\[#0A0A0A\]/g, 'bg-[var(--bg-primary)]');
      content = content.replace(/bg-\[#171717\]/g, 'bg-[var(--bg-card)]');
      content = content.replace(/bg-\[#FAFAFA\]/g, 'bg-[var(--bg-card)]');
      // Certificate preview background
      content = content.replace(/bg-\[#FDFBF7\]/g, 'bg-[var(--bg-primary)]');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('Fixed hardcoded bg colors!');
