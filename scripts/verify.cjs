'use strict';
// Vérification locale en lecture seule ; aucune dépendance externe ni réseau.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'MANIFEST.json'), 'utf8'));
for (const [relative, expected] of Object.entries(manifest.files)) {
  const file = path.resolve(root, relative);
  const rel = path.relative(root, file);
  assert.ok(rel && !rel.startsWith('..' + path.sep) && rel !== '..' && !path.isAbsolute(rel), 'Chemin de manifeste invalide');
  assert.equal(sha(file), expected, 'Empreinte différente : ' + relative);
}
const pack = path.join(root, 'pack', 'assets', 'pack-v29');
const inventory = JSON.parse(fs.readFileSync(path.join(root, 'pack', 'pack-integrity.json'), 'utf8'));
for (const [relative, expected] of Object.entries(inventory)) {
  assert.equal(sha(path.join(pack, relative)), expected, 'Modèle différent : ' + relative);
}
assert.equal(fs.readdirSync(path.join(pack, '.codex', 'agents')).filter(f => f.endsWith('.toml')).length, 9);
assert.equal(fs.existsSync(path.join(root, 'pack', 'dashboard')), false);
assert.equal(fs.existsSync(path.join(root, 'pack', 'hooks')), false);
assert.equal(fs.existsSync(path.join(root, 'pack', 'skills', 'dashboard')), false);
assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'pack', 'user-profile.json'), 'utf8')).enabled, false);
console.log('Empreintes conformes ; neuf profils ; profil exemple désactivé ; édition sans dashboard ni hooks.');
