#!/usr/bin/env node
'use strict';
// Node.js 18+ ; aucune dépendance npm. Exécuter depuis n'importe quel dossier.
/**
 * Variables du module : fs (API fichiers Node), path (API chemins), crypto (API SHA-256),
 * cp (API processus), ROOT (string, racine du projet), ROLES (Set<string>, rôles autorisés),
 * hash (fonction Buffer/string vers string), fail (fonction string vers never).
 * Les archives sont locales; aucune connexion API ou MySQL n'est effectuée ici.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const ROOT = path.resolve(__dirname, '../..');
// ROLES : roles actifs et anciens noms, conserves pour les archives et conflits en attente.
const ROLES = new Set(['coordinateur', 'architecte', 'base_de_donnees', 'backend', 'frontend', 'testeur', 'relecteur', 'outillage', 'documentation', 'cartographe', 'veille', 'architecte_db', 'routes', 'uiux', 'testeur_api', 'concepteur_sql', 'testeur_sql', 'qualite', 'securite']);
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const fail = s => { throw new Error(s); };
function noLinks(absolute) {
  const relative = path.relative(ROOT, absolute);
  if (relative.startsWith('..') || path.isAbsolute(relative)) fail('Chemin hors projet.');
  let current = ROOT;
  for (const segment of [''].concat(relative.split(path.sep).filter(Boolean))) {
    if (segment) current = path.join(current, segment);
    if (fs.existsSync(current) || (()=>{try {fs.lstatSync(current); return true;} catch {return false;}})()) {
      if (fs.lstatSync(current).isSymbolicLink()) fail('Lien symbolique/jonction interdit : '+current);
    }
  }
}
/**
 * Valide un chemin de fichier source à sauvegarder, sans données secrètes connues.
 * Variables disponibles : ROOT (string), path/fs (API Node), noLinks/fail (fonctions).
 * @param {string} p Chemin relatif fourni par l'appelant, avec séparateurs /.
 * @returns {string} Chemin absolu validé dans le projet.
 */
function safe(p) {
  if (typeof p !== 'string' || !p || p.includes('\\') || /[:\x00-\x1f]/.test(p) || path.isAbsolute(p)) fail('Chemin relatif invalide. Utiliser des / .');
  /** @type {string[]} Segments à contrôler; s est un string dans les callbacks some. */
  const segments = p.split('/');
  if (segments.some(s=>!s || s==='.' || s==='..' || /[. ]$/.test(s) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s))) fail('Segment de chemin interdit.');
  if (segments.some(s=>['.git','.codex','node_modules','vendor'].includes(s.toLowerCase()))) fail('Dossier interne ou dépendances exclus.');
  if (segments.some(s=> /^\.env($|\.)/i.test(s) && s!=='.env.example') || /\.(pem|key|p12|pfx|sqlite|sqlite3|db)$/i.test(p) || /(^|\/)(auth\.json|credentials[^/]*|id_rsa|id_ed25519|secrets?)(\/|$|\.)/i.test(p) || /(^|\/)(dumps?|backups?)(\/|[._-]|$)/i.test(p) || /(^|\/)[^/]*(dump|backup|export)[^/]*\.sql(?:\.(gz|zip|bz2|xz))?$/i.test(p) || /\.sql\.(gz|zip|bz2|xz)$/i.test(p)) fail('Fichier potentiellement sensible exclu.');
  /** @type {string} Chemin obtenu seulement après validation des segments. */
  const absolute = path.join(ROOT, ...segments); noLinks(absolute); return absolute;
}
/**
 * Décrit l'état d'un fichier et refuse plusieurs signatures de données sensibles.
 * Variables disponibles : fs/path/crypto (API Node), safe/hash/fail (fonctions locales).
 * @param {string} p Chemin relatif à la racine.
 * @param {boolean} [content=false] Inclure les octets pour préparer une copie.
 * @returns {{exists: boolean, sha256?: string, mode?: number, bytes?: Buffer}} État observé.
 */
function state(p, content=false) {
  /** @type {string} Chemin absolu après contrôle de la racine et des liens. */
  const f=safe(p);
  if (!fs.existsSync(f)) return {exists:false};
  /** @type {import('node:fs').Stats} Métadonnées nécessaires au contrôle de type et de mode. */
  const st=fs.statSync(f); if (!st.isFile()) fail('Seuls les fichiers ordinaires sont acceptés : '+p);
  /** @type {Buffer} Octets observés, utilisés pour le contrôle et l'empreinte. */
  const bytes=fs.readFileSync(f);
  // Filtre conservateur : il ne remplace pas la revue humaine des fichiers.
  if (/-----BEGIN (?:[A-Z ]*PRIVATE KEY)-----|(?:password|passwd|api[_-]?key|secret|token)\s*[=:]\s*["']?[^\s"']{8,}/i.test(bytes.toString('utf8'))) fail('Contenu potentiellement secret : '+p);
  if (/\.sql$/i.test(p) && /^\s*(?:--|\/\*)\s*(?:MySQL dump|MariaDB dump|PostgreSQL database dump|Dumping data for table)/im.test(bytes.toString('utf8'))) fail('Dump de base interdit dans les archives : '+p);
  return {exists:true,sha256:hash(bytes),mode:st.mode & 0o777, ...(content?{bytes}: {})};
}
function publicState(s) { const {bytes,...rest}=s; return rest; }
function same(a,b) { return a.exists===b.exists && (!a.exists || (a.sha256===b.sha256 && a.mode===b.mode)); }
function git(args) {
  const r=cp.spawnSync('git',['-C',ROOT,...args],{encoding:'utf8'});
  if (r.error) fail('Git indisponible.'); return r;
}
/** Vérifie l’exclusion effective de la destination exacte avant toute écriture privée. */
function privateTarget(file) {
  noLinks(file);
  const relative=path.relative(ROOT,file).split(path.sep).join('/');
  if (git(['check-ignore','--no-index','--quiet','--',relative]).status!==0) fail('Exclusion Git manquante : '+relative);
  const tracked=git(['ls-files','-z','--',relative]);
  if(tracked.status!==0 || tracked.stdout.length) fail('Destination privée déjà suivie ou contrôle impossible : '+relative);
}
function checkLocal() {
  noLinks(path.join(ROOT,'.codex/equipe'));
  if (git(['rev-parse','--show-toplevel']).status!==0) fail('Un dépôt Git initialisé est requis pour vérifier les exclusions.');
  for (const p of ['.codex/equipe/probe','.codex/SUIVI.md','AGENTS.md']) {
    if (git(['check-ignore','--no-index','--quiet','--',p]).status!==0) fail('Exclusion Git manquante : '+p);
  }
  const tracked=git(['ls-files','-z','--','.codex','AGENTS.md']);
  if (tracked.status!==0 || tracked.stdout.length) fail('.codex ou AGENTS.md est encore suivi par Git.');
}
function folder(role,id) {
  if (!ROLES.has(role) || typeof id!=='string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(id)) fail('Rôle ou identifiant invalide.');
  const f=path.join(ROOT,'.codex/equipe',role,'historique',id); noLinks(f); return f;
}
function atomic(file, bytes) {
  noLinks(file);
  const tmp=file+'.tmp-'+crypto.randomUUID();
  // Les restaurations applicatives utilisent aussi atomic ; seules les copies privées exigent Git ignore.
  if(path.relative(ROOT,file).split(path.sep)[0]==='.codex') { privateTarget(file); privateTarget(tmp); }
  fs.mkdirSync(path.dirname(file),{recursive:true});
  try { fs.writeFileSync(tmp,bytes,{flag:'wx'}); fs.renameSync(tmp,file); }
  finally { if(fs.existsSync(tmp)) fs.unlinkSync(tmp); }
}
function saveManifest(dir,m) { atomic(path.join(dir,'MANIFESTE.json'),JSON.stringify(m,null,2)+'\n'); }
function journal(role,message) {
  // f : suivi central ; role/message : origine et evenement technique, sans copie de donnees.
  const f=path.join(ROOT,'.codex/SUIVI.md'); privateTarget(f);
  fs.appendFileSync(f,`\n- ${new Date().toISOString()} — historique/${role} : ${message}\n`);
}
function load(role,id) {
  const dir=folder(role,id), f=path.join(dir,'MANIFESTE.json'); noLinks(f);
  const m=JSON.parse(fs.readFileSync(f,'utf8'));
  if (m.version!==1 || m.role!==role || m.id!==id || m.root!==ROOT || !Array.isArray(m.files) || !m.files.length) fail('Manifeste invalide ou provenant d’un autre emplacement.');
  const seen=new Set();
  for(const e of m.files) {
    safe(e.path); const key=e.path.toLowerCase(); if(seen.has(key)) fail('Chemin en double.'); seen.add(key);
    for(const phase of ['before','after']) if(e[phase]) {
      const s=e[phase]; if(typeof s.exists!=='boolean' || (s.exists && (!/^[a-f0-9]{64}$/.test(s.sha256) || !Number.isInteger(s.mode) || s.mode<0 || s.mode>511))) fail('État de fichier invalide.');
    }
    if(!e.before) fail('État avant manquant.');
  }
  return {dir,m};
}
function verifyCopies(dir,m,phase) {
  for (const e of m.files) {
    const s=e[phase]; if(!s) fail('État '+phase+' manquant.');
    if(s.exists) {
      const f=path.join(dir,phase,...e.path.split('/')); noLinks(f);
      if(hash(fs.readFileSync(f))!==s.sha256) fail('Sauvegarde altérée : '+e.path+' ('+phase+')');
    }
  }
}
function checkPending(paths) {
  const wanted=new Set(paths.map(p=>p.toLowerCase()));
  for(const role of ROLES) {
    const history=path.join(ROOT,'.codex/equipe',role,'historique'); noLinks(history);
    if(!fs.existsSync(history)) continue;
    for(const entry of fs.readdirSync(history,{withFileTypes:true})) {
      if(entry.isSymbolicLink()) fail('Lien interdit dans les archives.');
      if(!entry.isDirectory()) continue;
      const f=path.join(history,entry.name,'MANIFESTE.json'); noLinks(f);
      if(!fs.existsSync(f)) continue;
      const m=JSON.parse(fs.readFileSync(f,'utf8'));
      if(m.status==='PREPARING') fail('Sauvegarde incomplète à examiner : '+entry.name);
      if(m.status==='PREPARED' && (!Array.isArray(m.files) || m.files.some(e=>wanted.has(String(e.path).toLowerCase())))) fail('Fichier réservé par une opération en attente : '+entry.name);
    }
  }
}
function begin(role,id,paths,approval,extra={}) {
  if(!approval || !approval.trim()) fail('Référence de l’accord humain obligatoire.');
  if(!paths.length) fail('Au moins un --file est requis.');
  const seen=new Set(), captured=paths.map(p=>{
    const key=p.toLowerCase(); if(seen.has(key)) fail('Chemin en double.'); seen.add(key);
    return {path:p,s:state(p,true)};
  });
  checkPending(paths);
  const dir=folder(role,id); if(fs.existsSync(dir)) fail('Cet identifiant existe déjà.');
  privateTarget(path.join(dir,'MANIFESTE.json'));
  for(const e of captured) if(e.s.exists) privateTarget(path.join(dir,'before',...e.path.split('/')));
  fs.mkdirSync(dir,{recursive:true});
  const m={version:1,root:ROOT,role,id,created:new Date().toISOString(),approval,status:'PREPARING',...extra,files:[]};
  saveManifest(dir,m);
  for(const e of captured) {
    if(e.s.exists) atomic(path.join(dir,'before',...e.path.split('/')),e.s.bytes);
    m.files.push({path:e.path,before:publicState(e.s)});
  }
  verifyCopies(dir,m,'before'); m.status='PREPARED'; saveManifest(dir,m);
  journal(role,id+' : PREPARED — accord : '+approval);
  return {dir,m};
}
function finish(role,id) {
  const {dir,m}=load(role,id); if(m.status!=='PREPARED') fail('Opération non préparée ou déjà finalisée.');
  verifyCopies(dir,m,'before');
  const captured=m.files.map(e=>({e,s:state(e.path,true)}));
  for(const {e,s} of captured) if(s.exists) privateTarget(path.join(dir,'after',...e.path.split('/')));
  for(const {e,s} of captured) { if(s.exists) atomic(path.join(dir,'after',...e.path.split('/')),s.bytes); e.after=publicState(s); }
  verifyCopies(dir,m,'after'); m.status='FINALIZED'; m.finished=new Date().toISOString(); saveManifest(dir,m);
  journal(role,id+' : FINALIZED'); return {dir,m};
}
function plan(role,id) {
  const {dir,m}=load(role,id); if(m.status!=='FINALIZED') fail('Seule une opération finalisée est restaurable.');
  verifyCopies(dir,m,'before'); verifyCopies(dir,m,'after');
  const current=m.files.map(e=>({path:e.path,...state(e.path)}));
  const conflicts=m.files.filter((e,i)=>!same(current[i],e.after)).map(e=>e.path);
  const token=hash(JSON.stringify({manifest:m,current}));
  return {dir,m,current,conflicts,token};
}
function restore(role,id,approval,token) {
  if(!approval || !token) fail('Accord humain et jeton du plan requis.');
  const p=plan(role,id);
  if(p.conflicts.length) fail('Changements ultérieurs détectés : '+p.conflicts.join(', '));
  if(p.token!==token) fail('Plan périmé ou jeton incorrect. Refaire plan.');
  const newId='restore-'+Date.now()+'-'+crypto.randomBytes(3).toString('hex');
  const backup=begin(role,newId,p.m.files.map(e=>e.path),approval,{restores:id});
  try {
    // Revalider tous les états après la sauvegarde et avant la première écriture.
    for(const e of p.m.files) if(!same(state(e.path),e.after)) fail('Fichier modifié pendant la préparation : '+e.path);
    for(const e of p.m.files) {
      if(!same(state(e.path),e.after)) fail('Fichier modifié pendant la restauration : '+e.path);
      const dest=safe(e.path);
      if(e.before.exists) {
        const bytes=fs.readFileSync(path.join(p.dir,'before',...e.path.split('/')));
        if(hash(bytes)!==e.before.sha256) fail('Copie avant altérée.');
        atomic(dest,bytes); fs.chmodSync(dest,e.before.mode);
      } else if(fs.existsSync(dest)) fs.unlinkSync(dest);
    }
    for(const e of p.m.files) if(!same(state(e.path),e.before)) fail('Vérification de restauration échouée : '+e.path);
    finish(role,newId);
    journal(role,id+' : RESTAURE via '+newId);
    return {restored:id,backup:newId};
  } catch(err) {
    atomic(path.join(backup.dir,'ECHEC.txt'),'Restauration potentiellement partielle. Copies avant disponibles. Diagnostic et nouvel accord requis.\n'+err.message+'\n');
    throw new Error(err.message+' Sauvegarde de secours : '+newId+'; ne pas poursuivre automatiquement.');
  }
}
function main() {
  const [cmd,...args]=process.argv.slice(2), opts={file:[]};
  if(!['begin','finish','plan','restore'].includes(cmd)) fail('Usage : node historique.cjs begin|finish|plan|restore --role ROLE --id ID [--file chemin] [--approval référence] [--confirm jeton]');
  for(let i=0;i<args.length;i+=2) {
    const k=args[i].replace(/^--/,''); if(!['role','id','file','approval','confirm'].includes(k) || args[i]!=='--'+k || !args[i+1]) fail('Option invalide.');
    if(k==='file') opts.file.push(args[i+1]); else {if(opts[k]) fail('Option répétée.');opts[k]=args[i+1];}
  }
  checkLocal();
  const lock=path.join(ROOT,'.codex/equipe/.historique.lock'); privateTarget(lock);
  fs.mkdirSync(path.dirname(lock),{recursive:true});
  let fd; try { fd=fs.openSync(lock,'wx'); } catch { fail('Outil occupé ou verrou laissé par une interruption : .codex/equipe/.historique.lock'); }
  try {
  let result;
  if(cmd==='begin') { const b=begin(opts.role,opts.id,opts.file,opts.approval); result={id:b.m.id,status:b.m.status}; }
  if(cmd==='finish') { const b=finish(opts.role,opts.id); result={id:b.m.id,status:b.m.status}; }
  if(cmd==='plan') { const p=plan(opts.role,opts.id); result={id:opts.id,conflicts:p.conflicts,token:p.token,files:p.m.files.map(e=>({path:e.path,action:e.before.exists?(e.after.exists?'restaurer':'recréer'):(e.after.exists?'supprimer ajout':'aucun effet')}))}; }
  if(cmd==='restore') result=restore(opts.role,opts.id,opts.approval,opts.confirm);
  console.log(JSON.stringify(result,null,2));
  } finally { fs.closeSync(fd); fs.unlinkSync(lock); }
}
try { main(); } catch(e) { console.error('REFUS : '+e.message); process.exitCode=1; }
