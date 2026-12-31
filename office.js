// ---- એજન્ટ ઓફિસ : ORBITAL DECK ----
(()=>{
const css=document.createElement('style');css.textContent=`#ofb{border:1px solid #38e8ff;font-size:22px;margin-right:8px;box-shadow:0 0 14px #38e8ff66}
#office{position:fixed;inset:0;z-index:7;height:100dvh;background:#03050d;display:flex;flex-direction:column;overflow:hidden}
#office header{display:flex;gap:6px;align-items:center;padding:8px 10px;border-bottom:1px solid #38e8ff44;background:linear-gradient(90deg,#071427,#120b2a)}
#office header b{flex:1;font:800 14px monospace;letter-spacing:2px;color:#8ff4ff;text-shadow:0 0 10px #38e8ff}
#office header button{border:1px solid #38e8ff66;background:#0b1830;border-radius:8px;padding:6px 12px;font:700 12px monospace;color:#cffaff}
#owrap{flex:1;min-height:0;overflow:auto}#office canvas{position:static;display:block;opacity:1;visibility:visible;pointer-events:auto;width:100%;max-width:560px;height:auto;aspect-ratio:360/720;margin:auto}
#ocard,#olog,#ostat{font:12px monospace;padding:6px 10px;background:#060b18;border-top:1px solid #38e8ff33}
#ocard{border-left:3px solid var(--a,#38e8ff);white-space:pre-line;line-height:1.5}#olog{color:#7f9bc0;white-space:pre;overflow:hidden;line-height:1.5}
#ostat{display:flex;justify-content:space-between;gap:6px;color:#8ff4ff;font-weight:700;padding-bottom:calc(6px + env(safe-area-inset-bottom))}body.voice #office{display:none}`;
document.head.append(css);
$('top').insertAdjacentHTML('afterbegin','<button class="round" id="ofb" aria-label="Agent Office">🏢</button>');
document.body.insertAdjacentHTML('beforeend','<section id="office" hidden><header><b>◈ AGENT OFFICE</b><button id="odemo">▶ DEMO</button><button id="ox" aria-label="બંધ">✕</button></header><div id="owrap"><canvas id="ocv"></canvas></div><div id="ocard" hidden></div><div id="olog">રૂમ: ઝૂમ • આકાશ: દિવસ/રાત • એજન્ટ: માહિતી</div><div id="ostat"></div></section>');
const cv=$('ocv'),main=cv.getContext('2d'),W=360,H=720,back=document.createElement('canvas');let g=main;
const box=(x,y,w,h,r,fill,line,lw=1)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}};
const oval=(x,y,rx,ry,fill,line,lw=1,a=0,b=6.2832)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}};
const seg=(x1,y1,x2,y2,c,w=1)=>{g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const text=(t,x,y,c,px=8,al='center')=>{g.font=`700 ${px}px monospace`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
const lin=(y1,y2,a,b)=>{const q=g.createLinearGradient(0,y1,0,y2);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const glow=(x,y,r,c,al=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.globalAlpha=al;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1};
// [x,y,w,h,રંગ,નામ]
const ROOMS={cab:[6,106,170,126,'#ffd166','MANAGER CABIN'],meet:[184,106,170,126,'#b48cff','MEETING ROOM'],tech:[6,248,348,180,'#38e8ff','DEV LAB'],lib:[6,444,170,132,'#4ade80','RESEARCH'],soc:[184,444,170,132,'#ff6fd8','SOCIAL MEDIA'],lounge:[6,592,348,122,'#7fa8ff','LOUNGE • PANTRY']};
const door={cab:[91,232],meet:[269,232],tech:[180,248],lib:[91,444],soc:[269,444],lounge:[180,592]},lane={cab:240,meet:240,tech:240,lib:436,soc:436,lounge:584};
const CREW={gemini:['cab',91,195,'#ffd166'],groq:['tech',52,310,'#ff7a45'],openrouter:['tech',130,310,'#9d8bff'],openai:['tech',230,310,'#3fd6a5'],sambanova:['tech',308,310,'#ff5f8a'],requesty:['tech',92,398,'#46b8ff'],cf:['tech',268,398,'#f4a12a'],tavily:['lib',48,536,'#4ade80'],firecrawl:['lib',132,536,'#ff8a50'],buffer:['soc',226,536,'#7fa8ff'],woop:['soc',312,536,'#e07bff']};
// ચામડી, વાળ, વાળની સ્ટાઇલ, ચશ્મા, હેડફોન
const LOOK=[['#f1c29b','#2a1a12',0,0,0],['#d99a6c','#6b3418',1,0,1],['#8d5a3b','#111018',4,1,0],['#ffd3ac','#e8b04a',0,0,1],['#f6c8a6','#dfe4f2',2,0,0],['#c98a62','#a8323c',3,1,0],['#e8b48c','#3b2416',1,0,0],['#ffd3ac','#7a431f',0,1,1],['#a86f4a','#17131c',3,0,0],['#f1c29b','#c9762f',2,1,0],['#ffd9b8','#b9a7ff',2,0,1]];
const A={};Object.entries(CREW).forEach(([id,[rm,x,y,c]],i)=>A[id]={id,rm,desk:[x,y],x,y,c,path:[],at:rm,to:'',busy:0,done:0,err:0,ms:0,since:0,task:'',next:3000+i*1300,say:'',sayT:0,bad:0,i,name:id==='cf'?'Cloudflare':S[id].split(' ')[0]});
const plant=(x,y,z=1)=>{g.save();g.translate(x,y);g.scale(z,z);oval(0,11,10,3,'#0007');box(-7,0,14,11,3,lin(0,11,'#e8edf7','#8d99b8'));box(-7,2,14,2,0,'#38e8ff');
for(const[a,b,r,t]of[[-7,-6,7,-.7],[7,-6,7,.7],[-4,-13,8,-.3],[4,-14,8,.35],[0,-19,8,0]]){g.save();g.translate(a,b);g.rotate(t);oval(0,0,r*.5,r,lin(-r,r,'#6ff0a0','#12704a'));seg(0,r*.7,0,-r*.7,'#c9ffdd66',.6);g.restore()}g.restore()};
const win=(x,y,w,h)=>{box(x,y,w,h,4,lin(y,y+h,'#0a1440','#3b2a70'),'#aebbe0',1.5);for(let i=0;i*7<w-8;i++){const t=5+(i*13+x)%(h-9);g.fillStyle=i%2?'#1b2b63':'#26397e';g.fillRect(x+3+i*7,y+h-2-t,6,t);g.fillStyle='#ffe9a0';g.fillRect(x+5+i*7,y+h-t+1,1.5,1.5)}seg(x+w/2,y,x+w/2,y+h,'#aebbe0',1)};
const shelf=(x,y,w,h)=>{box(x,y,w,h,3,lin(y,y+h,'#3a2a4f','#1d1430'),'#8a7ab8',1);for(let r=0;r<2;r++){const by=y+3+r*(h-4)/2,bh=(h-10)/2;for(let i=0;i*4.2<w-8;i++){const t=bh-(i*7+r*3)%4;box(x+4+i*4.2,by+bh-t,3.2,t,.8,['#ff6b6b','#4ea8ff','#ffc94d','#54d68a','#b58cff'][(i+r*2)%5])}seg(x+2,by+bh+1,x+w-2,by+bh+1,'#c9b8ff88',1.4)}};
const chairTop=(x,y,c)=>{oval(x,y+4,8,5,'#0006');box(x-7,y-7,14,13,5,lin(y-7,y+6,'#3b4a78','#1a2140'),c+'aa',1)};
const sofa=(x,y,w,c,d)=>{oval(x+w/2,y+24,w/2+8,6,'#0006');box(x,y-8,w,20,8,lin(y-8,y+12,c,d));box(x-7,y+1,13,22,6,d,c,1);box(x+w-6,y+1,13,22,6,d,c,1);box(x+4,y+9,w-8,13,5,c);seg(x+w/2,y+10,x+w/2,y+21,d,1.2);box(x+10,y-2,14,11,4,'#ffd166');box(x+w-24,y-2,14,11,4,'#ff6fd8')};
let mode='auto',day=false;try{mode=localStorage.getItem('mcSky')||'auto'}catch(e){}
const isDay=()=>mode==='day'||(mode==='auto'&&new Date().getHours()>=6&&new Date().getHours()<18);
window.sky=m=>{mode=m;try{localStorage.setItem('mcSky',m)}catch(e){}cv.width=0};
function paint(k){day=isDay();back.width=W*k;back.height=H*k;g=back.getContext('2d');g.scale(k,k);
box(0,0,W,H,0,lin(0,H,day?'#c4d2ee':'#111a33',day?'#9fb0d4':'#070b18'));for(let y=100;y<H;y+=16)for(let x=0;x<W;x+=16)box(x+.5,y+.5,15,15,2,(x+y)%32?(day?'#d3def5':'#1a2440'):(day?'#c8d5ee':'#18213a'));
// ઉપરની બારી અને કંપની બોર્ડ
box(6,6,348,90,14,lin(6,96,day?'#3f97e8':'#02040f',day?'#cdeeff':'#101a52'));g.save();g.beginPath();g.rect(8,8,344,86);g.clip();if(day){glow(36,34,34,'#fff3a0',.9);oval(36,34,12,12,'#ffd633','#fff6b0',2);for(const[cx,cy]of[[96,72],[268,24],[332,58]]){for(const[dx,dy,r]of[[0,0,9],[11,-4,11],[23,0,8]])oval(cx+dx,cy+dy,r,r*.7,'#ffffffdd')}}
else{glow(36,34,30,'#9db8ff',.55);oval(36,34,11,11,'#eef3ff');oval(41,30,9,9,'#0a1238');glow(260,80,110,'#0a80b0',.45)}
for(let i=0;i<(day?0:90);i++){g.fillStyle=i%9?'#cfe0ff88':'#fff';g.fillRect((i*97.3)%344+8,(i*53.7)%86+8,i%9?.8:1.5,i%9?.8:1.5)}
for(let i=0;i<26;i++){const x=8+i*14,h=12+(i*17)%30;box(x,96-h,12,h,1,i%2?(day?'#6f8cc4':'#14204a'):(day?'#8aa6d8':'#1c2b60'));for(let j=96-h+4;j<92;j+=6){g.fillStyle=day?'#eaf6ff99':(i+j)%3?'#38e8ff88':'#ffd166aa';g.fillRect(x+3,j,2,2)}}g.restore();
box(74,16,212,42,12,'#050a1ee6','#38e8ff',1.5);text('AGENT HQ',180,31,'#f2fdff',18);text('MISSION CONTROL • OUR OFFICE',180,48,'#38e8ff',8);box(6,6,348,90,14,null,'#38e8ff88',1.5);
for(const y of[240,436,584]){box(6,y-6,348,12,6,'#0b1230');seg(14,y,346,y,'#38e8ff55',1.5)}box(174,240,12,344,6,'#0b1230');seg(180,240,180,584,'#38e8ff55',1.5);
// રૂમ: ફ્લોર, દીવાલ, કિનાર
for(const[id,[x,y,w,h,c,n]]of Object.entries(ROOMS)){box(x+2,y+5,w,h,12,'#0008');g.save();g.beginPath();g.roundRect?g.roundRect(x,y,w,h,12):g.rect(x,y,w,h);g.clip();
const wood=(day?{cab:['#c08a62','#a97450'],meet:['#dba672','#c48f5c'],lib:['#cfa270','#b98c5a']}:{cab:['#6a4230','#553323'],meet:['#8a5a3c','#74482f'],lib:['#7d5a3a','#68492e']})[id];
if(wood){box(x,y,w,h,0,wood[0]);for(let j=y;j<y+h;j+=10){seg(x,j,x+w,j,wood[1],1.4);for(let i=x+(j/10%3)*18;i<x+w;i+=54)seg(i,j,i,j+10,wood[1],1.2)}}
else{const t=(day?{tech:['#b9c9e6','#aabbdc'],soc:['#d9bdea','#ccade0'],lounge:['#b7d2dc','#a7c5d1']}:{tech:['#33415f','#2c3954'],soc:['#4a2f68','#41285d'],lounge:['#40556f','#384b63']})[id];for(let j=y;j<y+h;j+=18)for(let i=x;i<x+w;i+=18)box(i,j,18,18,0,((i-x+j-y)/18)%2?t[0]:t[1])}
box(x,y,w,44,0,lin(y,y+44,day?'#f6f8ff':'#27335c',day?'#d5ddf3':'#161f3f'));box(x,y+42,w,3,0,c);box(x,y+45,w,7,0,lin(y+45,y+52,'#0007','#0000'));glow(x+w/2,y+h*.62,w*.55,c,.14);g.restore();
box(x,y,w,h,12,null,'#dbe6ff',2.5);box(x+3,y+3,w-6,h-6,10,null,c+'88',1)}
for(const[x,y]of Object.values(door)){box(x-17,y-4,34,8,2,'#0b1230');box(x-19,y-6,4,12,1,'#38e8ff');box(x+15,y-6,4,12,1,'#38e8ff')}
const title=id=>{const[x,y,w,,c,n]=ROOMS[id],tw=n.length*5.4+16;box(x+w/2-tw/2,y-6,tw,15,7,'#050a1e',c,1.3);text(n,x+w/2,y+2,c,8.5)};
// મેનેજર કેબિન
shelf(14,118,38,30);shelf(130,118,38,30);win(62,116,58,28);oval(91,200,50,24,'#20357a','#ffd166',1.5);oval(91,200,40,18,null,'#ffd16666');sofa(20,160,28,'#7a5aa8','#4a3470');plant(158,176,.9);plant(160,214,.7);box(136,158,26,16,3,'#3a2a18','#ffd166',1);text('★ BOSS',149,166,'#ffd166',6.5);
// મીટિંગ
box(218,116,102,30,3,'#f6f9ff','#8d99b8',2);text('TODAY\'S PLAN',269,122,'#27335c',6.5);['#ff5d5d','#3fa0ff','#35c77f'].forEach((c,i)=>seg(226,129+i*5,262-i*6,129+i*5,c,2));for(let i=0;i<4;i++)box(284+i*8,142-(6+i*4),5,6+i*4,1,'#8b5cf6');
for(const[a,b]of[[222,172],[269,160],[316,172],[222,205],[269,216],[316,205]])chairTop(a,b,'#b48cff');oval(269,193,48,25,'#0006');oval(269,188,48,25,lin(163,213,'#c58a55','#7b4a2a'),'#f0c089',1.5);oval(269,188,30,14,'#1a2550','#b48cff',1);for(let i=0;i<6;i++){const a=i*1.047;box(265+Math.cos(a)*38,186+Math.sin(a)*19,8,5,1,'#f4f7ff')}plant(196,218,.6);plant(342,218,.6);
// ડેવ લેબ
for(const x of[18,92,222,296]){box(x,262,46,26,3,'#050b1c','#7d8cb5',1.5);for(let i=0;i<7;i++){const h=5+(i*7+x)%15;box(x+5+i*5.5,284-h,3.5,h,1,x%2?'#38e8ff':'#4ff0a0')}}
box(152,260,56,30,3,'#f1f5ff','#8d99b8',1.5);text('SPRINT',180,266,'#27335c',6.5);for(let i=0;i<9;i++)box(158+i%3*15,271+(i/3|0)*6,13,4.5,1,['#ffd166','#ff8a8a','#7fd6ff'][(i*2)%3]);
for(let y=300;y<390;y+=30){box(338,y,13,27,2,'#0a1024','#7d8cb5',1);for(let j=6;j<24;j+=6)seg(341,y+j,348,y+j,'#2c3c66',2.5)}plant(20,408);plant(340,408,.9);box(166,350,28,34,6,'#dfe8ff','#7d8cb5',1);oval(180,362,8,8,'#0c1a3a','#38e8ff',1.5);text('AI',180,362.5,'#38e8ff',7);
// રિસર્ચ
shelf(14,456,48,32);shelf(67,456,48,32);shelf(120,456,48,32);oval(90,556,70,13,'#1f4a4a','#4ade8088');plant(20,558,.7);plant(162,558,.7);
// સોશિયલ
[['IG','#e1306c'],['f','#1877f2'],['X','#05060a'],['▶','#ff2a2a'],['in','#0a66c2']].forEach(([t,c],i)=>{const x=197+i*30;box(x,458,24,22,6,c,'#ffffffaa',1);text(t,x+12,469.5,'#fff',10)});oval(269,556,70,13,'#35205c','#ff6fd888');oval(344,498,8,8,null,'#fff6c8',2.5);seg(344,506,344,548,'#aebbe0',2);glow(344,498,18,'#fff1a8',.6);
// લાઉન્જ
box(16,628,82,8,3,'#eef3ff');box(18,636,78,26,3,lin(636,662,'#7a4a30','#4a2b1a'));box(24,610,18,19,3,'#222a44','#aebbe0',1);box(29,619,8,6,1,'#ff5d5d');['#54e0b0','#ffd166','#ff8d8d','#8fc8ff'].forEach((c,i)=>box(50+i*11,618,7,10,2,c));box(104,622,16,40,3,'#e8eefc');box(106,606,12,17,6,'#6fc8ff');
box(134,614,54,22,4,'#050b1c','#7d8cb5',1.5);text('☕ BREAK',161,625,'#38e8ff',7.5);sofa(208,634,62,'#4f7ac4','#34538c');box(216,668,46,15,6,'#8a5a32','#f0c089',1);oval(228,674,3,3,'#fff');box(240,672,16,5,1,'#ffd166');
box(286,610,58,38,5,'#4a2d1c');box(290,614,50,30,3,lin(614,644,'#53d0f5','#10608c'));plant(346,690,.8);plant(16,690,.9);plant(124,692,.7);
Object.keys(ROOMS).forEach(title)}
// ---- ચાલવું ----
function go(a,rm,pt){if(a.to===pt+'')return;a.to=pt+'';a.path=a.at===rm?[pt]:[door[a.at],[door[a.at][0],lane[a.at]],[180,lane[a.at]],[180,lane[rm]],[door[rm][0],lane[rm]],door[rm],pt];a.at=rm}
const ready=a=>demo||!!keys[a.id];
const atDesk=a=>!a.path.length&&a.x===a.desk[0]&&a.y===a.desk[1];
const shade=(c,f)=>{const n=parseInt(c.slice(1),16),m=v=>Math.round(f<0?v*(1+f):v+(255-v)*f);return'#'+[n>>16,n>>8&255,n&255].map(v=>m(v).toString(16).padStart(2,'0')).join('')};
const INK='#231a33';
const shape=(d,fill,line=INK,lw=1)=>{const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(line){g.strokeStyle=line;g.lineWidth=lw;g.lineJoin='round';g.stroke(p)}};
const limb=(x1,y1,cx,cy,x2,y2,w,c)=>{g.lineCap='round';for(const[col,lw]of[[INK,w+1.8],[c,w]]){g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.strokeStyle=col;g.lineWidth=lw;g.stroke()}g.lineCap='butt'};
function person(a,s){const{x,y,c}=a,walk=a.path.length>0,on=ready(a),sit=atDesk(a),work=a.busy>0&&!walk,[skin,hair,style,specs,phones]=LOOK[a.i],boss=a.id==='gemini',m=still?0:1;
const step=walk?Math.sin(s*11+a.i)*m:0,bob=walk?Math.abs(step)*2:Math.sin(s*2.2+a.i)*.5,rest=!walk&&!sit&&a.at==='lounge',happy=a.sayT>0&&a.bad<=0&&!a.busy,sad=a.bad>0;
if(!sit)oval(x,y+16,13,4,'#0007');if(work)glow(x,y-14,34,c,.4);
g.save();g.translate(x,y-bob-(sit?5:0));g.translate(0,10);g.scale(1.22,1.22);g.translate(0,-10);
const hl=shade(hair,.28),hd=shade(hair,-.3),top=boss?'#2b3458':c;
if(sit)box(-13,-16,26,30,10,lin(-16,14,'#56679f','#1d2546'),INK,1.2);
else for(const d of[-1,1]){const l=d*step,up=Math.max(0,l)*3.5;limb(d*4,4,d*4.5,8,d*4.5+l,12-up,4.6,'#34406b');shape(`M${d*4.5+l-4} ${14.5-up}q0-4 4-4t4.5 4z`,'#ffffff');seg(d*4.5+l-4,14.6-up,d*4.5+l+4.5,14.6-up,c,1.4)}
// પાછળના વાળ
if(style===2)shape('M-14-28C-17-12-15-4-11-6L11-6C15-4 17-12 14-28C10-44-10-44-14-28Z',lin(-40,-6,hair,hd));
if(style===1)shape('M-14-27C-17-14-12-10-8-13L8-13C12-10 17-14 14-27Z',hd);
// શરીર
const body='M-10 7C-11-6-9-13-3-14L3-14C9-13 11-6 10 7Q0 10-10 7Z';
shape(body,lin(-14,9,shade(top,.22),shade(top,-.25)));
if(boss){shape('M-4-14L0 0L4-14Z','#ffffff',null);shape('M-1.4-11h2.8l1 9l-2.4 3l-2.4-3z','#e2463f',INK,.6);shape('M-4-14L-6-6L0 1',null,'#8592c4',1);shape('M4-14L6-6L0 1',null,'#8592c4',1);oval(-6,-3,1.4,1.4,'#ffd166')}
else{shape('M-5.5-13.5Q0-7 5.5-13.5Q0-10-5.5-13.5Z',shade(c,.6),INK,.7);seg(-2,-9,-2.6,-2,'#ffffffcc',.9);seg(2,-9,2.6,-2,'#ffffffcc',.9);shape('M-6 1Q0-1 6 1L5 6Q0 7.5-5 6Z',shade(c,-.18),null);box(3,-7,4.6,5.4,1.2,'#ffffff',INK,.6);box(4,-5.8,2.6,1.4,.4,c)}
// હાથ
const tap=work&&sit&&!still?Math.sin(s*19+a.i)*1.8:0;
for(const d of[-1,1]){let cx=d*13,cy=-3,hx=d*11.5-d*(walk?0:0),hy=4;
if(walk){hx=d*12;hy=3-d*step*4}if(sit){cx=d*14;cy=1;hx=d*(work?5:7);hy=work?2+d*tap:5}if(happy&&d>0){cx=17;cy=-10;hx=15;hy=-20+Math.sin(s*9)*1.5*m}if(rest&&d>0){cx=15;cy=0;hx=9;hy=-8}
limb(d*7.5,-9,cx,cy,hx,hy,4.6,shade(top,d<0?0:-.08));oval(hx,hy,2.7,2.7,skin,INK,.8);
if(rest&&d>0){box(6,-14,6.5,7.5,1.8,'#fff',INK,.8);box(6,-12,6.5,2,0,c);shape(`M9-16q-2-2 0-4t0-4`,null,'#ffffffaa',.8)}}
box(-2.8,-17,5.6,5,1.5,shade(skin,-.18));
// માથું
for(const d of[-1,1]){oval(d*12,-26,2.8,3.4,skin,INK,.9);oval(d*12,-26,1.2,1.8,shade(skin,-.2))}
const face='M-12.2-28C-12.5-36-7-40 0-40S12.5-36 12.2-28C12-20 7-14.5 0-14.5S-12-20-12.2-28Z';
const fg=g.createRadialGradient(-4,-31,2,0,-27,17);fg.addColorStop(0,shade(skin,.3));fg.addColorStop(.65,skin);fg.addColorStop(1,shade(skin,-.16));shape(face,fg);
// આંખ
const blink=(s+a.i*.7)%3.4<.13,look=walk&&a.path[0]?Math.sign(a.path[0][0]-x)*.9:work?Math.sin(s*2.5)*.7:0,iris=['#5a3218','#2563b0','#2f7d52','#4a2a6b'][a.i%4];
for(const d of[-1,1]){const ex=d*5;
if(!on)shape(`M${ex-3}-25q3 2.4 6 0`,null,INK,1.2);else if(happy||rest)shape(`M${ex-3}-24.5q3-4 6 0`,null,INK,1.4);else if(blink)seg(ex-3,-25,ex+3,-25,INK,1.3);
else{oval(ex,-25,3.3,3.9,'#fff',INK,.6);oval(ex+look,-24.6,2.4,3,iris);oval(ex+look,-24.4,1.3,1.8,'#120c1c');oval(ex+look+1,-26.2,.95,1,'#fff');oval(ex+look-.9,-23.2,.5,.5,'#fff');shape(`M${ex-3.5}-27.2q3.5-3 7 0`,null,INK,1.5)}
const bt=sad?d*-1.5:work?d*1:0;shape(`M${ex-3}${-31.6+bt}q3-1.6 6 ${-bt*2}`,null,hd,1.5);oval(d*8,-20.5,2.6,1.5,'#ff5f7e44')}
shape('M-.8-21.8q1 1.2 2 0',null,shade(skin,-.35),.9);
if(happy)shape('M-3.6-19Q0-13.5 3.6-19Z','#8a2a3a',INK,.8),shape('M-2.6-18.8h5.2v1.1h-5.2z','#fff',null);else if(sad)shape('M-3-16.8q3-3 6 0',null,INK,1.1);else if(work)oval(0,-17.8,1.7,1.3,'#8a2a3a',INK,.6);else shape('M-3-18.6q3 2.8 6 0',null,INK,1.1);
// આગળના વાળ
const hg=lin(-44,-28,hl,hair);
if(style===4){for(const[hx,hy,r]of[[-11,-32,5],[-8,-38,5.5],[-2,-41,6],[5,-40,6],[10,-36,5.5],[12,-30,4.5]])oval(hx,hy,r,r,hg,INK,.8);for(const[hx,hy,r]of[[-7,-36,4],[0,-38,4.5],[7,-36,4]])oval(hx,hy,r,r,hg)}
else shape(['M-13-26C-16-42-4-46 4-43C13-43 16-35 13-26C12-32 10-34 8-35C4-30-5-31-10-33C-11-31-12-29-13-26Z',
'M-13-25C-16-42-6-45 0-44C8-46 16-40 13-25C11-33 8-36 3-37C0-33-6-32-10-33C-12-31-12-28-13-25Z',
'M-13-23C-16-42-6-45 0-44C8-45 16-41 13-23C11-30 10-34 7-36C3-32-3-31-8-32C-11-30-12-27-13-23Z',
'M-13-26C-15-41-6-43 0-42C8-43 15-39 13-26C10-34 5-36 0-36C-5-36-10-34-13-26Z'][style],hg);
if(style===3){oval(0,-45,6,5.2,hg,INK,1);box(-4.5,-42,9,2.2,1,c)}
shape('M-7-39Q-1-43 6-40',null,'#ffffff55',1.8);
if(specs){for(const d of[-1,1])box(d*5-4.4,-29,8.8,8,3,'#bfe9ff22','#2a2f55',1.1);seg(-.8,-26,.8,-26,'#2a2f55',1.1);seg(-8,-28,-6,-28,'#ffffffaa',.8)}
if(phones){g.beginPath();g.arc(0,-28,14.5,3.5,5.92);g.strokeStyle=INK;g.lineWidth=3.6;g.stroke();g.strokeStyle='#3b4470';g.lineWidth=2;g.stroke();for(const d of[-15.5,10.8])box(d,-30,4.7,9.5,2.3,lin(-30,-20,'#4a558a','#222a48'),c,1.1);shape('M-13-21Q-12-15-5-16',null,'#222a48',1.3);oval(-4.5,-16,1.6,1.2,c)}
if(boss)shape('M-7.5-41L-9-51L-3.8-46L0-53L3.8-46L9-51L7.5-41Z',lin(-53,-41,'#fff0a8','#ffb21f'),'#8a5a00',1),oval(0,-44,1.3,1.3,'#e2463f');
if(!on&&sit){text('z',15,-40-s*4%6,'#c8d4ff',8);text('z',19,-47-s*4%6,'#c8d4ff',6)}
g.restore()}
function desk(a,s){const[x,y]=a.desk,on=ready(a),col=on?a.c:'#56607a',run=a.busy>0;
// પાછળની હોલો સ્ક્રીન
box(x+10,y-48,27,20,4,col+(run?'38':'1c'),col+(run?'ff':'66'),1);if(run)for(let i=0;i<4;i++)seg(x+13,y-44+i*4,x+17+(Math.floor(s*9)+i*7)%17,y-44+i*4,i%2?'#fff':col,1.4);else if(on)for(let i=0;i<4;i++){const h=3+Math.abs(Math.sin(s*.8+i+a.i))*9;box(x+14+i*5,y-31-h,3,h,1,col+'99')}}
function table(a){const[x,y]=a.desk,col=ready(a)?a.c:'#56607a',run=a.busy>0;
oval(x,y+19,31,5,'#0007');box(x-30,y,60,7,3,lin(y,y+7,'#f4f7ff','#aab6d6'));if(!day)glow(x-23,y-6,16,'#ffd98a',.55);box(x-28,y+7,56,11,3,lin(y+7,y+18,'#2c3a68','#131a36'),col,1);seg(x-20,y+13,x+20,y+13,col,1.6);
box(x-9,y-6,18,8,2,'#1a2242',col,1);oval(x,y-2,1.8,1.8,run?'#fff':col);box(x-11,y+1.5,22,2,1,'#7d8cb5');
box(x+18,y-6,6,7,1.5,col);oval(x+24.5,y-2.5,2,2.2,null,col,1);box(x-27,y-3,9,4,1,'#fff','#8d99b8',.6);box(x-26,y-5,9,2,.5,'#ffd166')}
// ---- સાચા ઇવેન્ટ ----
let flies=[],log={calls:0,done:0,err:0},lines=[],picked='',open=false,demo=false;
const note=t=>{lines.unshift(new Date().toLocaleTimeString('en-GB')+'  '+t);lines.length=Math.min(lines.length,3);$('olog').textContent=lines.join('\n')};
function start(id,task){const a=A[id];if(!a)return;if(!a.busy)a.since=Date.now();a.busy++;log.calls++;a.task=String(task||'').replace(/\s+/g,' ').slice(0,60);if(id!=='gemini')flies.push({a:A.gemini,b:a,t:0,c:'#38e8ff'});a.say='ON IT';a.sayT=1600;note((demo?'[DEMO] ':'')+a.name+' ▶ કામ શરૂ')}
function end(id,ok){const a=A[id];if(!a)return;a.busy=Math.max(0,a.busy-1);a.ms=Date.now()-a.since;ok?(a.done++,log.done++):(a.err++,log.err++,a.bad=4000);if(id!=='gemini')flies.push({a,b:A.gemini,t:0,c:ok?'#6dffb0':'#ff4d63'});a.say=ok?'✓ DONE':'✕ ERROR';a.sayT=2200;note((demo?'[DEMO] ':'')+a.name+(ok?' ✓ ':' ✕ ')+(a.ms/1000).toFixed(1)+'s')}
const track=async(id,task,fn)=>{start(id,task);try{const r=await fn();end(id,true);return r}catch(e){end(id,false);throw e}};
for(const id in AI){const f=AI[id];AI[id]=(p,d)=>track(id,p,()=>f(p,d))}
const rawVia=via;via=(url,k,b)=>{const id=['tavily','firecrawl','buffer','woop'].find(n=>url.includes(n==='woop'?'woopsocial':n));return track('cf',url,()=>track(id,url,async()=>rawVia(url,k,b)))};
// ---- દરેક frame ----
let last=0,clock=0,scale=1;
const cam={z:1,x:W/2,y:H/2},aim={z:1,x:W/2,y:H/2};
const HINT='રૂમ પર ટૅપ કરો: ઝૂમ • ફરી ટૅપ: આખી ઓફિસ';
function fx(s,busy){
// છતની લાઇટ, કાચની ચમક, ફરતી નિયોન પટ્ટી
g.save();g.globalCompositeOperation='lighter';g.globalAlpha=day?.25:1;
for(const[id,[x,y,w,h,c]]of Object.entries(ROOMS)){const active=Object.values(A).some(a=>a.busy&&a.rm===id);
for(const lx of w>200?[x+w*.2,x+w*.5,x+w*.8]:[x+w*.5]){g.fillStyle=lin(y,y+h,c+(active?'30':'16'),c+'00');g.beginPath();g.moveTo(lx-6,y+8);g.lineTo(lx+6,y+8);g.lineTo(lx+34,y+h);g.lineTo(lx-34,y+h);g.fill();box(lx-9,y+9,18,2.5,1,active?'#ffffff':c+'aa')}
if(active){g.setLineDash([26,200]);g.lineDashOffset=-s*90;box(x,y,w,h,12,null,c,3);g.setLineDash([])}}
for(let i=0;i<34;i++){const x=(i*83+Math.sin(s*.4+i)*9)%W,y=H-((s*(4+i%5)+i*47)%(H-100));oval(x,y,.9,.9,i%3?'#38e8ff66':'#ffffff55')}
g.restore();
// લાઇવ બોર્ડ (સાચા આંકડા) અને ઘડિયાળ
box(218,116,102,30,3,'#06102a','#38e8ff',1.5);text('LIVE BOARD',269,122,'#38e8ff',6.5);text('CALLS '+log.calls+'  ✓'+log.done+'  ✕'+log.err,269,131,'#eaffff',7.5);
box(224,138,90,4,2,'#1b2a55');const tot=log.done+log.err;if(tot)box(224,138,90*log.done/tot,4,2,'#4ff0a0');if(busy)box(224+(s*40)%80,138,10,4,2,'#ffffff');
box(292,66,54,18,6,'#050a1ecc','#38e8ff88');text((day?'☀ ':'☾ ')+new Date().toLocaleTimeString('en-GB').slice(0,5)+(mode==='auto'?' A':''),319,75.5,'#eaffff',8.5)}
function tag(t,x,y,fg,bg,line){g.font='700 8px monospace';const w=g.measureText(t).width+9;x=Math.max(w/2+2,Math.min(W-w/2-2,x));box(x-w/2,y-6,w,12,6,bg,line,.8);text(t,x,y+.5,fg,8)}
function frame(now){if(!open)return;requestAnimationFrame(frame);const dt=Math.min(now-last,100);if(dt<33)return;last=now;clock+=dt;
const d=Math.min(devicePixelRatio||1,2),cw=Math.round(cv.clientWidth*d),ch=Math.round(cw*H/W);if(!cw)return;if(cv.width!==cw||cv.height!==ch||day!==isDay()){cv.width=cw;cv.height=ch;scale=cw/W;paint(Math.min(scale*1.8,4.2))}
for(const a of Object.values(A)){a.sayT-=dt;a.bad-=dt;
if(a.busy)go(a,a.rm,a.desk);else if(a.id!=='gemini'&&ready(a)&&clock>a.next){a.next=clock+8000+Math.random()*10000;const r=Math.random(),n=a.i-1;
if(r<.2)go(a,'lounge',[30+n*31,n%2?692:676]);else if(r<.35){const q=n*.63;go(a,'meet',[269+Math.cos(q)*62,190+Math.sin(q)*26])}else go(a,a.rm,a.desk)}
let left=still?999:dt*.08;while(a.path.length&&left>0){const[tx,ty]=a.path[0],dx=tx-a.x,dy=ty-a.y,l=Math.hypot(dx,dy);if(l<=left){a.x=tx;a.y=ty;left-=l;a.path.shift()}else{a.x+=dx/l*left;a.y+=dy/l*left;left=0}}}
const s=still?0:clock/1000;g=main;const e=still?1:Math.min(1,dt/160);for(const n of['z','x','y'])cam[n]+=(aim[n]-cam[n])*e;
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const K=scale*cam.z;g.setTransform(K,0,0,K,cv.width/2-cam.x*K,cv.height/2-cam.y*K);g.drawImage(back,0,0,W,H);
// તારા, ઉપગ્રહ, ડેટા પલ્સ
for(let i=0;i<14;i++){g.fillStyle='#fff';g.globalAlpha=Math.abs(Math.sin(s*1.5+i));if(!day)g.fillRect((i*71)%330+14,(i*29)%50+10,1.4,1.4)}g.globalAlpha=1;
const busy=Object.values(A).filter(a=>a.busy).length;
for(let i=0;i<4;i++){const p=(s*(8+i*3)+i*19)%80,d=p<40?1:-1,fx=295+(p<40?p:80-p),fy=619+i*6.5,c=['#ff9a3c','#ffe45c','#ff6f91','#c9a6ff'][i];oval(fx,fy,4,2.4,c);g.fillStyle=c;g.beginPath();g.moveTo(fx-3*d,fy);g.lineTo(fx-7*d,fy-3);g.lineTo(fx-7*d,fy+3);g.fill();oval(fx+2*d,fy-.5,.7,.7,'#111')}
for(let i=0;i<3;i++)oval(33+Math.sin(s*2+i)*2,606-(s*8+i*6)%18,1.5,1.5,'#ffffff88');glow(269,188,26,'#b48cff',.6);for(let i=0;i<3;i++)oval(269,188-i*6-Math.sin(s*2+i)*2,14-i*3.5,5-i,null,'#e0ccff',1);oval(180,362,12,12,null,'#38e8ff99',1.2,s*2,s*2+4.2);
for(const x of[338])for(let i=0;i<9;i++){g.fillStyle=(Math.floor(s*(busy?9:2))+i*3)%4?'#1f6f5a':'#4ff0a0';g.fillRect(x+3+i%3*3,303+Math.floor(i/3)*30+i%2*6,2,2)}
for(const a of Object.values(A)){desk(a,s);if(!atDesk(a))table(a)}
for(const f of flies){f.t+=dt/1100;const mx=(f.a.x+f.b.x)/2+40,my=(f.a.y+f.b.y)/2-30;g.beginPath();g.moveTo(f.a.x,f.a.y);g.quadraticCurveTo(mx,my,f.b.x,f.b.y);g.strokeStyle=f.c+'77';g.lineWidth=1.5;g.stroke();
for(let j=0;j<6;j++){const t=Math.min(1,f.t)-j*.04;if(t<0)break;const u=1-t;glow(u*u*f.a.x+2*u*t*mx+t*t*f.b.x,u*u*f.a.y+2*u*t*my+t*t*f.b.y,9-j,f.c)}}flies=flies.filter(f=>f.t<1);fx(s,busy);
for(const a of Object.values(A).sort((p,q)=>p.y-q.y)){person(a,s);if(atDesk(a))table(a);}
for(const a of Object.values(A)){const sit=atDesk(a);if(a.id===picked)oval(a.x,a.y-14,22,34,null,'#fff',1.2,s*3,s*3+5);
tag(a.name+(a.busy?' '+((Date.now()-a.since)/1000|0)+'s':''),a.x,a.y+(sit?25:22),a.busy?'#02060f':ready(a)?'#eaf6ff':'#8590aa',a.busy?a.c:'#050916e6',ready(a)?a.c+'aa':'#46506a');
if(a.sayT>0)tag(a.say,a.x,a.y-(a.id==='gemini'?60:53),'#fff',a.bad>0?'#8a1026':'#0a2a55',a.bad>0?'#ff4d63':'#38e8ff')}
info()}
let shown='';
function info(){const p=A[picked],n=Object.values(A);
const card=p?`${p.name}  •  ${p.busy?'કામ ચાલુ છે':ready(p)?'તૈયાર':'key નથી / વૉલ્ટ લૉક'}\n✓ ${p.done}   ✕ ${p.err}   છેલ્લો સમય: ${p.ms?(p.ms/1000).toFixed(1)+'s':'—'}\nછેલ્લું કામ: ${p.task||'—'}\n👉 કામ સોંપવા અહીં ટૅપ કરો`:'';
const stat=[(demo?'DEMO • ':'')+'ACTIVE '+n.filter(a=>a.busy).length,'ONLINE '+n.filter(ready).length+'/'+n.length,'CALLS '+log.calls,'✓'+log.done+' ✕'+log.err],key=card+stat;
if(key===shown)return;shown=key;$('ocard').hidden=!p;$('ocard').textContent=card;if(p)$('ocard').style.setProperty('--a',p.c);
$('ostat').replaceChildren(...stat.map(t=>{const e=document.createElement('span');e.textContent=t;return e}))}
window.office=x=>{open=x;$('office').hidden=!x;if(x){last=performance.now();requestAnimationFrame(frame)}};
$('ofb').onclick=()=>office(!open);$('ox').onclick=()=>{wide();office(false)};
$('ocard').onclick=()=>{if(!picked)return;const cmd=AI[picked]?'@'+picked+' ':{tavily:'search ',firecrawl:'read ',buffer:'buffer',woop:'woop',cf:'status'}[picked];wide();office(false);$('q').value=cmd;icon();$('q').focus()};
const wide=()=>{aim.z=1;aim.x=W/2;aim.y=H/2};
cv.onclick=e=>{const r=cv.getBoundingClientRect(),x=((e.clientX-r.left)/r.width*W-W/2)/cam.z+cam.x,y=((e.clientY-r.top)/r.height*H-H/2)/cam.z+cam.y;
if(y<98){const next={auto:'day',day:'night',night:'auto'}[mode];sky(next);$('olog').textContent='આકાશ: '+{day:'દિવસ ☀',night:'રાત ☾',auto:'ઓટો (ઘડિયાળ મુજબ)'}[next];return}
const hit=Object.values(A).find(a=>Math.hypot(a.x-x,a.y-12-y)<28);if(hit){picked=hit.id;return}picked='';
if(aim.z>1)return wide();const room=Object.values(ROOMS).find(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);if(!room)return;
const[a,b,w,h]=room,z=w>200?1.7:2,clamp=(v,half,max)=>Math.max(half,Math.min(max-half,v));aim.z=z;aim.x=clamp(w>200?x:a+w/2,W/2/z,W);aim.y=clamp(b+h/2,H/2/z,H)};
// Demo: key વગર હલનચલન જોવા (API call નથી થતો)
$('odemo').onclick=()=>{if(demo||Object.values(A).some(a=>a.busy))return;demo=true;const before={...log},keep=Object.values(A).map(a=>[a,a.done,a.err,a.ms,a.task]),ids=['gemini','groq','tavily','buffer','openai'];
ids.forEach((id,i)=>{setTimeout(()=>start(id,'demo'),i*900);setTimeout(()=>end(id,true),7000+i*900)});
setTimeout(()=>{demo=false;log=before;keep.forEach(([a,d,e,m,t])=>{a.done=d;a.err=e;a.ms=m;a.task=t});lines=[];$('olog').textContent='Demo પૂરો'},13500)};
})();
