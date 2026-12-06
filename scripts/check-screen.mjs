// Checks a screen against the rules in docs/components.md (Task 3).
// Usage: npm run check:screen            (checks screens/second-screen)
//        npm run check:screen -- screens/<folder>
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '..');
const folder = process.argv[2] ?? 'screens/second-screen';
const dir = resolve(repo, folder);
const results = [];
const check = (ok, label, details = []) => results.push({ ok, label, details });
const sh = (cmd) => execSync(cmd, { cwd: repo, encoding: 'utf8', stdio: 'pipe' });

// The layout classes a screen may use: the table in Rule 3 of the guide.
const guide = readFileSync(join(repo, 'docs/components.md'), 'utf8');
const allowed = new Set([...guide.matchAll(/^\s*\| `(rio-[\w-]+)` \|/gm)].map((m) => m[1]));

const files = readdirSync(dir, { recursive: true }).map(String);
const code = files
  .filter((f) => /\.(jsx?|tsx?)$/.test(f))
  .map((f) => ({ name: f, text: readFileSync(join(dir, f), 'utf8') }));

// 1. No style files.
const styleFiles = files.filter((f) => /\.(css|scss|sass|less)$/.test(f));
check(styleFiles.length === 0, 'No CSS files', styleFiles);

// 2. Parts come only from components/index.js.
const badImports = [];
for (const { name, text } of code) {
  for (const [, from] of text.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    const fine =
      ['react', 'react-dom/client'].includes(from) ||
      /^(\.\.\/)+components(\/index(\.js)?)?$/.test(from) ||
      from.startsWith('./');
    if (!fine) badImports.push(`${name}: ${from}`);
  }
}
check(badImports.length === 0, 'Parts imported only from components/index.js', badImports);

// 3. No inline styles and no hex colours.
const inline = [];
for (const { name, text } of code) {
  text.split('\n').forEach((line, i) => {
    if (/\bstyle\s*=/.test(line)) inline.push(`${name}:${i + 1} style=`);
    if (/#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?(?:[0-9a-fA-F]{2})?\b/.test(line))
      inline.push(`${name}:${i + 1} hex colour`);
  });
}
check(inline.length === 0, 'No style= and no hex colours', inline);

// 4. Class names come only from the guide's layout classes.
const badClasses = [];
for (const { name, text } of code) {
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/className\s*=\s*(?:"([^"]*)"|'([^']*)'|(\{))/g)) {
      if (m[3]) {
        badClasses.push(`${name}:${i + 1} className={…} (check by hand)`);
        continue;
      }
      for (const cls of (m[1] ?? m[2]).split(/\s+/).filter(Boolean)) {
        if (!allowed.has(cls)) badClasses.push(`${name}:${i + 1} ${cls}`);
      }
    }
  });
}
check(badClasses.length === 0, `Class names only from the guide (${allowed.size} allowed)`, badClasses);

// 5. Nothing changed outside the folder (uncommitted, or committed on a branch).
const inFolder = relative(repo, dir) + '/';
let changed = [];
try {
  changed = sh('git status --porcelain --untracked-files=all')
    .split('\n')
    .filter(Boolean)
    .map((l) => l.slice(3));
  const branch = sh('git rev-parse --abbrev-ref HEAD').trim();
  if (branch !== 'main') changed.push(...sh('git diff --name-only main...HEAD').split('\n').filter(Boolean));
} catch {
  changed = [];
}
const outside = [...new Set(changed)].filter((f) => !f.startsWith(inFolder));
check(outside.length === 0, `Nothing changed outside ${inFolder}`, outside);

// 6. Lint and build.
for (const [label, cmd] of [
  ['npm run lint passes', 'npm run lint'],
  ['npm run build passes', 'npm run build'],
]) {
  try {
    sh(cmd);
    check(true, label);
  } catch (error) {
    const lines = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n');
    const errors = lines.filter((l) => /error/i.test(l) && !/^\s+at /.test(l));
    const out = (errors.length ? errors : lines).slice(0, 6);
    check(false, label, out);
  }
}

console.log(`\nChecking ${inFolder} against docs/components.md\n`);
for (const { ok, label, details } of results) {
  console.log(`${ok ? '✅' : '❌'} ${label}`);
  for (const d of details) console.log(`     ${d}`);
}
const failed = results.filter((r) => !r.ok).length;
console.log(
  failed
    ? `\n${failed} check(s) failed.\n`
    : '\nAll checks passed. Now click through it: npm run dev, then open /second-screen/ (add ?outcome=fail too).\n',
);
process.exit(failed ? 1 : 0);
