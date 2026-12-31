// ---- NOVA : રિએક્ટર પર ટૅપ કરો અને વાત કરો (ફક્ત Gemini key) ----
(()=>{
let nova=false;
const css=document.createElement('style');
css.textContent='#reactor #core{cursor:pointer}body.voice #office{display:flex}';
document.head.append(css);

const RULES=`તું NOVA છે, યુઝરની પર્સનલ આસિસ્ટન્ટ અને મેનેજર.
ગુજરાતીમાં, ટૂંકમાં (2-3 વાક્ય), બોલી શકાય તેવો સાદો જવાબ આપ. માર્કડાઉન નહીં.
કંઈ કર્યું ન હોય તો કર્યું છે એમ ક્યારેય ન કહે.
તારી પાસે લાઇવ વેબ સર્ચ નથી, તાજી માહિતી પૂછે તો એ સ્પષ્ટ કહે.
નીચેનું કામ યુઝર માંગે તો જવાબમાં ફક્ત એક લાઇન લખ:
CMD: office
CMD: day
CMD: night`;

const base=answer;
answer=async(raw,f)=>{
  if(!nova||!voice)return base(raw,f);
  const now=new Date().toLocaleString('gu-IN');
  const talk=hist.slice(-10).join('\n');
  const out=await AI.gemini(`${RULES}\n\nસમય: ${now}\n\nઅગાઉની વાત:\n${talk}\n\nયુઝર: ${raw}`,f);
  used='gemini';
  const m=out.match(/^\s*CMD:\s*(office|day|night)\b/m);
  if(!m)return out;
  if(m[1]!=='office')sky(m[1]);
  office(true);
  return m[1]==='day'?'ઓફિસમાં દિવસ કર્યો.':m[1]==='night'?'ઓફિસમાં રાત કરી.':'એજન્ટ ઓફિસ ખોલી છે.';
};

function startNova(){
  if(voice)return;
  if(!aes){vault();say('NOVA માટે પહેલા વૉલ્ટ ખોલો, પછી ફરી રિએક્ટર પર ટૅપ કરો');return}
  if(!keys.gemini){vault();say('NOVA માટે Gemini key નાખીને સેવ કરો');return}
  if(!SR||!window.speechSynthesis){bubble('b','આ બ્રાઉઝરમાં વૉઇસ નથી. Chrome માં ખોલો.');return}
  nova=true;voice=true;muted=false;
  document.body.classList.add('voice');
  $('vbar').hidden=false;$('plus').hidden=true;$('menu').hidden=true;
  note('NOVA ચાલુ છે');
  const h=new Date().getHours();
  speak((h<12?'સુપ્રભાત':h<17?'નમસ્કાર':'શુભ સાંજ')+'! હું નોવા છું. બોલો, શું મદદ કરું?');
}
// રિએક્ટર ઉપર ચેટનું પડ છે, એટલે ટૅપ ચેટ પરથી પકડીએ
$('chat').addEventListener('click',e=>{
  if(document.body.classList.contains('chatting'))return;
  const r=$('core').getBoundingClientRect();
  if(Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.4)startNova();
});
$('stop').addEventListener('click',()=>{nova=false});
})();