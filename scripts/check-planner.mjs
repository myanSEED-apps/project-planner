import { readFile } from 'node:fs/promises';
import { Script } from 'node:vm';

for (const file of ['index.html', 'planner.html']) {
  const html = await readFile(file, 'utf8');
  const ids = [...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicateIds.length) throw new Error(`${file}: duplicate IDs: ${duplicateIds.join(', ')}`);

  const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if (!script) throw new Error(`${file}: inline planner script is missing`);
  new Script(script, { filename: file });

  for (const id of ['workspace', 'sheet', 'settling', 'filter', 'print', 'new-project']) {
    if (!ids.includes(id)) throw new Error(`${file}: missing #${id}`);
  }
  for (const format of ['Markdown (.md)', 'CSV (.csv)', 'Excel (.xls)', 'PDF (.pdf)']) {
    if (!html.includes(format)) throw new Error(`${file}: missing export format ${format}`);
  }
}

const index = await readFile('index.html', 'utf8');
const planner = await readFile('planner.html', 'utf8');
if (index !== planner) throw new Error('index.html and planner.html are out of sync');
console.log('Planner checks passed for index.html and planner.html');
