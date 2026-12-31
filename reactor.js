// ---- મેનુ અને રિએક્ટર ----
(()=>{const R='data:image/jpeg;base64,'+window.IMG;const svg=$('core');svg.querySelectorAll('image').forEach(i=>i.setAttribute('href',R));
$('mbtn').onclick=e=>{e.stopPropagation();$('plus').hidden=true;$('menu').hidden=!$('menu').hidden};
document.addEventListener('click',e=>{if(!$('menu').contains(e.target))$('menu').hidden=true});
$('menu').onclick=e=>{const c=e.target.dataset.c;if(!c)return;$('menu').hidden=true;if(c==='keys')return vault();if(c.endsWith(' ')){$('q').value=c;icon();$('q').focus()}else send(c)};
const zap=svg.querySelector('#zap');if(zap&&!still)setInterval(()=>{if(voice)return;let d='';for(let n=0;n<3;n++){const a=Math.random()*6.28;for(let i=0;i<=7;i++){const r=62+i*22,w=a+(Math.random()-.5)*.22;d+=(i?'L':'M')+(250+r*Math.cos(w))+' '+(250+r*Math.sin(w))}}zap.setAttribute('d',d);zap.style.opacity=Math.random()>.45?1:0},110);
svg.addEventListener('pointerdown',()=>{const all=document.getAnimations().filter(a=>a.effect&&svg.contains(a.effect.target));all.forEach(a=>a.playbackRate=3.5);setTimeout(()=>all.forEach(a=>a.playbackRate=1),2500)})})();