// public/robocore/latest.json is what the installed RoboCore IDE apps read to learn that a newer version is out and
// what changed (robocore-ide: lib/hw/update_check.dart). This runs before every build and stops it when the file is
// broken or doesn't match IDE_VERSION (src/components/RoboCore/shared.ts), so the download page and the apps always
// offer the same version. After an IDE release: raise IDE_VERSION, then put the new version at the top of
// latest.json with "latest" set to it and its notes in plain words (src/components/RoboCore/README.md, Downloads).
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const file = 'public/robocore/latest.json';
const problems = [];

const shared = fs.readFileSync(path.join(root, 'src/components/RoboCore/shared.ts'), 'utf8');
const ideVersion = (shared.match(/export const IDE_VERSION = '([^']+)'/) || [])[1];
if (!ideVersion) problems.push('IDE_VERSION was not found in src/components/RoboCore/shared.ts');

let info;
try {
  info = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
} catch (e) {
  console.error(`${file}: ${e.message}`);
  process.exit(1);
}

const version = /^\d+\.\d+\.\d+$/;
// The app shows at most 30 items of 400 characters for each of the 20 newest releases.
const LIMITS = { releases: 20, items: 30, chars: 400 };

if (info.schema !== 1) problems.push('"schema" must be 1 (the apps ignore any other)');
if (!version.test(info.latest || '')) problems.push('"latest" must be a version like 1.0.14');
if (ideVersion && info.latest !== ideVersion) {
  problems.push(`"latest" is ${info.latest} but IDE_VERSION is ${ideVersion}: the apps and the download page must offer the same version`);
}
if (info.page !== 'https://www.plastalbotbuilders.com/robocore/download') {
  problems.push('"page" must be https://www.plastalbotbuilders.com/robocore/download');
}
const releases = Array.isArray(info.releases) ? info.releases : [];
if (!Array.isArray(info.releases)) problems.push('"releases" must be a list');
if (releases.length > LIMITS.releases) problems.push(`keep the ${LIMITS.releases} newest releases at most (the apps read no more)`);

const seen = new Set();
releases.forEach((r, i) => {
  const at = `releases[${i}]${r && r.version ? ` (${r.version})` : ''}`;
  if (!r || typeof r !== 'object') return problems.push(`${at} must be an object`);
  if (!version.test(r.version || '')) problems.push(`${at}: "version" must be like 1.0.14`);
  if (seen.has(r.version)) problems.push(`${at}: ${r.version} is listed twice`);
  seen.add(r.version);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date || '')) problems.push(`${at}: "date" must be like 2026-12-10`);
  let count = 0;
  for (const key of Object.keys(r)) {
    if (!['version', 'date', 'new', 'changed', 'fixed'].includes(key)) problems.push(`${at}: unknown "${key}" (use new, changed or fixed)`);
  }
  for (const key of ['new', 'changed', 'fixed']) {
    if (r[key] === undefined) continue;
    if (!Array.isArray(r[key])) {
      problems.push(`${at}: "${key}" must be a list of sentences`);
      continue;
    }
    if (r[key].length > LIMITS.items) problems.push(`${at}: "${key}" has more than ${LIMITS.items} items`);
    r[key].forEach((t, j) => {
      if (typeof t !== 'string' || !t.trim()) problems.push(`${at}: ${key}[${j}] must be a sentence`);
      else if (t.length > LIMITS.chars) problems.push(`${at}: ${key}[${j}] is over ${LIMITS.chars} characters`);
      else count++;
    });
  }
  if (!count) problems.push(`${at}: say what is new, changed or fixed`);
});
if (info.latest && !seen.has(info.latest)) {
  problems.push(`there are no notes for ${info.latest}: add it at the top of "releases" with what is new, changed or fixed`);
}

if (problems.length) {
  console.error(`${file}:\n  - ${problems.join('\n  - ')}`);
  process.exit(1);
}
console.log(`${file}: RoboCore ${info.latest}, notes for ${releases.length} release${releases.length === 1 ? '' : 's'}`);
