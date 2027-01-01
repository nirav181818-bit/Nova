// ---- NOVA ADVANCED VOICE ---- (research.js પછી લોડ કરો)
(()=>{
const synth=window.speechSynthesis,base=answer;
let set={lang:'gu-IN',rate:1,phones:false},hist_v=[];
try{set={...set,...JSON.parse(localStorage.getItem('novaVoiceSet'))};hist_v=JSON.parse(localStorage.getItem('novaVoiceLog'))||[]}catch(e){}
const keep=()=>{try{localStorage.setItem('novaVoiceSet',JSON.stringify(set));localStorage.setItem('novaVoiceLog',JSON.stringify(hist_v.slice(-60)))}catch(e){}};
const log=(who,t)=>{hist_v.push({who,t:t.slice(0,300),at:Date.now()});hist_v=hist_v.slice(-60);keep()};
let on=false,dirty=false,gen=0,talking=false,last='',handsfree=false,awakeAt=0,lock=null;

// Agent પ્રમાણે અવાજ: [pitch, rate, voice ક્રમ]
const STYLE={gemini:[1,1,0],groq:[1.15,1.1,1],openrouter:[.85,.95,2],openai:[1.05,1,3],sambanova:[.75,1,1],requesty:[1.3,1.05,2]};
function quiet(){gen++;talking=false;synth?.cancel()}
speak=t=>{
 if(!synth)return;quiet();const my=gen;
 last=t;log('NOVA',t);dirty=true;talking=true;
 const [pitch,rate,n]=STYLE[used]||STYLE.gemini;
 const voices=synth.getVoices().filter(v=>v.lang.replace('_','-').startsWith(set.lang.slice(0,2)));
 // નાના ટુકડા: લાંબો જવાબ અધવચ્ચે કપાય નહીં
 const parts=t.slice(0,2500).match(/[^.!?।\n]{1,180}[.!?।\n]*/g)||[];
 const next=i=>{if(my!==gen)return;if(i>=parts.length){talking=false;awakeAt=Date.now();setTimeout(again,400);return}
  const u=new SpeechSynthesisUtterance(parts[i]);u.lang=set.lang;u.pitch=pitch;u.rate=rate*set.rate;if(voices.length)u.voice=voices[n%voices.length];
  u.onend=u.onerror=()=>next(i+1);synth.speak(u)};
 next(0);again();
};

const STOP=/^(stop|બસ|રોકો|ચૂપ|શાંત|रुको|बस)[.!।]*$/i;
const WAKE=/^(hey\s+|હે\s+)?(nova|નોવા|नोवा)[\s,!.]*/i;
const COMMANDS=[
 [/^(voice off|વૉઇસ બંધ|વોઇસ બંધ)/i,()=>$('stop').click()],
 [/^(repeat|ફરી બોલ)/i,()=>speak(last||'હજુ કંઈ કહ્યું નથી.')],
 [/^(slower|ધીમે બોલ)/i,()=>{set.rate=Math.max(.6,set.rate-.15);keep();speak('હવે ધીમે બોલીશ.')}],
 [/^(faster|ઝડપથી બોલ)/i,()=>{set.rate=Math.min(1.6,set.rate+.15);keep();speak('હવે ઝડપથી બોલીશ.')}],
 [/^(new chat|નવી ચેટ)/i,()=>{$('new').click();speak('નવી ચેટ શરૂ કરી.')}],
 [/^(sleep|સૂઈ જા)/i,()=>{handsfree=true;awakeAt=0;note('😴 "નોવા" બોલીને જગાડો')}]];

function handle(text){
 text=text.trim();if(!text)return;
 if(handsfree&&Date.now()-awakeAt>60000){
  if(!WAKE.test(text))return note('😴 "નોવા" બોલીને શરૂ કરો');
  text=text.replace(WAKE,'');awakeAt=Date.now();if(!text)return speak('બોલો.');
 }
 awakeAt=Date.now();text=text.replace(WAKE,'')||text;note('');log('તમે',text);
 const c=COMMANDS.find(([re])=>re.test(text));
 c?c[1]():send(text);
}
// સતત સાંભળવું + વચ્ચે રોકવું
again=()=>{
 if(!voice||muted||on||!SR)return;
 const r=new SR();rec=r;r.lang=set.lang;r.interimResults=true;dirty=talking;
 r.onresult=e=>{
  const x=e.results[e.results.length-1],t=x[0].transcript.trim();
  if(talking){if(STOP.test(t)){quiet();r.abort();return}
   if(!(set.phones&&x.isFinal))return;quiet()}
  else if(dirty&&!set.phones)return; // પોતાનો અવાજ અવગણો
  if(!x.isFinal)return note(t);
  if(busy)return note('હજુ આગળનો જવાબ બને છે…');
  r.abort();if(STOP.test(t))return note('');handle(t);
 };
 r.onerror=e=>{if(['not-allowed','service-not-allowed','audio-capture','network'].includes(e.error)){muted=true;$('mute').textContent='🔇';note('માઇક ન ચાલ્યું ('+e.error+')')}};
 r.onend=()=>{on=false;setTimeout(again,500)};
 try{r.start();on=true}catch(e){setTimeout(again,800)}
};
const awake=async()=>{try{lock=await navigator.wakeLock?.request('screen')}catch(e){}};
startVoice=()=>{
 voice=true;muted=false;document.body.classList.add('voice');$('vbar').hidden=false;$('plus').hidden=true;awakeAt=Date.now();awake();
 if(!aes)return note('✕ દબાવો, પછી ＋ → Plugins માં વૉલ્ટ ખોલો');
 if(!SR)return note('આ બ્રાઉઝરમાં વૉઇસ નથી. Chrome માં ખોલો.');
 note('સાંભળું છું…');again();
};
const end=endVoice;
endVoice=()=>{quiet();handsfree=false;lock?.release().catch(()=>{});lock=null;end()};
$('stop').onclick=endVoice;
// બોલતી વખતે સ્ક્રીન પર ટૅપ = રોકો
document.addEventListener('click',e=>{if(voice&&talking&&!e.target.closest?.('button')){quiet();setTimeout(again,300)}});

answer=async(raw,f)=>{
 let m;if(f)return base(raw,f);
 if(/^hands[ -]?free$/i.test(raw)){handsfree=true;startVoice();awake();return'હેન્ડ્સ-ફ્રી ચાલુ. "નોવા" બોલીને વાત શરૂ કરો.'}
 if(m=raw.match(/^voice lang (gu|hi|en)$/i)){set.lang=m[1].toLowerCase()+'-IN';keep();return'ભાષા બદલી: '+set.lang}
 if(m=raw.match(/^headphones (on|off)$/i)){set.phones=m[1].toLowerCase()==='on';keep();return set.phones?'હેડફોન મોડ: બોલીને વચ્ચે રોકી શકશો.':'હેડફોન મોડ બંધ.'}
 if(/^voice history$/i.test(raw))return hist_v.slice(-20).map(x=>`${new Date(x.at).toLocaleTimeString('gu-IN',{hour:'2-digit',minute:'2-digit'})} ${x.who}: ${x.t}`).join('\n')||'કોઈ ઇતિહાસ નથી.';
 if(/^clear voice history$/i.test(raw)){hist_v=[];keep();return'વૉઇસ ઇતિહાસ કાઢ્યો.'}
 return base(raw,f);
};
})();
