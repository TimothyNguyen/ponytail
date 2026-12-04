// Caveman arm: caveman SKILL.md (full) as the system prompt.
import fs from 'fs';
import path from 'path';
const system = fs.readFileSync(path.join(import.meta.dirname, 'caveman-SKILL.md'), 'utf8');
export default ({ vars }) => [
  { role: 'system', content: system },
  { role: 'user', content: vars.task },
];
