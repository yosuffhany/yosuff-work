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
    const link = el('button', 'See before and after', {type:'button', className:'compare'});
    link.onclick = () => { showStory(key); $('.switch').scrollIntoView({block:'center'}); };
    words.append(link);
  }
  row.id = r.proof;
  row.append(head, body);
  $('#results-list').append(row);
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

// Periods contain spend, attributed value and the platform's purchase or conversion count.
const cases = {
  fashion: {
    label: 'Fashion', title: '71% more orders in a month, each one slightly cheaper',
    decision: 'I put more money behind the ads that were already selling. For every new collection I tested photos, studio videos and clips that look like customer reviews.',
    tradeoff: 'From October to November, spend rose 65.9% and cost per purchase fell 2.9%. In December, spend fell 59.0% and attributed sales fell 75.5%.',
    months: [[80242.84,790954.11,818],[133129.84,1337868,1397],[54536.56,327172,350]],
    note: 'The screenshot shows November. Meta attributes purchases to ads using the settings of each ad set.',
    more: 'December was lower. See every month'
  },
  coffee: {
    label: 'Coffee', title: 'Each conversion cost 22% less',
    decision: 'I gave each main product line its own budget, across three Performance Max campaigns and two Search campaigns. About a fifth of December sales came from the search campaign that includes the brand name.',
    tradeoff: 'November value rose 66.7% on 9.3% more spend. In December, spend fell 11.3% and value slipped 3.0%, while conversions rose 13.1%.',
    months: [[81491.62,1822331.91,1010.73],[89100.83,3038362.18,1417.25],[79019.09,2948630.92,1603.55]],
    note: 'Google can split credit across clicks. The refreshed December report includes two more conversions and 709 EGP more value than the screenshot.',
    more: 'See every month'
  },
  jackets: {
    label: 'Outerwear', title: 'From 78 orders to 432 in a month',
    decision: 'I ran a campaign for each product. I tested customer videos against studio footage and gave the strongest videos their own ad sets.',
    tradeoff: 'November spend grew 307.5% from October and purchase value grew 443.2%. December spend rose another 3.8%, but purchases fell 17.1% and cost per purchase rose to 193.49 EGP.',
    months: [[16382.13,87630,78],[66757.15,476020,432],[69271.05,412970,358]],
    note: 'The screenshot shows December. The latest spend total is 0.14 EGP above the screenshot.',
    more: 'December cost more per order. See every month'
  },
  newstore: {
    label: 'New store', title: '256 orders in the first eight days',
    decision: 'I sent each new product ad straight to its product page and shifted budget as orders came in.',
    tradeoff: 'The second four days brought 38 more purchases on 9.6% more spend. This was a first launch, so there was no previous month of advertising to compare.',
    periods: ['24–27','28–31'], months: [[7515.38,59500,109],[8234.18,84830,147]],
    note: 'Two equal four-day windows in December. The screenshot covers all eight days.',
    more: 'About these dates'
  }
};
const format = (n, places = 0) => n.toLocaleString('en-US', {minimumFractionDigits:places, maximumFractionDigits:places});
function showStory(key) {
  const entry = cases[key];
  const index = Object.keys(cases).indexOf(key);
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
  const unit = google ? 'conversion' : 'order';
  const latest = google || entry.periods ? entry.months.length - 1 : 1;
  const labels = entry.periods ? entry.periods.map(p => p + ' Dec') : ['October', 'November', 'December'];
  const rows = [
    [google ? 'Conversions' : 'Orders', (s,v,n) => n, 0],
    ['Cost per ' + unit, (s,v,n) => s/n, 2],
    ['Sales', (s,v) => v, 0],
    ['Ad spend', s => s, 0],
    ['Sales per 1 EGP', (s,v) => v/s, 2]
  ];
  const line = (name, cells) => {
    const row = el('tr');
    row.append(el('th', name, {scope:'row'}), ...cells.map(text => el('td', text)));
    return row;
  };
  const fill = (table, caption, heads, lines) => {
    const head = el('thead'), top = el('tr'), body = el('tbody');
    top.append(el('td'), ...heads.map(text => el('th', text, {scope:'col'})));
    head.append(top);
    body.append(...lines);
    table.replaceChildren(el('caption', caption), head, body);
  };
  const percent = (from, to) => to === from ? '0%' : (to > from ? '+' : '−') + Math.abs(Math.round((to/from - 1) * 100)) + '%';
  const source = (google ? 'Google Ads' : 'Meta Ads') + ', 2026, in EGP';
  const pair = [entry.months[latest-1], entry.months[latest]];
  const lead = google ? [rows[1], rows[0], ...rows.slice(2)] : rows;
  fill($('.snapshot'), source, [labels[latest-1], labels[latest], 'Change'], lead.map(([name, get, places]) => {
    const [from, to] = pair.map(period => get(...period));
    return line(name, [format(from, places), format(to, places), percent(from, to)]);
  }));
  $('.months').hidden = Boolean(entry.periods);
  fill($('.months'), 'Every month', labels.map(name => entry.periods ? name : name.slice(0, 3)), rows.map(([name, get, places]) => line(name, entry.months.map(period => format(get(...period), places)))));
  setNumbers(false, entry.more);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('#story').animate([{opacity:.4},{opacity:1}], {duration:260, easing:'ease-out'});
  }
  $('#story h3').textContent = entry.title;
  $('#decision').textContent = entry.decision;
  $('#tradeoff').textContent = entry.tradeoff;
  $('#caption').textContent = entry.note + (google ? ' Account time (GMT+2).' : ' Cairo time.');
  $('.proof').onclick = () => $('#proof-' + key + ' .shot').click();
}
for (const [key, entry] of Object.entries(cases)) {
  const tab = el('button');
  const [result,context] = {
    fashion:['+71%', 'orders, October to November'],
    coffee:['−22%', 'cost per conversion on Google'],
    jackets:['5.5×', 'the orders, in one month'],
    newstore:['256', 'orders in the first 8 days']
  }[key];
  tab.append(el('span',entry.label),el('strong',result),el('span',context));
  const google = key === 'coffee';
  const last = google || entry.periods ? entry.months.length - 1 : 1;
  const names = entry.periods || ['Oct', 'Nov', 'Dec'];
  const values = [last - 1, last].map(i => google ? entry.months[i][0] / entry.months[i][2] : entry.months[i][2]);
  const bars = el('span', '', {className: 'bars'});
  bars.setAttribute('aria-hidden', 'true');
  values.forEach((value, i) => {
    const bar = el('i');
    bar.style.setProperty('--h', value / Math.max(...values));
    bar.append(el('b', format(value, google ? 1 : 0)), el('u'), el('em', names[last - 1 + i]));
    bars.append(bar);
  });
  tab.append(bars);
  tab.dataset.key = key;
  tab.setAttribute('aria-controls','story');
  tab.onclick = () => showStory(key);
  $('.switch').append(tab);
}
let moreLabel = '';
function setNumbers(open, label = moreLabel) {
  moreLabel = label;
  $('#numbers').setAttribute('aria-expanded',String(open));
  $('#numbers').textContent = open ? 'Show less' : label;
  $('#breakdown').hidden = !open;
}
$('#numbers').onclick = () => setNumbers($('#breakdown').hidden);
$('.library').onclick = event => {
  const open = $('#archive').hidden;
  $('#archive').hidden = !open;
  event.currentTarget.setAttribute('aria-expanded',String(open));
  $('.library span').textContent = open ? '−' : '+';
};
const theme = $('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed',String(dark));
}
try { setTheme(localStorage.getItem('theme') === 'dark'); } catch { setTheme(false); }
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
  $('#total').textContent = arabic ? 'إجمالي السلة ' + amount + ' جنيه' : 'Cart total ' + egp(amount);
  $('.cart progress').value = amount;
  $('#offer').textContent = arabic
    ? (unlocked ? 'مبروك، ليك هدية مع طلبك!' : 'فاضل 250 جنيه على هديتك')
    : (unlocked ? 'You earned a gift with your order!' : 'Spend 250 EGP more to unlock a gift.');
  $('#action').textContent = arabic
    ? (unlocked ? 'جرّب تاني' : 'ضيف منتج بـ 250 جنيه')
    : (unlocked ? 'Reset demo' : 'Add a 250 EGP item');
}
$('#language').onclick = () => { arabic = !arabic; showCart(); };
$('#action').onclick = () => { unlocked = !unlocked; showCart(); };
showCart();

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


/* ---- The guided path: one screen at a time, shaped by two answers ---- */
const GOALS = {
  ads: {
    title: "How I'd run your ads", said: 'create ads for my store', picked: 'You want ads for your store.',
    plan: [['Find what already sells', 'I check your products, past orders and old ads, then choose what gets the first budget.'],
      ['Create and test the ads', 'Photos, studio videos and clips that look like customer reviews, on Meta, TikTok or Google.'],
      ['Put the money on the winners', 'The ads that bring orders get more budget. The rest stop.']]
  },
  store: {
    title: "How I'd build your store", said: 'build a store', picked: 'You want a store.',
    plan: [['Start from what you have', 'Your products, your photos and your current store if there is one. I try it on a phone, like a customer.'],
      ['Build it on Shopify', 'Product pages, offers and small apps, in Arabic and English.'],
      ['Test it before launch', 'I place test orders and check the tracking, so the first visitors count.']]
  },
  both: {
    title: "How I'd build the store and run the ads", said: 'build a store and create ads for it', picked: 'You want a store and the ads for it.',
    plan: [['Get the store ready', 'Product pages, offers and tracking on Shopify, tested with real steps from ad to checkout.'],
      ['Create and test the ads', 'Photos, studio videos and clips that look like customer reviews, each opening the right page.'],
      ['Improve both together', 'Winning ads get more budget. If people click and leave, I fix the page first.']]
  }
};
const STAGES = {
  new: {intro: "You're starting fresh, so the first days are for learning which product people want.", said: 'My store is not selling yet.'},
  some: {intro: 'You already have a few orders, so I start from what those people bought.', said: 'I get a few orders.'},
  daily: {intro: 'You sell every day, so your own numbers tell us where to start.', said: 'I get orders every day.'}
};
const answers = {goal: null, stage: null};
const pathFor = goal => ['need', 'now', ...(goal !== 'ads' && goal ? ['store', 'results'] : ['results', 'store']), 'plan', 'send', 'site'];
const caseFor = ({goal, stage}) => stage === 'new' ? 'newstore' : stage === 'some' ? 'jackets' : 'fashion';
let current = 'need';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The WhatsApp message is written from the answers, so the visitor starts with it done.
function draft() {
  const store = $('#store-link').value.trim();
  return [
    'Hi Yosuff, I want to ' + (answers.goal ? GOALS[answers.goal].said : 'talk about my store') + '.',
    answers.stage && STAGES[answers.stage].said, store && 'Store: ' + store, $('#issue').value.trim()
  ].filter(Boolean).join('\n');
}

function render(step, direction = 0) {
  const path = pathFor(answers.goal);
  if (step === 'together') step = 'plan';
  if (!path.includes(step)) step = 'need';
  current = step;
  document.querySelectorAll('.step').forEach(section => section.classList.toggle('on', step === 'site' ? section.id !== 'now' : section.id === step || (step === 'plan' && section.id === 'together')));
  if (step === 'site' && $('#archive').hidden) $('.library').click();
  $('#results .intro').textContent = (answers.stage ? 'This one is closest to your answers. ' : '') + 'Drag to see the others.';
  const goal = GOALS[answers.goal] || (step === 'site' ? GOALS.both : GOALS.ads);
  $('#plan h2').textContent = goal.title;
  $('#plan .intro').textContent = STAGES[answers.stage]?.intro || 'This is where I start with most stores.';
  $('#plan ol').replaceChildren(...goal.plan.map(([title, text]) => {
    const item = el('li');
    item.append(el('h3', title), el('p', text));
    return item;
  }));
  document.querySelectorAll('[data-goal]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.goal === answers.goal)));
  document.querySelectorAll('[data-stage]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stage === answers.stage)));
  $('.redo').textContent = answers.goal ? 'Change my answers' : 'Answer two questions';
  $('.picked').hidden = !answers.goal;
  $('.picked span').textContent = answers.goal ? goal.picked : '';
  const at = path.indexOf(step);
  const next = path[at + 1];
  const total = path.length - 1; // the first answer already counts as a step
  $('.bar').hidden = step === 'need' || step === 'site';
  $('#count').textContent = 'Step ' + (at + 1) + ' of ' + total;
  $('#progress').max = total;
  $('#progress').value = at + 1;
  $('#progress').setAttribute('aria-valuetext', $('#count').textContent);
  // The question is answered by its own buttons, and the last screen by the form.
  $('#forward').hidden = !next || (step === 'now' && !answers.stage);
  if (next) $('#forward').textContent = $('#' + next).dataset.next;
  document.body.dataset.at = step;
  $('#draft').textContent = draft();
  scrollTo({top: 0, behavior: 'instant'});
  if (!direction) return;
  const shown = step === 'site' ? 'need' : step;
  $('#' + shown + ' [tabindex="-1"]').focus({preventScroll: true});
  if (step !== 'site' && !calm()) {
    $('#' + step).animate([{opacity: 0, transform: 'translateX(' + direction * 48 + 'px)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.2,.75,.25,1)'});
  }
}
function go(step, from) {
  const path = pathFor(answers.goal);
  const direction = path.indexOf(step) < path.indexOf(current) ? -1 : 1;
  history.replaceState({...answers, step: current}, '', '#' + current);
  history.pushState({...answers, step}, '', '#' + step);
  if (current !== 'need' || calm() || !document.startViewTransition) return render(step, direction);
  // The next step opens as a circle from the button that was pressed.
  const box = from?.getBoundingClientRect() || {left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0};
  const x = box.left + box.width / 2, y = box.top + box.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => render(step, direction)).ready.then(() => {
    document.documentElement.animate({clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`]},
      {duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)'});
  }).catch(() => {});
}
document.querySelectorAll('[data-goal]').forEach(button => button.onclick = () => {
  answers.goal = button.dataset.goal;
  if (answers.stage) showStory(caseFor(answers));
  go('now', button);
});
document.querySelectorAll('[data-stage]').forEach(button => button.onclick = () => {
  answers.stage = button.dataset.stage;
  showStory(caseFor(answers));
  go(pathFor(answers.goal)[2]);
});
$('#forward').onclick = () => go(pathFor(answers.goal)[pathFor(answers.goal).indexOf(current) + 1]);
$('#back').onclick = () => go(pathFor(answers.goal)[pathFor(answers.goal).indexOf(current) - 1]);
document.querySelectorAll('.top a, .picked a').forEach(link => link.onclick = event => {
  event.preventDefault();
  if (current === 'need' && link.matches('.logo') && !calm()) {
    // On the first screen the logo plays the opening again.
    try { sessionStorage.removeItem('opened'); } catch {}
    history.replaceState(null, '', location.pathname);
    location.reload();
  } else if (current === 'site' && link.matches('.logo')) scrollTo({top: 0, behavior: calm() ? 'instant' : 'smooth'});
  else go(link.hash.slice(1));
});
// The full site: every section on one page, with a bar that stays at the top.
const links = [...document.querySelectorAll('.sitebar a')];
links.forEach(link => link.onclick = event => {
  event.preventDefault();
  const section = $(link.hash);
  section.scrollIntoView({behavior: calm() ? 'instant' : 'smooth'});
  section.querySelector('[tabindex="-1"]').focus({preventScroll: true});
});
addEventListener('scroll', () => {
  if (current !== 'site') return;
  const passed = links.filter(link => $(link.hash).getBoundingClientRect().top < innerHeight / 2).pop();
  links.forEach(link => link === passed ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
}, {passive: true});
addEventListener('popstate', event => {
  const path = pathFor(answers.goal);
  const step = event.state?.step || location.hash.slice(1) || 'need';
  const direction = path.indexOf(step) < path.indexOf(current) ? -1 : 1;
  if (event.state) { answers.goal = event.state.goal; answers.stage = event.state.stage; }
  render(step, direction);
});
if (history.state) { answers.goal = history.state.goal || null; answers.stage = history.state.stage || null; }
showStory(caseFor(answers));
render(location.hash.slice(1) || 'need');

$('#note').oninput = () => { $('#draft').textContent = draft(); };
$('#note').onsubmit = event => {
  event.preventDefault();
  window.open('https://wa.me/201015119143?text=' + encodeURIComponent(draft()), '_blank', 'noopener,noreferrer');
};

/* ---- The first screen in motion ---- */
// Giant results drift behind everything. Each row holds its text twice so the loop has no seam.
document.querySelectorAll('.drift p').forEach((row, i) => {
  const text = (i ? ['256', '5.5×', '1,397', '−22%'] : ['+71%', '432', '10.05', '1,397']).join('   ') + '   ';
  row.append(el('span', text), el('span', text));
});
// The name is split into letters that arrive one after another, starting next to the head.
$('h1').setAttribute('aria-label', 'Yosuff Hany');
document.querySelectorAll('h1 span').forEach((word, side) => {
  const letters = [...word.textContent];
  word.replaceChildren(...letters.map((letter, i) => {
    const node = el('i', letter);
    node.style.setProperty('--n', side ? i : letters.length - 1 - i);
    node.style.setProperty('--from', side ? '-1.1em' : '1.1em');
    return node;
  }));
});
// The results beside the portrait take turns. Every figure comes from the cases further in.
// Each one carries its starting point, and opens the case it comes from.
const SIDES = [
  [['+71%', 'monthly orders, 818 to 1,397', 'fashion'], ['−22%', 'cost per conversion on Google', 'coffee']],
  [['5.5×', 'monthly orders, 78 to 432', 'jackets'], ['256', "orders in a new store's first 8 days", 'newstore']]
];
const roll = (node, [figure, words, key]) => {
  node.dataset.case = key;
  node.querySelector('b').replaceChildren(...[...figure].map((character, i) => {
    const part = el('i', character);
    part.style.setProperty('--n', i);
    return part;
  }));
  node.querySelector('span').textContent = words;
  node.classList.remove('roll');
  void node.offsetWidth;
  node.classList.add('roll');
};
document.querySelectorAll('.num').forEach(node => node.onclick = () => { 
  showStory(node.dataset.case);
  // On the full site, move down the page instead of going back into the steps.
  if (current === 'site') $('.sitebar a[href="#results"]').click();
  else go('results', node);
});
const numbers = [...document.querySelectorAll('.num')];
const turn = [0, 0];
const show = side => roll(numbers[side], SIDES[side][turn[side]]);
if (!calm()) {
  const stage = $('.stage');
  // A line fills under each number and the next result comes when it is full.
  numbers.forEach((node, side) => {
    node.append(el('i', '', {className: 'hold'}));
    node.addEventListener('animationend', event => {
      if (event.animationName !== 'hold') return;
      turn[side] = (turn[side] + 1) % SIDES[side].length;
      show(side);
    });
  });
  if (!document.documentElement.classList.contains('opening')) [0, 1].forEach(show);
  // Pointing at an answer shows what it means: ads bring up two ad results, a store brings up the store line.
  const look = goal => {
    if (stage.dataset.look === goal) return;
    const before = stage.dataset.look;
    if (goal) stage.dataset.look = goal; else delete stage.dataset.look;
    if (goal === 'ads') { roll(numbers[0], SIDES[0][0]); roll(numbers[1], SIDES[0][1]); }
    else if (before === 'ads') [0, 1].forEach(show);
    document.querySelectorAll('.drift p').forEach(row => row.getAnimations().forEach(motion => motion.updatePlaybackRate(goal === 'both' ? 4 : 1)));
  };
  document.querySelectorAll('.journey button').forEach(button => {
    button.addEventListener('pointerenter', event => event.pointerType === 'mouse' && look(button.dataset.goal));
    button.addEventListener('pointerleave', () => look());
    button.addEventListener('focus', () => button.matches(':focus-visible') && look(button.dataset.goal));
    button.addEventListener('blur', () => look());
  });
  // Portrait, name and numbers sit at different depths and follow the pointer. Without one they sway.
  const aim = {x: 0, y: 0}, now = {x: 0, y: 0};
  let moved = -1e9;
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    moved = performance.now();
    aim.x = event.clientX / innerWidth * 2 - 1;
    aim.y = event.clientY / innerHeight * 2 - 1;
  }, {passive: true});
  let visible = false, running = false;
  const frame = time => {
    running = visible;
    if (!running) return;
    requestAnimationFrame(frame);
    if (time - moved > 2500) { aim.x = Math.sin(time / 1500) * .55; aim.y = Math.cos(time / 1900) * .5; }
    now.x += (aim.x - now.x) * .06;
    now.y += (aim.y - now.y) * .06;
    stage.style.setProperty('--x', now.x.toFixed(3));
    stage.style.setProperty('--y', now.y.toFixed(3));
  };
  // Nothing runs while the first screen is out of sight.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) { running = true; requestAnimationFrame(frame); }
  }).observe(stage);
}

/* ---- The opening: results flash behind the portrait, then the name opens around it ---- */
(async () => {
  const root = document.documentElement;
  if (!root.classList.contains('opening')) return;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('opened', '1'); } catch {}
    root.classList.remove('opening', 'play');
    root.classList.add('opened');
    setTimeout(() => root.classList.remove('opened'), 2500);
    [0, 1].forEach(show);
  };
  addEventListener('pointerdown', finish, {once: true});
  addEventListener('keydown', finish, {once: true});
  addEventListener('popstate', finish, {once: true});
  await Promise.race([Promise.all([$('.me').decode(), document.fonts.ready]).catch(() => {}), new Promise(ok => setTimeout(ok, 3500))]);
  if (done) return;
  root.classList.add('play');
  setTimeout(finish, 2100);
})();
