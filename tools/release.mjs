import { readFileSync, readdirSync, writeFileSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { deepStrictEqual, ok } from 'node:assert';
import './check.mjs';
const record='docs/release.json';
const paths=readdirSync('dist',{recursive:true}).map(p => p.replaceAll('\\','/')).sort();
const files={};
for(const path of paths){
  const stat=lstatSync('dist/'+path);
  if(stat.isDirectory())continue;
  ok(stat.isFile() && !/\.pdf$|(^|\/)\./i.test(path),path);
  files[path]=createHash('sha256').update(readFileSync('dist/'+path)).digest('hex');
}
if(process.argv[2]==='--record'){
  const siteSource=process.argv[3];
  ok(/^[a-f0-9]{40}$/.test(siteSource),'Expected published source SHA');
  writeFileSync(record,JSON.stringify({siteSource,files},null,2)+'\n');
}else{
  deepStrictEqual(files, JSON.parse(readFileSync(record)).files,'Runtime differs from recorded publication');
}
console.log(Object.keys(files).length+' runtime files');
