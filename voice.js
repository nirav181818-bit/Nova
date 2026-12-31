// વૉઇસ
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function listen(done){if(!SR){bubble('b','આ બ્રાઉઝરમાં વૉઇસ નથી. Chrome માં ખોલો.');return false}rec=new SR();rec.lang='gu-IN';rec.interimResults=false;rec.onresult=e=>done(e.results[0][0].transcript);
rec.onerror=e=>{if(['not-allowed','service-not-allowed','audio-capture','network'].includes(e.error)){muted=true;$('mute').textContent='🔇';voice&&note('માઇક ન ચાલ્યું ('+e.error+'). ફાઇલ Chrome માં ખોલો અને માઇકની પરવાનગી આપો.')}};rec.onend=()=>{if(voice&&!muted&&!busy&&!speechSynthesis.speaking)setTimeout(again,400)};rec.start();return true}
function again(){if(voice&&!muted&&!busy&&!speechSynthesis.speaking){try{listen(send)}catch(e){}}}
function speak(t){rec&&rec.abort();const u=new SpeechSynthesisUtterance(t.slice(0,600));u.lang='gu-IN';u.onend=u.onerror=()=>setTimeout(again,300);speechSynthesis.speak(u)}
const note=t=>{$('vmsg').textContent=t;$('vmsg').hidden=!t};
function startVoice(){voice=true;muted=false;document.body.classList.add('voice');$('vbar').hidden=false;$('plus').hidden=true;
if(!aes)return note('વાત કરવા પહેલા ✕ દબાવો, પછી ＋ → Plugins માં વૉલ્ટ ખોલો');
if(!SR)return note('આ બ્રાઉઝરમાં વૉઇસ નથી. ફાઇલ Chrome માં ખોલો.');note('');try{listen(send)}catch(e){note('માઇક શરૂ ન થયું')}}
function endVoice(){voice=false;rec&&rec.abort();window.speechSynthesis&&speechSynthesis.cancel();document.body.classList.remove('voice');$('vbar').hidden=true;note('');$('mute').textContent='🎙️'}
