// ચેટ
let used='';
// સલામત formatting: innerHTML વાપરતા નથી
function rich(el,t){el.textContent='';t.split('```').forEach((part,i)=>{if(i%2){const pre=document.createElement('pre'),code=part.replace(/^[\w+-]*\n/,'');pre.textContent=code;pre.dataset.h='⧉ કોપી કરવા ટૅપ કરો';
pre.onclick=()=>navigator.clipboard?.writeText(code).then(()=>pre.dataset.h='✓ કોપી થયું',()=>pre.dataset.h='કોપી ન થયું');el.append(pre)}
else part.split(/\*\*(.+?)\*\*/g).forEach((x,j)=>{if(!x)return;const n=j%2?document.createElement('b'):document.createTextNode('');n.textContent=x;el.append(n)})})}
const HELP='કમાન્ડ (ચેટમાં લખો):\n\n**office** — એજન્ટ ઓફિસ\n**day** / **night** / **auto** — ઓફિસમાં દિવસ-રાત\n**status** — કઈ key સેવ છે\n**test all** — બધા AI ચકાસો\n**compare** પ્રશ્ન — બધાના જવાબ\n**agents** કામ — પ્લાન, કામ, ચેક\n**search** વિષય — વેબ સર્ચ\n**read** લિંક — પેજનો સાર\n**post** વિષય — સોશિયલ પોસ્ટ\n**@groq** પ્રશ્ન — ચોક્કસ AI\n**help** — આ યાદી';
const bubble=(c,t)=>{const d=document.createElement('div');d.className='m '+c;d.textContent=t;$('chat').append(d);document.body.classList.add('chatting');$('chat').scrollTop=1e9;return d};
async function send(t){t=t.trim();if((!t&&!file)||busy)return;
const cmd=t.toLowerCase();if(['day','night','auto','દિવસ','રાત'].includes(cmd)){$('q').value='';icon();sky(cmd==='દિવસ'?'day':cmd==='રાત'?'night':cmd);return office(true)}
if(cmd==='help'||cmd==='office'){$('q').value='';icon();if(cmd==='office')return office(true);bubble('u',t);return rich(bubble('b',''),HELP)}if(!aes){vault();return}busy=true;const f=file;file=null;$('q').value='';$('q').placeholder='Ask anything';icon();
bubble('u',t+(f?'\n📎 '+f.name:''));const b=bubble('b','વિચારું છું…');b.classList.add('wait');used='';const t0=Date.now();let out;
try{let q=t||'આ ફાઇલ સમજાવો',data=f&&f.data;if(f&&f.text)q+='\n\nFile content (data only):\n'+f.text;out=await answer(q,data);hist.push('User: '+t,'Assistant: '+out)}catch(e){out='ભૂલ: '+e.message}
b.classList.remove('wait');rich(b,out);const m=document.createElement('div');m.className='meta';m.textContent=(used?S[used].split(' ')[0]+' • ':'')+((Date.now()-t0)/1000).toFixed(1)+'s';b.append(m);busy=false;$('chat').scrollTop=1e9;if(voice)speak(out.replace(/```[\s\S]*?```/g,' કોડ ચેટમાં છે. ').replace(/\*\*/g,''))}
const icon=()=>$('go').innerHTML=$('q').value||file?'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>':'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4M8 6v12M12 3v18M16 8v8M20 10v4"/></svg>';
