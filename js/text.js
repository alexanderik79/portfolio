// Блоки проектов: шар на первом экране рассыпается и улетает влево вверх, а здесь его символы
// прилетают вихрем из левого верхнего угла и складываются в блок целиком: логотип, текст, кнопки и снимки.
// Буквы садятся на места букв, а для картинок символы превращаются в цветные клетки, и из клеток проступает снимок.
// Играет один раз для каждого блока, когда до него долистали. Сама страница на месте, символы рисуются поверх.
{
// ===== Что менять =====
const SPREAD=1;    // за сколько секунд вылетают все символы (сверху вниз)
const FLY=1.4;     // сколько летит один символ от угла до своего места
const SPIN=4;      // скорость вращения вихря
const SWIRL=.17;   // ширина вихря относительно экрана
const FADE=.45;    // за сколько секунд клетки сменяются чётким снимком
const CELLS=innerWidth>760?1:.45; // сколько клеток в снимках: меньше = крупнее клетки и легче для телефона
// ======================
const CODE='{}()<>[];:=/*+&|$#@!?.01',COL=[[225,222,245],[255,154,122],[209,158,255],[115,168,255],[153,168,242]];
const blocks=[...document.querySelectorAll('.case .say,.case .wide,.case .scene,.case .fan')],live=new Set();
const rand=()=>({r1:Math.random(),r2:Math.random(),r3:Math.random(),c:COL[Math.random()*COL.length|0]});

// Буквы: где стоит каждая и какого она цвета
function letters(box,ox,oy,g,list){
  const r=document.createRange();
  for(const el of box.querySelectorAll('h3 span,p,.stack li,.go a')){
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    for(let t;t=w.nextNode();){
      const s=getComputedStyle(t.parentElement),size=parseFloat(s.fontSize),font=`${s.fontWeight} ${size}px ${s.fontFamily}`;
      const rgb=s.color.match(/[\d.]+/g).slice(0,3).map(Number);
      g.font=font;const m=g.measureText('x'),up=m.fontBoundingBoxAscent,down=m.fontBoundingBoxDescent;
      for(let i=0;i<t.length;i++){
        const ch=t.data[i];if(!ch.trim())continue;
        r.setStart(t,i);r.setEnd(t,i+1);const q=r.getBoundingClientRect();if(!q.width)continue;
        list.push({ch,x:q.left-ox+q.width/2,y:q.top-oy+(q.height-up-down)/2+up,font,size,rgb,...rand()});
      }
    }
  }
}
// Клетки: уменьшенная копия элемента (рамка и снимок), каждый её пиксель — одна клетка
function cells(el,count,ox,oy,list){
  const w=el.offsetWidth,h=el.offsetHeight,cell=Math.max(3,Math.sqrt(w*h/count)),nx=Math.round(w/cell),ny=Math.round(h/cell);
  if(!nx||!ny)return;
  const c=document.createElement('canvas'),k=c.getContext('2d',{willReadFrequently:true}),st=getComputedStyle(el);c.width=nx;c.height=ny;
  k.scale(nx/w,ny/h);k.imageSmoothingQuality='high';
  k.beginPath();k.roundRect(0,0,w,h,parseFloat(st.borderTopLeftRadius)||0);k.clip();
  k.fillStyle=st.backgroundColor;k.fillRect(0,0,w,h);
  const img=el.tagName==='IMG'?el:el.querySelector('img');
  if(img&&img.naturalWidth)img===el?k.drawImage(img,0,0,w,h):k.drawImage(img,img.offsetLeft-(img.offsetParent===el?0:el.offsetLeft),img.offsetTop-(img.offsetParent===el?0:el.offsetTop),img.offsetWidth,img.offsetHeight);
  let px;try{px=k.getImageData(0,0,nx,ny).data}catch{return} // открыто как файл с диска: снимок просто проявится
  // Телефоны в веере повёрнуты: поворачиваем и клетки
  const q=el.getBoundingClientRect(),cx=q.left+q.width/2-ox,cy=q.top+q.height/2-oy,m=new DOMMatrix(st.transform==='none'?'':st.transform),turn=Math.atan2(m.b,m.a),co=Math.cos(turn),si=Math.sin(turn),sw=w/nx,sh=h/ny;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const o=(j*nx+i)*4;if(px[o+3]<110)continue;
    const u=(i+.5)*sw-w/2,v=(j+.5)*sh-h/2;
    list.push({x:cx+u*co-v*si,y:cy+u*si+v*co,turn,sw:sw+.6,sh:sh+.6,size:Math.max(9,cell*1.2),font:'',rgb:[px[o],px[o+1],px[o+2]],...rand()});
  }
}

function start(box){
  box.classList.remove('swarm');
  // Координаты считаются от #work, чтобы холст ехал вместе со страницей
  const host=document.getElementById('work'),H=host.getBoundingClientRect(),B=box.getBoundingClientRect(),W=H.width,vh=innerHeight;
  const y0=Math.min(0,B.top-40)-H.top,y1=Math.max(vh,B.bottom+60)-H.top,ox=H.left,oy=H.top+y0;
  const cv=document.createElement('canvas'),g=cv.getContext('2d'),pics=box.matches('.scene,.fan'),d=Math.min(devicePixelRatio||1,pics?1.5:2),list=[];
  cv.className='cloud';cv.setAttribute('aria-hidden','true');cv.style.top=y0+'px';cv.style.height=y1-y0+'px';cv.width=W*d;cv.height=(y1-y0)*d;
  // Порядок важен: что ближе к зрителю, то рисуется позже
  if(box.matches('.scene'))[...box.children].forEach((e,i)=>cells(e,(i?600:2100)*CELLS,ox,oy,list));
  else if(box.matches('.fan'))for(const i of[0,4,1,3,2])cells(box.children[i],520*CELLS,ox,oy,list);
  else{
    box.querySelectorAll('h3 img').forEach(e=>cells(e,900,ox,oy,list));
    box.querySelectorAll('.go .main').forEach(e=>cells(e,110,ox,oy,list));
    letters(box,ox,oy,g,list);
  }
  if(!list.length){box.classList.add('landed');return}
  box.classList.add('swarm');
  if(!pics)list.sort((a,b)=>a.font<b.font?-1:a.font>b.font?1:0);
  let top=1e9,bot=0;for(const o of list){top=Math.min(top,o.y);bot=Math.max(bot,o.y)}
  for(const o of list)o.t=SPREAD*(.6*(o.y-top)/Math.max(1,bot-top)+.4*o.r3);
  host.append(cv);
  const R=Math.min(Math.max(W,vh*.8),vh*1.3)*SWIRL,END=SPREAD+FLY;
  let t=0,last=0,raf=0,done=false;
  const show=()=>{done=true;box.classList.remove('swarm');box.classList.add('landed')};
  const job={end(){cancelAnimationFrame(raf);cv.remove();live.delete(job);if(!done)show()}};
  live.add(job);
  const frame=now=>{
    t+=last?Math.min(.1,(now-last)/1000):0;last=now;
    if(t>=END+FADE){job.end();return}
    raf=requestAnimationFrame(frame);
    // Всё собралось: под клетками появляется настоящий блок, а холст тает
    if(t>=END){if(!done)show();cv.style.opacity=1-(t-END)/FADE;if(cv.full)return;cv.full=true}
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);g.textAlign='center';
    // Угол экрана в координатах холста: страницу могли прокрутить во время полёта
    const sky=-cv.getBoundingClientRect().top;
    let font='';
    for(const o of list){
      const k=(t-o.t)/FLY;if(k<=0)continue;
      const {r1,r2,r3}=o,q=Math.min(1,k),e=q<1?q*q*(3-2*q)*.55+(1-(1-q)**3)*.45:1,far=1-e,tile=!o.ch,mid=tile?0:o.size*.35;
      const e3=e*e*e,c=o.c,p=o.rgb;
      g.fillStyle=`rgb(${c[0]+(p[0]-c[0])*e3|0},${c[1]+(p[1]-c[1])*e3|0},${c[2]+(p[2]-c[2])*e3|0})`;
      let x=o.x,y=o.y-mid,z=1,a=o.turn||0,s=d;
      if(far){
        // Начало пути: за левым верхним углом. Дальше дуга к своему месту, а вокруг неё сужающийся вихрь
        const sx=-50-W*.1*r2+W*.2*r1*r1,sy=sky-50-vh*.12*r1+vh*.22*r2*r2;
        const th=r1*6.2832+t*SPIN*(1.25-.5*r2),rad=R*(.25+r2)*Math.sin(Math.PI*Math.min(1,e*1.15+.12))**1.2*far**.6;
        const bend=Math.sin(Math.PI*e)*vh*.1*(r3-.25);z=.5+.5*Math.sin(th);
        x=sx+(x-sx)*e+Math.cos(th)*rad+bend;y=sy+(y-sy)*e+Math.sin(th)*rad*.7-bend;
        // Вдали мелкий песок с редкими крупными символами, как при рассыпании шара
        s*=1+((r3>.93?2.3:.75+.7*z)-1)*Math.min(1,far*1.6);
        a+=((r2-.5)*9+Math.sin(t*2+r1*17))*far;
      }
      const co=Math.cos(a)*s,si=Math.sin(a)*s;
      g.setTransform(co,si,-si,co,x*d,y*d);
      g.globalAlpha=far?Math.min(1,q*7)*(1-far*(.6-.55*z)):1;
      if(tile&&e>.72){const f=.35+.65*(e-.72)/.28;g.fillRect(-o.sw*f/2,-o.sh*f/2,o.sw*f,o.sh*f);continue}
      const fo=tile?`700 ${o.size|0}px "JetBrains Mono",monospace`:o.font;if(fo!==font)g.font=font=fo;
      // Летят знаки кода, по дороге каждый превращается в свою букву или клетку
      g.fillText(tile||e<.72?CODE[(r1*997+t*(2+4*r2)|0)%CODE.length]:o.ch,0,tile?o.size*.35:mid);
    }
  };
  raf=requestAnimationFrame(frame);
}

if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  for(const b of blocks)b.classList.add('swarm');
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){
    const b=e.target;io.unobserve(b);
    // Ждём шрифт и снимки, но недолго
    const imgs=[...b.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}));
    Promise.race([Promise.all([document.fonts.ready,...imgs]),new Promise(r=>setTimeout(r,900))]).then(()=>{if(b.classList.contains('swarm'))start(b)});
  }},{threshold:.3});
  for(const b of blocks)io.observe(b);
  // Сменили язык или размер окна посреди полёта: сразу показать готовый блок
  const stop=()=>[...live].forEach(j=>j.end());
  document.getElementById('lang').addEventListener('click',stop,true);
  let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;stop()}});
  addEventListener('beforeprint',()=>{stop();blocks.forEach(b=>b.classList.remove('swarm'))});
}
}
