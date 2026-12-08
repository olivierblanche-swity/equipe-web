#!/usr/bin/env node
'use strict';
// Node 18+, Git existant. Aucun paquet, réseau, git init, commit ou modification de configuration globale.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),cp=require('node:child_process');
const PLUGIN=path.resolve(__dirname,'..'),PACK=path.join(PLUGIN,'assets/pack-v29');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function fail(message){throw Error(message);}
function key(p){return process.platform==='win32'?p.toLowerCase():p;}
function inside(parent,child){const r=path.relative(parent,child);return r===''||(!r.startsWith('..'+path.sep)&&r!=='..'&&!path.isAbsolute(r));}
/** Refuse les liens/jonctions sur chaque composant existant ; ne suit pas les liens pour écrire. */
function noLinks(absolute){
  const parsed=path.parse(absolute);let current=parsed.root;
  for(const part of absolute.slice(parsed.root.length).split(path.sep).filter(Boolean)){
    current=path.join(current,part);
    try{if(fs.lstatSync(current).isSymbolicLink())fail('Lien ou jonction interdit : '+current);}
    catch(e){if(e.code!=='ENOENT')throw e;}
  }
}
function relativeSafe(p){
  if(typeof p!=='string'||!p||p.includes('\\')||path.isAbsolute(p)||/[:\x00-\x1f]/.test(p))fail('Chemin de modèle invalide.');
  if(p.split('/').some(s=>!s||s==='.'||s==='..'||/[. ]$/.test(s)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(s)))fail('Segment de modèle invalide.');
  return p;
}
function ordinary(file){
  noLinks(file);
  try{const s=fs.lstatSync(file);if(!s.isFile())fail('Fichier ordinaire requis : '+file);return fs.readFileSync(file);}
  catch(e){if(e.code==='ENOENT')return null;throw e;}
}
function git(target,args,input){
  const literal=args[0]==='ls-files'?['--literal-pathspecs']:[];
  const result=cp.spawnSync('git',[...literal,'-C',target,...args],{encoding:'utf8',input,timeout:15000,maxBuffer:4*1024*1024,env:{...process.env,GIT_OPTIONAL_LOCKS:'0'}});
  if(result.error)fail('Git indisponible, contrôle interrompu ou délai dépassé.');
  return result;
}
function walk(dir,prefix=''){
  noLinks(dir);const found=[];
  for(const e of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
    const rel=prefix+e.name,full=path.join(dir,e.name);
    if(e.isSymbolicLink())fail('Lien interdit dans les modèles.');
    if(e.isDirectory())found.push(...walk(full,rel+'/'));
    else if(e.isFile())found.push(rel);
    else fail('Type de modèle non pris en charge.');
  }
  return found;
}
/** Vérifie les modèles livrés ; le fichier d’intégrité détecte les changements accidentels, sans signature d’éditeur. */
function payload(){
  const integrityBytes=ordinary(path.join(PLUGIN,'pack-integrity.json'));
  if(!integrityBytes)fail('Inventaire d’intégrité absent.');
  const integrity=JSON.parse(integrityBytes.toString('utf8'));
  if(!integrity||typeof integrity!=='object'||Array.isArray(integrity))fail('Inventaire invalide.');
  const actual=walk(PACK).sort(),expected=Object.keys(integrity).sort();
  if(JSON.stringify(actual)!==JSON.stringify(expected))fail('Inventaire des modèles modifié.');
  const all=expected.map(p=>{
    relativeSafe(p);const bytes=ordinary(path.join(PACK,...p.split('/')));
    if(!bytes||sha(bytes)!==integrity[p])fail('Intégrité du modèle refusée : '+p);
    return {path:p,sha256:integrity[p],bytes};
  });
  return {digest:sha(integrityBytes),files:all.filter(f=>f.path==='AGENTS.md'||f.path.startsWith('.codex/'))};
}
function targetRoot(input){
  if(!input||!path.isAbsolute(input))fail('--target doit être un chemin absolu explicite.');
  const target=path.resolve(input);noLinks(target);
  if(!fs.statSync(target).isDirectory())fail('La cible doit être un dossier existant.');
  if(inside(PLUGIN,target)||inside(target,PLUGIN))fail('Le projet cible doit être distinct du dossier contenant ce plugin.');
  const r=git(target,['rev-parse','--show-toplevel']);
  if(r.status!==0)fail('Dépôt Git existant requis ; aucune initialisation automatique.');
  if(key(path.resolve(r.stdout.trim()))!==key(target))fail('La cible doit être la racine Git effective.');
  return target;
}
function ignored(target,p){
  const r=git(target,['check-ignore','--no-index','--quiet','--',p]);
  if(r.status!==0&&r.status!==1)fail('Contrôle Git ignore impossible : '+p);
  return r.status===0;
}
function missingIgnores(target,paths){
  const r=git(target,['check-ignore','--no-index','-z','--stdin'],paths.join('\0')+'\0');
  if(r.status!==0&&r.status!==1)fail('Contrôle groupé Git ignore impossible.');
  const ignoredSet=new Set(r.stdout.split('\0').filter(Boolean));
  return paths.filter(p=>!ignoredSet.has(p));
}
/** Produit un plan sans créer de fichier ni dossier dans le projet. */
function plan(input){
  const target=targetRoot(input),model=payload(),blockers=[];
  const files=model.files.map(f=>{
    const full=path.join(target,...f.path.split('/'));const current=ordinary(full);
    const currentHash=current===null?null:sha(current);
    return {path:f.path,status:current===null?'ADD':currentHash===f.sha256?'SAME':'CONFLICT',before:currentHash,after:f.sha256};
  });
  const tracked=git(target,['ls-files','-z','--','.codex','AGENTS.md']);
  if(tracked.status!==0)fail('Contrôle des fichiers suivis impossible.');
  const trackedPaths=tracked.stdout.split('\0').filter(Boolean);
  if(trackedPaths.length)blockers.push({kind:'TRACKED_PRIVATE',paths:trackedPaths});
  const probes=[...files.map(f=>f.path),'.codex/SUIVI.md','.codex/equipe/.historique.lock','.codex/private-history/probe/before/PROJET.md','.codex/equipe/frontend/historique/probe/MANIFESTE.json','.codex/equipe/frontend/historique/probe/before/example.txt'];
  const missing=missingIgnores(target,[...new Set(probes)]);
  if(missing.length)blockers.push({kind:'MISSING_IGNORE',paths:missing});
  const conflicts=files.filter(f=>f.status==='CONFLICT').map(f=>f.path);
  if(conflicts.length)blockers.push({kind:'MIGRATION_REQUIRED',paths:conflicts});
  const agentsDir=path.join(target,'.codex/agents');noLinks(agentsDir);
  if(fs.existsSync(agentsDir)){
    if(!fs.statSync(agentsDir).isDirectory())fail('Dossier agents invalide.');
    const names=new Set(model.files.filter(f=>f.path.startsWith('.codex/agents/')).map(f=>path.basename(f.path)));
    const extra=fs.readdirSync(agentsDir).filter(n=>n.endsWith('.toml')&&!names.has(n));
    if(extra.length)blockers.push({kind:'EXTRA_PROFILES_REVIEW',paths:extra.map(n=>'.codex/agents/'+n)});
  }
  const ignore=ordinary(path.join(target,'.gitignore'));
  const result={schema:'equipe-web.install-plan.v1',pluginVersion:'1.1.2',packVersion:29,target,payloadDigest:model.digest,gitignoreBefore:ignore===null?null:sha(ignore),files,blockers,ignoreSuggestion:missing.length?'Ajouter ou fusionner /.codex/ et /AGENTS.md sans écraser le .gitignore existant ; vérifier les réinclusions.':null};
  return {...result,token:sha(JSON.stringify(result)),ready:blockers.length===0};
}
/** Ajoute les seuls fichiers absents, après comparaison complète du plan et contrôle des exclusions. */
function apply(input,token,approval){
  if(!token||!/^[a-f0-9]{64}$/.test(token))fail('Jeton du plan courant requis.');
  if(typeof approval!=='string'||!approval.trim()||approval.length>500||/[\x00-\x1f]/.test(approval))fail('Référence courte et non sensible à l’accord humain requise.');
  const p=plan(input);
  if(p.token!==token)fail('Plan périmé ; refaire plan et vérifier le périmètre approuvé.');
  if(!p.ready)fail('Plan bloqué : exclusions, fichiers suivis ou migration à examiner.');
  const model=payload(),sources=new Map(model.files.map(f=>[f.path,f]));
  if(model.digest!==p.payloadDigest)fail('Modèles modifiés après le plan.');
  const created=[],createdDirectories=[];
  try{
    // Les répertoires sont créés un par un pour inspecter chaque parent avant utilisation.
    for(const f of p.files.filter(f=>f.status==='ADD')){
      const dest=path.join(p.target,...f.path.split('/'));noLinks(dest);
      if(ordinary(dest)!==null)fail('Un fichier cible est apparu depuis le plan : '+f.path);
      if(!ignored(p.target,f.path))fail('Exclusion Git perdue : '+f.path);
      let dir=p.target;
      for(const segment of f.path.split('/').slice(0,-1)){
        dir=path.join(dir,segment);noLinks(dir);
        if(!fs.existsSync(dir)){fs.mkdirSync(dir);createdDirectories.push(path.relative(p.target,dir).split(path.sep).join('/'));}
        if(!fs.statSync(dir).isDirectory())fail('Parent non répertoire : '+dir);
      }
      noLinks(dest);
      fs.writeFileSync(dest,sources.get(f.path).bytes,{flag:'wx',mode:0o600});created.push(f.path);
      if(sha(ordinary(dest))!==f.after)fail('Écriture non vérifiée : '+f.path);
    }
    const after=plan(p.target);
    if(!after.ready||after.files.some(f=>f.status!=='SAME'))fail('Contrôle final incomplet ; examiner les fichiers installés.');
    return {schema:'equipe-web.install-result.v1',status:'INSTALLED',target:p.target,approval,planToken:p.token,created,createdDirectories,unchanged:p.files.filter(f=>f.status==='SAME').map(f=>f.path),clientValidation:'NON_EXÉCUTÉ',note:'Aucun fichier préexistant remplacé. Aucune mémoire projet remplie. Vérifier la découverte des profils dans le client.'};
  }catch(e){
    // Aucun effacement ni retour arrière implicite ; ces chemins permettent une récupération ciblée.
    e.partial={target:p.target,created,createdDirectories,planToken:p.token};throw e;
  }
}
function main(){
  const [command,...args]=process.argv.slice(2),options={};
  if(!['plan','apply'].includes(command))fail('Usage : node installer.cjs plan --target CHEMIN_ABSOLU | apply --target CHEMIN_ABSOLU --token JETON --approval REFERENCE');
  for(let i=0;i<args.length;i+=2){const name=args[i];if(!['--target','--token','--approval'].includes(name)||!args[i+1]||Object.hasOwn(options,name))fail('Option invalide ou répétée.');options[name]=args[i+1];}
  if(command==='plan'&&(options['--token']||options['--approval']))fail('Le mode plan accepte uniquement --target.');
  const result=command==='plan'?plan(options['--target']):apply(options['--target'],options['--token'],options['--approval']);
  console.log(JSON.stringify(result,null,2));
}
if(require.main===module){try{main();}catch(e){console.error(JSON.stringify({status:'REFUSED',message:e.message,...(e.partial?{partial:e.partial}:{})},null,2));process.exitCode=1;}}
module.exports={plan,apply};
