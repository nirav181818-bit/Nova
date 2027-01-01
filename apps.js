// ---- NOVA APP CONNECT ---- (security.js પહેલાં લોડ કરો)
(()=>{
const base=answer,E=encodeURIComponent;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
let book=load('novaContacts',{}),hook=load('novaHook','');
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const digits=s=>String(s).replace(/[૦-૯]/g,c=>'૦૧૨૩૪૫૬૭૮૯'.indexOf(c));
const phone=who=>{const n=digits(book[String(who).toLowerCase()]||who||'').replace(/[^\d+]/g,'');if(n.length<10)return'';const d=n.replace(/^\+/,'');return d.length===10?'91'+d:d};
// નવી ઍપ ઉમેરવી હોય તો અહીં એક લાઇન ઉમેરો
const APPS={
 whatsapp:(w,t)=>`https://wa.me/${phone(w)}?text=${E(t)}`,
 call:w=>phone(w)&&`tel:+${phone(w)}`,
 sms:(w,t)=>`sms:${phone(w)?'+'+phone(w):''}?body=${E(t)}`,
 email:(w,t)=>`mailto:${/@/.test(w)?w:''}?body=${E(t)}`,
 youtube:(w,t)=>t?`https://www.youtube.com/results?search_query=${E(t)}`:'https://www.youtube.com',
 maps:(w,t)=>`https://www.google.com/maps/dir/?api=1&destination=${E(t||w)}`,
 google:(w,t)=>`https://www.google.com/search?q=${E(t)}`,
 calendar:(w,t)=>`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${E(t)}`,
 instagram:()=>'https://www.instagram.com',
 spotify:(w,t)=>`https://open.spotify.com/search/${E(t)}`,
 telegram:(w,t)=>`https://t.me/share/url?url=${E(t)}`};
function open(url,label){
 const b=bubble('b',''),a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.className='pill';a.textContent='▶ '+label+' ખોલો';b.append(a);
 setTimeout(()=>a.click(),300); // બ્રાઉઝર રોકે તો બટન દબાવો
}
async function order(raw,f){
 const out=await think(`Turn the order into JSON only: {"app":"${Object.keys(APPS).join('|')}|none","who":"contact name, number or email","text":"message, search words or destination"}
Use "none" if the user is only asking a question or no listed app fits. Never invent a number.
Saved contacts: ${Object.keys(book).join(', ')||'none'}
Order: ${raw}`);
 let j;try{j=JSON.parse(out.match(/\{[\s\S]*\}/)[0])}catch(e){return base(raw,f)}
 if(!Object.hasOwn(APPS,j.app))return base(raw,f);
 const url=APPS[j.app](j.who||'',j.text||'');
 if(!url)return`"${j.who}" નો નંબર નથી. આમ સેવ કરો: contact ${j.who||'નામ'} 9876543210`;
 open(url,j.app);
 return['whatsapp','sms','email'].includes(j.app)?`${j.app} તૈયાર છે. તપાસીને Send તમે દબાવો.`:`${j.app} ખોલું છું.`;
}
const TRIGGER=/(ખોલ|open|whatsapp|વોટ્સ\s?એપ|sms|ઈ?મેલ મોકલ|call|કોલ|ફોન (કર|લગાવ)|youtube|યુટ્યુબ|maps?\b|રસ્તો|instagram|ઇન્સ્ટા|spotify|telegram|કેલેન્ડર)/i;
const OTHER=/^(search|news|site|sites|research|check|verify|agent|agents|team|workflow|wf|every|daily|at|kb|note|todo|remember|remind|email|code|website|app|image|ppt|video|flow|run|fixcode|deny|allow|limit|optimize|compare|post|read|@)(\s|$)/i;
answer=async(raw,f)=>{
 let m;if(f)return base(raw,f);
 if(m=raw.match(/^contact\s+(.+?)\s+([+\d૦-૯\s-]{10,})$/i)){book[m[1].toLowerCase()]=m[2];put('novaContacts',book);return'📇 સેવ થયું: '+m[1]}
 if(/^contacts$/i.test(raw))return Object.entries(book).map(([n,v])=>n+' : '+v).join('\n')||'કોઈ contact નથી.';
 // MacroDroid પુલ: ફોનની અંદરનાં કામ
 if(m=raw.match(/^macro setup\s+([\w-]+)$/i)){hook=m[1];put('novaHook',hook);return'🔗 MacroDroid જોડાયું.'}
 if(m=raw.match(/^macro\s+([\w-]+)\s*([\s\S]*)$/i)){if(!hook)return'પહેલા: macro setup તમારો-device-id';
  await fetch(`https://trigger.macrodroid.com/${E(hook)}/${E(m[1])}?text=${E(m[2])}`,{mode:'no-cors'});return'📲 ફોનને ઓર્ડર મોકલ્યો: '+m[1]}
 if(!OTHER.test(raw)&&TRIGGER.test(raw))return order(raw,f);
 return base(raw,f);
};
})();
