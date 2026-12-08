// Local reference resolver: reads metadata and Git origin only; never writes.
'use strict';
const fs=require('fs'), path=require('path'), os=require('os'), cp=require('child_process');
function canon(s){const m=String(s||'').match(/^(?:https?:\/\/(?:[^/@]+@)?github\.com\/|git@github\.com:)([^/]+\/[^/#?]+?)(?:\.git)?\/?$/i);return m?m[1].toLowerCase():String(s||'').replace(/\.git$/,'').toLowerCase();}
function inside(root,p){const r=path.relative(root,p);return !r.startsWith('..'+path.sep)&&r!=='..'&&!path.isAbsolute(r);}
function resolve(args,opt={}){
 const fail=(status,extra={})=>({status,fallback:'Continuer avec les fichiers réels et les contrats du projet.',...extra});
 try{
 const config=opt.config||path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'equipe-web-local','obsidian-projects.json');
 const reg=JSON.parse(fs.readFileSync(config,'utf8').replace(/^\uFEFF/,''));
 if(reg.schemaVersion!==1||!reg.enabled)return fail('registry_inactive');
 if(reg.machine.toLowerCase()!==(opt.hostname||os.hostname()).toLowerCase())return fail('other_machine');
 // Le registre local reste hors du coffre ; aucun profil personnel n'est importé.
 const keys=['project','repo','reference'].filter(k=>args[k]);if(keys.length!==1)return fail('select_one_project_repo_or_reference');
 let matches=[];
 if(args.project){
 const target=fs.realpathSync(args.project);
 const candidates=reg.entries.flatMap(e=>(e.local_roots||[]).filter(r=>inside(r,target)).map(r=>({e,r})));
 const max=Math.max(0,...candidates.map(c=>c.r.length));matches=candidates.filter(c=>c.r.length===max).map(c=>c.e);
 }else{
 let repo=args.repo;
 if(args.reference){const reference=(reg.profileReferences||{})[args.reference];const entry=reg.entries.find(e=>e.id===reference||canon(e.github)===canon(reference));repo=entry?.github||reference;if(!repo)return fail('reference_unconfigured');}
 matches=reg.entries.filter(e=>e.github&&canon(e.github)===canon(repo));
 }
 matches=[...new Set(matches)];if(matches.length!==1)return fail(matches.length?'ambiguous':'unmapped');
 const e=matches[0];
 if(args.project&&e.github){const origin=(opt.gitReader||((p)=>cp.execFileSync('git',['-C',p,'remote','get-url','origin'],{encoding:'utf8',windowsHide:true,stdio:['ignore','pipe','ignore']})))(args.project).trim();if(canon(origin)!==canon(e.github))return fail('repository_mismatch');}
 const topic=args.topic||'overview';const fallback=!e.topics[topic];const notes=e.topics[topic]||e.topics.overview||[];
 const vault=fs.realpathSync(reg.vaultRoot);
 const result=notes.map(n=>{const p=path.resolve(vault,n);if(!inside(vault,p))throw Error('unsafe_note_path');let available=false;try{const real=fs.realpathSync(p);if(!inside(vault,real))throw Error('unsafe_note_path');available=fs.statSync(real).isFile();}catch(err){if(err.message==='unsafe_note_path')throw err;}
 return {relative:n,path:p,available,obsidian:available?'obsidian://open?vault='+encodeURIComponent(path.basename(vault))+'&file='+encodeURIComponent(n.replace(/\.md$/,'')):null};});
 return {status:result.every(n=>n.available)?'resolved':'notes_missing',project:e.id,github:e.github||null,coverage:e.coverage,topic: fallback?'overview':topic,topic_fallback:fallback,notes:result,notice:'Notes historiques à vérifier dans les fichiers réels et .codex/SUIVI.md.'};
 }catch(err){return fail(err.message==='unsafe_note_path'?'unsafe_note_path':'unavailable');}
}
module.exports={resolve,canon};
if(require.main===module){const a={};let invalid=false;for(let i=2;i<process.argv.length;i+=2){const k=process.argv[i];if(!['--project','--repo','--reference','--topic'].includes(k)||!process.argv[i+1]||a[k.slice(2)]){invalid=true;break;}a[k.slice(2)]=process.argv[i+1];}console.log(JSON.stringify(invalid?{status:'invalid_arguments'}:resolve(a),null,2));}
