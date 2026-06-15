import * as fs from 'fs';
import * as path from 'path';

const dir = './src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const replacements = [
  { regex: /btn-primary\/[0-9]+/g, replacement: 'bg-[#8B5CF6]/70' },
  { regex: /bg-\[#8B5CF6\]\/([0-9]+)\/([0-9]+)/g, replacement: 'bg-[#8B5CF6]/$2' },
  { regex: /btn-primary text-white/g, replacement: 'btn-primary' },
  { regex: /text-gray-[0-9]+\/([0-9]+)/g, replacement: 'text-[#94A3B8]/$1' },
];

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  for (const r of replacements) {
    content = content.replace(r.regex, r.replacement);
  }
  fs.writeFileSync(filePath, content, 'utf8');
}
console.log('Cleaned artifacts.');
