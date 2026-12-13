import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const baseline = process.argv.includes('--baseline');
const data = baseline ? {} : await import('../data/v2i/index.js');
const result = spawnSync('python3', ['tests/output.py', ...process.argv.slice(2)], {
  cwd: root,
  input: JSON.stringify(data),
  stdio: ['pipe', 'inherit', 'inherit'],
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
