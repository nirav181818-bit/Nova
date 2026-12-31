// ---- પ્લાઝ્મા ગોળો (ફક્ત વૉઇસ મોડમાં) ----
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=$('orb'),gl=cv.getContext('webgl',{antialias:false});
const FS=`precision highp float;uniform vec2 r;uniform float t,l;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .55*n(p)+.3*n(p*2.1)+.15*n(p*4.3);}
vec3 h3(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}
// કોષની કિનાર = ફોટા જેવી ચમકતી પટ્ટીઓ
float cells(vec3 p){vec3 i=floor(p),f=fract(p);float a=8.,b=8.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=h3(i+g);o=.5+.42*sin(t*.45+6.283*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
vec3 flow(vec3 p){p.xz*=rot(t*.16);p.xy*=rot(.22+.08*sin(t*.3));return p+.34*(vec3(fb(p*1.5+t*.17),fb(p*1.5+4.-t*.14),fb(p*1.5+9.+t*.11))-.5)*2.;}
vec3 skin(vec3 p){vec3 w=flow(p);float e=cells(w*vec3(1.05,2.15,1.05));
float ridge=exp(-e*9.),glow=exp(-e*3.2);
float streak=pow(max(0.,1.-abs(fb(w*vec3(2.,9.,2.)+t*.2)-.5)*5.),3.);
float thin=pow(max(0.,1.-abs(fb(w*5.-t*.22)-.5)*8.),5.);
float m=fb(p*1.7+vec3(t*.1,0.,-t*.08));
vec3 pink=vec3(1.,.38,.92),blue=vec3(.22,.5,1.),hue=mix(blue,pink,smoothstep(.42,.64,fb(p*1.6-t*.09)));
vec3 c=mix(vec3(.035,.02,.17),vec3(.13,.17,.66),smoothstep(.3,.72,m));
c+=glow*hue*.24+ridge*mix(hue,vec3(.85,.9,1.),ridge*.45)*.68;
c+=streak*vec3(.2,.55,1.)*.34*smoothstep(.35,.65,m)+thin*hue*.22;
vec3 hot=flow(vec3(.38,-.55,.75));c+=pink*exp(-length((w-hot)*vec3(2.2,5.,2.2))*1.6)*.9;
return c;}
vec3 back(vec3 p){vec3 w=flow(p);float v=pow(max(0.,1.-abs(fb(w*vec3(1.8,3.6,1.8))-.5)*6.),3.);return v*vec3(.3,.3,1.);}
vec3 stars(vec2 s){vec3 c=vec3(0.);for(int i=0;i<30;i++){vec3 o=h3(vec3(float(i),3.,7.))*2.-1.;o.xz*=rot(t*.16+float(i));float k=.55+.4*fract(float(i)*.37);vec2 q=o.xy*k;float d=length(s-q);float tw=.55+.45*sin(t*3.+float(i)*2.7);c+=vec3(.95,.93,1.)*tw*(smoothstep(.016,.004,d)+.25*exp(-d*55.))*step(length(q),.9);}return c;}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/min(r.x,r.y*.62);u.y-=.07*r.y/min(r.x,r.y*.62);
float R=.37*(1.+l*.09*sin(t*7.)+.012*sin(t*1.7));
float q=atan(u.y,u.x);float d=length(u)-.006*(n(vec3(q*5.,t,0.))-.5)*(1.+l*4.);
vec3 col=mix(vec3(.012,.006,.04),vec3(.09,.05,.22),exp(-length(u)*1.8));
float fy=-(u.y+R+.1);if(fy>0.){vec2 g=vec2(u.x/(fy+.12),1./(fy+.12));g.y+=t*.15;vec2 k=abs(fract(g*5.)-.5);col+=vec3(.18,.12,.42)*smoothstep(.43,.5,max(k.x,k.y))*smoothstep(0.,.18,fy)*.3;}
col+=vec3(.35,.25,1.)*exp(-max(d-R,0.)*17.)*(.55+l*.5);
if(d<R){vec2 s=u/R;float z=sqrt(max(0.,1.-dot(s,s)));
vec3 in_=skin(vec3(s,z))+back(vec3(s,-z))*.22+stars(s);float rim=pow(1.-z,2.4);
float lump=.55+.9*fb(vec3(s*3.2,t*.3));
in_+=rim*mix(vec3(.25,.48,1.),vec3(.92,.42,1.),smoothstep(.35,.65,fb(vec3(s*2.,t*.2))))*lump*1.15+pow(1.-z,9.)*vec3(.55,.55,.8);
col=mix(col,in_*(.92+l*.3),smoothstep(R,R-.006,d));}
gl_FragColor=vec4(col,1.);}`;
let U,T=0,last=0;
if(gl){const pr=gl.createProgram();[[35633,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[35632,FS]].forEach(([y,src])=>{const s=gl.createShader(y);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))console.error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)});
gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
U=['r','t','l'].map(n=>gl.getUniformLocation(pr,n))}
// ફોન ગરમ ન થાય માટે ઓછી રિઝોલ્યુશન
const size=()=>{const k=Math.min(devicePixelRatio,2)*.7;cv.width=innerWidth*k;cv.height=innerHeight*k;gl&&gl.viewport(0,0,cv.width,cv.height)};addEventListener('resize',size);size();
function frame(ms){const dt=Math.min((ms-last)/1000,.05);last=ms;
if(voice&&gl){const talk=window.speechSynthesis&&speechSynthesis.speaking;level+=((talk?.6+Math.random()*.4:busy?.5:!muted?.2:0)-level)*.12;T+=still?0:dt*(1+level*2.5);
gl.uniform2f(U[0],cv.width,cv.height);gl.uniform1f(U[1],T+3);gl.uniform1f(U[2],level);gl.drawArrays(4,0,3)}
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
