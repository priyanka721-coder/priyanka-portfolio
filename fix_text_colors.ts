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
      
      content = content.replace(/text-\[#FAFAFA\]/g, 'text-[var(--text-primary)]');
      content = content.replace(/text-\[#0A0A0A\]/g, 'text-[var(--text-primary)]');
      content = content.replace(/text-\[#404040\]/g, 'text-[var(--text-secondary)]');
      content = content.replace(/text-\[#94A3B8\]/g, 'text-[var(--text-secondary)]');
      content = content.replace(/text-white/g, 'text-[var(--text-primary)]');
      content = content.replace(/text-gray-900/g, 'text-[var(--text-primary)]');
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('Fixed hardcoded text colors!');
