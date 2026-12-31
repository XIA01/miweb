import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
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
 console.log(JSON.stringify({status:'PASS',mode:'Chrome headless WebGL fallback; actual cards and modal links, mobile width and desktop width',report}));
}finally{
 if(send)try{await send('Browser.close')}catch{}
 if(ws)ws.close();await new Promise(r=>server.close(r));
 if(proc&&proc.exitCode===null){await Promise.race([exit,sleep(3500)]);if(proc.exitCode===null)proc.kill()}
 await fs.rm(root,{recursive:true,force:true,maxRetries:5,retryDelay:250}).catch(()=>{});
}
