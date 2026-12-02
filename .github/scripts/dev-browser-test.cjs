const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const os = require('node:os');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const root = process.cwd();
const out = path.resolve('dev-browser-results');
fs.mkdirSync(out, { recursive: true });
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const fragment = read('app-dev.html');
const gate = read('gate-dev.js');
const app = read('app-main-dev.js');
const layoutStart = gate.indexOf('function setupLayoutEditor() {');
const layoutEnd = gate.indexOf('async function loadApp()', layoutStart);
assert(layoutStart >= 0 && layoutEnd > layoutStart, 'Could not locate the dev layout editor');
const layout = gate.slice(layoutStart, layoutEnd) + '\nsetupLayoutEditor();\n';
const rendererUrl = app.match(/const AM_LYRICS_URL\s*=\s*['"]([^'"]+)['"]/)?.[1];
assert(rendererUrl, 'Could not locate pinned am-lyrics URL');
const rendererOrigin = new URL(rendererUrl).origin;
const fixtureHtml = '<!doctype html><html data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Youtify dev browser test</title><link rel="stylesheet" href="/style1-dev.css"></head><body>' +
  fragment + '<script src="/app-main-dev.js"></script><script src="/__test-layout.js"></script></body></html>';
// A silent local WAV gives the real media element a real advancing playback clock.
const samples = 8000 * 150;
const wav = Buffer.alloc(44 + samples * 2);
wav.write('RIFF',0); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
wav.writeUInt32LE(8000,24); wav.writeUInt32LE(16000,28); wav.writeUInt16LE(2,32); wav.writeUInt16LE(16,34);
wav.write('data',36); wav.writeUInt32LE(samples*2,40);
const art = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#6b246c"/><stop offset="1" stop-color="#1397a3"/></linearGradient></defs><rect width="512" height="512" fill="url(#a)"/><circle cx="340" cy="170" r="110" fill="#edc18d"/><path d="M0 450L250 140 512 450" fill="#242a4d"/></svg>';
const mime = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.wasm':'application/wasm'};
const server = http.createServer((req,res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = decodeURIComponent(url.pathname);
  const send = (type,body) => { res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'}); res.end(body); };
  if (p === '/' || p === '/index.html') return send('text/html',fixtureHtml);
  if (p === '/__test-layout.js') return send('text/javascript',layout);
  if (p === '/__fixture.wav') return send('audio/wav',wav);
  if (p === '/__fixture.svg') return send('image/svg+xml',art);
  const file=path.resolve(root,'.'+p);
  if (!file.startsWith(root+path.sep) || !(p==='/style1-dev.css'||p==='/app-main-dev.js'||p.startsWith('/vendor/'))) {res.writeHead(404);return res.end();}
  if (!fs.existsSync(file)||!fs.statSync(file).isFile()) {res.writeHead(404);return res.end();}
  send(mime[path.extname(file)]||'application/octet-stream',fs.readFileSync(file));
});

const rows = Array.from({length:64},(_,i)=>{
  const start=i*2000;
  const words=['The ','little ','lights ','move ','through ','the ','evening ','sky'];
  return {timestamp:start,endtime:start+1800,isWordSynced:true,text:words.map((text,k)=>({text,timestamp:start+k*220,endtime:start+(k+1)*220}))};
});
const fixture={source:'saved-amlyrics',duration:150,amData:{version:1,lines:rows,unsynced:false,source:'Local test fixture'},lyrics:rows,parsedLines:rows.map((r,i)=>({text:r.text.map(w=>w.text).join(''),startMs:r.timestamp,durMs:r.endtime-r.timestamp,index:i}))};
const viewport={width:1366,height:768};
const rect=(x,y,w,h,z,hidden=false)=>({x,y,w,h,z,hidden});
const layoutFor = large => ({
  art:rect(.03,.04,.27,.30,1),info:rect(.03,.36,.27,.08,2),
  controls:rect(.03,.46,.27,.11,3),tools:rect(.03,.59,.27,.07,4),
  nav:rect(.24,.91,.52,.08,6),
  mini:large?rect(.33,.04,.63,.83,5):rect(.03,.68,.27,.19,5),
  content:rect(.33,.04,.63,.83,0,large)
});
const results=[];
const globalErrors=[];
const sleep = ms => new Promise(r=>setTimeout(r,ms));
async function run(browser,origin,name,large,full=false,webgl=true) {
  const context=await browser.newContext({viewport,deviceScaleFactor:1});
  // Test isolation: no live Firebase/chat/API/lyrics-provider calls.
  await context.route('**/*',route=>{
    const req=route.request(), u=new URL(req.url());
    if(u.origin===origin || ['data:','blob:'].includes(u.protocol)) return route.continue();
    if(req.method()==='GET' && req.resourceType()==='script' &&
       [rendererOrigin,'https://cdn.jsdelivr.net','https://esm.sh','https://unpkg.com','https://cdnjs.cloudflare.com'].includes(u.origin)) return route.continue();
    return route.abort('blockedbyclient');
  });
  await context.addInitScript(({layout,webgl})=>{
    localStorage.setItem('youtify.dev.pieces.v2',JSON.stringify(layout));
    localStorage.setItem('youtify_fullscreen_background_motion',webgl?'on':'off');
    localStorage.setItem('youtify_performance_mode','off');
    localStorage.setItem('youtifiy_lyrics_focus','0');
    // Empty configuration: no account or credentials are used.
    window.YOUTIFY_CHAT_CONFIG={};
    window.YOUTIFY_CHAT_ROOT='dev-browser-test';
  },{layout:layoutFor(large),webgl});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error' && !/ERR_BLOCKED_BY_CLIENT|Failed to load resource/.test(m.text())) errors.push(m.text().slice(0,500)); });
  let session;
  let traceStarted=false;
  const result={scenario:name,status:'failed',errors};
  try {
    await page.goto(origin,{waitUntil:'domcontentloaded',timeout:45000});
    await page.waitForFunction(()=>typeof lyricsManager!=='undefined' && lyricsManager && document.getElementById('app')?.hasAttribute('data-free-layout'),{},{timeout:30000});
    if(large) await page.waitForFunction(()=>document.getElementById('playerEmbedLyricsContent')?.hasAttribute('data-dev-big-lyrics'),{},{timeout:15000});
    await page.evaluate(async ({fixture,full,origin})=>{
      // The first-visit changelog otherwise intercepts wheel input and Settings.
      localStorage.setItem('lastChangelogVersion', version);
      ChangelogManager.close();
      await lyricsManager.dbReady;
      const track={uid:'dev-browser-test',title:'Synthetic playback',artist:'Local fixture',album:'Browser test',duration:150};
      queue=[track];tracks=[track];currentTrackIndex=0;
      const key=lyricsManager.getLyricsTrackId(track);
      lyricsManager.cache.set(key,fixture);
      lyricsManager.isOpen=true;
      document.getElementById('playerTitle').textContent=track.title;
      document.getElementById('playerArtist').textContent=track.artist;
      const cover=document.getElementById('playerImg');cover.src=origin+'/__fixture.svg';cover.style.display='';
      audio.src=origin+'/__fixture.wav';
      audio.muted=true;
      if(full) FullLyricsPlayer.open();
      await lyricsManager.renderCachedLyrics(fixture,track);
      await audio.play();
    },{fixture,full,origin});
    await page.waitForFunction(({full})=>{
      const id=full?'fullLyricsContent':'playerEmbedLyricsContent';
      const el=lyricsManager?.amEl;
      return el?.parentElement?.id===id && el.shadowRoot?.querySelectorAll('.lyrics-line').length>10 && !el.isLoading;
    },{full},{timeout:30000});
    await page.waitForTimeout(1500);
    session=await context.newCDPSession(page);
    await session.send('Performance.enable');
    const before=Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
    // Browser trace includes compositor/layout/JS work (not just screenshots).
    await session.send('Tracing.start',{categories:'devtools.timeline,disabled-by-default-devtools.timeline,blink.user_timing,cc,gpu',transferMode:'ReturnAsStream'});
    const tracingComplete=new Promise(resolve=>session.once('Tracing.tracingComplete',resolve));
    const sample=await page.evaluate(async ()=>{
      const frameTimes=[],longTasks=[];
      let observer;
      try {observer=new PerformanceObserver(list=>{for(const e of list.getEntries())longTasks.push(e.duration)});observer.observe({entryTypes:['longtask']});}catch{}
      const start=performance.now();
      let last=start;
      await new Promise(resolve=>{
        const frame=now=>{frameTimes.push(now-last);last=now;if(now-start>=6000)resolve();else requestAnimationFrame(frame);};
        requestAnimationFrame(frame);
      });
      observer?.disconnect();
      const sorted=[...frameTimes].sort((a,b)=>a-b),sum=frameTimes.reduce((a,b)=>a+b,0);
      const el=lyricsManager.amEl,host=el?.parentElement;
      return {elapsedMs:sum,frames:frameTimes.length,fps:frameTimes.length*1000/sum,p95FrameMs:sorted[Math.floor(sorted.length*.95)]||0,slowFrames:frameTimes.filter(ms=>ms>33.4).length,longTasks:longTasks.length,longTaskMs:longTasks.reduce((a,b)=>a+b,0),rendererHost:host?.id,rendererVersion:customElements.get('am-lyrics')?.version||'pinned CDN',lineCount:el?.shadowRoot?.querySelectorAll('.lyrics-line').length,playbackSeconds:audio.currentTime,backgroundReady:document.getElementById('bigLyricsLayoutCanvas')?.hasAttribute('data-ready'),layout:host?.getBoundingClientRect().toJSON()};
    });
    const after=Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
    await session.send('Tracing.end');
    const {stream}=await tracingComplete;
    if(stream){
      const parts=[];let eof=false;
      while(!eof){const chunk=await session.send('IO.read',{handle:stream});parts.push(Buffer.from(chunk.data,chunk.base64Encoded?'base64':'utf8'));eof=chunk.eof;}
      await session.send('IO.close',{handle:stream});
      fs.writeFileSync(path.join(out,name+'-chrome-trace.json'),Buffer.concat(parts));
    }
    const delta={};for(const key of ['TaskDuration','ScriptDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'])delta[key]=(after[key]||0)-(before[key]||0);
    result.sample=sample;result.metrics=delta;
    if(!full && large){
      // Capture interaction snapshots only after the timed frame sample.
      await context.tracing.start({screenshots:true,snapshots:true,sources:false});
      traceStarted=true;
      const scroll=await page.evaluate(()=>{const el=lyricsManager.amEl,c=el.shadowRoot.querySelector('.lyrics-container');return {top:c.scrollTop,max:c.scrollHeight-c.clientHeight};});
      const box=await page.locator('#playerEmbedLyricsContent').boundingBox();
      assert(box&&scroll.max>0,'Large lyrics are not scrollable');
      await page.mouse.move(box.x+box.width*.6,box.y+box.height*.6);
      await page.mouse.wheel(0,420);
      await page.locator('#miniBigLyricsResume').waitFor({state:'visible',timeout:5000});
      await page.waitForTimeout(800);
      const first=await page.evaluate(()=>lyricsManager.amEl.shadowRoot.querySelector('.lyrics-container').scrollTop);
      await page.waitForTimeout(7000);
      const second=await page.evaluate(()=>lyricsManager.amEl.shadowRoot.querySelector('.lyrics-container').scrollTop);
      result.manualScroll={before:scroll.top,afterWheel:first,afterSevenSeconds:second,moved:Math.abs(first-scroll.top)>5,stayed:Math.abs(second-first)<10};
      const settings=page.locator('#miniBigLyricsSettings');
      await settings.click({timeout:5000});
      result.settingsOpened=await page.locator('#fullLyricsSettingsDialog').evaluate(el=>el.open);
      await page.locator('#fullLyricsSettingsClose').click();
      await page.locator('#miniBigLyricsResume').click({timeout:5000});
      await page.waitForTimeout(800);
      assert(await page.evaluate(()=>lyricsManager.amEl.autoScroll && !document.getElementById('playerEmbedLyricsContent').dataset.followAfter), 'Resume did not restore automatic follow');
      result.resumeScrollTop=await page.evaluate(()=>lyricsManager.amEl.shadowRoot.querySelector('.lyrics-container').scrollTop);
    }
    result.status='passed';
    if(result.manualScroll&&(!result.manualScroll.moved||!result.manualScroll.stayed||!result.settingsOpened))result.status='failed';
  } catch(e){result.failure=String(e.stack||e).slice(0,3500);}
  finally{
    try{await page.screenshot({path:path.join(out,name+'.png'),timeout:10000});}catch(e){result.screenshotError=e.message;}
    if(traceStarted)try{await context.tracing.stop({path:path.join(out,name+'-playwright.zip')});}catch{}
    await context.close();
    results.push(result);
    console.log(JSON.stringify(result,null,2));
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({rendererUrl,viewport,runner:{platform:process.platform,cpu:os.cpus()[0]?.model,cores:os.cpus().length},results},null,2));
  }
}
(async()=>{
  let browser;
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const origin='http://127.0.0.1:'+server.address().port;
    browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required','--enable-unsafe-swiftshader']});
    await run(browser,origin,'normal-mini',false);
    await run(browser,origin,'large-mini',true);
    await run(browser,origin,'large-mini-static-background',true,false,false);
    await run(browser,origin,'fullscreen-big-lyrics',true,true);
  }catch(e){globalErrors.push(String(e.stack||e));console.error(e);}
  finally{
    await browser?.close();
    server.close();
    const lines=['# Youtify DEV browser benchmark','','Synthetic playback; no account or live database. Headless Chromium may use software WebGL; this is not a measurement of the user device.','','| Scenario | Result | FPS | p95 frame | Long tasks | JS time | Background ready |','|---|---|---:|---:|---:|---:|---|'];
    for(const r of results){const s=r.sample;lines.push('| '+r.scenario+' | '+r.status+' | '+(s?s.fps.toFixed(1):'—')+' | '+(s?s.p95FrameMs.toFixed(1)+' ms':'—')+' | '+(s?.longTasks??'—')+' | '+(r.metrics?(r.metrics.ScriptDuration*1000).toFixed(0)+' ms':'—')+' | '+(s?.backgroundReady??'—')+' |');}
    for(const r of results){if(r.failure)lines.push('', '**'+r.scenario+':** '+r.failure.split('\n')[0]);if(r.manualScroll)lines.push('',r.scenario+' manual scrolling: moved='+r.manualScroll.moved+', stayed='+r.manualScroll.stayed+', settings='+r.settingsOpened);}
    lines.push(...globalErrors.map(e=>'\n'+e.split('\n')[0]));
    const markdown=lines.join('\n')+'\n';
    fs.writeFileSync(path.join(out,'summary.md'),markdown);
    if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,markdown);
    if(globalErrors.length||results.length!==4||results.some(r=>r.status!=='passed'))process.exitCode=1;
  }
})();
