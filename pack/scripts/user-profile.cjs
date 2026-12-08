'use strict';
const fs = require('node:fs');
const path = require('node:path');
const DEFAULT_FILE = path.resolve(__dirname, '../user-profile.json');
const FIELDS = ['identity', 'repositories', 'references', 'localPaths', 'machines', 'notes', 'evidence'];

function filled(value) {
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.some(filled);
  return value && typeof value === 'object' ? Object.values(value).some(filled) : false;
}

/** Lit uniquement le profil de cette installation ; les exemples ne sont jamais des préférences actives. */
function readProfile(file = DEFAULT_FILE) {
  try {
    if (!fs.existsSync(file)) return { status: 'inactive', reason: 'absent' };
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 512 * 1024) return { status: 'invalid', reason: 'format' };
    const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').trim();
    if (!text) return { status: 'inactive', reason: 'empty' };
    const input = JSON.parse(text);
    if (!input || typeof input !== 'object' || Array.isArray(input)) return { status: 'invalid', reason: 'format' };
    if (input.enabled !== true) return { status: 'inactive', reason: 'disabled' };
    if (input.schemaVersion !== 1) return { status: 'invalid', reason: 'version' };
    const data = {};
    for (const name of FIELDS) if (Object.hasOwn(input, name)) data[name] = input[name];
    if (!Object.values(data).some(filled)) return { status: 'inactive', reason: 'unconfigured' };
    return { status: 'active', data };
  } catch { return { status: 'invalid', reason: 'unreadable' }; }
}

function summary(result) {
  if (result.status !== 'active') return result;
  const { evidence, ...data } = result.data;
  return { status: 'active', data, historicalEvidenceAvailable: filled(evidence) };
}

if (require.main === module) {
  const command = process.argv[2] || 'summary';
  if (!['summary', 'evidence', 'status'].includes(command) || process.argv.length > 3) {
    console.error('Usage : node scripts/user-profile.cjs [summary|status|evidence]'); process.exitCode = 1;
  } else {
    const result = readProfile();
    const output = command === 'status' ? { status: result.status, reason: result.reason } : command === 'evidence' && result.status === 'active' ? { status: 'active', evidence: result.data.evidence || {} } : summary(result);
    console.log(JSON.stringify(output, null, 2));
  }
}
module.exports = { readProfile, summary };
