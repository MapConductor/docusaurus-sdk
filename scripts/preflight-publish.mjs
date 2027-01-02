#!/usr/bin/env node
// Checks the packages about to be published (after npm run build:packages):
// - every export target is in the tarball (`npm pack --dry-run`);
// - no "*" on another @mapconductor package;
// - every @mapconductor dependency / peer range is satisfied by a package of
//   this release or by a version already on npm. (It cannot tell whether that
//   version has the code: raise the range when a package needs a newer release,
//   as a package needs when it uses newer code.)
//
// usage: node scripts/preflight-publish.mjs <package dir>...
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dirs = process.argv.slice(2);
const pkgs = dirs.map((dir) => ({ dir, pkg: JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) }));
const releasing = new Map(pkgs.map(({ pkg }) => [pkg.name, pkg.version]));
const errors = [];

/** `^x.y.z` (the only form used here) or an exact version. */
function satisfies(version, range) {
  const v = version.split('.').map(Number);
  if (!range.startsWith('^')) return version === range;
  const r = range.slice(1).split('.').map(Number);
  const cmp = v[0] - r[0] || v[1] - r[1] || v[2] - r[2];
  if (cmp < 0) return false;
  if (r[0] > 0) return v[0] === r[0];
  if (r[1] > 0) return v[0] === 0 && v[1] === r[1];
  return v[0] === 0 && v[1] === 0 && v[2] === r[2];
}

const published = new Map();
function npmVersions(name) {
  if (!published.has(name)) {
    let versions = [];
    try {
      const out = execFileSync('npm', ['view', name, 'versions', '--json'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      versions = [].concat(JSON.parse(out));
    } catch { /* not on npm */ }
    published.set(name, versions);
  }
  return published.get(name);
}

const targets = (exp) => (typeof exp === 'string' ? [exp] : Object.values(exp ?? {}).flatMap(targets));

for (const { dir, pkg } of pkgs) {
  // npm 11 prints [ { files, … } ]; npm 12 prints { "<name>": { files, … } }.
  const out = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json'], { cwd: dir, encoding: 'utf8' }));
  const packed = Array.isArray(out) ? out[0] : out.files ? out : Object.values(out)[0];
  const files = new Set(packed.files.map((f) => `./${f.path}`));
  for (const target of targets(pkg.exports)) {
    if (!target.includes('*') && !files.has(target)) errors.push(`${pkg.name}: export target ${target} is not in the tarball`);
  }
  for (const field of ['dependencies', 'peerDependencies']) {
    for (const [name, range] of Object.entries(pkg[field] ?? {})) {
      if (!name.startsWith('@mapconductor/')) continue;
      if (range === '*') { errors.push(`${pkg.name}: ${field} ${name} is "*"`); continue; }
      const local = releasing.get(name);
      if (local && satisfies(local, range)) continue;
      if (npmVersions(name).some((v) => satisfies(v, range))) continue;
      errors.push(`${pkg.name}: ${field} ${name}@${range} is neither in this release nor on npm`);
    }
  }
  console.log(`ok ${pkg.name}@${pkg.version} (${packed.files.length} files)`);
}

if (errors.length) {
  for (const e of errors) console.error(`::error::${e}`);
  process.exit(1);
}
