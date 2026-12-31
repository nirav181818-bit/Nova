const $=i=>document.getElementById(i);
const S={gemini:'Gemini',groq:'Groq',cf:'Cloudflare Worker (URL|token)',openrouter:'OpenRouter',sambanova:'SambaNova',openai:'OpenAI',buffer:'Buffer',tavily:'Tavily',firecrawl:'Firecrawl',woop:'WoopSocial',requesty:'Requesty'};
let keys={},aes=null,salt=null,hist=[],file=null,hard=false,voice=false,muted=false,rec=null,level=0,busy=false;
const say=t=>$('msg').textContent=t;
// વૉલ્ટ
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const stored=()=>{try{return JSON.parse(localStorage.getItem('mcVault'))}catch(e){return null}};
async function unlock(){const p=$('pw').value,v=stored();if(p.length<8)return say('પાસવર્ડ 8 અક્ષરથી ટૂંકો છે');if(!crypto.subtle)return say('ફાઇલ Chrome માં અથવા https પર ખોલો');
salt=v?un(v.s):crypto.getRandomValues(new Uint8Array(16));const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:310000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
try{keys=v?JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(v.i)},key,un(v.d)))):{}}catch(e){return say('ખોટો પાસવર્ડ')}
aes=key;$('pw').value='';$('locked').hidden=true;$('unlocked').hidden=false;say('વૉલ્ટ ખુલ્યું');
$('keys').innerHTML=Object.entries(S).map(([i,n])=>`<label>${n}<input type="password" autocomplete="off" id="k_${i}"></label>`).join('');for(const i in S)$('k_'+i).value=keys[i]||''}
async function save(){for(const i in S)keys[i]=$('k_'+i).value.trim();const iv=crypto.getRandomValues(new Uint8Array(12));
const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},aes,new TextEncoder().encode(JSON.stringify(keys)));
try{localStorage.setItem('mcVault',JSON.stringify({s:b64(salt),i:b64(iv),d:b64(d)}));say('સેવ થયું')}catch(e){say('સેવ ન થયું')}}
function lock(){keys={};aes=null;$('keys').innerHTML='';$('unlocked').hidden=true;$('locked').hidden=false;say('')}
const vault=()=>{$('modal').hidden=false;if(!aes)say(stored()?'પાસવર્ડ નાખો':'નવો પાસવર્ડ બનાવો. ભૂલશો તો key પાછી નહીં મળે.')};
