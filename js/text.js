// Описания проектов: символы кружат тучей, как на первом экране, и собираются в текст. Собранный текст остаётся.
// Играет один раз для каждого проекта, когда до него долистали. Сам текст всё время лежит в странице, туча рисуется поверх.
{
// ===== Что менять =====
const T0=.45;     // сколько секунд туча кружит, пока не сядет первый символ
const SPREAD=1.1; // за сколько секунд садятся все символы (сверху вниз)
const FLY=1.15;   // сколько летит один символ от тучи до своего места
const SPIN=1.5;   // скорость вращения тучи
const WIDE=.62;   // размер тучи относительно блока текста
// ======================
const CODE='{}()<>[];:=/*+&|$#@!?.01',COL=[[225,222,245],[255,154,122],[209,158,255],[115,168,255],[153,168,242]];
const blocks=[...document.querySelectorAll('.case .say,.case .wide')],live=new Set();

function start(box){
  // Замер: где стоит каждая буква и какого она цвета
  box.classList.remove('swarm');
  const host=box.closest('.case'),H=host.getBoundingClientRect(),B=box.getBoundingClientRect();
  const cv=document.createElement('canvas'),g=cv.getContext('2d'),d=Math.min(devicePixelRatio||1,2),list=[],r=document.createRange();
  cv.className='cloud';cv.setAttribute('aria-hidden','true');cv.width=H.width*d;cv.height=H.height*d;
  let top=1e9,bot=0;
  for(const el of box.querySelectorAll('p,.stack li')){
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    for(let t;t=w.nextNode();){
      const s=getComputedStyle(t.parentElement),size=parseFloat(s.fontSize),font=`${s.fontWeight} ${size}px ${s.fontFamily}`;
      const rgb=s.color.match(/[\d.]+/g).slice(0,3).map(Number);
      g.font=font;const m=g.measureText('x'),up=m.fontBoundingBoxAscent,down=m.fontBoundingBoxDescent;
      for(let i=0;i<t.length;i++){
        const ch=t.data[i];if(!ch.trim())continue;
        r.setStart(t,i);r.setEnd(t,i+1);const q=r.getBoundingClientRect();if(!q.width)continue;
        const x=q.left-H.left+q.width/2,y=q.top-H.top+(q.height-up-down)/2+up;
        top=Math.min(top,y);bot=Math.max(bot,y);
        list.push({ch,x,y,font,size,rgb,r1:Math.random(),r2:Math.random(),c:COL[Math.random()*COL.length|0]});
      }
    }
  }
  box.classList.add('swarm');
  if(!list.length){box.classList.remove('swarm');return}
  list.sort((a,b)=>a.font<b.font?-1:a.font>b.font?1:0);
  for(const o of list)o.t=T0+SPREAD*(.85*(o.y-top)/Math.max(1,bot-top)+.15*o.r1);
  host.append(cv);
  const cx=B.left-H.left+B.width/2,cy=(top+bot)/2,RX=Math.max(B.width*WIDE,170),RY=Math.max((bot-top)*WIDE,110);
  let t=0,last=0,raf=0;
  const job={end(){cancelAnimationFrame(raf);cv.remove();live.delete(job);box.classList.remove('swarm');box.classList.add('landed')}};
  live.add(job);
  const frame=now=>{
    t+=last?Math.min(.05,(now-last)/1000):0;last=now;
    if(t>=T0+SPREAD+FLY){job.end();return}
    raf=requestAnimationFrame(frame);
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.textAlign='center';
    let font='';
    for(const o of list){
      const k=Math.max(0,Math.min(1,(t-o.t)/FLY)),e=k*k*k*(k*(k*6-15)+10),{r1,r2}=o;
      // Туча: наклонный вихрь, ближние символы крупнее и ярче
      const th=r1*6.2832+t*SPIN*(1.7-r2)+Math.sin(t*.9+r2*9)*.25,rad=(.12+.88*Math.sqrt(r2))*(1+.18*Math.sin(t*1.4+r1*31)),z=.5+.5*Math.sin(th);
      const X=cx+Math.cos(th)*RX*rad,Y=cy+Math.sin(th)*RY*.6*rad+(r1-.5)*RY*.8;
      const s=(1+(.7+1.1*z-1)*(1-e))*d,a=((r2-.5)*5+Math.sin(t*(.8+r1)+r1*17)*1.2)*(1-e),co=Math.cos(a)*s,si=Math.sin(a)*s;
      if(o.font!==font)g.font=font=o.font;
      // Поворот вокруг середины буквы, а не вокруг линии строки
      const mid=o.size*.35,x=X+(o.x-X)*e,y=Y+(o.y-mid-Y)*e;
      g.setTransform(co,si,-si,co,x*d,y*d);
      g.globalAlpha=Math.min(1,t/.35)*(.35+.6*z+(1-.35-.6*z)*e);
      g.fillStyle=`rgb(${o.c.map((v,i)=>v+(o.rgb[i]-v)*e|0)})`;
      // В туче летят знаки кода, по дороге каждый превращается в свою букву
      g.fillText(k<.35?CODE[(r1*997+t*(2+4*r2)|0)%CODE.length]:o.ch,0,mid);
    }
  };
  raf=requestAnimationFrame(frame);
}

if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  for(const b of blocks)b.classList.add('swarm');
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){
    io.unobserve(e.target);const b=e.target.closest('.say,.wide');
    document.fonts.ready.then(()=>{if(b.classList.contains('swarm'))start(b)});
  }},{rootMargin:'0px 0px -22% 0px'});
  for(const b of blocks)io.observe(b.querySelector('p'));
  // Сменили язык или размер окна посреди полёта: сразу показать готовый текст
  const stop=()=>[...live].forEach(j=>j.end());
  document.getElementById('lang').addEventListener('click',stop,true);
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;stop()}});
  addEventListener('beforeprint',()=>{stop();blocks.forEach(b=>b.classList.remove('swarm'))});
}
}
