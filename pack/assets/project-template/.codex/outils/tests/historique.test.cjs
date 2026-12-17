/**
 * Suite locale de sauvegarde, sans accès HTTP ou DB applicatif.
 * Variables du module : fs/path/cp/assert (API Node), base/source/root (string),
 * count (number), args/begin/fixture/put/run (fonctions d'aide).
 * Les chaînes et requêtes ci-dessous sont des données fictives, jamais exécutées en DB.
 */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const base=fs.mkdtempSync(path.join(process.env.CODEX_HISTORY_TEST_DIR || require('node:os').tmpdir(),'codex-history-test-'));
console.log('Dépôts temporaires de test : '+base);
const source=path.resolve(__dirname,'../historique.cjs');
let count=0;
function fixture(name,ignore=true){const root=path.join(base,name);fs.mkdirSync(path.join(root,'.codex/outils'),{recursive:true});fs.copyFileSync(source,path.join(root,'.codex/outils/historique.cjs'));fs.writeFileSync(path.join(root,'AGENTS.md'),'test');if(ignore)fs.writeFileSync(path.join(root,'.gitignore'),'/.codex/\n/AGENTS.md\n');const r=cp.spawnSync('git',['init','--quiet',root],{encoding:'utf8'});assert.equal(r.status,0,r.stderr);return root;}
function put(root,p,s){fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s);}
function run(root,args,ok=true,pattern){const r=cp.spawnSync(process.execPath,[path.join(root,'.codex/outils/historique.cjs'),...args],{encoding:'utf8'});if(ok)assert.equal(r.status,0,r.stderr);else {assert.notEqual(r.status,0,'Un refus était attendu');if(pattern)assert.match(r.stderr,pattern);}count++;return ok?JSON.parse(r.stdout):r.stderr;}
const args=(cmd,id,extra=[])=>[cmd,'--role','frontend','--id',id,...extra];
const begin=(root,id,files)=>run(root,args('begin',id,['--approval','accord-test',...files.flatMap(f=>['--file',f])]));
const root=fixture('normal');
put(root,'src/edit.txt','avant\r\n');put(root,'src/delete.txt','supprimé');put(root,'src/image.bin',Buffer.from([0,255,32,13,10]));
begin(root,'change',['src/edit.txt','src/delete.txt','src/add.txt','src/image.bin']);
run(root,['begin','--role','outillage','--id','overlap-other-role','--approval','accord','--file','src/edit.txt'],false,/réservé/);
run(root,args('begin','overlap',['--approval','accord','--file','src/edit.txt']),false,/réservé/);
put(root,'src/edit.txt','après');fs.unlinkSync(path.join(root,'src/delete.txt'));put(root,'src/add.txt','nouveau');put(root,'src/image.bin',Buffer.from([255,0,7]));
run(root,args('finish','change'));
run(root,args('finish','change'),false,/déjà finalisée/);
let plan=run(root,args('plan','change'));assert.equal(plan.conflicts.length,0);assert.equal(plan.files.length,4);
run(root,args('restore','change',['--confirm',plan.token]),false,/Accord humain/);
run(root,args('restore','change',['--confirm','mauvais','--approval','accord']),false,/jeton incorrect/);
put(root,'src/edit.txt','modification extérieure');
const conflict=run(root,args('plan','change'));assert.deepEqual(conflict.conflicts,['src/edit.txt']);
run(root,args('restore','change',['--confirm',plan.token,'--approval','accord']),false,/ultérieurs/);
assert.equal(fs.readFileSync(path.join(root,'src/edit.txt'),'utf8'),'modification extérieure');
put(root,'src/edit.txt','après');plan=run(root,args('plan','change'));
const restored=run(root,args('restore','change',['--confirm',plan.token,'--approval','accord restauration test']));
assert.equal(fs.readFileSync(path.join(root,'src/edit.txt'),'utf8'),'avant\r\n');assert.equal(fs.readFileSync(path.join(root,'src/delete.txt'),'utf8'),'supprimé');assert.equal(fs.existsSync(path.join(root,'src/add.txt')),false);assert.deepEqual(fs.readFileSync(path.join(root,'src/image.bin')),Buffer.from([0,255,32,13,10]));
const undo=run(root,args('plan',restored.backup));run(root,args('restore',restored.backup,['--confirm',undo.token,'--approval','accord annuler restauration']));assert.equal(fs.readFileSync(path.join(root,'src/edit.txt'),'utf8'),'après');assert.equal(fs.existsSync(path.join(root,'src/delete.txt')),false);assert.equal(fs.readFileSync(path.join(root,'src/add.txt'),'utf8'),'nouveau');
run(root,args('begin','missing-approval',['--file','src/edit.txt']),false,/accord humain/);
for(const p of ['../outside.txt','src/../../outside.txt','C:/outside.txt','src\\edit.txt','.git/config','.codex/PROJET.md','vendor/lib.php','.env.local','dump.sql','src/NUL.txt','src/file.txt:stream'])run(root,args('begin','bad',['--approval','accord','--file',p]),false);
run(root,args('begin','duplicate',['--approval','accord','--file','src/edit.txt','--file','SRC/EDIT.TXT']),false,/double/);
run(root,args('begin','directory',['--approval','accord','--file','src']),false,/ordinaires/);
put(root,'src/config.txt','api_key = "VERY_SECRET_VALUE_123"');run(root,args('begin','secret',['--approval','accord','--file','src/config.txt']),false,/secret/);
const broken=fixture('tamper');put(broken,'a.txt','a');begin(broken,'t',['a.txt']);put(broken,'a.txt','b');run(broken,args('finish','t'));put(broken,'.codex/equipe/frontend/historique/t/before/a.txt','corrompu');run(broken,args('plan','t'),false,/altérée/);assert.equal(fs.readFileSync(path.join(broken,'a.txt'),'utf8'),'b');
const ignored=fixture('no-ignore',false);put(ignored,'a.txt','a');run(ignored,args('begin','t',['--approval','accord','--file','a.txt']),false,/Exclusion Git/);
const tracked=fixture('tracked');put(tracked,'a.txt','a');const add=cp.spawnSync('git',['-C',tracked,'add','-f','AGENTS.md'],{encoding:'utf8'});assert.equal(add.status,0,add.stderr);run(tracked,args('begin','t',['--approval','accord','--file','a.txt']),false,/suivi par Git/);
const interrupted=fixture('interrupted');put(interrupted,'a.txt','a');begin(interrupted,'pending',['a.txt']);run(interrupted,args('plan','pending'),false,/finalisée/);
put(interrupted,'.codex/equipe/.historique.lock','interruption');run(interrupted,args('finish','pending'),false,/verrou/);
const stale=fixture('stale');put(stale,'a.txt','a');begin(stale,'t',['a.txt']);put(stale,'a.txt','b');run(stale,args('finish','t'));const old=run(stale,args('plan','t'));const mf=path.join(stale,'.codex/equipe/frontend/historique/t/MANIFESTE.json');const manifest=JSON.parse(fs.readFileSync(mf));manifest.approval='autre référence';fs.writeFileSync(mf,JSON.stringify(manifest));run(stale,args('restore','t',['--approval','accord','--confirm',old.token]),false,/périmé/);
/**
 * Variables introduites dans le bloc : role (string, rôle testé), target (string, dépôt isolé),
 * roleArgs (fonction, options du rôle), p (objet, plan de restauration calculé).
 * Vérifie que chaque nouveau rôle dispose de son propre cycle d'historique.
 */
for(const role of ['coordinateur', 'architecte', 'base_de_donnees', 'backend', 'frontend', 'testeur', 'relecteur', 'outillage', 'documentation', 'cartographe', 'veille', 'architecte_db', 'routes', 'uiux', 'testeur_api', 'concepteur_sql', 'testeur_sql', 'qualite', 'securite']) {
 const target=fixture('role-'+role);put(target,'config.txt','avant');
 const roleArgs=(cmd,extra=[])=>[cmd,'--role',role,'--id','role-test',...extra];
 run(target,roleArgs('begin',['--approval','accord-test','--file','config.txt']));
 put(target,'config.txt','après');run(target,roleArgs('finish'));
 const p=run(target,roleArgs('plan'));run(target,roleArgs('restore',['--approval','accord-restauration','--confirm',p.token]));
 assert.equal(fs.readFileSync(path.join(target,'config.txt'),'utf8'),'avant');
}
/** @type {string} Dépôt temporaire pour les fichiers SQL sources et refus de dumps. */
const sqlRoot=fixture('sql-source');
put(sqlRoot,'database/queries/list-users.sql','-- QRY-001 : liste fictive, aucun paramètre, lecture seule.\nSELECT id, name FROM users ORDER BY id;\n');
begin(sqlRoot,'sql-source',['database/queries/list-users.sql']);
put(sqlRoot,'database/queries/list-users.sql','-- QRY-001 : liste fictive bornée, aucun paramètre.\nSELECT id, name FROM users ORDER BY id LIMIT 10;\n');
run(sqlRoot,args('finish','sql-source'));
/** @type {{token: string}} Plan d'annulation du fichier SQL source, sans exécution SQL. */
const sqlPlan=run(sqlRoot,args('plan','sql-source'));
run(sqlRoot,args('restore','sql-source',['--approval','accord-restauration','--confirm',sqlPlan.token]));
assert.match(fs.readFileSync(path.join(sqlRoot,'database/queries/list-users.sql'),'utf8'),/aucun paramètre, lecture seule/);
put(sqlRoot,'database/queries/archive.sql','-- MySQL dump 10.13\n-- Contenu fictif de test.\n');
run(sqlRoot,args('begin','dump-content',['--approval','accord','--file','database/queries/archive.sql']),false,/Dump de base/);
/** Variables disponibles : p (string, chemin de dump fictif devant être refusé). */
for(const p of ['database/dumps/2026.sql','database/backup-2026.sql','database/queries/data.sql.gz'])run(sqlRoot,args('begin','dump-path',['--approval','accord','--file',p]),false,/sensible/);

// Régressions v28 : contrôler les destinations privées réelles, avant copie.
const partial=fixture('partial-ignore');
put(partial,'.gitignore','/.codex/equipe/\n/AGENTS.md\n');put(partial,'a.txt','a');
run(partial,args('begin','partial',['--approval','accord','--file','a.txt']),false,/SUIVI/);
assert.equal(fs.existsSync(path.join(partial,'.codex/equipe')),false);
function exclusions(target,exception){
 put(target,'.gitignore','/.codex/**\n/AGENTS.md\n!/.codex/equipe/\n!/.codex/equipe/frontend/\n!/.codex/equipe/frontend/historique/\n!/.codex/equipe/frontend/historique/t/\n!/.codex/equipe/frontend/historique/t/before/\n!/.codex/equipe/frontend/historique/t/after/\n!'+exception+'\n');
}
for(const destination of ['MANIFESTE.json','before/a.txt','MANIFESTE.json.tmp-*']) {
 const target=fixture('exposed-'+destination.replace(/[^a-z]/gi,'-'));put(target,'a.txt','a');
 exclusions(target,'/.codex/equipe/frontend/historique/t/'+destination);
 run(target,args('begin','t',['--approval','accord','--file','a.txt']),false,/Exclusion Git/);
 assert.equal(fs.readFileSync(path.join(target,'a.txt'),'utf8'),'a');
 assert.equal(fs.existsSync(path.join(target,'.codex/equipe/frontend/historique/t/before/a.txt')),false);
}
const exposedAfter=fixture('exposed-after');put(exposedAfter,'a.txt','a');begin(exposedAfter,'t',['a.txt']);put(exposedAfter,'a.txt','b');
exclusions(exposedAfter,'/.codex/equipe/frontend/historique/t/after/a.txt');
run(exposedAfter,args('finish','t'),false,/Exclusion Git/);
assert.equal(JSON.parse(fs.readFileSync(path.join(exposedAfter,'.codex/equipe/frontend/historique/t/MANIFESTE.json'))).status,'PREPARED');
assert.equal(fs.existsSync(path.join(exposedAfter,'.codex/equipe/frontend/historique/t/after/a.txt')),false);
assert.equal(fs.readFileSync(path.join(exposedAfter,'a.txt'),'utf8'),'b');

let linkResult='non testé';
try {const outside=path.join(base,'external');fs.mkdirSync(outside);fs.symlinkSync(outside,path.join(root,'outside-link'),'junction');run(root,args('begin','link',['--approval','accord','--file','outside-link/new.txt']),false,/symbolique|jonction/);linkResult='refus vérifié';}catch(e){if(e.code!=='EPERM')throw e;linkResult='non testé : privilège indisponible';}

/**
 * legacyRoot : depot isole ; legacyArgs : commandes pour un ancien role ; legacyPlan : plan reel.
 * Verifie les reservations entre anciens/nouveaux roles et la lecture d'un manifeste v14.
 */
const legacyRoot=fixture('compat-v14');put(legacyRoot,'shared.txt','avant');
const legacyArgs=(cmd,id,extra=[])=>[cmd,'--role','cartographe','--id',id,...extra];
run(legacyRoot,legacyArgs('begin','pending-old',['--approval','accord-test','--file','shared.txt']));
run(legacyRoot,['begin','--role','base_de_donnees','--id','new-role','--approval','accord-test','--file','shared.txt'],false,/réservé/);
put(legacyRoot,'shared.txt','après');run(legacyRoot,legacyArgs('finish','pending-old'));
const legacyPlan=run(legacyRoot,legacyArgs('plan','pending-old'));
run(legacyRoot,legacyArgs('restore','pending-old',['--approval','accord-restauration','--confirm',legacyPlan.token]));
assert.equal(fs.readFileSync(path.join(legacyRoot,'shared.txt'),'utf8'),'avant');
assert.match(fs.readFileSync(path.join(legacyRoot,'.codex/SUIVI.md'),'utf8'),/historique\/cartographe/);
assert.equal(fs.existsSync(path.join(legacyRoot,'.codex/equipe/cartographe/JOURNAL.md')),false);

/** migratedRoot : depot isole ; ancien script de fixture : v14 conservee sans modification. */
const migratedRoot=fixture('manifest-real-v14');put(migratedRoot,'old.txt','avant');
fs.copyFileSync(path.join(__dirname,'fixtures/historique-v14.cjs'),path.join(migratedRoot,'.codex/outils/historique.cjs'));
run(migratedRoot,['begin','--role','routes','--id','v14','--approval','accord-test','--file','old.txt']);
put(migratedRoot,'old.txt','après');run(migratedRoot,['finish','--role','routes','--id','v14']);
fs.copyFileSync(source,path.join(migratedRoot,'.codex/outils/historique.cjs'));
/** migratedPlan : plan calcule par v15 sur manifeste cree par v14 a la meme racine. */
const migratedPlan=run(migratedRoot,['plan','--role','routes','--id','v14']);
run(migratedRoot,['restore','--role','routes','--id','v14','--approval','accord-restauration','--confirm',migratedPlan.token]);
assert.equal(fs.readFileSync(path.join(migratedRoot,'old.txt'),'utf8'),'avant');

const report={commands:count,result:'PASS',scenarios:['modification, ajout, suppression et binaire','préservation exacte CRLF et octets','retour arrière puis annulation du retour arrière','refus des changements ultérieurs et jetons périmés','refus des chevauchements, doubles chemins et archives altérées','refus des chemins hors racine, secrets, dossiers et fichiers suivis','refus en absence d’accord et en cas de verrou d’interruption'],junction:linkResult};
console.log(JSON.stringify(report,null,2));
