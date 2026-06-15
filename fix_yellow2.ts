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
      
      content = content.replace(/text-\[#FACC15\]/g, 'text-[var(--color-primary)]');
      content = content.replace(/text-\[#EAB308\]/g, 'text-[var(--color-secondary)]');
      content = content.replace(/bg-\[#FACC15\]/g, 'bg-[var(--color-primary)]');
      content = content.replace(/bg-\[#EAB308\]/g, 'bg-[var(--color-secondary)]');
      content = content.replace(/border-\[#FACC15\]/g, 'border-[var(--color-primary)]');
      content = content.replace(/border-\[#EAB308\]/g, 'border-[var(--color-secondary)]');
      content = content.replace(/from-\[#FACC15\]/g, 'from-[var(--color-primary)]');
      content = content.replace(/to-\[#EAB308\]/g, 'to-[var(--color-secondary)]');
      content = content.replace(/decoration-\[#C2A488\]/g, 'decoration-[var(--color-primary)]');
      content = content.replace(/hover:text-\[#EAB308\]/g, 'hover:text-[var(--color-secondary)]');
      content = content.replace(/hover:border-\[#FACC15\]/g, 'hover:border-[var(--color-secondary)]');
      content = content.replace(/hover:border-\[#EAB308\]/g, 'hover:border-[var(--color-secondary)]');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('Fixed yellow hardcoded!');
