'use strict';
const fs=require('node:fs'),path=require('node:path');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../references/skill-routing.json'),'utf8'));
const args=process.argv.slice(2),role=args[args.indexOf('--role')+1],q=args.includes('--query')?args[args.indexOf('--query')+1].toLowerCase():'';
if(!["coordinateur","architecte","backend","base_de_donnees","frontend","testeur","relecteur","outillage","documentation"].includes(role)){console.error('Rôle inconnu.');process.exit(1);}
console.log(JSON.stringify(data.skills.filter(s=>s.role===role&&(!q||(s.id+' '+s.description).toLowerCase().includes(q))),null,2));
