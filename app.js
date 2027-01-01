const $ = (s) => document.querySelector(s);

/* ---- results. Sources: portfolio PDF (cases with a proof image) and the Meta and Google ad accounts, read 1 Jan 2027 ---- */
const RESULTS = [
  { x: 37.32, name: 'Coffee', spent: 79019.09, sales: 2948630.92, conversions: 1603.55, proof: 'proof-coffee', size: [816, 836], from: 'Google Ads, December 2026',
    did: ['Reduced cost per conversion from 62.87 EGP in November to 49.28 EGP in December', 'Gave the main product lines their own campaigns and budgets', 'Ran three Performance Max campaigns and two search campaigns, one of them for Black Friday', 'About a fifth of the sales came from the search campaign that includes the brand name'] },
  { x: 10.05, name: "Women's fashion", spent: 133129.84, sales: 1337868, orders: 1397, proof: 'proof-fashion', size: [619, 519], from: 'Meta Ads Manager, November 2026',
    did: ['Spent 66% more than in October and the return went up, from 9.86', 'Put most of the budget behind ads that were already selling', 'Tested new photos, videos and customer-style content for every drop'] },
  { x: 9.16, name: 'A new store, first ads', spent: 15749.56, sales: 144330, orders: 256, proof: 'proof-newstore', size: [642, 374], from: 'Meta Ads Manager, 24 to 31 December 2026',
    did: ['Launched the first ads on a brand new ad account', 'Sent new product ads straight to the product', 'Moved budget between campaigns as the orders came in'] },
  { x: 5.96, name: 'Jackets and knitwear', spent: 69271.05, sales: 412970, orders: 358, proof: 'proof-jackets', size: [643, 519], from: 'Meta Ads Manager, December 2026',
    did: ['Gave every product its own campaign', 'Let proven videos run alone in an ad set', 'Ran customer videos next to the studio ones'] },
  { x: 9.01, name: 'Kitchenware', spent: 23352, sales: 210324, orders: 162, proof: 'proof-kitchen', size: [2148, 1036], from: 'Meta Ads Manager, February 2026',
    did: ["Targeted people similar to the brand's past buyers", 'Showed the dishes in real homes and sold them in bundles', 'Scaled winners daily and cut anything that got expensive'] },
  { x: 5.45, name: 'Food brand', spent: 35774, sales: 195100, orders: 95, proof: 'proof-food', size: [1014, 292], from: 'Meta Ads Manager, 1 to 10 February 2026',
    did: ['Built seasonal bundles to lift the value of each order', 'Used premium photos and customer-style videos to earn trust', 'Moved budget every day to the ads selling best'] },
  { x: 4.69, name: 'Menswear', spent: 20694, sales: 96961, orders: 37, proof: 'proof-menswear', size: [2276, 850], from: 'Meta Ads Manager, 26 September to 30 October 2025',
    did: ['Took over after 7,000 EGP had gone with almost no sales', 'Rebuilt the account and ran try-on videos and fabric close-ups', 'Improved the product pages those ads opened'] },
];
const egp = (n) => `${n.toLocaleString('en-US')} EGP`;
const el = (tag, text, props) => Object.assign(document.createElement(tag), text && { textContent: text }, props);
RESULTS.sort((a, b) => b.x - a.x).forEach((r, i) => {
  const row = el('details', '', { open: false });
  const head = el('summary');
  const what = el('b', r.name);
  what.append(el('em', r.from.split(',')[0]));
  const amount = (value, title) => {
    const span = el('span', Math.round(value).toLocaleString('en-US'));
    span.dataset.label = title + ' (EGP)';
    return span;
  };
  const icon = el('i');
  icon.setAttribute('aria-hidden', 'true');
  head.append(what, amount(r.spent, 'Spend'), amount(r.sales, 'Sales'), el('strong', r.x + '×'), icon);
  const did = el('ul');
  did.append(...r.did.map((t) => el('li', t)));
  const words = el('div');
  const outcome = r.conversions
    ? `${r.conversions.toLocaleString('en-US')} attributed conversions at ${egp(+(r.spent / r.conversions).toFixed(2))} each. Google can split credit across ads. ${r.from}.`
    : `${r.orders.toLocaleString('en-US')} orders at ${egp(Math.round(r.spent / r.orders))} in ads each, average order ${egp(Math.round(r.sales / r.orders))}. ${r.from}.`;
  words.append(el('h3', 'What I did'), did, el('p', outcome, { className: 'from' }));
  const body = el('div', '', { className: 'case' });
  body.append(words);
  if (r.proof) {
    body.append(el('img', '', { src: 'assets/' + r.proof + '.jpg', alt: 'Screenshot from ' + r.from, loading: 'lazy', width: r.size[0], height: r.size[1] }));
    if (r.proof === 'proof-food') words.append(el('p', 'The order count uses website purchases in Results. Orders created is a separate metric.', {className:'from'}));
  }
  if (r.conversions) words.append(el('p', 'Original screenshot predates the latest report by two attributed conversions.', {className:'from'}));
  const key = r.proof.replace('proof-', '');
  if (['fashion','coffee','jackets','newstore'].includes(key)) {
    const link = el('a', 'Compare periods ↑', {href:'#ads', className:'compare'});
    link.dataset.goal = key;
    words.append(link);
  }
  row.id = r.proof;
  row.append(head, body);
  $('#results').append(row);
});

const big = $('#big');
const preview = $('#big img');
const zoom = $('#zoom');
function toggleZoom(large) {
  preview.parentElement.classList.toggle('large', large);
  preview.parentElement.scrollTo(0, 0);
  zoom.textContent = large ? 'Zoom out' : 'Zoom in';
}
for (const img of document.querySelectorAll('.pics img, .case img')) {
  const button = el('button', '', { type: 'button', className: 'shot' });
  button.setAttribute('aria-label', 'Enlarge ' + img.alt);
  img.replaceWith(button);
  button.append(img);
  button.onclick = () => {
    preview.src = img.src;
    preview.alt = img.alt;
    toggleZoom(false);
    big.showModal();
  };
}
zoom.onclick = () => toggleZoom(!preview.parentElement.matches('.large'));
$('#close').onclick = () => big.close();
big.onclick = event => { if (event.target === big) big.close(); };

const menu = $('#menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  if (open) $('#links a').focus();
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => { if (event.target !== menu) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
// Periods contain spend, attributed value and the platform's purchase or conversion count.
const cases = {
  fashion: {
    label: 'Fashion', title: 'More orders.', accent: 'Less per order.',
    decision: 'I put more budget behind ads that were already converting and tested new photos, videos and customer-style clips with each collection.',
    tradeoff: 'From October to November, spend rose 65.9% and cost per purchase fell 2.9%. The gain didn’t last. December spend fell 59.0% and attributed sales fell 75.5%.',
    months: [[80242.84,790954.11,818],[133129.84,1337868,1397],[54536.56,327172,350]],
    note: 'The screenshot shows November. Meta attributes purchases to ads using the settings of each ad set.',
    topic: 'grow sales with Meta ads'
  },
  coffee: {
    label: 'Coffee', title: 'More conversions.', accent: 'Less spend.',
    decision: 'I split budgets by product line, with three Performance Max and two Search campaigns. A Search campaign that included the brand name contributed about a fifth of December’s value.',
    tradeoff: 'November value rose 66.7% on 9.3% more spend. In December, spend fell 11.3% and value slipped 3.0%, while conversions rose 13.1%.',
    months: [[81491.62,1822331.91,1010.73],[89100.83,3038362.18,1417.25],[79019.09,2948630.92,1603.55]],
    note: 'Google can split credit across clicks. The refreshed December report includes two more conversions and 709 EGP more value than the screenshot.',
    topic: 'lower my cost per conversion on Google'
  },
  jackets: {
    label: 'Outerwear', title: 'Scaling a winter', accent: 'collection.',
    decision: 'I gave each product its own campaign, isolated proven videos in separate ad sets and tested customer videos alongside studio footage.',
    tradeoff: 'November spend grew 307.5% from October and purchase value grew 443.2%. December spend rose another 3.8%, but purchases fell 17.1% and cost per purchase rose to 193.49 EGP.',
    months: [[16382.13,87630,78],[66757.15,476020,432],[69271.05,412970,358]],
    note: 'The screenshot shows December. The refreshed spend differs from the earlier snapshot by 0.14 EGP.',
    topic: 'test product campaigns'
  },
  newstore: {
    label: 'First launch', title: 'From 109 to 147', accent: 'purchases.',
    decision: 'I sent each new product ad straight to its product page and shifted budget as orders came in.',
    tradeoff: 'The second four days brought 38 more purchases on 9.6% more spend. This was a first launch, so there was no previous month of advertising to compare.',
    periods: ['24–27','28–31'], months: [[7515.38,59500,109],[8234.18,84830,147]],
    note: 'Two equal four-day windows in December. The screenshot covers all eight days.',
    topic: 'launch my first ads'
  }
};
const format = (n, places = 0) => n.toLocaleString('en-US', {minimumFractionDigits:places, maximumFractionDigits:places});
function showStory(key) {
  const entry = cases[key];
  const index = Object.keys(cases).indexOf(key);
  $('#position').textContent = '0' + (index + 1) + ' / 04';
  $('#prev').onclick = () => showStory(Object.keys(cases)[(index + 3) % 4]);
  $('#next').onclick = () => showStory(Object.keys(cases)[(index + 1) % 4]);
  const strip = $('.switch');
  [...strip.children].forEach((card,i) => {
    let distance = (i-index+4)%4;
    if (distance===3) distance=-1;
    card.dataset.slot = distance;
    card.tabIndex = distance === 2 ? -1 : 0;
    card.inert = distance === 2;
    card.setAttribute('aria-pressed', String(distance===0));
  });
  const google = key === 'coffee';
  const latest = google || entry.periods ?  entry.months.length-1 : 1;
  const labels = entry.periods || ['October','November','December'];
  const snapshot = $('.snapshot');
  snapshot.replaceChildren();
  for (const i of [latest-1, latest]) {
    const [spend,,count] = entry.months[i];
    const box = el('div');
    box.append(el('span', labels[i] + (entry.periods ? ' Dec' : '')),
      el('strong', google ? format(spend/count,2) : format(count)),
      el('span',google ? 'EGP / conversion' : 'purchases'));
    snapshot.append(box);
  }
  setNumbers(false);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('#story').animate([{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:330,easing:'ease-out'});
  }
  $('#story h3').replaceChildren(entry.title, el('br'), el('em', entry.accent));
  $('#decision').textContent = entry.decision;
  $('#tradeoff').textContent = entry.tradeoff;
  $('#source').textContent = (google ? 'Google Ads' : 'Meta Ads') + ' · ' + (entry.periods ? 'Dec ' : '') + '2026 · EGP';
  const table = $('#story table');
  const header = el('tr');
  header.append(...['Metric', ...(entry.periods || ['Oct','Nov','Dec'])].map(name => el('th',name,{scope:'col'})));
  const body = el('tbody');
  const actuals = [];
  const metrics = [
    ['Value', (s,v) => format(v)],
    ['Spend', s => format(s)],
    [google ? 'Conv.' : 'Purchases', (s,v,n) => format(n,google ? 2 : 0)],
    [google ? 'Cost / conv.' : 'CPA', (s,v,n) => n ? format(s/n,2) : 'N/A'],
    ['ROAS', (s,v) => s ? format(v/s,2) + '×' : 'N/A']
  ];
  for (const [name, render] of metrics) {
    const row = el('tr');
    row.append(el('th', name, {scope:'row'}), ...entry.months.map(period => el('td', render(...period))));
    actuals.push(row);
    body.append(row);
  }
  const head = el('thead');
  head.append(header);
  table.replaceChildren(head,body);
  const change = $('#change');
  const saved = actuals.map(row => Array.from(row.cells, cell => cell.textContent));
  const raw = entry.months.map(([s,v,n]) => [v,s,n,n ? s/n : null,s ? v/s : null]);
  change.setAttribute('aria-pressed','false');
  change.textContent = 'Show % change';
  change.onclick = () => {
    const relative = change.getAttribute('aria-pressed') !== 'true';
    change.setAttribute('aria-pressed', String(relative));
    change.textContent = relative ? 'Show actual figures' : 'Show % change';
    header.cells[0].textContent = relative ? 'vs prior' : 'Metric';
    actuals.forEach((row, metric) => {
      raw.forEach((values, index) => {
        const cell = row.cells[index+1];
        const previous = raw[index-1]?.[metric];
        const delta = previous && values[metric] != null ? (values[metric]/previous-1)*100 : null;
        cell.textContent = !relative ? saved[metric][index+1] : index === 0 ? 'Base' :
          delta == null ? 'N/A' : (delta > 0 ? '+' : '') + format(delta,1) + '%';
      });
    });
  };
  $('#caption').textContent = entry.note + (google ? ' Account time (GMT+2).' : ' Cairo time.');
  $('.proof').onclick = () => $('#proof-' + key + ' .shot').click();
  $('#consult').textContent = 'Discuss ' + (google ? 'my ad costs' : key === 'newstore' ? 'my launch' : 'my sales') + ' ↗';
  $('#consult').onclick = () => { $('#goal').value = key; };
}
for (const [key, entry] of Object.entries(cases)) {
  const tab = el('button');
  const [result,context] = {
    fashion:['+69.1%', 'Sales · Oct → Nov'],
    coffee:['−21.6%', 'Cost / conv. · Dec'],
    jackets:['432', 'Purchases · November'],
    newstore:['256', 'Purchases · First 8 days']
  }[key];
  tab.append(el('span',entry.label),el('strong',result),el('span',context));
  const visual = document.createElementNS('http://www.w3.org/2000/svg','svg');
  visual.setAttribute('viewBox','0 0 160 160');
  visual.setAttribute('aria-hidden','true');
  for (let i=0;i<19;i++) {
    const ring = document.createElementNS(visual.namespaceURI,'rect');
    const radius = {fashion:29, coffee:58, jackets:5, newstore:14}[key];
    const size = 128-i*4;
    Object.entries({x:80-size/2,y:80-size/2,width:size,height:size,rx:radius,
      transform:'rotate(' + (i*({fashion:5,coffee:3,jackets:-4,newstore:8}[key])) + ' 80 80)'}).forEach(([k,v])=>ring.setAttribute(k,v));
    visual.append(ring);
  }
  tab.append(visual);
  tab.dataset.key = key;
  tab.setAttribute('aria-controls','story');
  tab.onclick = () => showStory(key);
  $('.switch').append(tab);
}
function setNumbers(open) {
  $('#numbers').setAttribute('aria-expanded',String(open));
  $('#numbers').textContent = open ? 'Hide numbers ↑' : 'See the numbers ↓';
  $('#breakdown').hidden = !open;
}
$('#numbers').onclick = () => setNumbers($('#breakdown').hidden);
$('.library').onclick = event => {
  const open = $('#archive').hidden;
  $('#archive').hidden = !open;
  event.currentTarget.setAttribute('aria-expanded',String(open));
  $('.library span').textContent = open ? '−' : '+';
};
showStory('fashion');
document.querySelectorAll('[data-goal]').forEach(link => {
  link.onclick = () => { showStory(link.dataset.goal); $('#goal').value = link.dataset.goal; };
});
const theme = $('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed',String(dark));
  theme.textContent = dark ? '☀' : '☾';
}
try { setTheme(localStorage.getItem('theme') !== 'light'); } catch { setTheme(true); }
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme',dark ? 'dark' : 'light'); } catch {}
};

let arabic = false;
let unlocked = false;
function showCart() {
  const amount = unlocked ? 1000 : 750;
  $('#sample').dir = arabic ? 'rtl' : 'ltr';
  $('#sample').lang = arabic ? 'ar' : 'en';
  $('#language').textContent = arabic ? 'English' : 'العربية';
  $('#language').lang = arabic ? 'en' : 'ar';
  $('#total').textContent = arabic ? 'إجمالي السلة ' + amount + ' جنيه' : 'Cart total · ' + egp(amount);
  $('progress').value = amount;
  $('#offer').textContent = arabic
    ? (unlocked ? 'مبروك، ليك هدية مع طلبك!' : 'فاضل ٢٥٠ جنيه على هديتك')
    : (unlocked ? 'You earned a gift with your order!' : 'Spend 250 EGP more to unlock a gift.');
  $('#action').textContent = arabic
    ? (unlocked ? 'جرّب تاني' : 'ضيف منتج بـ٢٥٠ جنيه')
    : (unlocked ? 'Reset demo' : 'Add a 250 EGP item');
}
$('#language').onclick = () => { arabic = !arabic; showCart(); };
$('#action').onclick = () => { unlocked = !unlocked; showCart(); };
showCart();

document.querySelectorAll('#shopify, a[href="#demo"], a[href="#sites"]').forEach(link => link.onclick = () => { $('#goal').value = 'store'; });
$('#note').onsubmit = event => {
  event.preventDefault();
  const goal = $('#goal').value;
  const topic = goal === 'store' ? 'improve my Shopify store' : cases[goal].topic;
  const store = $('#store').value.trim();
  const issue = $('#issue').value.trim();
  const message = ['Hi Yosuff, I want to ' + topic + '.', store && 'Store: ' + store, issue].filter(Boolean).join('\n');
  window.open('https://wa.me/201015119143?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
};

// The gallery leaves vertical scrolling to the browser.
const deck = $('.switch');
let drag;
let ignoreClick = false;
deck.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = {x:e.clientX, id:e.pointerId};
  ignoreClick = false;
});
deck.onpointermove = e => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  if (Math.abs(dx)>8) {
    deck.setPointerCapture(e.pointerId);
    ignoreClick = true;
    deck.style.setProperty('--drag', Math.max(-70,Math.min(70,dx*.45))+'px');
  }
};
deck.onpointerup = e => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  drag = null;
  deck.style.removeProperty('--drag');
  if (Math.abs(dx)>38) $(dx<0?'#next':'#prev').click();
};
deck.onpointercancel = () => {drag=null;deck.style.removeProperty('--drag');};
deck.addEventListener('click', e => {
  if (ignoreClick && e.detail) {e.stopPropagation();ignoreClick=false;}
},true);
deck.onkeydown = e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  $(e.key==='ArrowRight'?'#next':'#prev').click();
  deck.querySelector('[aria-pressed=true]').focus({preventScroll:true});
};

const waves = $('.waves');
for (let i=0;i<22;i++) {
  const path = document.createElementNS(waves.namespaceURI,'path');
  path.setAttribute('d', 'M-40 '+(190+i*9)+' C280 '+(490-i*8)+' 760 '+(670-i*18)+' 1250 '+(120+i*13));
  waves.append(path);
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = $('.hero');
const projects = [...document.querySelectorAll('.tile')];
const meter = $('.meter');
let frame;
function renderScroll() {
  frame = null;
  const height = innerHeight;
  meter.style.transform = 'scaleX(' + scrollY / Math.max(1,document.documentElement.scrollHeight-height) + ')';
  const shift = reduced.matches ? 0 : Math.min(scrollY,hero.offsetHeight);
  hero.style.setProperty('--shift',shift+'px');
  for (const [i,project] of projects.entries()) {
    const next = projects[i+1];
    const amount = !next || reduced.matches ? 0 : Math.max(0,Math.min(1,1-(next.getBoundingClientRect().top-60)/project.offsetHeight));
    project.style.setProperty('--overlap',amount);
    project.classList.toggle('pin',!reduced.matches && project.offsetHeight < height-96);
  }
}
function queueRender() { if (!frame) frame=requestAnimationFrame(renderScroll); }
addEventListener('scroll',queueRender,{passive:true});
addEventListener('resize',queueRender);
reduced.addEventListener('change',queueRender);
new ResizeObserver(queueRender).observe(document.body);
renderScroll();
hero.addEventListener('pointermove', e => {
  if (reduced.matches || e.pointerType !== 'mouse') return;
  hero.style.setProperty('--drift', (e.clientX/innerWidth-.5)*42+'px');
});
