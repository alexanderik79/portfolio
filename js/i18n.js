// Четыре языка сайта. Тексты ищутся по data-i18n (содержимое), data-i18n-alt, data-i18n-aria, data-i18n-content.
// В aria можно передать подстановку через черту: data-i18n-aria="openTo|site.nl" → «Open site.nl»
{
const T={
uk:{
  meta:'Oleksandr Patsahan, Java & JavaScript Developer. Навички, проєкти та контакти.',
  nav:'Розділи',lang:'Мова',navSkills:'Навички',navWork:'Проєкти',navContact:'Контакти',
  skills:'Мої навички',
  s1:'Серверна частина',s1p:'Сервіси на Java і Node.js, які спілкуються через API та черги повідомлень.',
  s2:'Інтерфейси',s2p:'Те, що людина бачить і натискає.',
  s3:'Бази даних',s4:'Збірка та запуск',s5:'Тести та AI',
  work:'Проєкти',open:'Відкрити сайт',openTo:'Відкрити {0}',
  role:'Розробив сам: база даних, сервер та інтерфейс',stack:'Технології',
  schP:'Каталог сажотрусів у всіх провінціях Нідерландів. Людина вводить місто, обирає радіус, порівнює відгуки й зв’язується з майстром напряму.',
  schBig:'<b>400+</b> компаній у каталозі',
  schA1:'Головна сторінка з пошуком сажотруса за містом',schA2:'Пошук на телефоні',
  menuP:'Власний сайт із замовленнями для кафе та доставки, Telegram-бот із тим самим меню і кабінет, де видно замовлення, кур’єрів і виручку.',
  menuCafe:'Приклад кафе',menuBot:'Приклад бота',
  menuA1:'Сайт суші-бару з онлайн-замовленням',menuA2:'Меню з кошиком на телефоні',
  flowerP:'Telegram-бот і сайт для квіткового магазину. Букети замовляють у чаті або на сайті, а магазин обирає один із п’ятнадцяти стилів каталогу.',
  flA1:'Каталог у стилі «Лаванда»',flA2:'Каталог у стилі «Пудра»',flA3:'Каталог букетів із кошиком',flA4:'Каталог у стилі «Бордо»',flA5:'Каталог у нічному стилі',
  astroP:'Сайт-каталог для автосалонів. Менеджер додає авто з телефона, і воно одразу з’являється на сайті, у Telegram-каналі, на QR-наліпці для скла та в Stories.',
  astroClient:'Сайт клієнта',
  astroA1:'Список авто з цінами та статусами',astroA2:'Готова Stories з BMW X5',
  contact:'Напишіть мені'
},
en:{
  meta:'Oleksandr Patsahan, Java & JavaScript Developer. Skills, projects and contact.',
  nav:'Sections',lang:'Language',navSkills:'Skills',navWork:'Projects',navContact:'Contact',
  skills:'My skills',
  s1:'Backend',s1p:'Services in Java and Node.js that talk to each other through APIs and message queues.',
  s2:'Interfaces',s2p:'What people see and click.',
  s3:'Databases',s4:'Build & deploy',s5:'Testing & AI',
  work:'Projects',open:'Open site',openTo:'Open {0}',
  role:'Built solo: database, backend and interface',stack:'Tech stack',
  schP:'A directory of chimney sweeps across every province of the Netherlands. You enter a city, pick a radius, compare reviews and contact the sweep directly.',
  schBig:'<b>400+</b> companies in the directory',
  schA1:'Home page with a chimney sweep search by city',schA2:'Search on a phone',
  menuP:'A cafe or delivery service gets its own ordering website, a Telegram bot with the same menu, and a dashboard showing orders, couriers and revenue.',
  menuCafe:'Sample cafe',menuBot:'Sample bot',
  menuA1:'Sushi bar website with online ordering',menuA2:'Menu with a cart on a phone',
  flowerP:'A Telegram bot and website for a flower shop. Bouquets are ordered in the chat or on the site, and the shop picks one of fifteen catalogue styles.',
  flA1:'Catalogue in the Lavender style',flA2:'Catalogue in the Powder style',flA3:'Bouquet catalogue with a cart',flA4:'Catalogue in the Wine style',flA5:'Catalogue in the Night style',
  astroP:'A catalogue website for car dealerships. A manager adds a car from their phone, and it instantly appears on the site, in the Telegram channel, on a QR sticker for the windscreen and in Stories.',
  astroClient:'Client site',
  astroA1:'List of cars with prices and statuses',astroA2:'Finished Story with a BMW X5',
  contact:'Get in touch'
},
nl:{
  meta:'Oleksandr Patsahan, Java & JavaScript Developer. Vaardigheden, projecten en contact.',
  nav:'Secties',lang:'Taal',navSkills:'Vaardigheden',navWork:'Projecten',navContact:'Contact',
  skills:'Mijn vaardigheden',
  s1:'Backend',s1p:'Services in Java en Node.js die met elkaar praten via API’s en message queues.',
  s2:'Interfaces',s2p:'Wat mensen zien en aanklikken.',
  s3:'Databases',s4:'Bouwen en uitrollen',s5:'Testen en AI',
  work:'Projecten',open:'Bekijk de site',openTo:'Open {0}',
  role:'Zelf gebouwd: database, backend en interface',stack:'Technologie',
  schP:'Een overzicht van schoorsteenvegers in alle provincies van Nederland. Je vult een plaats in, kiest een straal, vergelijkt reviews en neemt direct contact op met de vakman.',
  schBig:'<b>400+</b> bedrijven in het overzicht',
  schA1:'Homepage met zoeken naar een schoorsteenveger per plaats',schA2:'Zoeken op de telefoon',
  menuP:'Een eigen bestelwebsite voor cafés en bezorgdiensten, een Telegram-bot met hetzelfde menu en een dashboard met bestellingen, koeriers en omzet.',
  menuCafe:'Voorbeeldcafé',menuBot:'Voorbeeldbot',
  menuA1:'Website van een sushibar met online bestellen',menuA2:'Menu met winkelwagen op de telefoon',
  flowerP:'Een Telegram-bot en website voor een bloemenwinkel. Boeketten bestel je in de chat of op de site, en de winkel kiest een van vijftien catalogusstijlen.',
  flA1:'Catalogus in de stijl Lavendel',flA2:'Catalogus in de stijl Poeder',flA3:'Boeketcatalogus met winkelwagen',flA4:'Catalogus in de stijl Bordeaux',flA5:'Catalogus in nachtstijl',
  astroP:'Een catalogussite voor autobedrijven. Een verkoper zet een auto erop vanaf de telefoon, en die verschijnt meteen op de site, in het Telegram-kanaal, op een QR-sticker voor de ruit en in Stories.',
  astroClient:'Site van een klant',
  astroA1:'Lijst met auto’s, prijzen en statussen',astroA2:'Kant-en-klare Story met een BMW X5',
  contact:'Neem contact op'
},
pl:{
  meta:'Oleksandr Patsahan, Java & JavaScript Developer. Umiejętności, projekty i kontakt.',
  nav:'Sekcje',lang:'Język',navSkills:'Umiejętności',navWork:'Projekty',navContact:'Kontakt',
  skills:'Moje umiejętności',
  s1:'Backend',s1p:'Serwisy w Javie i Node.js, które komunikują się przez API i kolejki wiadomości.',
  s2:'Interfejsy',s2p:'To, co człowiek widzi i klika.',
  s3:'Bazy danych',s4:'Budowanie i wdrażanie',s5:'Testy i AI',
  work:'Projekty',open:'Otwórz stronę',openTo:'Otwórz {0}',
  role:'Zbudowane samodzielnie: baza danych, backend i interfejs',stack:'Technologie',
  schP:'Katalog kominiarzy ze wszystkich prowincji Holandii. Wpisujesz miasto, wybierasz promień, porównujesz opinie i kontaktujesz się bezpośrednio z fachowcem.',
  schBig:'<b>400+</b> firm w katalogu',
  schA1:'Strona główna z wyszukiwaniem kominiarza według miasta',schA2:'Wyszukiwanie na telefonie',
  menuP:'Własna strona z zamówieniami dla kawiarni i dostaw, bot w Telegramie z tym samym menu oraz panel, w którym widać zamówienia, kurierów i utarg.',
  menuCafe:'Przykładowa kawiarnia',menuBot:'Przykładowy bot',
  menuA1:'Strona sushi baru z zamówieniami online',menuA2:'Menu z koszykiem na telefonie',
  flowerP:'Bot w Telegramie i strona dla kwiaciarni. Bukiety zamawia się na czacie lub na stronie, a kwiaciarnia wybiera jeden z piętnastu stylów katalogu.',
  flA1:'Katalog w stylu „Lawenda”',flA2:'Katalog w stylu „Puder”',flA3:'Katalog bukietów z koszykiem',flA4:'Katalog w stylu „Bordo”',flA5:'Katalog w stylu nocnym',
  astroP:'Strona-katalog dla salonów samochodowych. Menedżer dodaje auto z telefonu, a ono od razu pojawia się na stronie, w kanale na Telegramie, na naklejce z kodem QR na szybę i w Stories.',
  astroClient:'Strona klienta',
  astroA1:'Lista aut z cenami i statusami',astroA2:'Gotowe Stories z BMW X5',
  contact:'Napisz do mnie'
}};
const LANGS=Object.keys(T),KEY='lang';

// Язык: из ?lang=, потом сохранённый, потом язык браузера, иначе английский
function pick(){
  const q=new URLSearchParams(location.search).get('lang');if(LANGS.includes(q))return q;
  try{const s=localStorage.getItem(KEY);if(LANGS.includes(s))return s}catch{}
  for(const l of navigator.languages||[navigator.language]){const b=(l||'').slice(0,2).toLowerCase();if(b==='ru')return 'uk';if(LANGS.includes(b))return b}
  return 'en';
}
function text(d,spec){const [k,...a]=spec.split('|');return (d[k]??T.en[k]??'').replace(/\{(\d)\}/g,(_,i)=>a[i]??'')}

function apply(l){
  const d=T[l];document.documentElement.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(e=>{const v=text(d,e.dataset.i18n);if(/<b>/.test(v))e.innerHTML=v;else e.textContent=v});
  for(const [attr,to] of[['i18nAlt','alt'],['i18nAria','aria-label'],['i18nContent','content']])
    document.querySelectorAll(`[data-${attr.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())}]`).forEach(e=>e.setAttribute(to,text(d,e.dataset[attr])));
  document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
}

document.getElementById('lang').addEventListener('click',e=>{
  const l=e.target.closest('button')?.dataset.l;if(!l)return;
  try{localStorage.setItem(KEY,l)}catch{}
  const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',l);history.replaceState(null,'',u)}
  apply(l);
});
apply(pick());
}
