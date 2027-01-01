import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import { automaticProjects, automaticCategory, toAutomaticProject } from './src/data/automatic-development.js';
import { categories, projects, projectsOf } from './src/data/projects.js';
const wanted=['GENESIS','CereJAX','VisionLab'];
assert.equal(categories.filter(x=>x.id==='automatic-development').length,1);
assert.deepEqual(projectsOf(automaticCategory).map(p=>p.title),wanted);
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
assert.equal(categories[0].id,'medios');
assert.equal(automaticProjects.length,3);
const genesisURL='https://genesis-interactive-lab.vercel.app/';
for(const p of automaticProjects){
 assert.equal(p.repo,null);
 if(p.id==='auto-genesis'){
   assert.equal(p.status,'Demo educativa disponible');assert.equal(p.live,genesisURL);
   assert.equal(p.liveLabel,'Abrir demo educativa');assert(p.release.verification);
 }else{
   assert.equal(p.status,'En desarrollo');assert.equal(p.live,null);assert(!p.release);
 }
 assert(p.workflow.includes('literatura técnica'));assert(p.workflow.includes('publicar únicamente'));

}
const fixture={title:'Fixture',release:{url:'https://example.com/app',verifiedOn:'2027-01-01',verification:'Verificación de muestra.'}};
assert.equal(toAutomaticProject(fixture).live,'https://example.com/app');
assert.equal(toAutomaticProject(fixture).status,'Publicado y verificado');
for(const invalid of [
 {url:'http://example.com/app'},
 {url:'https://user:pass@example.com/app'},
 {verifiedOn:'2027-02-30'},
 {verifiedOn:'tomorrow'},
 {verification:' '},
 {url:'javascript:alert(1)'},
 {url:'https://localhost/app'},
 {url:'https://192.168.1.1/app'},
 {url:'https://app.internal/'},
 {url:'https://app.local/'},
 {url:'https://localhost./app'},
 {url:'https://app.local./'},
 {url:'https://app.internal./'},
 {url:'https://192.168.1.1./app'},
 {url:'https://[::1]/app'},
 {url:'https://[::ffff:192.168.1.1]/app'},
])assert.throws(()=>toAutomaticProject({...fixture,release:{...fixture.release,...invalid}}));
const noRelease=toAutomaticProject({title:'Fixture',live:'https://example.com/app',repo:'https://example.com/private',release:null});
assert.equal(noRelease.live,null);assert.equal(noRelease.repo,null);

const chrome=process.env.CHROME_EXE||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const expected=[['ORILLA EN ACTA','https://orilla-en-acta.vercel.app/'],['TRAMA DE INCIDENTES','https://trama-de-incidentes.vercel.app/'],['FUTURO CON FECHA','https://futuro-con-fecha.vercel.app/']];
const root=await fs.mkdtemp(path.join(os.tmpdir(),'miweb-media-'));
const base=path.resolve('dist');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.glb':'model/gltf-binary'};
const server=http.createServer(async(req,res)=>{
 try{let p=path.resolve(base,'.'+decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(p===base)p=path.join(base,'index.html');
 if(!p.startsWith(base+path.sep))throw Error('path');
 res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream'});res.end(await fs.readFile(p));
 }catch{res.writeHead(404);res.end('not found')}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let proc,ws,send,exit;const report=[];
try{
 proc=spawn(chrome,['--headless=new','--disable-gpu','--disable-webgl','--disable-gpu-compositing','--use-gl=disabled','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--remote-debugging-address=127.0.0.1','--user-data-dir='+root,'about:blank'],{stdio:'ignore',windowsHide:true});
 exit=new Promise(r=>proc.once('exit',r));
 let port;for(let i=0;i<100;i++){try{port=Number((await fs.readFile(path.join(root,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0]);if(port)break;}catch{}await sleep(100)}
 assert(port);
 const tab=(await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(x=>x.type==='page');assert(tab);
 ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true})});
 let seq=0;const pending=new Map();ws.addEventListener('message',e=>{const v=JSON.parse(e.data);if(pending.has(v.id)){const q=pending.get(v.id);clearTimeout(q.t);pending.delete(v.id);v.error?q.j(Error(JSON.stringify(v.error))):q.r(v.result)}});
 send=(method,params={})=>new Promise((r,j)=>{const id=++seq,t=setTimeout(()=>{pending.delete(id);j(Error(method+' timeout'))},15000);pending.set(id,{r,j,t});ws.send(JSON.stringify({id,method,params}))});
 await send('Page.enable');await send('Runtime.enable');
 const evalv=async(expression)=>{const a=await send('Runtime.evaluate',{expression,returnByValue:true});assert(!a.exceptionDetails,JSON.stringify(a.exceptionDetails));return a.result.value};
 for(const width of [390,1280]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url});
  let ready=false;for(let i=0;i<100;i++){if(await evalv('document.readyState==="complete" && Boolean(document.querySelector("article[aria-label]"))')){ready=true;break}await sleep(100)}
  assert(ready);
  assert(await evalv('Array.from(document.querySelectorAll("h2")).some(x=>x.innerText==="DESARROLLO AUTOMÁTICO")'));
  assert(await evalv('document.documentElement.scrollWidth<=innerWidth'));
  for(const name of wanted){
   const isGenesis=name==='GENESIS';const status=isGenesis?'Demo educativa disponible':'En desarrollo';
   const sel='article[aria-label="Abrir '+name+'"]';
   const details=await evalv('(()=>{let a=document.querySelector('+JSON.stringify(sel)+');if(!a)return null;a.scrollIntoView();return {name:a.getAttribute("aria-label"),status:a.querySelector(".card-cat")?.textContent,content:a.textContent.slice(0,300),width:a.getBoundingClientRect().width,vw:innerWidth}})()');
   console.log(JSON.stringify({width,name,details}));
   assert(details && details.status===status && details.width<=details.vw,name+' visible status');
   assert(await evalv('(()=>{let a=document.querySelector('+JSON.stringify(sel)+');a.click();return true})()'));
   let found=false;for(let i=0;i<50;i++){if(await evalv('document.querySelector("[role=dialog] #project-title")?.textContent==='+JSON.stringify(name))){found=true;break}await sleep(100)}
   assert(found,name);
   assert(await evalv('(()=>{const d=document.querySelector("[role=dialog]");return d.querySelector("[data-project-status]")?.textContent==='+JSON.stringify(status)+' && d.textContent.includes("DESARROLLO AUTOMÁTICO") && d.textContent.includes("literatura técnica") && d.textContent.includes("INFRAESTRUCTURA PRIVADA")})()'),name+' modal');
   if(isGenesis){
     assert(await evalv('(()=>{const d=document.querySelector("[role=dialog]"),a=d.querySelector("a");return d.querySelectorAll("a").length===1&&a.href==='+JSON.stringify(genesisURL)+'&&a.textContent.includes("ABRIR DEMO EDUCATIVA")&&a.rel.includes("noreferrer")&&d.textContent.includes("Verificación publicada")&&d.textContent.includes("no demuestra inteligencia general")})()'),name+' verified demo link');
   }else{
     assert(await evalv('(()=>{const d=document.querySelector("[role=dialog]");return d.textContent.includes("SIN DEMO PÚBLICA AÚN")&&d.querySelectorAll("a").length===0})()'),name+' no demo');
   }
   await sleep(2100);
   assert(await evalv('(()=>{const d=document.querySelector("[role=dialog]"),r=d.getBoundingClientRect();return Number(getComputedStyle(d).opacity)>0.9&&r.width>0&&r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1})()'),name+' layout');
   report.push({width,name,status,live:isGenesis?genesisURL:null,modal:'PASS'});
   assert(await evalv('(()=>{const b=document.querySelector("[role=dialog] button.back-btn");if(!b)return false;b.click();return true})()'));
   for(let i=0;i<50;i++){if(!await evalv('Boolean(document.querySelector("[role=dialog]"))'))break;await sleep(100)}
   assert(!await evalv('Boolean(document.querySelector("[role=dialog]"))'));
  }

  const title=await evalv('Array.from(document.querySelectorAll("h2")).some(x=>x.innerText==="MEDIOS IA")');assert(title);
  for(const [name,live] of expected){
   assert(await evalv('(()=>{let a=document.querySelector('+JSON.stringify('article[aria-label="Abrir '+name+'"]')+');if(!a)return false;a.scrollIntoView();a.click();return true})()'));
   let found=false;for(let i=0;i<50;i++){if(await evalv('document.querySelector("[role=dialog] #project-title")?.textContent==='+JSON.stringify(name))){found=true;break}await sleep(100)}
   assert(found,name);
   const href=await evalv('Array.from(document.querySelectorAll("[role=dialog] a")).find(x=>x.textContent.includes("VER EN VIVO"))?.href');
   assert.equal(href,live);report.push({width,name,href});
   assert(await evalv('(()=>{const b=document.querySelector("[role=dialog] button.back-btn");if(!b)return false;b.click();return true})()'));
   for(let i=0;i<50;i++){if(!await evalv('Boolean(document.querySelector("[role=dialog]"))'))break;await sleep(100)}
  }
 }
 console.log(JSON.stringify({status:'PASS',mode:'CPU-only Chrome headless WebGL fallback; development status, modal guard and media links, mobile/desktop',report}));
}finally{
 if(send)try{await send('Browser.close')}catch{}
 if(ws)ws.close();await new Promise(r=>server.close(r));
 if(proc&&proc.exitCode===null){await Promise.race([exit,sleep(3500)]);if(proc.exitCode===null)proc.kill()}
 await fs.rm(root,{recursive:true,force:true,maxRetries:5,retryDelay:250}).catch(()=>{});
}
