'use strict';
// Dépôts fictifs uniquement ; répertoire de travail explicite, aucune connexion réseau.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const installer=require('../scripts/installer.cjs');
const plugin=path.resolve(__dirname,'..');
const parent=process.argv[2];
if(!parent||!path.isAbsolute(parent)||!fs.statSync(parent).isDirectory())throw Error('Usage : node tests/installer.test.cjs DOSSIER_TEST_ABSOLU_EXISTANT');
const base=fs.mkdtempSync(path.join(parent,'equipe-plugin-test-'));
console.log('Dépôts isolés : '+base);
let count=0;const scenarios=[];
function scenario(name,fn){fn();count++;scenarios.push(name);}
function git(root,args){const r=cp.spawnSync('git',['-C',root,...args],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);}
function put(root,p,bytes){const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,bytes);}
function fixture(name,ignore=true){const root=path.join(base,name);fs.mkdirSync(root);git(root,['init','--quiet']);if(ignore)put(root,'.gitignore','/.codex/\n/AGENTS.md\n');return root;}
function snapshot(root){const result={};function visit(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(e.name==='.git')continue;const full=path.join(dir,e.name),rel=path.relative(root,full);if(e.isDirectory()){result[rel]='directory';visit(full);}else if(e.isSymbolicLink())result[rel]='link';else result[rel]=crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');}}visit(root);return result;}
const clean=fixture('clean');let initial;
scenario('plan prêt sans écriture dans le projet',()=>{const before=snapshot(clean);initial=installer.plan(clean);assert.equal(initial.ready,true);assert.ok(initial.files.length>=39);assert.ok(initial.files.every(f=>f.status==='ADD'));assert.deepEqual(snapshot(clean),before);});
scenario('accord manquant et mauvais jeton refusés sans écriture',()=>{const before=snapshot(clean);assert.throws(()=>installer.apply(clean,initial.token,''),/accord humain/);assert.throws(()=>installer.apply(clean,'0'.repeat(64),'test'),/périmé/);assert.deepEqual(snapshot(clean),before);});
scenario('plan périmé après changement du gitignore refusé',()=>{fs.appendFileSync(path.join(clean,'.gitignore'),'# modification test\n');assert.throws(()=>installer.apply(clean,initial.token,'accord-test'),/périmé/);assert.equal(fs.existsSync(path.join(clean,'AGENTS.md')),false);initial=installer.plan(clean);});
let installed;
scenario('installation des profils et octets exacts sans modification applicative',()=>{put(clean,'app.txt','travail utilisateur');installed=installer.apply(clean,initial.token,'accord-test-isolé');assert.equal(installed.status,'INSTALLED');assert.equal(fs.readFileSync(path.join(clean,'app.txt'),'utf8'),'travail utilisateur');for(const f of initial.files)assert.deepEqual(fs.readFileSync(path.join(clean,f.path)),fs.readFileSync(path.join(plugin,'assets/project-template',f.path)));assert.equal(fs.readdirSync(path.join(clean,'.codex/agents')).filter(x=>x.endsWith('.toml')).length,9);assert.equal(fs.existsSync(path.join(clean,'LISEZMOI.md')),false);});
scenario('seconde installation idempotente sans écriture',()=>{const p=installer.plan(clean),before=snapshot(clean);assert.ok(p.files.every(f=>f.status==='SAME'));const result=installer.apply(clean,p.token,'accord-test-isolé');assert.deepEqual(result.created,[]);assert.deepEqual(snapshot(clean),before);});
scenario('personnalisation existante préservée et migration requise',()=>{put(clean,'.codex/SUIVI.md','mémoire personnalisée');const p=installer.plan(clean),before=snapshot(clean);assert.ok(p.blockers.some(b=>b.kind==='MIGRATION_REQUIRED'));assert.throws(()=>installer.apply(clean,p.token,'accord-test'),/bloqué/);assert.deepEqual(snapshot(clean),before);});
scenario('exclusions absentes et partielles refusées sans copie',()=>{for(const partial of [false,true]){const root=fixture('ignore-'+partial,false);if(partial)put(root,'.gitignore','/.codex/equipe/\n/AGENTS.md\n');const before=snapshot(root),p=installer.plan(root);assert.equal(p.ready,false);assert.ok(p.blockers.some(b=>b.kind==='MISSING_IGNORE'));assert.throws(()=>installer.apply(root,p.token,'accord-test'),/bloqué/);assert.deepEqual(snapshot(root),before);}});
scenario('fichier privé déjà suivi refusé',()=>{const root=fixture('tracked');put(root,'AGENTS.md','test');git(root,['add','-f','AGENTS.md']);const p=installer.plan(root);assert.ok(p.blockers.some(b=>b.kind==='TRACKED_PRIVATE'));assert.throws(()=>installer.apply(root,p.token,'accord-test'),/bloqué/);});
scenario('profil supplémentaire préservé et signalé',()=>{const root=fixture('extra');put(root,'.codex/agents/custom.toml','name="custom"');const p=installer.plan(root);assert.ok(p.blockers.some(b=>b.kind==='EXTRA_PROFILES_REVIEW'));assert.throws(()=>installer.apply(root,p.token,'accord-test'),/bloqué/);assert.equal(fs.existsSync(path.join(root,'.codex/agents/custom.toml')),true);});
scenario('cible sans dépôt, relative et sous-dossier refusée',()=>{const root=path.join(base,'no-git');fs.mkdirSync(root);assert.throws(()=>installer.plan(root),/Dépôt Git/);assert.throws(()=>installer.plan('relative'),/absolu/);const nested=path.join(clean,'subfolder');fs.mkdirSync(nested);assert.throws(()=>installer.plan(nested),/racine Git/);});
scenario('modèle altéré refusé avant installation',()=>{const copy=path.join(base,'tampered-plugin');fs.cpSync(plugin,copy,{recursive:true});fs.appendFileSync(path.join(copy,'assets/project-template/AGENTS.md'),'\naltération');const changed=require(path.join(copy,'scripts/installer.cjs'));const root=fixture('tampered-target'),before=snapshot(root);assert.throws(()=>changed.plan(root),/Intégrité/);assert.deepEqual(snapshot(root),before);});
let junction='NON EXÉCUTÉ';
try{
 const target=fixture('junction'),outside=path.join(base,'outside');fs.mkdirSync(outside);fs.symlinkSync(outside,path.join(target,'.codex'),process.platform==='win32'?'junction':'dir');
 scenario('lien de destination refusé sans écriture hors cible',()=>{assert.throws(()=>installer.plan(target),/Lien ou jonction/);assert.deepEqual(fs.readdirSync(outside),[]);});junction='REFUS VÉRIFIÉ';
}catch(e){if(!['EPERM','EACCES'].includes(e.code))throw e;junction='NON EXÉCUTÉ : privilège indisponible';}
console.log(JSON.stringify({result:'PASS',scenarios:count,details:scenarios,junction,temporaryRepositories:base},null,2));
