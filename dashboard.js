// ---- NOVA COMMAND DECK ---- (security.js પછી, સૌથી છેલ્લે)
(()=>{
const base=answer,rawApi=api;
const HOST={gemini:'googleapis.com',groq:'groq.com',openrouter:'openrouter.ai',sambanova:'sambanova.ai',openai:'openai.com',requesty:'requesty.ai',tavily:'tavily.com',firecrawl:'firecrawl.dev',buffer:'buffer.com',woop:'woopsocial.com',cf:''};
const node={};for(const id in HOST)node[id]={active:0,calls:0,err:0,ms:0,state:''};
let tasks=[],notes=[],unread=0,open=false,mic=null,an=null,fps=0,frames=0,fpsAt=0;
const css=document.createElement('style');css.textContent=`#deck{position:fixed;inset:0;z-index:8;background:radial-gradient(circle at 50% 20%,#0b1a36,#02040a 70%);overflow:auto;padding:10px;font:12px monospace}
#deck canvas{position:static;display:block;opacity:1;visibility:visible;width:100%;max-width:520px;margin:0 auto;height:auto}
#deck section{border:1px solid #38e8ff44;border-radius:14px;padding:8px 10px;margin:8px auto;max-width:520px;background:#060b18cc;white-space:pre-wrap}
#deck h4{color:#38e8ff;letter-spacing:2px;margin-bottom:4px}#deck input{width:100%;background:#03060f;border:1px solid #38e8ff66;border-radius:20px;color:#fff;padding:9px 14px}
#deck progress{width:100%;accent-color:#38e8ff}#dbtn{border:1px solid #38e8ff;margin-right:8px;font-size:20px}body.voice #deck{display:none}`;
document.head.append(css);
$('top').insertAdjacentHTML('afterbegin','<button class="round" id="dbtn" aria-label="Dashboard">📊</button>');
document.body.insertAdjacentHTML('beforeend',`<div id="deck" hidden><button class="pill" id="dx">✕ બંધ</button>
<canvas id="dcv" width="520" height="440"></canvas>
<section><h4>COMMAND CENTER</h4><input id="dq" placeholder="કમાન્ડ કે સવાલ લખી Enter"><div id="dquick"></div></section>
<section><h4>ACTIVE TASKS</h4><div id="dtask"></div></section>
<section><h4>API STATUS</h4><div id="dapi"></div></section>
<section><h4>PERFORMANCE</h4><div id="dperf"></div></section>
<section><h4>VOICE WAVE</h4><canvas id="dwave" width="500" height="80"></canvas><button class="pill" id="dmic">🎤 માઇક તરંગ</button></section>
<section><h4>NOTIFICATIONS</h4><div id="dnote"></div></section></div>`);

const badge=()=>$('dbtn').textContent=unread?'📊'+Math.min(unread,9):'📊';
const notify=t=>{notes.unshift(new Date().toLocaleTimeString('en-GB').slice(0,5)+' '+t);notes=notes.slice(0,20);if(!open){unread++;badge()}};
// સાચા network call પરથી live status
api=async(url,h,body)=>{
 let target=url,viaWorker=false;try{const q=new URL(url).searchParams.get('url');if(q){target=q;viaWorker=true}}catch(e){}
 const id=Object.keys(HOST).find(k=>HOST[k]&&target.includes(HOST[k]));
 const used=[id,viaWorker&&'cf'].filter(Boolean).map(k=>node[k]),t=Date.now();
 used.forEach(n=>{n.active++;n.calls++});
 try{const r=await rawApi(url,h,body);used.forEach(n=>{n.state='ok';n.ms+=Date.now()-t});return r}
 catch(e){used.forEach(n=>{n.state='bad';n.err++});if(id)notify('❌ '+id+': '+String(e.message).slice(0,60));throw e}
 finally{used.forEach(n=>n.active--)}
};
answer=async(raw,f)=>{
 if(/^dashboard$/i.test(raw)){setTimeout(()=>show(true),200);return'Dashboard ખોલું છું.'}
 const task={name:raw.split('\n')[0].slice(0,40),start:Date.now(),state:'run'};tasks.unshift(task);tasks=tasks.slice(0,8);
 try{const r=await base(raw,f);task.state='done';notify('✅ '+task.name);return r}
 catch(e){task.state='fail';notify('❌ '+task.name);throw e}
 finally{task.sec=(Date.now()-task.start)/1000}
};
addEventListener('offline',()=>notify('📡 ઇન્ટરનેટ બંધ'));addEventListener('online',()=>notify('📡 ઇન્ટરનેટ ચાલુ'));
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.textContent?.startsWith('⏰ રિમાઇન્ડર'))notify(n.textContent)}))).observe($('chat'),{childList:true});

// ---- Central Brain + Agent Communication ----
const cv=$('dcv'),g=cv.getContext('2d'),wv=$('dwave'),w=wv.getContext('2d');
const ids=Object.keys(node),pos=i=>{const a=i/ids.length*6.283-1.57;return[260+200*Math.cos(a),220+180*Math.sin(a)]};
const dot=(x,y,r,c,glow=0)=>{g.beginPath();g.arc(x,y,r,0,6.283);g.shadowBlur=glow;g.shadowColor=c;g.fillStyle=c;g.fill();g.shadowBlur=0};
function draw(t){
 g.clearRect(0,0,520,440);const s=t/1000,busyN=ids.filter(i=>node[i].active).length;
 ids.forEach((id,i)=>{const n=node[id],[x,y]=pos(i),has=!!keys[id];
  const c=n.active?'#ffc45c':!has?'#4a5270':n.state==='bad'?'#ff4d63':n.state==='ok'?'#4ff0a0':'#38e8ff';
  g.beginPath();g.moveTo(260,220);g.lineTo(x,y);g.strokeStyle=c+(n.active?'cc':'30');g.lineWidth=n.active?2:1;g.stroke();
  if(n.active)for(let k=0;k<4;k++){let p=(s*.9+k/4)%1;dot(260+(x-260)*p,220+(y-220)*p,3,'#fff1cf',8);p=1-p;dot(260+(x-260)*p+4,220+(y-220)*p,2,'#38e8ff',8)}
  dot(x,y,n.active?13+Math.sin(s*8)*2:11,c,n.active?18:6);
  g.fillStyle='#dff3ff';g.font='11px monospace';g.textAlign='center';g.fillText(id,x,y+26)});
 const R=42+Math.sin(s*(busyN?7:2))*4;dot(260,220,R,'#ffb23e',40);dot(260,220,R*.6,'#fff1cf',20);
 [58,70,84].forEach((r,k)=>{g.beginPath();g.arc(260,220,r,s*(k+1)*(k%2?-.5:.5),s*(k+1)*(k%2?-.5:.5)+4);g.strokeStyle=k%2?'#38e8ff':'#ffc45c';g.lineWidth=2;g.stroke()});
 g.fillStyle='#1a1200';g.font='700 13px monospace';g.fillText('BRAIN',260,224);
}
function wave(t){
 w.clearRect(0,0,500,80);w.beginPath();
 const data=an?new Uint8Array(an.fftSize):null;an?.getByteTimeDomainData(data);
 const talk=window.speechSynthesis?.speaking;
 for(let x=0;x<=500;x+=4){const y=data?40+(data[Math.floor(x/501*data.length)]-128)*.6:40+(talk?Math.sin(x/17+t/90)*Math.sin(x/53+t/300)*30:0);x?w.lineTo(x,y):w.moveTo(x,y)}
 w.strokeStyle='#38e8ff';w.lineWidth=2;w.stroke();
}
function agentProgress(){
 const box=[...$('chat').querySelectorAll('.m.b')].reverse().find(b=>b.textContent.startsWith('🤖'));if(!box)return null;
 const rows=box.textContent.match(/^(⏳|⚙️|✅|❌|⏭️)/gmu)||[];
 return rows.length?[rows.filter(r=>!['⏳','⚙️'].includes(r)).length,rows.length]:null;
}
function panels(){
 const now=Date.now(),p=agentProgress();
 $('dtask').textContent=tasks.map(t=>`${{run:'⚙️',done:'✅',fail:'❌'}[t.state]} ${t.name} • ${(t.sec??(now-t.start)/1000).toFixed(1)}s`).join('\n')||'કોઈ કામ નથી';
 if(p){const bar=document.createElement('progress');bar.max=p[1];bar.value=p[0];$('dtask').append(`\nAgent પ્રોગ્રેસ: ${p[0]}/${p[1]}`,bar)}
 $('dapi').textContent=ids.map(i=>{const n=node[i];return`${n.active?'🟡':!keys[i]?'⚫':n.state==='bad'?'🔴':n.state==='ok'?'🟢':'⚪'} ${i} • ${n.calls} call • ${n.err} ભૂલ`}).join('\n');
 const all=Object.values(node),calls=all.reduce((a,n)=>a+n.calls,0),err=all.reduce((a,n)=>a+n.err,0),ms=all.reduce((a,n)=>a+n.ms,0),mem=performance.memory;
 $('dperf').textContent=`FPS ${fps} • call ${calls} • ભૂલ ${err}\nસરેરાશ જવાબ ${calls>err?(ms/(calls-err)/1000).toFixed(1):'0.0'}s${mem?'\nમેમરી '+(mem.usedJSHeapSize/1048576).toFixed(0)+' MB':''}\n${navigator.onLine?'🟢 Online':'🔴 Offline'} • વૉલ્ટ ${aes?'ખુલ્લો':'લૉક'}`;
 $('dnote').textContent=notes.join('\n')||'કોઈ સૂચના નથી';
}
let last=0;
function frame(t){if(!open)return;requestAnimationFrame(frame);frames++;if(t-fpsAt>1000){fps=frames;frames=0;fpsAt=t}
 draw(t);wave(t);if(t-last>500){last=t;panels()}}
const micOff=()=>{mic?.getTracks().forEach(t=>t.stop());an?.context.close();mic=an=null;$('dmic').textContent='🎤 માઇક તરંગ'};
function show(v){open=v;$('deck').hidden=!v;if(v){unread=0;badge();panels();requestAnimationFrame(frame)}else micOff()}
$('dbtn').onclick=()=>show(true);$('dx').onclick=()=>show(false);
$('dmic').onclick=async()=>{if(mic)return micOff();
 try{mic=await navigator.mediaDevices.getUserMedia({audio:true});const c=new AudioContext();an=c.createAnalyser();an.fftSize=1024;c.createMediaStreamSource(mic).connect(an);$('dmic').textContent='⏹ માઇક બંધ'}catch(e){notify('માઇક પરવાનગી ન મળી')}};
const run=t=>{if(!t.trim())return;show(false);send(t)};
$('dq').onkeydown=e=>{if(e.key==='Enter'){run(e.target.value);e.target.value=''}};
for(const c of['health','report','performance','usage','office','files']){const b=document.createElement('button');b.className='pill';b.textContent=c;b.onclick=()=>run(c);$('dquick').append(b)}
})();
