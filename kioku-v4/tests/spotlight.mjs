import {createRequire} from 'node:module';
import {existsSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {journeys} from './journeys.mjs';
import {contrast} from './contrast.mjs';
const pw=createRequire(import.meta.url)(process.argv[2]);
for(const [engine,width] of [['chromium',1360],['webkit',390]]){
 const b=await pw[engine].launch();
 try {
 const ctx=await b.newContext({baseURL:'http://localhost',viewport:{width,height:850},deviceScaleFactor:.5,
 permissions:engine==='chromium'?['clipboard-read','clipboard-write']:[]});
 await ctx.route('**/*',route=>{
  const url=new URL(route.request().url());
  const path='dist'+url.pathname;
  return url.hostname==='localhost' && existsSync(path)?route.fulfill({path}):route.abort();
 });
 if(engine==='chromium'){
  const live=await ctx.newPage();
  await live.goto('/index.html');
  await live.waitForSelector('[data-dragon-state="animated"]',{timeout:45000});
  await live.evaluate(()=>document.querySelector('[data-dragon-motion-toggle]').click());
  await live.waitForSelector('[data-dragon-state="paused"]');
  await live.screenshot({path:'/tmp/kioku-guardian.jpg'});
  for(const mode of ['coral','water']){
   await live.click('[data-realm-select="'+mode+'"]');
   await live.waitForSelector('[data-realm-mode="'+mode+'"]');
  }
  console.log('Round-35 WebGL, pause, coral and water PASS');
  await live.close();
 }
 await ctx.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/i.test(type)?null:get.call(this,type,...args)};
 });
 const p=await ctx.newPage();
 p.setDefaultTimeout(5000);
 p.on('pageerror',e=>console.log('ERROR',e.message));
 const errors=new Set();
 for(const [name,run] of Object.entries(journeys(false))){
  await p.goto('/'+name+'.html');
  if(name==='index'){
   assert.equal(await p.getAttribute('html','data-theme'),'dark');
   for(const target of ['Ai Hoshino','Katsuki Bakugo','Luffy, Gear 5']){
    await p.click('.switch button:last-child');
    assert.equal(await p.innerText('.show article:visible h2'),target);
   }
   await p.screenshot({path:'/tmp/featured'+width+'.jpg'});
   await p.click('.show article:visible .go');
   assert(p.url().endsWith('piece-luffy-gear-5.html'));
   await p.click('[data-v2i-theme-toggle]');
   await p.reload();
   assert.equal(await p.getAttribute('html','data-theme'),'light');
   await p.click('[data-v2i-theme-toggle]');
   await p.goto('/index.html');
  }
  try{await run(p,false);console.log(engine,name,'PASS')}catch(e){console.log(name,e.message.slice(0,250));process.exitCode=1}
 }
 for(const name of readdirSync('dist').filter(f=>f.endsWith('.html'))){
  await p.goto('/'+name);
  if(['pieces.html','piece-luffy-gear-5.html','series.html','index.html'].includes(name))await p.screenshot({path:'/tmp/'+name+width+'.jpg'});
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.add(name+' overflow');
  for(const error of (await p.evaluate(contrast)).failures)errors.add(error);
 }
 console.log(engine,errors.size,[...errors].slice(0,12));
 if(errors.size)process.exitCode=1;
 } finally {await b.close()}
}
