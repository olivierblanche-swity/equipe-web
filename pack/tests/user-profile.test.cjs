'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { readProfile, summary } = require('../scripts/user-profile.cjs');
const base = fs.mkdtempSync(path.join(os.tmpdir(), 'equipe-profile-'));
let counter = 0;
function fixture(value) { const file = path.join(base, (++counter) + '.json'); fs.writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value)); return file; }
test('absent, blanc et non activé sont ignorés', () => {
  for (const file of [path.join(base, 'absent.json'), fixture(''), fixture(' \n '), fixture({}), fixture({ enabled: false, identity: { displayName: 'Example' } })]) assert.equal(readProfile(file).status, 'inactive');
});
test('les exemples ne deviennent jamais un profil actif', () => {
  assert.equal(readProfile(fixture({ schemaVersion: 1, enabled: true, examples: { github: 'example' } })).status, 'inactive');
  assert.equal(readProfile(fixture({ schemaVersion: 1, enabled: true, identity: { displayName: ' ' }, repositories: [], examples: { name: 'example' } })).status, 'inactive');
});
test('profil configuré disponible sans exposition des exemples', () => {
  const result = readProfile(fixture({ schemaVersion: 1, enabled: true, repositories: [{ name: 'project' }], examples: { ignored: 'example-value' } }));
  assert.equal(result.status, 'active'); assert.equal(result.data.repositories[0].name, 'project'); assert.ok(!JSON.stringify(result).includes('example-value'));
});
test('le résumé ne charge pas les anciennes preuves', () => {
  const result = summary(readProfile(fixture({ schemaVersion: 1, enabled: true, identity: { displayName: 'Example' }, evidence: { report: 'historical-archive' } })));
  assert.equal(result.historicalEvidenceAvailable, true); assert.ok(!JSON.stringify(result).includes('historical-archive'));
});
test('version inconnue ou JSON invalide sont signalés sans écriture', () => {
  for (const value of ['{', '[]', { enabled: true, schemaVersion: 2, identity: { displayName: 'Example' } }]) {
    const file = fixture(value), before = fs.readFileSync(file); assert.equal(readProfile(file).status, 'invalid'); assert.deepEqual(fs.readFileSync(file), before);
  }
});
test('profil trop grand refusé', () => { assert.equal(readProfile(fixture(' '.repeat(512 * 1024 + 1))).status, 'invalid'); });
test('le modèle de partage est inactif', () => { assert.equal(readProfile(path.resolve(__dirname, '../references/user-profile.example.json')).status, 'inactive'); });
