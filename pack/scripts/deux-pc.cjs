#!/usr/bin/env node
'use strict';
// Registre privé à rédacteur unique. Aucun réseau, aucune commande ni exécution d'agent.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const states = ['working','blocked','review','failed','cancelled','integrated'];
const terminal = ['cancelled','integrated'];
function check(ok, message) { if (!ok) throw Error(message); }
function text(v) { return typeof v === 'string' && v.trim().length > 0 && v.length <= 8000; }
function noLinks(file) {
  let p = path.parse(file).root;
  for (const part of file.slice(p.length).split(path.sep).filter(Boolean)) {
    p = path.join(p, part);
    try { check(!fs.lstatSync(p).isSymbolicLink(), 'Lien ou jonction refusé.'); }
    catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
}
function inside(root, file) { const r = path.relative(root, file); return r === '' || (!r.startsWith('..' + path.sep) && r !== '..' && !path.isAbsolute(r)); }
function safeFile(file) { check(path.isAbsolute(file), 'Chemin absolu requis.'); noLinks(file); }
function read(file) { safeFile(file); check(fs.statSync(file).size <= 1024 * 1024, 'JSON trop volumineux.'); return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); }
function save(file, value, fresh = false) {
  safeFile(file); check(!inside(value.project, file), 'Registre privé requis hors du projet.');
  const bytes = JSON.stringify(value, null, 2) + '\n';
  if (fresh) return fs.writeFileSync(file, bytes, { flag: 'wx', mode: 0o600 });
  const temp = file + '.' + crypto.randomUUID() + '.tmp';
  fs.writeFileSync(temp, bytes, { flag: 'wx', mode: 0o600 });
  try { fs.renameSync(temp, file); } finally { if (fs.existsSync(temp)) fs.unlinkSync(temp); }
}
function relative(v) {
  check(text(v) && !/[\\:*?\[\]\x00-\x1f]/.test(v) && !v.startsWith('/'), 'Chemin attribué invalide.');
  const s = v.replace(/\/$/, '');
  check(s.split('/').every(x => x && x !== '.' && x !== '..' && !/[. ]$/.test(x)), 'Chemin attribué invalide.');
  return s;
}
function overlap(a,b) { a = a.toLowerCase(); b = b.toLowerCase(); return a === b || a.startsWith(b + '/') || b.startsWith(a + '/'); }
function init(file, project, repo, coordinator) {
  safeFile(file); safeFile(project); check(fs.statSync(project).isDirectory(), 'Projet absent.');
  check(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo), 'Dépôt owner/repo requis.');
  check(text(coordinator), 'Coordinateur requis.');
  const value = { schemaVersion:1, missionId:crypto.randomUUID(), mode:'two-pc', project:path.resolve(project), repo, coordinator, createdAt:new Date().toISOString(), tasks:[] };
  save(file,value,true); return value;
}
function load(file) {
  const value = read(file);
  check(value.schemaVersion === 1 && Array.isArray(value.tasks) && path.isAbsolute(value.project), 'Registre invalide.');
  check(!inside(value.project,file), 'Registre dans le projet refusé.'); return value;
}
function assign(file, brief) {
  const v = load(file); check(v.mode === 'two-pc', 'Mission fermée.');
  check(/^[a-z0-9][a-z0-9-]{0,63}$/.test(brief.id), 'ID de tâche invalide.');
  check(!v.tasks.some(t => t.id === brief.id), 'Tâche déjà attribuée.');
  for (const k of ['machine','objective','acceptance','authorization']) check(text(brief[k]), k + ' requis.');
  check(typeof brief.branch === 'string' && /^(front|back|task)\/[a-zA-Z0-9][a-zA-Z0-9_-]*(\/[a-zA-Z0-9][a-zA-Z0-9_-]*)*$/.test(brief.branch), 'Branche de tâche front/, back/ ou task/ requise.');
  check(!v.tasks.some(t => t.branch === brief.branch), 'Branche déjà attribuée.');
  check(typeof brief.baseSha === 'string' && /^[a-f0-9]{40,64}$/i.test(brief.baseSha), 'SHA Git complet requis.');
  check(!v.tasks.length || v.tasks[0].baseSha === brief.baseSha, 'Base commune requise.');
  check(Array.isArray(brief.paths) && brief.paths.length > 0, 'Chemins requis.');
  const paths = brief.paths.map(relative);
  check(!v.tasks.some(t => t.paths.some(a => paths.some(b => overlap(a,b)))), 'Chevauchement de propriétaires.');
  const t = Object.fromEntries(['id','machine','branch','baseSha','objective','acceptance','authorization'].map(k => [k,brief[k]]));
  v.tasks.push({...t,paths,state:'assigned',revision:0,summary:'En attente du PC exécutant',evidence:[]}); save(file,v); return v;
}
function report(file, r) {
  const v = load(file); check(v.mode === 'two-pc', 'Mission fermée.');
  check(r.missionId === v.missionId, 'Autre mission.');
  const t = v.tasks.find(x => x.id === r.taskId); check(t && t.machine === r.machine, 'Tâche ou machine incorrecte.');
  check(!terminal.includes(t.state), 'Tâche terminée.');
  check(r.revision === t.revision + 1, 'Révision périmée ou rejouée.');
  check(states.includes(r.state) && text(r.summary), 'État ou résumé invalide.');
  check(r.state !== 'integrated' || t.state === 'review', 'Relecture requise avant intégration.');
  check(Array.isArray(r.evidence) && r.evidence.every(text), 'Références de preuve requises (liste, éventuellement vide).');
  Object.assign(t,{state:r.state,revision:r.revision,summary:r.summary,evidence:r.evidence,reportedAt:new Date().toISOString()}); save(file,v); return v;
}
function close(file) {
  const v=load(file); check(v.mode === 'two-pc','Mission déjà fermée.');
  check(v.tasks.every(t => terminal.includes(t.state)), 'Travail actif ou intégration en attente.');
  v.mode='local'; v.closedAt=new Date().toISOString(); save(file,v); return v;
}
function status(file) { const v=load(file); return {...v,notice:'États déclarés, preuves à vérifier. Aucun agent lancé par ce registre.'}; }
module.exports={init,assign,report,close,status,relative,overlap};
if(require.main===module) {
  try {
    const [command,file,...args]=process.argv.slice(2);
    check(file && ['init','assign','report','close','status'].includes(command),'Usage : deux-pc.cjs init|assign|report|close|status REGISTRE_ABSOLU [arguments]');
    const result=command==='init'?init(file,...args):command==='assign'?assign(file,read(args[0])):command==='report'?report(file,read(args[0])):command==='close'?close(file):status(file);
    console.log(JSON.stringify(result,null,2));
  } catch(e) { console.error(e.message); process.exitCode=1; }
}
