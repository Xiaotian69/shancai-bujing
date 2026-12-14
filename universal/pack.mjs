// Build a single offline file using only Node's standard library.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('./web/',import.meta.url);
const load=name=>readFileSync(new URL(name,base),'utf8').replace(/\r\n/g,'\n');
const manifest=load('../build.gradle');
const version=manifest.match(/versionName '([0-9.]+)'/)[1];
let html=load('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+load('style.css')+'</style>');
const hashes=[];
for(const name of ['planner.js','app.js']){
  const script=load(name);
  if(script.toLowerCase().includes('</script'))throw new Error('Unsafe closing script tag');
  hashes.push("'sha256-"+createHash('sha256').update(script).digest('base64')+"'");
  html=html.replace('<script src="'+name+'"></script>',()=>'<script>'+script+'</script>');
}
html=html.replace("script-src 'self'",'script-src '+hashes.join(' '));
const out=new URL('../build/offline/',base);
mkdirSync(out,{recursive:true});
const file='CampusRun-v'+version+'-Universal.html';
writeFileSync(new URL(file,out),html);
console.log('universal/build/offline/'+file);
