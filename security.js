// ---- NOVA SECURITY ---- (સૌથી છેલ્લે લોડ કરો)
(()=>{
const base=answer,rawApi=api,rawLock=lock;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let perm=load('novaPerm',{}),limits=load('novaLimit',{}),usage=load('novaUsage',{}),logs=load('novaLog',[]),guard=load('novaGuard',{n:0,until:0});
// Activity Log (ખાનગી લખાણ નહીં, ફક્ત ક્રિયા)
const log=what=>{logs.push({t:Date.now(),what});logs=logs.slice(-200);put('novaLog',logs)};

// ---- પરવાનગી અને API વપરાશ: બધા network call અહીંથી જાય છે ----
const SERVICES={gemini:'googleapis.com',groq:'api.groq.com',openrouter:'openrouter.ai',sambanova:'sambanova.ai',openai:'api.openai.com',requesty:'requesty.ai',tavily:'tavily.com',firecrawl:'firecrawl.dev',buffer:'buffer.com',woop:'woopsocial.com'};
const ACTIONS={agent:/^(agent|એજન્ટ|agents)\s/i,build:/^(code|website|app)\s/i,media:/^(image|video|ppt)\s/i,files:/^(files$|data\b|kb\b)/i,memory:/^(remember|યાદ રાખ|memory|forget)/i,automation:/^(run|flow)\s/i,web:/^(search|શોધ|news|સમાચાર|research|check|youtube|site|sites|read|verify)\s/i};
const day=()=>new Date().toDateString();
api=async(url,h,body)=>{
 let target=url;try{target=new URL(url).searchParams.get('url')||url}catch(e){}
 const host=new URL(target).hostname;
 const id=Object.keys(SERVICES).find(k=>host===SERVICES[k]||host.endsWith('.'+SERVICES[k]));
 if(id){
  if(perm[id]==='deny'){log('રોક્યું: '+id);throw Error(id+' ની પરવાનગી બંધ છે')}
  if(body){if(usage.day!==day())usage={day:day(),n:{}};
   if(limits[id]!=null&&(usage.n[id]||0)>=limits[id])throw Error(id+' ની આજની limit પૂરી');
   usage.n[id]=(usage.n[id]||0)+1;put('novaUsage',usage)}
 }
 return rawApi(url,h,body);
};

// ---- પાસવર્ડ ચકાસણી અને Login Security ----
async function check(p){
 const v=stored();if(!v)return p.length>=8;
 try{const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:un(v.s),iterations:310000,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt']);
  await crypto.subtle.decrypt({name:'AES-GCM',iv:un(v.i)},k,un(v.d));return true}catch(e){return false}
}
function askPassword(title,cancel){
 return new Promise(res=>{
  const w=document.createElement('div');w.id=cancel?'confirmpw':'gate';w.style.cssText='position:fixed;inset:0;z-index:50;background:#000;display:grid;place-items:center;padding:16px';
  w.innerHTML='<div class="sheet"><h3></h3><p></p><input type="password" placeholder="પાસવર્ડ (8+ અક્ષર)" autocomplete="current-password"><button class="pill">ખોલો</button></div>';
  const [h,msg,input,ok]=w.querySelectorAll('h3,p,input,button');h.textContent=title;
  const done=v=>{w.remove();res(v)};
  if(cancel){const x=document.createElement('button');x.className='pill';x.textContent='રદ';x.onclick=()=>done(null);ok.after(x)}
  const go=async()=>{
   const wait=Math.ceil((guard.until-Date.now())/1000);if(wait>0)return msg.textContent=`${wait} સેકન્ડ રાહ જુઓ`;
   ok.disabled=true;const p=input.value,good=p.length>=8&&await check(p);ok.disabled=false;
   if(good){guard={n:0,until:0};put('novaGuard',guard);return done(p)}
   guard.n++;if(guard.n>=3)guard.until=Date.now()+Math.min(30000*2**(guard.n-3),900000);
   put('novaGuard',guard);log('ખોટો પાસવર્ડ');input.value='';msg.textContent='ખોટો કે ટૂંકો પાસવર્ડ';
  };
  ok.onclick=go;input.onkeydown=e=>e.key==='Enter'&&go();
  document.body.append(w);input.focus();
 });
}
async function gate(){
 if(document.getElementById('gate'))return;
 const p=await askPassword(stored()?'🔒 NOVA લૉક છે':'🔐 નવો પાસવર્ડ બનાવો (ભૂલશો તો key પાછી નહીં મળે)');
 $('pw').value=p;await unlock();$('modal').hidden=true;log('લૉગિન');
}
lock=()=>{if(voice)endVoice();rawLock();$('modal').hidden=true;log('લૉક');gate()};
$('lock').onclick=lock;
// 2 મિનિટથી વધુ બીજી ઍપમાં રહો તો લૉક
let away=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(aes&&away&&Date.now()-away>120000)lock()});

// ---- Sensitive Action Confirmation ----
const SENSITIVE=/^(forget|deltodo|delnote|delremind|kb del|delflow|clear rules|clear voice history|reset stats|run)\b/i;
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b?.textContent==='🗑'&&!confirm('ફાઇલ કાયમ માટે કાઢવી છે?')){e.stopImmediatePropagation();e.preventDefault()}},true);

const HELP=`Security:
lock / activity / usage
permissions
deny નામ / allow નામ
limit service 100 / limit service off`;
const SEC=/^(lock|activity|usage|permissions|security help|(deny|allow|limit)\s.*)$/i;
let depth=0;
async function security(raw){
 let m;
 if(/^security help$/i.test(raw))return HELP;
 if(/^lock$/i.test(raw)){setTimeout(lock,300);return'લૉક કરું છું.'}
 if(/^activity$/i.test(raw))return logs.slice(-25).reverse().map(l=>new Date(l.t).toLocaleString('gu-IN')+' • '+l.what).join('\n')||'ખાલી.';
 if(/^usage$/i.test(raw))return'આજના API call:\n'+Object.keys(SERVICES).map(k=>`${k}: ${usage.day===day()?usage.n[k]||0:0}${limits[k]!=null?' / '+limits[k]:''}`).join('\n');
 if(/^permissions$/i.test(raw))return[...Object.keys(SERVICES),...Object.keys(ACTIONS)].map(k=>(perm[k]==='deny'?'🔴 ':'🟢 ')+k).join('\n');
 const known=k=>Object.hasOwn(SERVICES,k)||Object.hasOwn(ACTIONS,k);
 if(m=raw.match(/^(deny|allow)\s+(\w+)$/i)){const [,act,name]=m.map(x=>x.toLowerCase());if(!known(name))return'આ નામ નથી. permissions લખો.';
  if(act==='allow'&&!await askPassword('પરવાનગી આપવા પાસવર્ડ નાખો',true))return'રદ કર્યું.';
  perm[name]=act;put('novaPerm',perm);log(act+' '+name);return(act==='deny'?'🔴 બંધ: ':'🟢 ચાલુ: ')+name}
 if(m=raw.match(/^limit\s+(\w+)\s+(\d+|off)$/i)){const name=m[1].toLowerCase();if(!Object.hasOwn(SERVICES,name))return'આ service નથી.';
  const next=m[2].toLowerCase()==='off'?null:+m[2];
  if((next===null||next>(limits[name]??Infinity))&&!await askPassword('limit વધારવા પાસવર્ડ નાખો',true))return'રદ કર્યું.';
  if(next===null)delete limits[name];else limits[name]=next;put('novaLimit',limits);log('limit '+name+' '+m[2]);return'સેવ થયું.'}
 return HELP;
}
answer=async(raw,f)=>{
 if(!f&&SEC.test(raw)){if(depth)return'⛔ Security કમાન્ડ automation માંથી ન ચાલે.';return security(raw)}
 const blocked=Object.keys(ACTIONS).find(k=>perm[k]==='deny'&&ACTIONS[k].test(raw));
 if(blocked){log('રોક્યું: '+blocked);return`⛔ "${blocked}" ની પરવાનગી બંધ છે.`}
 if(!f&&SENSITIVE.test(raw)&&!confirm('આ કામ કરવું છે?\n'+raw.slice(0,100))){log('રદ: '+raw.split(' ')[0]);return'રદ કર્યું.'}
 log('કમાન્ડ: '+(Object.keys(ACTIONS).find(k=>ACTIONS[k].test(raw))||(SENSITIVE.test(raw)?raw.split(' ')[0]:'ચેટ')));
 depth++;try{return await base(raw,f)}finally{depth--}
};
gate();
})();
