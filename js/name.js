// Имя и подпись на первом экране: прилетают из той же тучи, что и шар, а при прокрутке рассыпаются и улетают влево вверх.
// Летают сами буквы имени и подписи. Текст всё время лежит в странице, буквы рисуются поверх.
{
// ===== Что менять =====
const T0=.7;       // сколько секунд туча кружит, пока не сядет первый символ (как у шара в main.js)
const SPREAD=1.3;  // за сколько секунд садятся все символы
const FLY=.9;      // сколько летит один символ
const SPIN=1;      // скорость вращения тучи
// ======================
const COL=[[225,222,245],[255,154,122],[209,158,255],[115,168,255],[153,168,242]],SOLID=.1;
const who=document.getElementById('who'),cv=document.getElementById('name'),g=cv.getContext('2d');
let list=[],d=1,W=0,H=0,done=false,clear=true;

// Замер: места букв относительно блока
function measure(){
  d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;list=[];
  const B=who.getBoundingClientRect(),r=document.createRange();
  for(const el of who.querySelectorAll('h1,p')){
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),s=getComputedStyle(el),size=parseFloat(s.fontSize),font=`${s.fontWeight} ${size}px ${s.fontFamily}`;
    g.font=font;const m=g.measureText('x'),up=m.fontBoundingBoxAscent,down=m.fontBoundingBoxDescent;
    for(let t;t=w.nextNode();)for(let i=0;i<t.length;i++){
      if(!t.data[i].trim())continue;
      r.setStart(t,i);r.setEnd(t,i+1);const q=r.getBoundingClientRect();
      list.push({ch:t.data[i],x:q.left-B.left+q.width/2,y:q.top-B.top+(q.height-up-down)/2+up-size*.35,size,font,rgb:[243,238,236],
        // В туче буквы имени крупнее букв подписи, но меньше, чем на месте
        far:el.tagName==='H1'?.3:.75,r1:Math.random(),r2:Math.random(),c:COL[Math.random()*COL.length|0]});
    }
  }
  const w=Math.max(...list.map(o=>o.x)),h=Math.max(...list.map(o=>o.y));
  for(const o of list){o.u=o.x/w;o.v=o.y/h;o.ta=T0+SPREAD*Math.min(1,.55*o.v+.35*o.u+.1*o.r1)}
}
const wipe=()=>{if(!clear){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);clear=true}};
function begin(){wipe();clear=false;g.textAlign='center';g.globalAlpha=1;return who.getBoundingClientRect()}
let font='';
function put(o,ch,x,y,s,a,al,rgb){
  if(al<.01)return;
  const co=Math.cos(a)*s*d,si=Math.sin(a)*s*d;
  if(o.font!==font)g.font=font=o.font;
  g.setTransform(co,si,-si,co,x*d,y*d);g.globalAlpha=al;g.fillStyle=`rgb(${rgb[0]|0},${rgb[1]|0},${rgb[2]|0})`;g.fillText(ch,0,o.size*.35);
}
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);

// Сборка: те же кольца тучи, что и у шара
function gather(t){
  const B=begin(),box=W>760?[W*.68,H*.5]:[W*.5,H*.48],M=Math.min(W,H*1.15),out=1-Math.max(0,Math.min(1,(t-T0-SPREAD)/SOLID));font='';
  for(const o of list){
    const k=Math.max(0,Math.min(1,1-(o.ta-t)/FLY)),e=k*k*k*(k*(k*6-15)+10),{r1,r2}=o,far=1-e;
    const th=r1*6.2832+t*SPIN*(1.7-r2)+Math.sin(t*.7+r2*9)*.25,rad=M*(.08+.5*Math.sqrt(r2))*(1+.25*Math.sin(t*1.1+r1*31)),z=.5+.5*Math.sin(th);
    const x=box[0]+Math.cos(th)*1.3*rad,y=box[1]+Math.sin(th)*.42*rad+(r1-.5)*.35*M;
    const s=1+(o.far*(.7+.8*z)-1)*far,a=((r2-.5)*5+Math.sin(t*(.6+r1)+r1*17)*1.3)*far;
    put(o,o.ch,x+(B.left+o.x-x)*e,y+(B.top+o.y-y)*e,s,a,Math.min(1,t/.5)*(.3+.45*z+(1-.3-.45*z)*e)*out,mix(o.c,o.rgb,e*e*e));
  }
}
// Рассыпание: q от 0 до 1, волна идёт сверху и слева, как у шара
function scatter(q){
  const B=begin(),t=performance.now()/1000,on=q>0?1:0;font='';
  for(const o of list){
    const {r1,r2,u,v}=o,n=.5+.25*Math.sin(u*9+v*13)+.25*Math.sin(u*23-v*17+2),l=Math.max(0,Math.min(1,(q-.06-(.4*(.45*u+.55*v)+.1*n+.06*r1))/.42)),e=l**1.6;
    const hx=(B.left+o.x)/H,hy=(B.top+o.y)/H,w=t*.35;
    const x=B.left+o.x+H*(-(.15+.5*r1)*e*Math.min(1,W/H*1.1)+(Math.sin(hy*9+l*6+w+r1*1.3)+.5*Math.sin(hx*17-w*1.7+r2*3))*.07*l);
    const y=B.top+o.y+H*(-(.12+.55*r2*r2)*e+(Math.cos(hx*8+l*5-w+r2*1.3)+.5*Math.cos(hy*15+w*1.4+r1*3))*.07*l);
    const g1=1-Math.max(0,Math.min(1,(l-.5)/.5)),s=1+(o.far*(.8+.6*r2)-1)*Math.min(1,l*1.6);
    put(o,o.ch,x,y,s,(r1-.5)*9*e,on*g1,mix(o.rgb,o.c,Math.min(1,l*3)));
  }
}

// Шар (main.js) ждёт те же шрифты, чтобы имя и шар начинали вместе
window.codeFonts=Promise.race([Promise.all([400,500,700].map(w=>document.fonts.load(w+' 20px "JetBrains Mono"'))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  who.classList.add('fly');
  const finish=()=>{done=true;who.classList.remove('fly');wipe()};
  // Вызывает main.js на каждом кадре: насколько имя уже рассыпалось
  window.nameScroll=q=>{
    if(!done)return;
    who.style.opacity=q>0?0:1;
    if(q>0&&q<1)scatter(q);else wipe();
  };
  codeFonts.then(()=>{
    measure();
    let bw=who.offsetWidth,bh=innerWidth;
    addEventListener('resize',()=>{if(who.offsetWidth!==bw||innerWidth!==bh||cv.clientHeight!==H){bw=who.offsetWidth;bh=innerWidth;measure()}});
    if(scrollY>innerHeight*.04)return finish();
    let t=0,last=0;
    requestAnimationFrame(function step(now){
      // Часы общие с шаром; свои нужны, только если шара нет. Если листают раньше времени, имя собирается быстрее
      t+=last?Math.min(.1,(now-last)/1000)*(scrollY>innerHeight*.04?6:1):0;last=now;
      if(window.ballClock!==undefined)t=ballClock;
      if(t>=T0+SPREAD)who.classList.remove('fly');
      if(t>=T0+SPREAD+SOLID)return finish();
      gather(t);requestAnimationFrame(step);
    });
  });
}
}
