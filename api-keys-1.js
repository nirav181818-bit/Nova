// KEYS 1/4 : માહિતી અને ડિઝાઇન
window.KP={state:{},only:false};
KP.links={gemini:'https://aistudio.google.com/apikey',groq:'https://console.groq.com/keys',openrouter:'https://openrouter.ai/keys',openai:'https://platform.openai.com/api-keys',sambanova:'https://cloud.sambanova.ai',requesty:'https://app.requesty.ai',tavily:'https://app.tavily.com',firecrawl:'https://www.firecrawl.dev/app/api-keys',buffer:'https://buffer.com',woop:'https://woopsocial.com',cf:'https://dash.cloudflare.com'};
(()=>{
const c=document.createElement('style');
c.textContent=`#kpbar{position:sticky;top:-20px;z-index:2;background:#080d1c;padding:8px 0}
#kpmeter{height:8px;background:#1b2440;border-radius:8px;overflow:hidden;margin:6px 0}#kpmeter i{display:block;height:100%;width:0;background:#4ade80;transition:width .4s}
.kc{border:1px solid #38e8ff33;border-left:4px solid #56607a;border-radius:14px;padding:10px;margin:8px 0;background:#0a1122}
.kc[data-s=ok]{border-left-color:#4ade80;box-shadow:0 0 14px #4ade8033}.kc[data-s=bad]{border-left-color:#ff4d63}.kc[data-s=warn]{border-left-color:#ffd166}
.kc input{margin:8px 0!important}.ks{font:12px monospace;color:#9fb6d8;white-space:pre-wrap}
.kb button,.kb a,#kpbar button{background:#13213f;color:#eaffff;border:1px solid #38e8ff55;border-radius:10px;padding:7px 10px;margin:3px 3px 0 0;font:13px sans-serif;text-decoration:none;display:inline-block}`;
document.head.append(c);
})();
// KEYS 2/4 : સાચી ચકાસણી (ખરેખર API ને પૂછે છે)
(()=>{
const bearer=k=>({Authorization:'Bearer '+k});
const proxy=(url,k,body)=>{
  const[w,t]=(document.getElementById('k_cf')?.value||'').trim().split('|');
  if(!w||!t)throw Error('NEEDCF');
  return api(w+'?url='+encodeURIComponent(url),{Authorization:'Bearer '+k,'X-Token':t},body);
};
const chat=async(base,k,re)=>{
  const list=await api(base+'/models',bearer(k));
  const m=list.data.filter(x=>re.test(x.id)).pop()||list.data[0];
  await api(base+'/chat/completions',bearer(k),{model:m.id,max_tokens:1,messages:[{role:'user',content:'hi'}]});
};
const T={
  gemini:async k=>{await api('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1',{'x-goog-api-key':k})},
  groq:async k=>{await api('https://api.groq.com/openai/v1/models',bearer(k))},
  openai:async k=>{await api('https://api.openai.com/v1/models',bearer(k))},
  openrouter:async k=>{const j=await api('https://openrouter.ai/api/v1/key',bearer(k));const r=j.data?.limit_remaining;return r==null?'':'બાકી limit: $'+r},
  sambanova:k=>chat('https://api.sambanova.ai/v1',k,/llama.*instruct|gpt-oss/i),
  requesty:k=>chat('https://router.requesty.ai/v1',k,/^openai\/gpt-[\d.]+-mini$/),
  tavily:async k=>{const j=await proxy('https://api.tavily.com/usage',k);return j.key?'વપરાશ: '+j.key.usage+(j.key.limit?' / '+j.key.limit:''):''},
  firecrawl:async k=>{const j=await proxy('https://api.firecrawl.dev/v2/team/credit-usage',k);return j.data?'બાકી credit: '+j.data.remainingCredits:''},
  buffer:async k=>{const j=await proxy('https://api.buffer.com',k,{query:'{account{id}}'});if(j.errors)throw Error('HTTP 401')},
  woop:async k=>{await proxy('https://api.woopsocial.com/v1/projects',k)}
};
KP.test=async(id,key)=>{
  if(!T[id])return{s:'warn',msg:'Tavily કે Firecrawl જોડાય તો Worker ચાલુ ગણાશે'};
  const t=Date.now();
  try{
    const info=await T[id](key);
    return{s:'ok',msg:'✅ જોડાયેલ • '+(Date.now()-t)+'ms'+(info?'\n'+info:'')};
  }catch(e){
    const m=e.message;
    if(m==='NEEDCF')return{s:'warn',msg:'⚠️ પહેલા Cloudflare ખાનામાં URL|token નાખો'};
    if(/HTTP (400|401|403)/.test(m))return{s:'bad',msg:'❌ key ખોટી અથવા પરવાનગી નથી ('+m+')'};
    if(/HTTP 429/.test(m))return{s:'warn',msg:'⚠️ limit પૂરી થઈ (429), થોડી વાર પછી ટેસ્ટ કરો'};
    return{s:'bad',msg:'❌ જોડાયું નહીં: '+m};
  }
};
})();
