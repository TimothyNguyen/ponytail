// Ponytail arm: the repo's own SKILL.md (full) as the system prompt. Single source of truth.
import fs from 'fs';
import path from 'path';
const system = fs.readFileSync(path.join(import.meta.dirname, '..', '..', 'skills', 'ponytail', 'SKILL.md'), 'utf8');
export default ({ vars }) => [
  { role: 'system', content: system },
  { role: 'user', content: vars.task },
];
