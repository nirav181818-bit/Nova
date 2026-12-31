// ઘટનાઓ
$('q').oninput=icon;$('q').onkeydown=e=>e.key==='Enter'&&send($('q').value);
$('go').onclick=()=>$('q').value||file?send($('q').value):startVoice();
$('mic').onclick=()=>listen(t=>{$('q').value=t;icon()});
$('stop').onclick=endVoice;$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'🔇':'🎙️';muted?rec&&rec.abort():again()};
$('add').onclick=e=>{e.stopPropagation();$('plus').hidden=!$('plus').hidden};
document.addEventListener('click',e=>{if(!$('plus').contains(e.target))$('plus').hidden=true});
$('plus').onclick=e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(!p)return;$('plus').hidden=true;if(p==='keys')vault();else if(p==='think'){hard=!hard;$('tl').textContent='Think harder'+(hard?' ✓':'')}else $(p).click()};
for(const id of['cam','pic','doc'])$(id).onchange=e=>{const x=e.target.files[0];e.target.value='';if(!x)return;if(x.size>8e6)return bubble('b','ફાઇલ 8 MB થી નાની રાખો.');const r=new FileReader(),bin=/^image|pdf$/.test(x.type);
r.onload=()=>{file={name:x.name,...(bin?{data:{mime_type:x.type,data:r.result.split(',')[1]}}:{text:r.result.slice(0,20000)})};$('q').placeholder='📎 '+x.name;icon()};bin?r.readAsDataURL(x):r.readAsText(x)};
$('x').onclick=()=>$('modal').hidden=true;$('open').onclick=unlock;$('save').onclick=save;$('lock').onclick=lock;$('pw').onkeydown=e=>e.key==='Enter'&&unlock();
$('new').onclick=()=>{hist=[];$('chat').innerHTML='';document.body.classList.remove('chatting')};
let idle;['click','keydown','touchstart'].forEach(v=>addEventListener(v,()=>{clearTimeout(idle);idle=setTimeout(()=>aes&&!voice&&lock(),600000)}));
