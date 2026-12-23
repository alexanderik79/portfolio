// Падающие звёзды из нулей и единиц: изредка пролетают на фоне, позади текста, карточек и снимков
{
// ===== Что менять =====
const PAUSE=[1.5,4];   // пауза между звёздами в секундах: от и до (больше = реже)
const SPEED=[420,760]; // скорость, пикселей в секунду
const LEN=[9,16];      // сколько цифр в хвосте
const SIZE=[13,20];    // размер цифр
const BRIGHT=.9;       // яркость, от 0 до 1
// ======================
const cv=document.getElementById('stars'),g=cv.getContext('2d'),COL=['115,168,255','209,158,255','255,154,122','190,205,255'];
const pick=([a,b])=>a+(b-a)*Math.random();
let list=[],raf=0,last=0,timer=0,w=0,h=0,d=1;

function size(){d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d}
function launch(){
  // Летит из правой верхней части влево вниз, каждая под своим углом
  const an=Math.PI-(.32+.38*Math.random()),n=Math.round(pick(LEN)),s=pick(SIZE)*(w<700?.85:1),right=Math.random()<.5;
  list.push({x:right?w+20:w*(.35+.65*Math.random()),y:right?h*.55*Math.random():-20,an,v:pick(SPEED)*(w<700?.7:1),s,t:0,life:1.6+1.2*Math.random(),
    c:COL[Math.random()*COL.length|0],bits:Array.from({length:n},()=>Math.random()<.5?'0':'1')});
  if(!raf){last=0;raf=requestAnimationFrame(frame)}
  next();
}
function next(){clearTimeout(timer);timer=setTimeout(()=>document.hidden?next():launch(),pick(PAUSE)*1000)}
function frame(now){
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
  g.textAlign='center';g.textBaseline='middle';
  list=list.filter(o=>(o.t+=dt)<o.life);
  for(const o of list){
    const k=o.t/o.life,fade=Math.min(1,k*6)*Math.min(1,(1-k)*2.5),cx=Math.cos(o.an),sy=Math.sin(o.an),n=o.bits.length;
    o.x+=cx*o.v*dt;o.y+=sy*o.v*dt;
    if(Math.random()<dt*9)o.bits[Math.random()*n|0]=Math.random()<.5?'0':'1';
    g.font=`700 ${o.s}px "JetBrains Mono",monospace`;
    // Первая цифра яркая, хвост тает и мельчает
    o.bits.forEach((b,i)=>{
      const f=1-i/n,z=(.6+.4*f)*d,q=i*o.s*.78;
      g.setTransform(z,0,0,z,(o.x-cx*q)*d,(o.y-sy*q)*d);
      g.fillStyle=i?`rgba(${o.c},${BRIGHT*fade*f**1.1})`:`rgba(255,255,255,${Math.min(1,BRIGHT*1.4)*fade})`;
      g.fillText(b,0,0);
    });
  }
  raf=list.length?requestAnimationFrame(frame):0;
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){size();new ResizeObserver(size).observe(cv);timer=setTimeout(launch,3000)}
}
