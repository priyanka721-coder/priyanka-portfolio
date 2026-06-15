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
      
      content = content.replace(/#0B1120/gi, '#111827');
      content = content.replace(/#8B5CF6/gi, '#2563EB');
      content = content.replace(/#38BDF8/gi, '#06B6D4');
      content = content.replace(/#F8FAFC/gi, '#FFFFFF');
      content = content.replace(/#F59EAE/gi, '#CBD5E1'); 
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir('./src');
console.log('Colors replaced globally');
