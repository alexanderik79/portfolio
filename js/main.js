// Первый экран: туча символов кода кружит в воздухе, собирается во вращающийся шар и улетает песком при прокрутке
{
// ===== Что менять =====
const COUNT=5200;   // сколько символов в шаре
const T0=1.0;       // сколько секунд туча кружит, пока не сядет первый символ
const SPREAD=2.4;   // за сколько секунд садятся все символы (сверху вниз)
const FLY=1.6;      // сколько летит один символ от тучи до своего места
const SPIN=.55;     // скорость вращения тучи
const TURN=.16;     // скорость вращения шара, оборотов в радианах в секунду
const MOUSE=.7;     // насколько шар поворачивается за мышкой
const HALO=.55;     // сила свечения за шаром
const CODE=`async function buildSphere(points, canvas) { const ctx = canvas.getContext("webgl"); for (let i = 0; i < points.length; i++) { const y = 1 - 2 * (i + 0.5) / points.length; const r = Math.sqrt(1 - y * y); const t = i * GOLDEN; points[i] = [Math.cos(t) * r, y, Math.sin(t) * r]; } return render(ctx, points); } class Neuron { constructor(weights, bias = 0) { this.w = weights; this.b = bias; } fire(input) { return Math.tanh(input.reduce((s, v, k) => s + v * this.w[k], this.b)); } } while (!done && epoch++ < 0xFFFF) { loss = train(layers, batch.next().value); if (loss < 1e-6) break; } public record Order(long id, List<Item> items) {} @GetMapping("/api/orders") List<Order> all() { return repo.findAll(); } SELECT * FROM cars WHERE price < $1; export default buildSphere; `;
// ======================

const $=i=>document.getElementById(i),cv=$('sand'),FONT='700 48px "JetBrains Mono",ui-monospace,Menlo,Consolas,monospace';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const n=v=>v.toFixed(3);

// Волна отрыва идёт сверху и слева, с рваным краем
const WAVE=`float lift(vec2 u,float r){
  float n=.5+.25*sin(u.x*9.+u.y*13.)+.25*sin(u.x*23.-u.y*17.+2.);
  return .42*(.45*u.x+.55*u.y)+.13*n+.07*r;}
`;
const VS=`precision highp float;
attribute vec4 a;  // точка на шаре x y z, время посадки
attribute vec4 b;  // номер буквы, случайные r1 r2, вид: 0 буква, 1 песчинка
uniform vec2 uR,uCen,uRot;uniform float uRad,uT,uP,uTime,uD,uTail,uCalm,uSet;
varying float vA,vK,vG,vRot;varying vec3 vC;
${WAVE}void main(){
  float r1=b.y,r2=b.z,H=uR.y,ta=uCalm>.5?0.:a.w;vK=b.w;
  // Поворот шара: вокруг вертикали, потом наклон к зрителю
  float cy=cos(uRot.x),sy=sin(uRot.x),cx=cos(uRot.y),sx=sin(uRot.y);
  vec3 p=vec3(cy*a.x+sy*a.z,a.y,-sy*a.x+cy*a.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
  float per=3.2/(3.2-p.z),depth=.5+.5*p.z;
  vec2 home=uCen+vec2(p.x,-p.y)*uRad*per;
  // Песок при прокрутке
  vec2 u=(home-uCen)/(uRad*2.)+.5;
  float l=uCalm>.5?0.:clamp((uP-lift(u,r1))/.40,0.,1.),e=pow(l,1.6);
  vec2 q=home/H;float t=uTime*.35;
  vec2 wind=vec2(-(.25+.75*r1),-(.12+.62*r2*r2))*e*1.05;wind.x*=min(1.,uR.x/H*1.1);
  vec2 curl=vec2(sin(q.y*9.+l*6.+t+r1*1.3)+.5*sin(q.x*17.-t*1.7+r2*3.),
                 cos(q.x*8.+l*5.-t+r2*1.3)+.5*cos(q.y*15.+t*1.4+r1*3.))*.085*l;
  vec2 pos=home+(wind+curl)*H;
  float born=step(ta,uT),flash=uCalm>.5?0.:born*(1.-clamp((uT-ta)/uTail,0.,1.));
  float fade=1.-smoothstep(.5,1.,l);
  // Цвет: тёплые и холодные полосы бегут по шару, задняя сторона тусклее
  float band=.5+.5*sin(a.y*2.4+a.x*1.4-a.z*.8+uTime*.45);
  vec3 col=r1>.94?vec3(1.,.97,.95):mix(vec3(.38,.56,1.),vec3(1.,.64,.52),band);
  col*=mix(.13,1.,pow(depth,1.6))*mix(.45,1.,smoothstep(0.,.55,abs(p.z)));
  float s=uRad*.058*per*(.8+.4*r2);
  vRot=(r1-.5)*14.*e;
  // Часть символов всё время меняется, как бегущий код
  vG=b.x;if(r2>.86&&uCalm<.5)vG=mod(b.x+floor(uTime*(1.+3.*r1)+r2*50.)*7.,uSet);
  if(vK<.5){
    s*=mix(1.,r1>.94?2.4:.8,smoothstep(.05,.8,l));
    vC=mix(col,vec3(1.),flash*.8)*(1.+.35*smoothstep(0.,.3,l));
    vA=born*fade;
    if(born<.5){
      // Полёт: символ кружит в наклонном вихре и по спирали садится на место
      float k=clamp(1.-(ta-uT)/${n(FLY)},0.,1.),g=k*k*k*(k*(k*6.-15.)+10.);
      float M=min(uR.x,uR.y*1.15);
      float th=r1*6.2832+uT*${n(SPIN)}*(1.7-r2)+sin(uT*.7+r2*9.)*.25;
      float rad=M*(.08+.5*sqrt(r2))*(1.+.25*sin(uT*1.1+r1*31.));
      float d2=.5+.5*sin(th);
      vec2 sw=uCen+vec2(cos(th)*1.3,sin(th)*.42)*rad+vec2(0.,(r1-.5)*.35*M+sin(uT*1.3+r2*40.)*.03*M);
      pos=mix(sw,pos,g);
      s=mix(uRad*.07*mix(1.,2.4,d2)*(.75+.5*r1),s,g);
      vRot=(1.-g)*((r2-.5)*5.+sin(uT*(.6+r1)+r1*17.)*1.3);
      vC=mix(mix(vec3(.38,.56,1.),vec3(1.,.64,.52),r2)*.9,vC,g);
      vA=smoothstep(0.,.9,uT)*mix(mix(.3,.75,d2),1.,g*g)*fade;
    }
  }else{
    s=uD*mix(1.2,3.2,r1*r1);vC=col*(1.+.5*r2);
    vA=born*smoothstep(0.,.08,l)*fade*.75;
  }
  if(uCalm>.5)vA*=1.-uP;
  gl_Position=vA<.004?vec4(2.,2.,2.,1.):vec4(pos/uR*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  gl_PointSize=s;
}`;
const FS=`precision highp float;
uniform sampler2D uA;varying float vA,vK,vG,vRot;varying vec3 vC;
void main(){
  vec2 p=gl_PointCoord-.5;float m;
  if(vK<.5){
    float c=cos(vRot),s=sin(vRot);p=mat2(c,s,-s,c)*p;
    if(abs(p.x)>.5||abs(p.y)>.5)discard;
    vec2 cell=vec2(mod(vG,16.),floor(vG/16.));
    m=min(1.,texture2D(uA,(cell+p+.5)/16.).r*1.25);
  }else m=smoothstep(.5,.1,length(p));
  gl_FragColor=vec4(vC*m*vA,1.);
}`;

// Свечение за шаром: мягкое пятно, разгорается вместе со сборкой
const GV=`attribute vec2 q;uniform vec2 uR,uCen;uniform float uRad;varying vec2 vU;
void main(){vU=q*2.-1.;gl_Position=vec4((uCen+vU*uRad*2.2)/uR*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);}`;
const GF=`precision highp float;uniform float uT,uP,uTime;varying vec2 vU;
void main(){
  float d=length(vU),a=smoothstep(${n(T0*.5)},${n(T0+SPREAD)},uT)*(1.-smoothstep(0.,.45,uP));
  float g=exp(-d*d*4.5)*(.9+.1*sin(uTime*1.3));
  gl_FragColor=vec4(mix(vec3(.10,.16,.42),vec3(.32,.17,.20),.5+.4*vU.x)*g*${n(HALO)}*a,1.);
}`;

Promise.race([document.fonts.load(FONT,'abc{}'),new Promise(r=>setTimeout(r,1500))]).catch(()=>{}).then(start);

// Точки на шаре по спирали Фибоначчи: ровно и без скоплений у полюсов
function sphere(){
  const code=[...CODE].filter(c=>c!==' '),set=[...new Set(code)],pts=[];
  for(let i=0;i<COUNT;i++){
    const y=1-2*(i+.5)/COUNT,r=Math.sqrt(1-y*y),t=i*2.39996;
    pts.push({x:Math.cos(t)*r,y,z:Math.sin(t)*r,id:set.indexOf(code[i%code.length]),ch:code[i%code.length]});
  }
  return{set,pts};
}

function start(){
  const {set,pts}=sphere();
  const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl)return flat(pts);

  // Атлас символов 16×16
  const at=document.createElement('canvas');at.width=at.height=1024;
  const k=at.getContext('2d');k.fillStyle='#000';k.fillRect(0,0,1024,1024);k.fillStyle='#fff';k.font=FONT.replace('48px','56px');k.textAlign='center';k.textBaseline='middle';
  set.forEach((c,i)=>k.fillText(c,i%16*64+32,(i>>4)*64+35));

  const A=[],B=[],rnd=Math.random;
  for(const o of pts){
    const ta=T0+SPREAD*Math.min(1,.5*rnd()+.55*(1-o.y)/2);
    A.push(o.x,o.y,o.z,ta);B.push(o.id,rnd(),rnd(),0);
    A.push(o.x,o.y,o.z,ta);B.push(0,rnd(),rnd(),1);
  }
  const N=A.length/4,END=T0+SPREAD+.6;
  let dots,back,ready=false;
  // Собирает программу и запоминает адреса её параметров
  function prog(vs,fs,attrs){
    const id=gl.createProgram(),u={};
    for(const [ty,src] of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(id,s)}
    attrs.forEach(([n],i)=>gl.bindAttribLocation(id,i,n));gl.linkProgram(id);
    for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(id,i).name;u[n]=gl.getUniformLocation(id,n)}
    const buf=attrs.map(([,size,d])=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return[b,size]});
    return{u,use(){gl.useProgram(id);gl.disableVertexAttribArray(1);buf.forEach(([b,size],i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,size,gl.FLOAT,false,0,0)})}};
  }
  function init(){
    dots=prog(VS,FS,[['a',4,A],['b',4,B]]);back=prog(GV,GF,[['q',2,[0,0,1,0,0,1,1,1]]]);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,at);gl.generateMipmap(gl.TEXTURE_2D);
    for(const [k,v] of[['MIN_FILTER',gl.LINEAR_MIPMAP_LINEAR],['MAG_FILTER',gl.LINEAR],['WRAP_S',gl.CLAMP_TO_EDGE],['WRAP_T',gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],v);
    dots.use();gl.uniform1f(dots.u.uCalm,calm?1:0);gl.uniform1f(dots.u.uTail,.35);gl.uniform1i(dots.u.uA,0);gl.uniform1f(dots.u.uSet,set.length);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,1);ready=true;size();
  }
  function size(){
    if(!ready)return;
    const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2),b=ballBox(w,h);
    cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height);
    for(const o of[back,dots]){o.use();gl.uniform2f(o.u.uR,cv.width,cv.height);gl.uniform2f(o.u.uCen,b.x*d,b.y*d);gl.uniform1f(o.u.uRad,b.r*d)}
    gl.uniform1f(dots.u.uD,d);
  }
  // Мышь: шар плавно поворачивается следом
  let mx=0,my=0,sx=0,sy=0,yaw=0;
  if(!calm)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  let clock=calm?1e6:0,p=scrollP(),last=0,shown=true;if(p>.02)clock=1e6;
  function frame(now){
    requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000);last=now;if(!ready)return;
    const goal=scrollP();
    // Если листают раньше времени, туча собирается быстрее
    if(clock<END)clock+=dt*(goal>.02?6:1);
    p+=(goal-p)*(1-Math.exp(-dt*9));if(Math.abs(goal-p)<.0004)p=goal;
    who(p);
    if(p>=1){if(shown){gl.clear(gl.COLOR_BUFFER_BIT);shown=false}return}
    shown=true;
    if(!calm){yaw+=dt*TURN;const f=1-Math.exp(-dt*3);sx+=(mx-sx)*f;sy+=(my-sy)*f}
    const t=now/1000%3600;
    gl.clear(gl.COLOR_BUFFER_BIT);
    back.use();gl.uniform1f(back.u.uT,clock);gl.uniform1f(back.u.uP,p);gl.uniform1f(back.u.uTime,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    dots.use();gl.uniform1f(dots.u.uT,clock);gl.uniform1f(dots.u.uP,p);gl.uniform1f(dots.u.uTime,t);
    gl.uniform2f(dots.u.uRot,yaw+sx*MOUSE,.32+sy*MOUSE*.5);gl.drawArrays(gl.POINTS,0,N);
  }
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false});
  cv.addEventListener('webglcontextrestored',init);
  init();const ro=new ResizeObserver(size);ro.observe(cv);requestAnimationFrame(frame);
}
// Где стоит шар: на широком экране справа, на телефоне сверху
function ballBox(w,h){
  return w>760?{x:w*.68,y:h*.5,r:Math.min(h*.32,w*.24)}:{x:w*.5,y:h*.33,r:Math.min(w*.38,h*.22)};
}
function scrollP(){const h=$('hero').offsetHeight-innerHeight*.2;return Math.max(0,Math.min(1,scrollY/h))}
function who(p){const o=Math.max(0,1-p*4);$('who').style.opacity=o;$('who').style.transform=calm?'':`translateY(${-p*160}px)`}

// Без WebGL: неподвижный шар, который гаснет при прокрутке
function flat(pts){
  const d=Math.min(devicePixelRatio||1,2),g=cv.getContext('2d'),c=Math.cos(.32),s=Math.sin(.32);
  const draw=()=>{
    const w=cv.clientWidth,h=cv.clientHeight,b=ballBox(w,h);cv.width=w*d;cv.height=h*d;g.scale(d,d);
    g.textAlign='center';g.textBaseline='middle';
    pts.map(o=>({o,y:c*o.y-s*o.z,z:s*o.y+c*o.z})).sort((a,b)=>a.z-b.z).forEach(({o,y,z})=>{
      const per=3.2/(3.2-z),dep=.5+.5*z;
      g.font=FONT.replace('48px',b.r*.058*per+'px');g.fillStyle=`rgba(${o.y>0?'150,180,255':'255,170,150'},${.13+.87*dep**1.6})`;
      g.fillText(o.ch,b.x+o.x*b.r*per,b.y-y*b.r*per);
    });
  };
  const ro=new ResizeObserver(draw);ro.observe(cv);
  const sc=()=>{const p=scrollP();cv.style.opacity=1-p;who(p)};addEventListener('scroll',sc,{passive:true});sc();
}
}
