import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

// Only published portfolio assets and the bundled React client go in the web root.
const site = join(process.cwd(), 'site');
const revision = '583fd762336186cb8545aa4727c1c25169f60cae';
mkdirSync(site, { recursive: true });
for (const name of ['index.html', 'css', 'js', 'assets']) {
  cpSync(name, join(site, name), { recursive: true });
}

const source = mkdtempSync(join(tmpdir(), 'relay-src-'));
function run(cmd, args) {
  execFileSync(cmd, args, { cwd: source, stdio: 'inherit' });
}
try {
  const archive = 'https://codeload.github.com/Harshini1615/relay-incident-desk/tar.gz/' + revision;
  run('curl', ['-fsSL', '--retry', '2', '--max-time', '60', archive, '-o', 'source.tar.gz']);
  run('tar', ['-xzf', 'source.tar.gz', '--strip-components=1']);
  run('npm', ['ci', '--include=dev', '--no-audit', '--no-fund', '--ignore-scripts']);
  run('node', ['deploy/build.mjs', process.cwd()]);
} finally {
  rmSync(source, { recursive: true, force: true });
}
