// Первый экран: туча символов кода кружит в воздухе, собирается в шар-вихрь из строк кода и улетает песком при прокрутке
{
// ===== Что менять =====
const SIZE=.052;    // размер буквы относительно радиуса шара (меньше = больше строк и букв)
const GAP=1.7;      // расстояние между строками, в высотах буквы
const FILL=[.4,.75];// какую часть круга занимает строка: от и до (остальное пусто, видно вихрь)
const ARMS=7;       // строки начинаются вдоль стольких спиральных рукавов
const TWIST=3.2;    // как сильно закручены рукава
const ROWSPIN=.11;  // скорость, с которой строки бегут вокруг шара; у каждой строки своя
const SHEAR=.55;    // насколько вихрь то закручивается, то раскручивается
const LOOSE=350;    // сколько символов летает свободно внутри шара
const T0=.7;        // сколько секунд туча кружит, пока не сядет первый символ
const SPREAD=1.3;   // за сколько секунд печатаются все строки (сверху вниз, слева направо)
const FLY=.9;       // сколько летит один символ от тучи до своего места
const SPIN=1;       // скорость вращения тучи
const TURN=.07;     // скорость вращения всего шара
const MOUSE=.7;     // насколько шар поворачивается за мышкой
const HALO=.55;     // сила свечения за шаром
const NAME=[.58,.92];// когда при прокрутке рассыпается имя: от и до (0 — начало, 1 — конец первого экрана)
// Строки кода, которые бегут по шару: Java, HTML, JavaScript, CSS, SQL
const LINES=[
  '@RestController public class OrderController {',
  '<section id="work"><h2 class="title">Projects</h2></section>',
  'const res = await fetch(`/api/cars?limit=${n}`);',
  'SELECT c.brand, c.price FROM cars c WHERE c.status = \'ACTIVE\' ORDER BY c.price LIMIT 20;',
  'private final OrderService service;',
  '.card { display: grid; gap: 14px; border-radius: 18px; }',
  '@GetMapping("/api/orders/{id}") public Order get(@PathVariable long id) { return service.find(id); }',
  '<a class="btn" href="https://menugram.com.ua">Open site</a>',
  'export async function sendOrder(cart) { return api.post(\'/orders\', cart); }',
  'public record Car(String brand, int price, Status status) {}',
  '<img src="menu.webp" alt="Menu" loading="lazy">',
  'bot.on(\'message\', ctx => ctx.reply(menu.render(ctx.from.language_code)));',
  '@KafkaListener(topics = "orders") void onOrder(OrderEvent e) { notify(e); }',
  'INSERT INTO orders (cafe_id, total) VALUES ($1, $2) RETURNING id;',
  'const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);',
  '<button type="submit" data-id="42">Order</button>',
  'List<Car> cars = repo.findAll().stream().filter(Car::isActive).toList();',
  '@media (max-width: 760px) { nav { flex-wrap: wrap; } }',
  'useEffect(() => { load().then(setCars); }, []);',
  '<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"></head>',
  '@SpringBootApplication public class App { public static void main(String[] args) { SpringApplication.run(App.class, args); } }',
  'document.querySelectorAll(\'[data-i18n]\').forEach(el => el.textContent = t(el.dataset.i18n));',
  'FROM eclipse-temurin:21-jre COPY build/libs/app.jar /app.jar',
  'git commit -m "feat: telegram bot menu" && git push',
];
// ======================

const $=i=>document.getElementById(i),cv=$('sand'),FONT='700 48px "JetBrains Mono",ui-monospace,Menlo,Consolas,monospace';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const n=v=>v.toFixed(3);

// Подсветка кода: 0 имя, 1 ключевое слово, 2 строка или число, 3 тег, тип, аннотация, 4 скобки и знаки
const KW=/^(public|private|protected|final|static|void|class|record|interface|extends|return|new|this|const|let|var|async|await|function|export|import|default|if|else|for|while|try|catch|throw|SELECT|FROM|WHERE|ORDER|BY|LIMIT|INSERT|INTO|VALUES|RETURNING|COPY|git|display|gap)$/;
function paint(line){
  const out=[];
  for(const m of line.matchAll(/<\/?[A-Za-z!][\w-]*|\/?>|"[^"]*"|'[^']*'|`[^`]*`|@[A-Za-z]\w*|[A-Za-z_$][\w$-]*|\d[\w.]*|\s+|./g)){
    const w=m[0],c=/^(<|\/?>|@)/.test(w)?3:/^["'`\d]/.test(w)?2:/^[A-Za-z_$]/.test(w)?(KW.test(w)?1:/^[A-Z]/.test(w)?3:0):4;
    for(const ch of w)out.push([ch,c]);
  }
  return out;
}

// Волна отрыва идёт сверху и слева, с рваным краем
const WAVE=`float lift(vec2 u,float r){
  float n=.5+.25*sin(u.x*9.+u.y*13.)+.25*sin(u.x*23.-u.y*17.+2.);
  return .42*(.45*u.x+.55*u.y)+.13*n+.07*r;}
float hash(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
`;
const VS=`precision highp float;
attribute vec4 a;  // долгота, широта, радиус, время посадки
attribute vec4 b;  // номер буквы, случайные r1 r2, вид: 0..4 подсветка кода, 5 свободный символ, -1 песчинка
uniform vec2 uR,uCen,uRot;uniform float uRad,uT,uP,uTime,uD,uTail,uCalm,uSet;
varying float vA,vK,vG,vRot;varying vec3 vC;
${WAVE}
// Точка на шаре → место на экране (xy) и глубина (z): поворот, наклон к зрителю, перспектива
vec3 put(float lat,float lon,float r){
  vec3 P=r*vec3(cos(lat)*cos(lon),sin(lat),cos(lat)*sin(lon));
  float cy=cos(uRot.x),sy=sin(uRot.x),cx=cos(uRot.y),sx=sin(uRot.y);
  vec3 p=vec3(cy*P.x+sy*P.z,P.y,-sy*P.x+cy*P.z);p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
  return vec3(uCen+vec2(p.x,-p.y)*uRad*3.2/(3.2-p.z),p.z);
}
void main(){
  float r1=b.y,r2=b.z,H=uR.y,ta=uCalm>.5?0.:a.w,cls=b.w,free=step(4.5,cls);vK=step(cls,-.5);
  // Каждая строка бежит вокруг шара со своей скоростью, а вихрь то закручивается, то раскручивается
  float move=uCalm>.5?0.:uTime*${n(ROWSPIN)}*(.55+.9*hash(vec2(a.y*31.7,a.z*7.3)))+${n(SHEAR)}*sin(uTime*.23)*a.y;
  float lon=a.x+move;
  vec3 h=put(a.y,lon,a.z);vec2 d=put(a.y,lon-.02,a.z).xy-h.xy;
  float per=3.2/(3.2-h.z),depth=clamp(.5+.5*h.z,0.,1.);
  vec2 home=h.xy;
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
  // Цвет: подсветка кода, слегка смешанная с тёплыми и холодными полосами; задняя сторона тусклее
  vec3 syn=cls<.5?vec3(.88,.87,.96):cls<1.5?vec3(1.,.6,.48):cls<2.5?vec3(.82,.62,1.):cls<3.5?vec3(.45,.66,1.):cls<4.5?vec3(.52,.56,.74):vec3(.6,.66,.95);
  float band=.5+.5*sin(a.y*2.4+lon*1.4+uTime*.45);
  vec3 col=mix(syn,mix(vec3(.38,.56,1.),vec3(1.,.64,.52),band),.2)*mix(.1,1.,pow(depth,1.5))*mix(1.,.5,free);
  float s=uRad*${n(SIZE)}*per*mix(1.,.85,free);
  // Буква стоит вдоль своей строки; свободные чуть наклонены
  vRot=free>.5?(r1-.5)*.8:-atan(d.y,d.x);vRot+=(r1-.5)*14.*e;
  // Свободные символы всё время меняются, как бегущий код
  vG=b.x;if(free>.5&&uCalm<.5)vG=mod(b.x+floor(uTime*(1.+3.*r1)+r2*50.)*7.,uSet);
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
      vRot=mix((r2-.5)*5.+sin(uT*(.6+r1)+r1*17.)*1.3,vRot,g);
      vC=mix(syn*.9,vC,g);
      vA=smoothstep(0.,.5,uT)*mix(mix(.3,.75,d2),1.,g*g)*fade;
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

// Раскладка: строки кода идут по широтам шара, начала строк лежат на спиральных рукавах
function sphere(){
  const rnd=Math.random,stream=LINES.flatMap(l=>[...paint(l),[' ',0],[' ',0],[' ',0]]),pts=[];
  const set=[...new Set(stream.map(c=>c[0]).filter(c=>c!==' '))],ADV=SIZE*.53,TOP=1.3;
  let at=0;
  for(let lat=TOP,row=0;lat>=-TOP-1e-6;lat-=SIZE*GAP,row++){
    const cl=Math.cos(lat),len=Math.floor(2*Math.PI*cl/ADV*(FILL[0]+(FILL[1]-FILL[0])*rnd()));
    const start=(row%ARMS)/ARMS*6.2832+TWIST*lat+rnd()*.3;
    for(let k=0;k<len;k++){
      const [ch,cls]=stream[at++%stream.length];if(ch===' ')continue;
      // Строки «печатаются» сверху вниз и слева направо
      pts.push({lon:start-k*ADV/cl,lat,rad:1,ch,cls,ta:T0+SPREAD*Math.min(1,.62*(TOP-lat)/(2*TOP)+.38*k/len)});
    }
  }
  const solid=stream.filter(c=>c[0]!==' ');
  for(let j=0;j<LOOSE;j++){
    const [ch]=solid[Math.floor(rnd()*solid.length)];
    pts.push({lon:rnd()*6.2832,lat:Math.asin(rnd()*2-1)*.9,rad:.35+.55*Math.cbrt(rnd()),ch,cls:5,ta:T0+SPREAD*rnd()});
  }
  pts.forEach(o=>o.id=set.indexOf(o.ch));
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
    A.push(o.lon,o.lat,o.rad,o.ta);B.push(o.id,rnd(),rnd(),o.cls);
    A.push(o.lon,o.lat,o.rad,o.ta);B.push(0,rnd(),rnd(),-1);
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
    const dt=Math.min(.1,(now-last)/1000);last=now;if(!ready)return;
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
  return w>760?{x:w*.68,y:h*.5,r:Math.min(h*.32,w*.24)}:{x:w*.5,y:h*.48,r:Math.min(w*.38,h*.22)};
}
function scrollP(){const h=$('hero').offsetHeight-innerHeight*.2;return Math.max(0,Math.min(1,scrollY/h))}
// Имя с подписью едет вверх вместе со страницей и рассыпается у середины экрана (js/name.js); без анимаций просто гаснет
function who(p){const q=Math.max(0,Math.min(1,(p-NAME[0])/(NAME[1]-NAME[0])));if(window.nameScroll)nameScroll(q);else $('who').style.opacity=1-q}

// Без WebGL: неподвижный шар, который гаснет при прокрутке
function flat(pts){
  const d=Math.min(devicePixelRatio||1,2),g=cv.getContext('2d'),c=Math.cos(.32),s=Math.sin(.32);
  const COL=['#e1def5','#ff9a7a','#d19eff','#73a8ff','#858fbd','#99a8f2'];
  const draw=()=>{
    const w=cv.clientWidth,h=cv.clientHeight,b=ballBox(w,h);cv.width=w*d;cv.height=h*d;g.scale(d,d);
    g.textAlign='center';g.textBaseline='middle';
    pts.map(o=>{const X=o.rad*Math.cos(o.lat)*Math.cos(o.lon),Y=o.rad*Math.sin(o.lat),Z=o.rad*Math.cos(o.lat)*Math.sin(o.lon);return{o,x:X,y:c*Y-s*Z,z:s*Y+c*Z}})
      .sort((a,b)=>a.z-b.z).forEach(({o,x,y,z})=>{
        const per=3.2/(3.2-z),dep=Math.max(0,Math.min(1,.5+.5*z));
        g.font=FONT.replace('48px',b.r*SIZE*per+'px');g.fillStyle=COL[o.cls];g.globalAlpha=Math.max(.08,dep**1.5);
        g.fillText(o.ch,b.x+x*b.r*per,b.y-y*b.r*per);
      });
    g.globalAlpha=1;
  };
  const ro=new ResizeObserver(draw);ro.observe(cv);
  const sc=()=>{const p=scrollP();cv.style.opacity=1-p;who(p)};addEventListener('scroll',sc,{passive:true});sc();
}
}
