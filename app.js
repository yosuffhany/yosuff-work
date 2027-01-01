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
let story = 'fashion';
function showStory(key) {
  story = key;
  if (history.state) history.replaceState({...history.state, story}, '');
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
  new: {intro: "You're starting fresh, so the first days are for learning which product people want.", said: 'My store is not selling yet.', picked: 'It is not selling yet.'},
  some: {intro: 'You already have a few orders, so I start from what those people bought.', said: 'I get a few orders.', picked: 'It gets a few orders.'},
  daily: {intro: 'You sell every day, so your own numbers tell us where to start.', said: 'I get orders every day.', picked: 'It gets orders every day.'}
};
// The first 30 days for each goal and stage.
const WHEN = ['Week 1', 'Weeks 2 and 3', 'Week 4'];
const MONTH = {
  ads: {
    new: [['Make sure the store can sell', 'I place a test order on a phone and check the tracking. We choose two or three products to start with.'],
      ['Test small, with different ads', 'A small budget on different photos and videos, to learn which product and which message bring orders.'],
      ['Keep what sold', 'The budget moves to the ads that brought orders. If nothing sold, we change the offer or the page before spending more.']],
    some: [['Look at who already buys', 'Your past orders and old ads show the product, price and offer that worked.'],
      ['Make new ads for that product', 'Several videos and photos for your best seller, each with a different reason to buy.'],
      ['Raise the budget in steps', 'Only on ads where the cost of an order still leaves you a profit.']],
    daily: [['Find the wasted money', 'I compare the cost of an order with your profit, product by product and ad by ad.'],
      ['Move it, and test new ads', 'Ads above your limit stop. New videos run against your best ones.'],
      ['Grow and watch the profit', 'The budget goes up in steps, and I check the cost of an order every day.']]
  },
  store: {
    new: [['Decide what goes first', 'Products, prices, photos and delivery. I plan the pages around how people buy on a phone.'],
      ['Build it on Shopify', 'Home, product pages, cart and offers, in Arabic and English.'],
      ['Test it, then open', 'I place test orders and check the tracking. Then I fix what the first visitors struggle with.']],
    some: [['Find where people leave', 'I go through your store on a phone, from the product to the last step, and list what stops a buyer.'],
      ['Fix the product pages', 'Clearer photos, price, delivery and sizes, starting with your best seller.'],
      ['Add one good offer', 'A bundle or a gift that makes the order bigger. We compare before and after.']],
    daily: [['Protect what works', 'I write down your numbers today, and work on a copy so your live store keeps selling.'],
      ['Make each order bigger', 'Bundles, gifts and quicker product pages, built around what people buy together.'],
      ['Publish and compare', 'The changes go live one at a time, so we know which one helped.']]
  },
  both: {
    new: [['Build the pages that sell', 'Product pages, cart and tracking for your first products, before spending on ads.'],
      ['Open with a small test', 'A few ads on a small budget, each opening its own product page.'],
      ['Fix the weaker side', 'If people do not click, I change the ads. If they click and leave, I change the page.']],
    some: [['See where orders are lost', 'I check your ads and your store together, from the first click to the last step.'],
      ['Fix the page, renew the ads', 'Your best seller gets a better page and new videos at the same time.'],
      ['Put more behind it', 'More budget for the ads that sell, and an offer that makes the order bigger.']],
    daily: [['Set your limit', 'We work out what you can pay for an order, then check every product and ad against it.'],
      ['Test on both sides', 'New videos against your best ones, and a bundle or gift in the cart.'],
      ['Grow in steps', 'The budget goes up while the cost of an order stays under your limit.']]
  }
};
const answers = {goal: null, stage: null};
const pathFor = goal => ['need', 'now', ...(goal !== 'ads' && goal ? ['store', 'results'] : ['results', 'store']), 'plan', 'send', 'site'];
const caseFor = ({goal, stage}) => stage === 'new' ? 'newstore' : stage === 'some' ? 'jackets' : 'fashion';
let current = 'need';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// What an order may cost in ads before it loses money. Delivery is paid on every order, sales only on delivered ones.
let limitLine = '';
function worked({price, cost, ship, done}) {
  const most = done / 100 * (price - cost) - ship;
  return {most, least: price / most};
}
function showLimit() {
  const form = $('#limit');
  const input = Object.fromEntries(['price', 'cost', 'ship', 'done'].map(name => [name, form.elements[name].valueAsNumber]));
  const complete = form.checkValidity() && Object.values(input).every(Number.isFinite) && input.price > 0;
  const {most, least} = worked(input);
  const fine = complete && most >= 1;
  const money = fine ? egp(Math.floor(most)) : '';
  $('#most').replaceChildren(...(fine ? [el('b', money), 'is the most you can pay in ads for one order.'] : []));
  $('#least').textContent = fine ? 'Your ads need to bring at least ' + (Math.ceil(least * 100) / 100).toFixed(2) + ' EGP in sales for every 1 EGP, just to break even.'
    : complete ? 'With these numbers an order leaves nothing to pay for ads. The price, the cost or the delivery rate has to change first.'
    : 'Fill in all four numbers. The delivery rate goes from 0 to 100.';
  const kept = fine && $('#keep').getAttribute('aria-pressed') === 'true';
  $('#keep').hidden = !fine;
  $('#keep').setAttribute('aria-pressed', String(kept));
  $('#keep').textContent = kept ? 'Added. Remove it' : 'Add this to my message';
  limitLine = kept ? 'I can pay up to ' + money + ' in ads for one order.' : '';
  showNote();
}
$('#limit').oninput = showLimit;
$('#limit').onsubmit = event => event.preventDefault();
$('#keep').onclick = () => {
  $('#keep').setAttribute('aria-pressed', String($('#keep').getAttribute('aria-pressed') !== 'true'));
  showLimit();
};

/* ---- The free consultation: four short pages, then WhatsApp ---- */
// The address of the Google Apps Script that saves a request (consultation/Code.gs, outside this repo).
// While it is empty nothing is saved, and the whole request goes in the WhatsApp message.
const LEADS = 'https://script.google.com/macros/s/AKfycbyusbatQ8FgtIt3wv1ymzhrz3leprejYXcqYsI5q1M4mUUX4emqzcZGlDq4bjHuMmKd/exec';
const note = $('#note');
const pages = [...note.querySelectorAll('[data-page]')];
const LAST = 3, SENT = 4;
const request = {id: 'YH-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join(''), page: 0, saved: false, busy: false};
const isoDay = ahead => { const d = new Date(); d.setDate(d.getDate() + ahead); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
$('#day').min = isoDay(0);
$('#day').max = isoDay(21);
const digits = text => text.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0).replace(/[^\d+]/g, '');
// A web address or an @name. Anything else is nothing he can open.
const isLink = text => text.split(/\s+/).some(word => /^@[\w.]{2,}$/.test(word) || /^(https?:\/\/)?([\p{L}\p{N}-]+\.)+\p{L}{2,}([/?#:]\S*)?$/iu.test(word));
const missing = () => !answers.goal || !answers.stage;
// What they typed survives a reload. It stays in this tab only and goes when the tab closes.
const KEEP = 'request';
function remember() {
  try {
    const fields = [...note.elements, ...$('#limit').elements].filter(field => field.name && field.name !== 'website')
      .map(field => [field.name, field.value, field.matches('[type=radio],[type=checkbox]') ? field.checked : null, field.form.id]);
    sessionStorage.setItem(KEEP, JSON.stringify({id: request.id, page: request.page, saved: request.saved, keep: $('#keep').getAttribute('aria-pressed'), fields}));
  } catch {}
}
function recall() {
  try {
    const kept = JSON.parse(sessionStorage.getItem(KEEP));
    if (!kept) return;
    Object.assign(request, {id: kept.id, page: kept.page, saved: kept.saved});
    $('#keep').setAttribute('aria-pressed', kept.keep);
    const all = [...note.elements, ...$('#limit').elements];
    kept.fields.forEach(([name, value, checked, form]) => all.filter(field => field.name === name && field.form.id === form).forEach(field => {
      if (checked === null) field.value = value; else if (field.value === value) field.checked = checked;
    }));
  } catch {}
}
addEventListener('pagehide', remember);
document.addEventListener('visibilitychange', () => document.hidden && remember());
const noLink = () => answers.stage === 'new' && note.elements.nolink.checked;
function collect() {
  const data = new FormData(note);
  const one = name => String(data.get(name) || '').trim();
  return {
    id: request.id, want: answers.goal || '', stage: answers.stage || '', limit: limitLine,
    brand: one('brand'), sells: one('sells'), link: one('link') || (noLink() ? 'No page yet' : ''), price: one('price'),
    orders: answers.stage === 'new' ? 'None yet' : one('orders'), budget: one('budget'),
    platforms: data.getAll('platforms').join(', '), problems: data.getAll('problems').join(', '), goal: one('goal'),
    name: one('name'), phone: digits(one('phone')), day: one('day'), time: one('time'), website: one('website')
  };
}
function draft() {
  const a = collect();
  const day = a.day && new Date(a.day + 'T12:00').toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'});
  const when = [day, a.time && (a.time === 'Any time' ? 'any time' : a.time + ' Egypt time')].filter(Boolean).join(', ');
  return [
    'Hi Yosuff, I would like the free 30 minute consultation.',
    a.want && 'I want to ' + GOALS[a.want].said + '.', a.stage && STAGES[a.stage].said, a.limit,
    ...[['Name', a.name], ['My WhatsApp', a.phone], ['Brand', a.brand], ['I sell', a.sells], ['Store', a.link], ['Usual order', a.price], ['Orders a month', a.stage !== 'new' && a.orders],
      ['Ad budget a month', a.budget], ['I advertise on', a.platforms], ['Problem', a.problems], ['I want to reach', a.goal], ['Best time', when], ['Request', LEADS && a.name && a.id]]
      .filter(([, value]) => value).map(([label, value]) => label + ': ' + value)
  ].filter(Boolean).join('\n');
}
function showNote() {
  const {page, saved} = request;
  const whatsapp = page >= LAST;
  pages.forEach((section, i) => { section.hidden = i !== page; });
  $('#nolink').hidden = answers.stage !== 'new';
  $('#orders').hidden = answers.stage === 'new';
  $('#store-link').disabled = noLink();
  pages.slice(0, SENT).forEach((section, i) => section.querySelector('h3').dataset.at = (i + 1) + ' of ' + SENT);
  $('#sent').textContent = 'Now press send in WhatsApp';
  $('#sent-next').textContent = 'WhatsApp opens with your answers in the message. Press send there, and I reply to agree on the time.' + (saved ? ` I also saved your request, number ${request.id}.` : '');
  $('.brief').classList.toggle('going', page > 0);
  if (current === 'send') $('#forward').hidden = page > 0 && page < SENT; // one thing to press while they answer
  note.querySelector('.draft').hidden = !whatsapp;
  if (whatsapp) $('#draft').textContent = draft();
  note.querySelector('.prev').hidden = page === 0;
  $('#turn').textContent = page === SENT ? 'Open WhatsApp again' : page === LAST ? 'Send on WhatsApp' : 'Next';
  $('#fine').textContent = page === LAST ? 'WhatsApp opens with this message, and you can change it there.' + (LEADS ? ' Your answers are also saved in my private sheet, only for this call.' : '') : '';
}
function turnTo(page) {
  request.page = page;
  clearWrong();
  showNote();
  pages[page].querySelector('h3').focus({preventScroll: true});
  const top = note.getBoundingClientRect().top;
  if (top < 0 || top > innerHeight * .6) scrollBy({top: top - (current === 'site' ? 90 : 80), behavior: calm() ? 'instant' : 'smooth'});
}
// The first question on this page that still needs an answer, if any.
function problem(section) {
  const phone = $('#phone');
  const link = $('#store-link');
  link.setCustomValidity(isLink(link.value.trim()) ? '' : 'x');
  phone.setCustomValidity(/^\+?\d{8,15}$/.test(digits(phone.value)) ? '' : 'x');
  return [...section.querySelectorAll('input:not([type=radio],[type=checkbox]),textarea,fieldset')].find(field => {
    if (field.matches('fieldset')) return !field.hidden && !field.querySelector(':checked');
    if (field.type !== 'date') field.value = field.value.trim();
    return !field.disabled && (!field.checkValidity() || (field.minLength > 0 && field.value.length < field.minLength));
  });
}
function clearWrong() {
  $('#wrong').textContent = '';
  document.querySelectorAll('#send [aria-invalid]').forEach(field => { field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); });
}
// The message goes right under the question it is about.
function showWrong(field, text = field.dataset.wrong) {
  clearWrong();
  field.after($('#wrong'));
  $('#wrong').textContent = text;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', 'wrong');
  (field.matches('fieldset') ? field.querySelector('input') : field).focus({preventScroll: true});
  field.scrollIntoView({block: 'center', behavior: calm() ? 'instant' : 'smooth'});
}

/* The two first answers can change right here, without losing what is already written. */
function openAnswers(open) {
  $('#answers').hidden = !open;
  $('#change').setAttribute('aria-expanded', String(open));
  $('#change').textContent = open ? 'Done' : 'Change';
}
$('#change').onclick = () => openAnswers($('#answers').hidden);
/* On the full site the same two questions open over the page, so nobody loses their place. */
const edit = $('#edit');
let afterEdit = null;
function askHere(after = null) {
  afterEdit = after;
  clearWrong();
  edit.prepend($('#answers'));
  openAnswers(true);
  edit.showModal();
}
edit.onclose = () => {
  $('.picked').after($('#answers'));
  openAnswers(missing());
  if (!missing()) afterEdit?.();
};
edit.onclick = event => { if (event.target === edit) edit.close(); }; // returning false here would cancel the choice
$('#edited').onclick = () => edit.close();
$('#answers').onchange = event => {
  answers[event.target.name.slice(5)] = event.target.value;
  history.replaceState({...history.state, ...answers, step: current}, '');
  showStory(caseFor(answers));
  clearWrong();
  render(current, 0, true);
};

// A copy for the sheet. WhatsApp opens whatever happens here, and the same request is never saved twice.
async function save() {
  if (!LEADS || request.saved || request.busy) return;
  request.busy = true;
  try {
    // Plain text keeps this a simple request, which is the only kind Apps Script answers.
    const reply = await fetch(LEADS, {method: 'POST', body: JSON.stringify(collect()), keepalive: true, signal: AbortSignal.timeout(15000)});
    request.saved = (await reply.json()).ok === true;
  } catch {}
  request.busy = false;
  showNote();
}
note.querySelector('.prev').onclick = () => turnTo(request.page === SENT ? LAST : request.page - 1);
note.oninput = event => {
  clearWrong();
  const {name, value, checked} = event.target;
  // "Nowhere yet" and a platform cannot both be true.
  if (name === 'platforms' && checked) note.querySelectorAll('[name=platforms]').forEach(box => { if ((box.value === 'Nowhere yet') !== (value === 'Nowhere yet')) box.checked = false; });
  showNote();
};
note.onsubmit = event => {
  event.preventDefault();
  if (missing()) {
    openAnswers(true);
    return showWrong($('#answers').children[answers.goal ? 1 : 0], 'Answer these two questions first.');
  }
  const wrong = request.page < SENT && problem(pages[request.page]);
  if (wrong) return showWrong(wrong);
  openAnswers(false);
  if (request.page < LAST) return turnTo(request.page + 1);
  window.open('https://wa.me/201015119143?text=' + encodeURIComponent(draft()), '_blank', 'noopener,noreferrer');
  save();
  turnTo(SENT);
};

// Steps someone can land on from a number on the first screen, before answering anything.
const PEEK = ['results', 'store', 'plan'];
function render(step, direction = 0, stay = false) {
  const path = pathFor(answers.goal);
  if (step === 'together') step = 'plan';
  if (!path.includes(step)) step = 'need';
  current = step;
  document.querySelectorAll('.step').forEach(section => section.classList.toggle('on', step === 'site' ? section.id !== 'now' : section.id === step || (step === 'plan' && section.id === 'together')));
  if (step === 'site' && $('#archive').hidden) $('.library').click();
  $('#results .intro').textContent = (answers.stage ? 'This one is closest to your answers. ' : '') + 'Drag to see the others.';
  const goal = GOALS[answers.goal] || (step === 'site' ? GOALS.both : GOALS.ads);
  $('#plan h2').textContent = goal.title;
  const month = MONTH[answers.goal]?.[answers.stage];
  $('#plan .intro').textContent = month ? STAGES[answers.stage].intro + ' These are the first 30 days.' : 'This is where I start with most stores.';
  $('#plan ol').replaceChildren(...(month || goal.plan).map(([title, text], i) => {
    const item = el('li');
    const head = el('h3', title);
    if (month) head.append(el('small', WHEN[i]));
    item.append(head, el('p', text));
    return item;
  }));
  document.querySelectorAll('[data-goal]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.goal === answers.goal)));
  document.querySelectorAll('[data-stage]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stage === answers.stage)));
  $('.redo').textContent = answers.goal ? 'Change my answers' : 'Answer two questions';
  $('.ask').textContent = (answers.stage === 'new' ? 'We plan how to start your store.' : 'We look at your store and your ads together.') + ' You leave with three clear things to do next.';
  $('.picked span').textContent = [answers.goal && goal.picked, answers.stage && (answers.goal ? STAGES[answers.stage].picked : STAGES[answers.stage].picked.replace(/^It/, 'Your store'))].filter(Boolean).join(' ') || 'Two questions first.';
  $('#change').hidden = !answers.goal || !answers.stage;
  document.querySelectorAll('#answers input').forEach(input => { input.checked = input.value === answers[input.name.slice(5)]; });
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
  if (next) $('#forward').textContent = missing() && PEEK.includes(step) ? 'Answer two questions' : $('#' + next).dataset.next;
  document.body.dataset.at = step;
  $('#limit').hidden = answers.goal === 'store' && step !== 'site';
  showNote();
  if (stay) return;
  if (edit.open) edit.close(); // browser Back while the questions are open
  openAnswers(missing());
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
  history.replaceState({...answers, story: history.state?.story || story, step: current}, '', '#' + current);
  history.pushState({...answers, story, step}, '', '#' + step);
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
  go('now', button);
});
document.querySelectorAll('[data-stage]').forEach(button => button.onclick = () => {
  answers.stage = button.dataset.stage;
  showStory(caseFor(answers));
  go(pathFor(answers.goal)[2]);
});
const forward = () => go(pathFor(answers.goal)[pathFor(answers.goal).indexOf(current) + 1]);
$('#forward').onclick = () => missing() && PEEK.includes(current) ? askHere(() => go(current === 'results' ? 'store' : 'plan')) : forward();
$('#back').onclick = () => current === 'send' && request.page ? note.querySelector('.prev').click() : go(missing() ? 'need' : pathFor(answers.goal)[pathFor(answers.goal).indexOf(current) - 1]);
document.querySelectorAll('.top a, .journey a').forEach(link => link.onclick = event => {
  event.preventDefault();
  if (current === 'site' && link.matches('.redo')) return askHere();
  if (current === 'send' && link.matches('.redo')) {
    openAnswers(true);
    $('#answers').scrollIntoView({block: 'center', behavior: calm() ? 'instant' : 'smooth'});
    return $('#answers :checked, #answers input').focus({preventScroll: true});
  }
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
  if (event.state) { answers.goal = event.state.goal; answers.stage = event.state.stage; showStory(event.state.story || caseFor(answers)); }
  render(step, direction);
});
if (history.state) { answers.goal = history.state.goal || null; answers.stage = history.state.stage || null; }
showStory(history.state?.story || caseFor(answers));
recall();
showLimit();
render(location.hash.slice(1) || 'need');

/* ---- The first screen in motion ---- */
// Giant results drift behind everything. Each row holds its text twice so the loop has no seam.
document.querySelectorAll('.drift p').forEach((row, i) => {
  const text = (i ? ['256', '5.5×', '1,397', '−22%'] : ['+71%', '432', '10.05', '1,397']).join('   ') + '   ';
  row.append(el('span', text), el('span', text));
});
// The name and the figures are reels, like a slot machine. Each cell keeps its real character,
// and a strip of others runs over it until it stops there.
function spin(cell, pool, time) {
  cell.querySelector('.strip')?.remove();
  const rows = Math.round(time / 65);
  const strip = el('div', '', {className: 'strip'});
  strip.setAttribute('aria-hidden', 'true');
  strip.append(el('div', cell.textContent), ...Array.from({length: rows}, () => el('div', pool[Math.floor(Math.random() * pool.length)])));
  cell.append(strip);
  cell.classList.add('spinning');
  const stop = () => { if (strip.isConnected) { strip.remove(); cell.classList.remove('spinning'); } };
  strip.animate([{transform: `translateY(${-rows * 1.3}em)`}, {transform: 'translateY(.04em)', offset: .88}, {transform: 'none'}],
    {duration: time, easing: 'cubic-bezier(.3,.55,.35,1)'}).finished.then(stop, stop);
}
$('h1').setAttribute('aria-label', 'Yosuff Hany');
document.querySelectorAll('h1 span').forEach(word => word.replaceChildren(...[...word.textContent].map(letter => el('i', letter))));
// The results beside the portrait take turns. Every figure comes from the cases further in.
// Each one carries its starting point, and opens the case it comes from.
const SIDES = [
  [['+71%', 'monthly orders, 818 to 1,397', 'fashion'], ['−22%', 'cost per conversion on Google', 'coffee']],
  [['5.5×', 'monthly orders, 78 to 432', 'jackets'], ['256', "orders in a new store's first 8 days", 'newstore']]
];
const roll = (node, [figure, words, key], time) => {
  node.dataset.case = key;
  const cells = [...figure].map(character => el('i', character));
  node.querySelector('b').replaceChildren(...cells);
  node.querySelector('span').textContent = words;
  node.classList.remove('roll');
  void node.offsetWidth;
  node.classList.add('roll');
  if (calm()) return;
  cells.forEach((cell, i) => time ? spin(cell, '0123456789', time + i * 50)
    : cell.animate([{opacity: 0, transform: 'translateY(.25em)'}, {opacity: 1, transform: 'none'}], {duration: 320, delay: i * 30, fill: 'backwards', easing: 'ease-out'}));
};
document.querySelectorAll('.num').forEach(node => node.onclick = () => { 
  showStory(node.dataset.case);
  // On the full site, move down the page instead of going back into the steps.
  if (current === 'site') $('.sitebar a[href="#results"]').click();
  else go('results', node);
});
const numbers = [...document.querySelectorAll('.num')];
const turn = [0, 0];
const show = (side, time) => roll(numbers[side], SIDES[side][turn[side]], time);
// On every load the name stops letter by letter, then the results.
function spinAll() {
  document.querySelectorAll('h1 i').forEach((cell, i) => spin(cell, 'YOSUFHANosufhany', 450 + i * 50));
  show(0, 850);
  show(1, 950);
}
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
  if (!document.documentElement.classList.contains('opening')) spinAll();
  // Pointing at an answer shows what it means: ads bring up two ad results, a store brings up the store line.
  const look = goal => {
    if (stage.dataset.look === goal) return;
    const before = stage.dataset.look;
    if (goal) stage.dataset.look = goal; else delete stage.dataset.look;
    if (goal === 'ads') { roll(numbers[0], SIDES[0][0]); roll(numbers[1], SIDES[0][1]); }
    else if (before === 'ads') [0, 1].forEach(side => show(side));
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
    spinAll();
  };
  addEventListener('pointerdown', finish, {once: true});
  addEventListener('keydown', finish, {once: true});
  addEventListener('popstate', finish, {once: true});
  // A slow connection goes straight to the page instead of waiting for the show.
  const ready = await Promise.race([Promise.all([$('.me').decode(), document.fonts.ready]).then(() => true, () => false), new Promise(ok => setTimeout(ok, 1200, false))]);
  if (!ready) finish();
  if (done) return;
  root.classList.add('play');
  setTimeout(finish, 2100);
})();
