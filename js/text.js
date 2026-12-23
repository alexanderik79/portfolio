// Описания проектов: шар на первом экране рассыпается и улетает влево вверх, а здесь его символы
// прилетают вихрем из левого верхнего угла и складываются в текст. Собранный текст остаётся.
// Играет один раз для каждого проекта, когда до него долистали. Сам текст всё время лежит в странице, символы рисуются поверх.
{
// ===== Что менять =====
const SPREAD=1;    // за сколько секунд вылетают все символы (сверху вниз)
const FLY=1.4;     // сколько летит один символ от угла до своего места
const SPIN=4;      // скорость вращения вихря
const SWIRL=.17;   // ширина вихря относительно экрана
// ======================
const CODE='{}()<>[];:=/*+&|$#@!?.01',COL=[[225,222,245],[255,154,122],[209,158,255],[115,168,255],[153,168,242]];
const blocks=[...document.querySelectorAll('.case .say,.case .wide')],live=new Set();

function start(box){
  // Замер: где стоит каждая буква и какого она цвета. Координаты считаются от #work, чтобы холст ехал вместе со страницей
  box.classList.remove('swarm');
  const host=document.getElementById('work'),H=host.getBoundingClientRect(),B=box.getBoundingClientRect(),W=H.width;
  const y0=Math.min(0,B.top)-H.top,y1=Math.max(innerHeight,B.bottom)-H.top;
  const cv=document.createElement('canvas'),g=cv.getContext('2d'),d=Math.min(devicePixelRatio||1,2),list=[],r=document.createRange();
  cv.className='cloud';cv.setAttribute('aria-hidden','true');cv.style.top=y0+'px';cv.style.height=y1-y0+'px';cv.width=W*d;cv.height=(y1-y0)*d;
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
        const x=q.left-H.left+q.width/2,y=q.top-H.top-y0+(q.height-up-down)/2+up;
        top=Math.min(top,y);bot=Math.max(bot,y);
        list.push({ch,x,y,font,size,rgb,r1:Math.random(),r2:Math.random(),r3:Math.random(),c:COL[Math.random()*COL.length|0]});
      }
    }
  }
  if(!list.length)return;
  box.classList.add('swarm');
  list.sort((a,b)=>a.font<b.font?-1:a.font>b.font?1:0);
  for(const o of list)o.t=SPREAD*(.6*(o.y-top)/Math.max(1,bot-top)+.4*o.r3);
  host.append(cv);
  const vh=innerHeight,R=Math.min(Math.max(W,vh*.8),vh*1.3)*SWIRL;
  let t=0,last=0,raf=0;
  const job={end(){cancelAnimationFrame(raf);cv.remove();live.delete(job);box.classList.remove('swarm');box.classList.add('landed')}};
  live.add(job);
  const frame=now=>{
    t+=last?Math.min(.05,(now-last)/1000):0;last=now;
    if(t>=SPREAD+FLY){job.end();return}
    raf=requestAnimationFrame(frame);
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.textAlign='center';
    // Угол экрана в координатах холста: страницу могли прокрутить во время полёта
    const sky=-cv.getBoundingClientRect().top;
    let font='';
    for(const o of list){
      const k=(t-o.t)/FLY;if(k<=0)continue;
      const {r1,r2,r3}=o,q=Math.min(1,k),e=q<1?q*q*(3-2*q)*.55+(1-(1-q)**3)*.45:1,far=1-e,mid=o.size*.35;
      // Начало пути: за левым верхним углом. Дальше дуга к своему месту, а вокруг неё сужающийся вихрь
      const sx=-50-W*.1*r2+W*.2*r1*r1,sy=sky-50-vh*.12*r1+vh*.22*r2*r2;
      const th=r1*6.2832+t*SPIN*(1.25-.5*r2),rad=R*(.25+r2)*Math.sin(Math.PI*Math.min(1,e*1.15+.12))**1.2*far**.6;
      const bend=Math.sin(Math.PI*e)*vh*.1*(r3-.25),z=.5+.5*Math.sin(th);
      const x=sx+(o.x-sx)*e+Math.cos(th)*rad+bend,y=sy+(o.y-mid-sy)*e+Math.sin(th)*rad*.7-bend;
      // Вдали мелкий песок с редкими крупными символами, как при рассыпании шара
      const big=r3>.93?2.3:.75+.7*z,s=(1+(big-1)*Math.min(1,far*1.6))*d;
      const a=((r2-.5)*9+Math.sin(t*2+r1*17))*far,co=Math.cos(a)*s,si=Math.sin(a)*s;
      if(o.font!==font)g.font=font=o.font;
      g.setTransform(co,si,-si,co,x*d,y*d);
      g.globalAlpha=Math.min(1,q*7)*(1-far*(.6-.55*z));
      g.fillStyle=`rgb(${o.c.map((v,i)=>v+(o.rgb[i]-v)*e**3|0)})`;
      // Летят знаки кода, по дороге каждый превращается в свою букву
      g.fillText(e<.72?CODE[(r1*997+t*(2+4*r2)|0)%CODE.length]:o.ch,0,mid);
    }
  };
  raf=requestAnimationFrame(frame);
}

if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  for(const b of blocks)b.classList.add('swarm');
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){
    io.unobserve(e.target);const b=e.target.closest('.say,.wide');
    document.fonts.ready.then(()=>{if(b.classList.contains('swarm'))start(b)});
  }},{rootMargin:'0px 0px -15% 0px'});
  for(const b of blocks)io.observe(b.querySelector('p'));
  // Сменили язык или размер окна посреди полёта: сразу показать готовый текст
  const stop=()=>[...live].forEach(j=>j.end());
  document.getElementById('lang').addEventListener('click',stop,true);
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;stop()}});
  addEventListener('beforeprint',()=>{stop();blocks.forEach(b=>b.classList.remove('swarm'))});
}
}
