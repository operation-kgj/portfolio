// Sends the site to GitHub, where Actions builds and deploys it.
// Usage: npm run publicar -- "What changed"
// Only the files the site needs are sent, as one commit on top of the public branch;
// working notes and local history stay on this computer.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const FICAM_AQUI = ['CLAUDE.md', 'PRODUCT.md', 'DESIGN.md', 'docs', '.impeccable', '.claude'];
const pasta = mkdtempSync(join(tmpdir(), 'publicar-'));
const env = {
  ...process.env,
  GIT_INDEX_FILE: join(pasta, 'index'),
  GIT_AUTHOR_EMAIL: 'klismancontato@gmail.com',
  GIT_COMMITTER_EMAIL: 'klismancontato@gmail.com',
};
const git = (...args) => execFileSync('git', args, { env, encoding: 'utf8' }).trim();

const pendente = execFileSync('git', ['status', '--porcelain', '--', 'src', 'public', 'scripts', 'package.json', 'astro.config.mjs'], { encoding: 'utf8' });
if (pendente) throw new Error(`Commit these first, only committed files are sent:\n${pendente}`);
git('read-tree', 'HEAD');
git('rm', '-r', '-q', '--cached', '--ignore-unmatch', ...FICAM_AQUI);
const arvore = git('write-tree');
let pai = [];
if (git('ls-remote', 'origin', 'refs/heads/main')) {
  git('fetch', '-q', 'origin', 'main');
  pai = ['-p', git('rev-parse', 'FETCH_HEAD')];
}
const commit = git('commit-tree', arvore, ...pai, '-m', process.argv[2] || 'Atualiza o site');
console.log(git('ls-tree', '-r', '--name-only', commit));
if (process.env.ENSAIO) console.log('Dry run: nothing sent.');
else git('push', 'origin', `${commit}:refs/heads/main`);
rmSync(pasta, { recursive: true, force: true });
