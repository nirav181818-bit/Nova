// KEYS 3/4 : કાર્ડ અને લાઇવ સ્થિતિ
(()=>{
const el=(tag,text,on)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(on)e.onclick=on;return e};
const input=id=>document.getElementById('k_'+id);
KP.paint=()=>{
  const all=[...document.querySelectorAll('.kc')];if(!all.length)return;
  const saved=all.filter(c=>input(c.dataset.id).value.trim()),ok=all.filter(c=>c.dataset.s==='ok');
  document.getElementById('kpsum').textContent='જોડાયેલ '+ok.length+' / નાખેલી '+saved.length;
  document.querySelector('#kpmeter i').style.width=(saved.length?Math.min(100,100*ok.length/saved.length):0)+'%';
  all.forEach(c=>c.hidden=KP.only&&c.dataset.s!=='ok');
};
const set=(card,s,msg)=>{card.dataset.s=s;card.querySelector('.ks').textContent=msg;KP.paint()};
KP.run=async id=>{
  const card=document.querySelector('.kc[data-id="'+id+'"]');if(!card)return;
  const key=input(id).value.trim();
  if(!key)return set(card,'','key નાખી નથી');
  set(card,'','⏳ ચકાસે છે…');
  const r=await KP.test(id,key);
  if(!card.isConnected||input(id).value.trim()!==key)return;
  set(card,r.s,r.msg);
  // કોઈ proxy service ચાલે તો Worker પણ સાચો છે
  if(r.s==='ok'&&['tavily','firecrawl','buffer','woop'].includes(id)){
    const cf=document.querySelector('.kc[data-id="cf"]');set(cf,'ok','✅ Worker ચાલુ છે ('+S[id]+' થી ચકાસ્યું)');
  }
};
KP.build=()=>{
  const box=document.getElementById('keys');
  if(box.querySelector('.kc'))return;
  box.querySelectorAll('input[id^="k_"]').forEach(inp=>{
    const id=inp.id.slice(2),card=el('div'),row=el('div');
    card.className='kc';card.dataset.id=id;card.dataset.s='';row.className='kb';
    const label=inp.parentElement,status=el('div',inp.value?'ટેસ્ટ બાકી':'key નાખી નથી');status.className='ks';
    inp.oninput=()=>set(card,'','બદલ્યું: ટેસ્ટ કરો, પછી સેવ કરો');
    const link=el('a','🔗 key મેળવો');link.href=KP.links[id];link.target='_blank';link.rel='noopener';
    row.append(el('button','⚡ ટેસ્ટ',()=>KP.run(id)),
      el('button','👁 જુઓ',()=>inp.type=inp.type==='password'?'text':'password'),
      el('button','📋 પેસ્ટ',async()=>{try{inp.value=(await navigator.clipboard.readText()).trim();inp.oninput()}catch(e){say('લાંબું દબાવીને પેસ્ટ કરો')}}),
      el('button','🗑 કાઢો',()=>{if(confirm(S[id]+' ની key કાઢવી?')){inp.value='';set(card,'','કાઢી: કાયમી કરવા સેવ દબાવો')}}),
      link);
    card.append(el('b',S[id]),inp,status,row);label.replaceWith(card);
  });
};
})();
// KEYS 4/4 : બધા ટેસ્ટ, ફિલ્ટર, બેકઅપ
(()=>{
const panel=document.getElementById('unlocked');
if(document.getElementById('kpbar'))return;
const bar=document.createElement('div');bar.id='kpbar';
bar.innerHTML='<b id="kpsum"></b><div id="kpmeter"><i></i></div><button id="kpall">⚡ બધા ટેસ્ટ</button><button id="kponly">ફક્ત જોડાયેલ બતાવો</button><button id="kpout">⬇ બેકઅપ</button><button id="kpin">⬆ પાછું લાવો</button><input type="file" id="kpfile" accept=".json" hidden>';
panel.prepend(bar);
const $id=i=>document.getElementById(i);
KP.all=async()=>{
  // Cloudflare વાળી service પણ એકસાથે ચાલે
  const ids=[...document.querySelectorAll('.kc')].map(c=>c.dataset.id).filter(i=>i!=='cf'&&$id('k_'+i).value.trim());
  await Promise.all(ids.map(KP.run));
  if($id('k_cf')?.value&&document.querySelector('.kc[data-id="cf"]')?.dataset.s!=='ok')KP.run('cf');
};
$id('kpall').onclick=KP.all;
$id('kponly').onclick=()=>{KP.only=!KP.only;$id('kponly').textContent=KP.only?'બધા બતાવો':'ફક્ત જોડાયેલ બતાવો';KP.paint()};
$id('kpout').onclick=()=>{
  const data=localStorage.getItem('mcVault');if(!data)return say('પહેલા સેવ કરો');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
  a.download='vault-backup.json';a.click();say('બેકઅપ ડાઉનલોડ થયું (પાસવર્ડથી લૉક છે)');
};
$id('kpin').onclick=()=>$id('kpfile').click();
$id('kpfile').onchange=async e=>{
  try{
    const text=await e.target.files[0].text(),v=JSON.parse(text);
    if(!v.s||!v.i||!v.d)throw 0;
    if(!confirm('હાલની key ની જગ્યાએ બેકઅપ મૂકવું?'))return;
    localStorage.setItem('mcVault',text);lock();say('બેકઅપ આવ્યું. તેનો પાસવર્ડ નાખો.');
  }catch(err){say('આ બેકઅપ ફાઇલ સાચી નથી')}
  e.target.value='';
};
// વૉલ્ટ ખૂલે એટલે કાર્ડ બનાવો અને જાતે ટેસ્ટ કરો
new MutationObserver(()=>{
  if(panel.hidden||document.querySelector('.kc'))return;
  KP.build();KP.paint();KP.all();
}).observe(panel,{attributes:true,childList:true,subtree:true});
})();
