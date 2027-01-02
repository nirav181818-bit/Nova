// ---- NOVA SELF TEST ---- (dashboard.js પછી લોડ કરો)
// ચેટમાં લખો: selftest | selftest ai | selftest web
(()=>{
const base=answer;
// [ફીચર, કમાન્ડ, જવાબમાં શું હોવું જોઈએ]
const LOCAL=[
 ['Personal Assistant','pa help',/આસિસ્ટન્ટ/],['Daily report','report',/રિપોર્ટ/],
 ['Smart Workflow','wf list',/workflow| : /],['Task Scheduler','jobs',/job|•/],['Memory Sharing','board',/ખાલી|\[/],
 ['Advanced Tools','tools',/Advanced Tools/],['File Manager','files',/ફાઇલ/],['Internet Intelligence','web help',/Internet/],
 ['Self Improvement','self help',/Self Improvement/],['Performance','performance',/પ્રદર્શન|ડેટા/],['Task Tracking','tasks',/કામ/],
 ['Permission Engine','permissions',/🟢|🔴/],['API usage','usage',/API call/],['Security audit','audit',/Security/],['Activity log','activity',/•|ખાલી/],
 ['Long-term Memory','mem',/\[|કંઈ નથી/],['App Hub','hub',/App Hub/],['Cost Monitor','cost',/અંદાજ/],
 ['Code Sandbox','js console.log(17*24)',/408/],['Task Dependency','order A>B>C, D>C',/પગલું 3/],
 ['Agent Marketplace','agents',/🤖/],['Rollback list','snapshots',/\d\.|કોઈ નથી/],
 ['RSS feeds list','feeds',/http/],['Smart Alerts list','follows',/કંઈ નથી|\d\./],['Learning Memory','learned',/📅|હજુ/],
 ['Voice history','voice history',/ઇતિહાસ|:/]];
const AIT=[
 ['AI Brain','What is 17*24? Reply with the number only.',/408/],
 ['Agent Collaboration','team ચાની દુકાનનું નામ સૂચવો',/👥|\S{20}/],
 ['Planning Engine','plan ચા બનાવવી',/🎯/],
 ['AI Debate','debate રોજ ચાલવું સારું?',/⚖️/],
 ['Testing / Self-Healing','engineer બે સંખ્યાનો સરવાળો કરતું function',/ટેસ્ટ પાસ/],
 ['AI Code Debugger','fixcode function add(a,b){ return a+b',/```|Syntax/]];
const WEB=[
 ['Live Web Research','search AI news',/\[\d\]/,'tavily'],
 ['Fact Verification','check પૃથ્વી સૂર્યની આસપાસ ફરે છે',/VERDICT/,'tavily'],
 ['Website read','site https://example.com',/\S{20}/,'firecrawl'],
 ['RSS Collector','rss',/http/]];
const limit=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Error('90s માં જવાબ નહીં')),90000))]);
async function run(mode){
 const rows=[];let pass=0,fail=0,skip=0;
 const add=(ok,name,why)=>{ok?pass++:fail++;rows.push((ok?'✅ ':'❌ ')+name+(why?' — '+why:''))};
 const list=mode==='ai'?AIT:mode==='web'?WEB:LOCAL;
 for(const [i,[name,cmd,want,need]] of list.entries()){
  const w=document.querySelector('#chat .b.wait');if(w)w.textContent=`🧪 ${i+1}/${list.length} ${name}`;
  if(need&&(!keys[need]||!keys.cf)){skip++;rows.push(`⏭️ ${name} — ${need} + Cloudflare key નથી`);continue}
  try{const out=String(await limit(base(cmd))),ok=want.test(out)&&!/^\s*(ભૂલ|⛔|❌)/.test(out);
   add(ok,name,ok?'':out.slice(0,80))}
  catch(e){add(false,name,e.message.slice(0,80))}
 }
 if(!mode){
  add(!!$('deck')&&!!$('dbtn'),'Futuristic Dashboard');add(!!$('ofb')&&!!window.office,'Agent Office');
  add(!!(window.SpeechRecognition||window.webkitSpeechRecognition),'Voice (માઇક સપોર્ટ)');
  add(!!window.speechSynthesis,'Voice (બોલવાનો સપોર્ટ)');add(!!window.NovaHUD,'HUD');
 }
 return`🧪 પરિણામ: ✅ ${pass}  ❌ ${fail}  ⏭️ ${skip}\n\n${rows.join('\n')}`;
}
answer=async(raw,f)=>{
 const m=!f&&raw.match(/^selftest(?:\s+(ai|web))?$/i);
 return m?run(m[1]?.toLowerCase()):base(raw,f);
};
})();
