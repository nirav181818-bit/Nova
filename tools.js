// ---- NOVA ADVANCED TOOLS ---- (assistant.js પછી લોડ કરો)
(()=>{
const base=answer;
const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;e.className=tag==='button'?'pill':'';parent&&parent.append(e);return e};
const card=title=>{const b=bubble('b',title+'\n');return b};
const load=src=>new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error('લાઇબ્રેરી લોડ ન થઈ, ઇન્ટરનેટ તપાસો'))};document.head.append(s)});
const json=t=>{try{return JSON.parse(t.match(/\{[\s\S]*\}/)[0])}catch(e){throw Error('AI નો જવાબ વાંચી ન શકાયો, ફરી પ્રયાસ કરો')}};

// ---- File Manager (IndexedDB) ----
let dbp;
const db=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open('novaFiles',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const tx=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const q=fn(d.transaction('f',mode).objectStore('f'));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})};
function download(name,blob,box){const a=el('a','⬇ ડાઉનલોડ '+name,box);a.className='pill';a.href=URL.createObjectURL(blob);a.download=name}
// ઍપનો કોડ sandbox માં ચાલે છે, એટલે તે તમારી key વાંચી શકતો નથી
function preview(html,box){el('button','▶ પ્રિવ્યૂ',box).onclick=()=>{const w=el('div','',document.body);w.style.cssText='position:fixed;inset:0;z-index:20;background:#fff;display:flex;flex-direction:column';
 el('button','✕ બંધ કરો',w).onclick=()=>w.remove();const i=el('iframe','',w);i.setAttribute('sandbox','allow-scripts');i.style.cssText='flex:1;border:0';i.srcdoc=html}}
async function keep(name,blob){try{await tx('readwrite',s=>s.add({name,blob,at:Date.now()}))}catch(e){}
 const box=card('📁 '+name);download(name,blob,box);if(name.endsWith('.html'))blob.text().then(h=>preview(h,box))}

// ---- Code / Website / App Builder ----
async function build(kind,goal){
 const single=kind!=='code';
 const out=await think(single?`Build a complete ${kind} as ONE self-contained HTML file (inline CSS and JS, mobile-first, working features, no placeholders). Return only one \`\`\`html block.\nRequest: ${goal}`
  :`Write complete working code with a short explanation in the user's language. Put the code in one fenced block.\nRequest: ${goal}`);
 const m=out.match(/```([\w+-]*)\n([\s\S]*?)```/),code=m?m[2]:out;
 if(single&&!/<html|<!doctype/i.test(code))throw Error('પૂરી HTML ફાઇલ ન બની, ફરી પ્રયાસ કરો');
 const ext=single?'html':({javascript:'js',js:'js',python:'py',py:'py',html:'html',css:'css',java:'java'}[m?.[1].toLowerCase()]||'txt');
 await keep(`${kind}-${Date.now()%100000}.${ext}`,new Blob([code],{type:single?'text/html':'text/plain'}));
 return single?'તૈયાર છે. પ્રિવ્યૂ કરીને ચકાસો.':out;
}
// ---- Image Generator (Gemini image model) ----
async function image(prompt){
 if(!keys.gemini)throw Error('Gemini key જોઈએ');
 const B='https://generativelanguage.googleapis.com/v1beta/',h={'x-goog-api-key':keys.gemini};
 const m=(await api(B+'models?pageSize=200',h)).models.filter(x=>/gemini.*image/.test(x.name)&&x.supportedGenerationMethods?.includes('generateContent')).pop();
 if(!m)throw Error('તમારી key પર image model નથી');
 const j=await api(B+m.name+':generateContent',h,{contents:[{parts:[{text:prompt}]}],generationConfig:{responseModalities:['TEXT','IMAGE']}});
 const p=j.candidates?.[0]?.content?.parts?.find(x=>x.inlineData);if(!p)throw Error('ફોટો ન બન્યો');
 const blob=new Blob([un(p.inlineData.data)],{type:p.inlineData.mimeType});
 await keep(`image-${Date.now()%100000}.png`,blob);
 const img=el('img','',card('🖼️'));img.src=URL.createObjectURL(blob);img.style.maxWidth='100%';
 return'ફોટો તૈયાર છે.';
}
const slidesFor=async(topic,n)=>json(await think(`Make ${n} slides about: ${topic}. Use the user's language. JSON only: {"slides":[{"title":"...","points":["short","short","short"]}]}`)).slides;
// ---- Presentation Maker ----
async function ppt(topic){
 const slides=await slidesFor(topic,6);
 await load('https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js');
 const p=new PptxGenJS();
 for(const s of slides){const d=p.addSlide();d.background={color:'0A1122'};d.addText(s.title,{x:.5,y:.3,w:9,h:1,fontSize:30,bold:true,color:'38E8FF'});
  d.addText(s.points.map(t=>({text:t,options:{bullet:true,breakLine:true}})),{x:.5,y:1.5,w:9,h:3.8,fontSize:20,color:'FFFFFF',valign:'top'})}
 await keep(`slides-${Date.now()%100000}.pptx`,await p.write({outputType:'blob'}));
 return slides.length+' સ્લાઇડ તૈયાર છે.';
}
// ---- Video Maker: લખાણવાળો સ્લાઇડ વિડિયો (ફોનમાં જ બને) ----
async function video(topic){
 if(!window.MediaRecorder)throw Error('આ બ્રાઉઝર વિડિયો રેકોર્ડ કરી શકતું નથી');
 const slides=await slidesFor(topic,4),box=card('🎬 સ્ક્રિપ્ટ તૈયાર');
 el('button','● વિડિયો બનાવો',box).onclick=async function(){this.disabled=true;this.textContent='બને છે… સ્ક્રીન ચાલુ રાખો';
  const c=document.createElement('canvas');c.width=720;c.height=1280;const g=c.getContext('2d');
  const wrap=(t,y,size,color)=>{g.font=`${size}px sans-serif`;g.fillStyle=color;let line='';for(const w of t.split(' ')){if(g.measureText(line+w).width>620&&line){g.fillText(line,50,y);y+=size*1.4;line=''}line+=w+' '}g.fillText(line,50,y);return y+size*1.8};
  const rec=new MediaRecorder(c.captureStream(30)),parts=[];rec.ondataavailable=e=>parts.push(e.data);
  const done=new Promise(r=>rec.onstop=r),total=slides.length*4000,t0=performance.now();rec.start();
  await new Promise(r=>{const tick=setInterval(()=>{const t=performance.now()-t0;if(t>=total){clearInterval(tick);return r()}
   const s=slides[t/4000|0];g.globalAlpha=1;g.fillStyle='#0a1122';g.fillRect(0,0,720,1280);g.globalAlpha=Math.min(1,(t%4000)/500);
   let y=wrap(s.title,260,54,'#38e8ff');for(const p of s.points)y=wrap('• '+p,y,36,'#fff')},33)});
  rec.stop();await done;const type=rec.mimeType||'video/webm';
  await keep(`video-${Date.now()%100000}.${type.includes('mp4')?'mp4':'webm'}`,new Blob(parts,{type}));this.textContent='✓ બની ગયો'};
 return'બટન દબાવો. 16 સેકન્ડનો વિડિયો બનશે (અવાજ વગર).';
}
// ---- Excel / Data Analyzer ----
function stats(rows){
 return Object.keys(rows[0]||{}).map(k=>{const v=rows.map(r=>r[k]).filter(x=>x!==''&&x!=null),n=v.filter(x=>typeof x==='number');
  if(n.length&&n.length===v.length){const sum=n.reduce((a,b)=>a+b,0);return`${k}: count ${n.length}, sum ${+sum.toFixed(2)}, avg ${+(sum/n.length).toFixed(2)}, min ${n.reduce((a,b)=>Math.min(a,b))}, max ${n.reduce((a,b)=>Math.max(a,b))}`}
  return`${k}: ${v.length} values, ${new Set(v).size} unique`}).join('\n');
}
function data(q){
 const box=card('📊 Excel કે CSV પસંદ કરો'),i=el('input','',box);i.type='file';i.accept='.xlsx,.xls,.csv';
 i.onchange=async()=>{const b=bubble('b','વાંચું છું…');try{
  await load('https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js');
  const x=i.files[0],wb=/csv$/i.test(x.name)?XLSX.read(await x.text(),{type:'string'}):XLSX.read(await x.arrayBuffer());
  const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''});if(!rows.length)throw Error('પહેલી શીટ ખાલી છે');
  const s=`${rows.length} rows (first sheet: ${wb.SheetNames[0]})\n${stats(rows)}`;
  const out=await think(`Analyse this data in the user's language. The statistics are exact and cover all rows; the sample is only the first 30 rows. Do not invent totals.\nStatistics:\n${s}\nSample:\n${JSON.stringify(rows.slice(0,30)).slice(0,8000)}\nQuestion: ${q||'Give key insights'}`);
  rich(b,s+'\n\n'+out);hist.push('User: data '+q,'Assistant: '+out)}catch(e){b.textContent='ભૂલ: '+e.message}};
 return'ફાઇલ પસંદ કરો એટલે વિશ્લેષણ થશે.';
}
// ---- Automation Builder: કમાન્ડની સાંકળ ----
let flows={};try{flows=JSON.parse(localStorage.getItem('novaFlows'))||{}}catch(e){}
const saveFlows=()=>localStorage.setItem('novaFlows',JSON.stringify(flows));
let running=false;
async function runFlow(name){
 const steps=flows[name];if(!steps)throw Error('આ flow નથી');if(running)throw Error('flow ની અંદર flow ન ચાલે');
 running=true;let prev='',log=[];
 try{for(const [n,s] of steps.entries()){const cmd=s.replace(/\{prev\}/g,()=>prev.slice(0,4000));prev=await answer(cmd);log.push(`**${n+1}. ${s}**\n${prev}`)}}
 catch(e){log.push('❌ અટક્યું: '+e.message)}finally{running=false}
 return log.join('\n\n');
}
async function files(){const all=await tx('readonly',s=>s.getAll());if(!all.length)return'હજુ કોઈ ફાઇલ નથી.';
 for(const f of all.reverse()){const box=card('📄 '+f.name);download(f.name,f.blob,box);el('button','🗑',box).onclick=async()=>{await tx('readwrite',s=>s.delete(f.id));box.remove()}}
 return all.length+' ફાઇલ.'}

const HELP=`Advanced Tools:
code … / website … / app …
image … (ફોટો બનાવો)
ppt વિષય / video વિષય
data સવાલ (Excel, CSV)
PDF કે ફોટો: ＋ થી જોડીને સવાલ પૂછો (Gemini)
flow નામ = પગલું 1 >> પગલું 2 ({prev} = આગલો જવાબ)
run નામ / flows / delflow નામ
files`;
answer=async(raw,f)=>{
 let m;if(f)return base(raw,f);
 if(/^tools$/i.test(raw))return HELP;
 if(m=raw.match(/^(code|website|app)\s+([\s\S]+)/i))return build(m[1].toLowerCase(),m[2]);
 if(m=raw.match(/^(image|ppt|video)\s+([\s\S]+)/i))return{image,ppt,video}[m[1].toLowerCase()](m[2]);
 if(m=raw.match(/^data(?:\s+([\s\S]+))?$/i))return data(m[1]||'');
 if(m=raw.match(/^flow\s+(\S+)\s*=\s*([\s\S]+)/i)){flows[m[1]]=m[2].split('>>').map(s=>s.trim()).filter(Boolean);saveFlows();return'⚙️ flow સેવ થયો. ચલાવવા: run '+m[1]}
 if(/^flows$/i.test(raw))return Object.entries(flows).map(([n,s])=>n+' : '+s.join(' >> ')).join('\n')||'કોઈ flow નથી.';
 if(m=raw.match(/^delflow\s+(\S+)$/i)){delete flows[m[1]];saveFlows();return'કાઢ્યો.'}
 if(m=raw.match(/^run\s+(\S+)$/i))return runFlow(m[1]);
 if(/^files$/i.test(raw))return files();
 return base(raw,f);
};
})();
