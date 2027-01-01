const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (tag, text, props) => Object.assign(document.createElement(tag), text && {textContent: text}, props);
const num = (n, places = 0) => n.toLocaleString('en-US', {minimumFractionDigits: places, maximumFractionDigits: places});
const egp = n => num(n) + ' EGP';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = calm ? 'instant' : 'smooth';


/* ---- Results on paper. One printed line stands for a fixed amount, so the two lengths compare honestly. ---- */
const PRINTS = [
  {key: 'fashion', figure: '+71%', line: 'more orders in a month for a fashion store.', after: 'December was lower. Every month is in the case.', per: 50, unit: 'orders'},
  {key: 'coffee', figure: '−22%', line: 'cost per conversion on Google for a coffee brand. Here the shorter paper is the better one.', per: 2, unit: 'EGP for each conversion', cost: true},
  {key: 'jackets', figure: '5.5×', line: 'the orders in one month for jackets and knitwear.', after: 'December cost more per order. Every month is in the case.', per: 10, unit: 'orders'},
  {key: 'newstore', figure: '256', line: "orders in a new store's first eight days of ads.", per: 5, unit: 'orders'}
];
const pair = entry => {
  const i = entry === cases.coffee || entry.periods ? entry.months.length - 1 : 1;
  const names = entry.periods ? entry.periods.map(p => p + ' Dec') : ['October', 'November', 'December'];
  return [i - 1, i].map(n => ({name: names[n], month: entry.months[n]}));
};
let printed = PRINTS[0];
function print(item) {
  printed = item;
  $$('.pick button').forEach((b, i) => b.setAttribute('aria-pressed', String(PRINTS[i] === item)));
  $('.papers').replaceChildren(...pair(cases[item.key]).map(({name, month: [spent, sales, count]}, i) => {
    const value = item.cost ? spent / count : count, rows = Math.round(value / item.per);
    const slot = el('div', '', {className: 'slot'}), paper = el('div', '', {className: 'paper'});
    paper.style.setProperty('--rows', rows);
    paper.style.setProperty('--i', i);
    paper.append(el('i'));
    slot.append(el('b', num(value, item.cost ? 2 : 0)), el('span', name), paper);
    return slot;
  }));
  const periods = pair(cases[item.key]);
  const cost = item.cost ? 'Cost / conv.' : 'Cost / order';
  $('.scale').textContent = item.cost ? 'Cost per conversion in EGP' : 'Orders';
  $('#compare').replaceChildren(table('2026 · EGP', periods.map(p => p.name), [
    [cost, ...periods.map(({month: [spend,,count]}) => num(spend/count, 2))],
    ['Ad spend', ...periods.map(({month}) => num(Math.round(month[0])))],
    ['Sales', ...periods.map(({month}) => num(Math.round(month[1])))]
  ]));
  $('#decision').textContent = cases[item.key].decision;
  $('.line1').replaceChildren(el('b', item.figure), item.line);
  $('.after').textContent = item.after || '';
}
PRINTS.forEach(item => {
  const b = el('button', cases[item.key].label, {type: 'button'});
  b.onclick = () => print(item);
  $('.pick').append(b);
});

$('#open-case').onclick = () => openCase(printed.key);
new IntersectionObserver(([e], watch) => { if (e.isIntersecting) { $('.printer').classList.add('go-print'); watch.disconnect(); } }, {threshold: .35}).observe($('.printer'));
$$('.peel').forEach(b => { b.setAttribute('aria-label', 'Enlarge: ' + b.firstChild.alt); b.onclick = () => openPicture('assets/' + b.dataset.img, b.firstChild); });

const RESULT = key => RESULTS.find(r => r.proof === 'proof-' + key);
[...RESULTS].sort((a, b) => b.x - a.x).forEach(r => {
  const row = el('tr'), name = el('th', r.name, {scope: 'row'}), cell = el('td');
  name.append(el('small', r.from));
  const look = el('button', 'Details', {type: 'button'});
  look.setAttribute('aria-label', 'Details, ' + r.name);
  look.onclick = () => openCase(r.proof.slice(6));
  cell.append(look);
  row.append(name, el('td', num(r.spent)), el('td', num(r.sales)), el('td', r.x + '×'), cell);
  $('.all tbody').append(row);
});

/* ---- One case, in a window ---- */
const sheet = $('#case');
function table(caption, heads, rows) {
  const t = el('table'), head = el('tr'), body = el('tbody');
  head.append(el('td'), ...heads.map(h => el('th', h, {scope: 'col'})));
  rows.forEach(([name, ...cells]) => { const row = el('tr'); row.append(el('th', name, {scope: 'row'}), ...cells.map(c => el('td', c))); body.append(row); });
  const top = el('thead'); top.append(head);
  t.append(el('caption', caption), top, body);
  const wrap = el('div', '', {className: 'scroll'}); wrap.append(t);
  return wrap;
}
print(printed);
function openSheet(...parts) {
  sheet.lastElementChild.replaceChildren(...parts);
  sheet.showModal();
  sheet.scrollTop = 0;
}
const openPicture = (src, {alt, width, height}) => {
  const big = el('img', '', {src, alt, className: 'wide'});
  big.style.aspectRatio = width + '/' + height; // keeps its place while it loads
  openSheet(big);
};
function openCase(key) {
  const entry = cases[key], r = RESULT(key), unit = r.conversions ? 'conversion' : 'order';
  const did = el('ul'); did.append(...r.did.map(t => el('li', t)));
  const parts = [el('h2', entry ? entry.title : r.name), el('p', entry ? entry.decision : `${num(r.orders)} orders at ${egp(Math.round(r.spent / r.orders))} in ads each.`, {className: 'lead'})];
  if (entry) {
    const names = entry.periods ? entry.periods.map(p => p + ' Dec') : ['October', 'November', 'December'];
    const lines = [[unit === 'order' ? 'Orders' : 'Conversions', m => num(m[2], unit === 'order' ? 0 : 2)], ['Cost per ' + unit, m => num(m[0] / m[2], 2)], ['Sales', m => num(m[1])], ['Ad spend', m => num(m[0])], ['Sales per 1 EGP', m => num(m[1] / m[0], 2)]];
    parts.push(table((r.conversions ? 'Google Ads' : 'Meta Ads') + ', 2026, in EGP', names, lines.map(([name, get]) => [name, ...entry.months.map(get)])), el('p', entry.tradeoff));
  }
  parts.push(el('h3', 'What I did'), did, el('img', '', {src: `assets/${r.proof}.jpg`, width: r.size[0], height: r.size[1], alt: 'Screenshot from ' + r.from}), el('p', r.from + '. ' + (entry ? entry.note : key === 'food' ? 'The order count uses website purchases in Results. Orders created is a separate metric.' : ''), {className: 'small'}));
  openSheet(...parts);
}
for (const box of $$('dialog')) {
  box.querySelector('.close').onclick = () => box.close();
  box.addEventListener('pointerdown', e => { if (e.target === box) box.close(); });
}

/* ---- How I work: one phone, four moments ---- */
const how = $('#how'), steps = $$('.step'), chosen = name => $$(`[name=${name}]:checked`).map(i => i.value);
function setStep(step) {
  how.dataset.step = step;
  steps.forEach((s, i) => { s.classList.toggle('on', i === step); s.inert = i !== step; });
  $$('.jump button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === step)));
}
const reply = (i, text) => { steps[i].querySelector('.reply').textContent = text; };
let ready = false;
function showAd() {
  const worn = chosen('ad')[0] === 'worn';
  how.classList.toggle('worn', worn);
  if (ready) wake();
  $('.hook').textContent = worn ? "Heavy cotton that keeps its shape. 450 EGP." : 'Heavy cotton. 450 EGP.';
  reply(0, worn ? 'You can see the fit. I’d show the price in the ad too.' : 'You can see the fabric, but it’s hard to judge the fit.');
}
function showPage() {
  const on = chosen('fix'), has = name => on.includes(name), ar = has('arabic'), page = $('#page');
  page.dir = ar ? 'rtl' : 'ltr';
  page.lang = ar ? 'ar' : 'en';
  $('.name').textContent = ar ? 'تيشيرت قطن تقيل، أسود' : 'Heavy cotton T-shirt, black';
  $('.price').textContent = has('price') ? (ar ? '450 جنيه' : '450 EGP') : ar ? 'السعر في الخاص' : 'DM for the price';
  $('.price').classList.toggle('bad', !has('price'));
  $('.when').textContent = ar ? 'يوصلك من يومين لأربع أيام' : 'Arrives in 2 to 4 days';
  $('.buy').textContent = ar ? 'أضف للسلة' : 'Add to cart';
  page.classList.toggle('when-on', has('when'));
  page.classList.toggle('sizes-on', has('sizes'));
  reply(1, (!has('price') ? 'Can shoppers see the price?' : !has('sizes') ? 'Which sizes can they order?' : !has('when') ? 'When will it arrive?' : 'Price, sizes and delivery are visible before checkout.'));
}
let two = false;
function showCart() {
  how.classList.toggle('won', two);
  $('.items').textContent = two ? '2 T-shirts, 900 EGP' : '1 T-shirt, 450 EGP';
  $('.s2 progress').value = two ? 900 : 450;
  $('.gift-line').textContent = two ? 'You earned a gift!' : '450 EGP more for a gift';
  $('#add').textContent = two ? 'Take it out' : 'Add another T-shirt';
  reply(2, two ? 'The order doubled. Include the gift in your product cost next.' : 'Try adding a second shirt.');
}
how.addEventListener('change', e => { if (e.target.name === 'ad') showAd(); if (e.target.name === 'fix') showPage(); });
$('#add').onclick = () => {
  two = !two;
  $('#share').checked = false;
  showCart();
  limit.elements.price.value = two ? 900 : 450;
  limit.elements.cost.value = two ? 400 : 200;
  showLimit();
};
showAd(); showPage(); showCart();
/* The scroll moves this scene: the photo shrinks from the ad to the page to the cart, always in the middle of the phone.
   `goal` is where the scroll is, from 0 to 3, and `at` follows it softly. Where the screen is too short, or motion is
   reduced, nothing is held in place and the buttons move it instead. */
const stick = $('.stick'), card = $('.steps'), pic = $('.pic'), photo = $('.pic img'), tee = $('.tee'), phone = $('.phone'), narrow = matchMedia('(max-width:860px)');
const COLORS = [[255, 189, 208], [169, 204, 255], [165, 223, 183], [255, 212, 71]], TILT = [[0], [-2.5], [2.5], [0]];
// top, height, width and corner of the photo in each step, in em of the phone
const PLACES = {wide: [[5, 20, 19.4, 0], [0, 18, 19.4, 0], [1.7, 7, 7, 1.2], [-9, 7, 7, 1.2]], narrow: [[4.2, 13.4, 19.4, 0], [0, 9.4, 19.4, 0], [1.5, 6.2, 6.2, 1], [-8, 6.2, 6.2, 1]]};
let pinned = false, goal = 0, at = 0, rise = 0, before = 0, moving = false, toRead = false;
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const between = (list, p) => {
  const i = clamp(Math.floor(p), 0, 2), t = clamp((p - i - .12) / .76, 0, 1), f = t * t * (3 - 2 * t);
  return list[i].map((n, k) => n + (list[i + 1][k] - n) * f);
};
const reach = () => how.offsetHeight - stick.offsetHeight;
function draw() {
  const [top, height, width, corner] = between(PLACES[narrow.matches ? 'narrow' : 'wide'], at), up = Math.max(rise, clamp(at / .6, 0, 1));
  Object.assign(pic.style, {top: top + 'em', height: height + 'em', width: width + 'em', left: (19.4 - width) / 2 + 'em', borderRadius: corner + 'em'});
  photo.style.transform = `translate(-50%,${105 * (1 - up)}%)`;
  tee.style.transform = `translateY(${-130 * up}%)`;
  pic.classList.toggle('warm', up > .4);
  $('.feed').style.opacity = clamp(1 - at / .35, 0, 1);
  how.style.backgroundColor = `rgb(${between(COLORS, at).map(Math.round)})`;
  phone.style.rotate = between(TILT, at)[0].toFixed(2) + 'deg';
  how.style.setProperty('--p', (at / 3).toFixed(4));
  const step = Math.round(at);
  if (String(step) !== how.dataset.step) {
    setStep(step);
    fitCard();
    if (toRead) steps[step].querySelector('h2,h3').focus({preventScroll: true});
  }
}
function wake() {
  if (calm) { at = goal; rise = +how.classList.contains('worn'); return draw(); }
  if (moving) return;
  moving = true;
  before = performance.now();
  requestAnimationFrame(tick);
}
function tick(now) {
  const dt = clamp((now - before) / 1000, 0, .05), worn = +how.classList.contains('worn');
  before = now;
  at += (goal - at) * (1 - Math.exp(-dt * 13));
  rise += (worn - rise) * (1 - Math.exp(-dt * 9));
  moving = Math.abs(goal - at) > .001 || Math.abs(worn - rise) > .002;
  if (!moving) { at = goal; rise = worn; }
  draw();
  if (moving) requestAnimationFrame(tick);
}
function scrub() {
  if (!pinned) return;
  goal = clamp(-how.getBoundingClientRect().top / reach() * 3, 0, 3);
  if (goal !== at) wake();
}
// On a phone the white card is only as tall as the step in it, so the phone above stays in view.
function fitCard() {
  const box = getComputedStyle(card);
  card.style.height = pinned && narrow.matches ? steps[+how.dataset.step].offsetTop + steps[+how.dataset.step].offsetHeight + parseFloat(box.paddingBottom) + 'px' : '';
}
function layout() {
  how.classList.add('pin');
  pinned = !calm && stick.offsetHeight >= (narrow.matches ? 600 : 640);
  how.classList.toggle('pin', pinned);
  fitCard();
  scrub();
  draw();
}
function goTo(step) {
  if (pinned) return scrollTo({top: scrollY + how.getBoundingClientRect().top + reach() * step / 3, behavior: smooth});
  goal = step;
  wake();
  const {top} = how.getBoundingClientRect();
  if (top < 0 || top > innerHeight * .4) how.scrollIntoView({behavior: smooth});
}
$$('.jump button').forEach((b, i) => b.onclick = () => { toRead = false; goTo(i); });
$$('.onward').forEach((b, i) => b.onclick = () => { toRead = true; goTo(i + 1); });
setStep(0);
steps.forEach(step => new ResizeObserver(fitCard).observe(step));
addEventListener('scroll', scrub, {passive: true});
// The height changes by itself when a phone hides its address bar. Only a new width is a new layout.
let lastWidth = innerWidth;
addEventListener('resize', () => { if (innerWidth !== lastWidth || !narrow.matches) { lastWidth = innerWidth; layout(); } });

// What an order may cost in ads. Delivery is paid on every order, sales only on delivered ones.
const limit = $('#limit');
let limitLine = '';
function showLimit() {
  const v = Object.fromEntries([...limit.elements].filter(f => f.type === 'range').map(f => {
    f.previousElementSibling.textContent = f.name === 'done' ? f.value + '%' : egp(+f.value);
    f.style.setProperty('--at', (f.value - f.min) / (f.max - f.min));
    return [f.name, +f.value];
  }));
  const lost = Math.ceil((100 - v.done) * (v.price - v.cost) / 100), pay = v.price - v.cost - lost - v.ship, fine = pay >= 1;
  const row = (name, value, cls = '') => { const p = el('p', '', {className: cls}); p.append(el('span', name), el('b', value)); return p; };
  $('.bill').replaceChildren(el('strong', 'One order'), row('Customer pays', num(v.price)), row('Product', '−' + num(v.cost)), row('Delivery', '−' + num(v.ship)), ...(v.price > v.cost ? [row('Orders that come back', '−' + num(lost))] : []), row('Left for ads', fine ? egp(pay) : 'Nothing', 'sum'));
  $('#most').textContent = fine ? `Above ${egp(pay)} in ads for an order, you lose money. Rent and salaries are not counted.` : 'This order leaves nothing for ads. Change the price, the cost or the delivery rate first.';
  const fixes = chosen('fix').map(k => ({price:'price',when:'delivery time',sizes:'sizes',arabic:'Arabic'})[k]);
  $('#recap p').textContent = [chosen('ad')[0] === 'worn' ? 'Photo showing the fit' : 'Sleeve detail', fixes.length ? 'Page with ' + fixes.join(', ') : 'Original page', two ? 'Two shirts with a gift' : 'One shirt'].join(' → ');
  $('#recap strong').textContent = fine ? `At ${egp(v.price)} per order and ${v.done}% delivered, ${egp(pay)} is left for ads per order placed, before overhead.` : 'These costs leave no room for ad spend.';
  limitLine = fine ? `I can pay up to ${egp(pay)} in ads for one order.` : '';
}
limit.oninput = () => { $('#share').checked = false; showLimit(); };
how.addEventListener('change', showLimit);
limit.onsubmit = e => e.preventDefault();
showLimit();
ready = true;
layout();

// A separate sample cart, independent of the shirt calculator.
let arabic = false, added = false;
function renderOffer() {
  const sample = $('#sample');
  sample.lang = arabic ? 'ar' : 'en';
  sample.dir = arabic ? 'rtl' : 'ltr';
  $('#lang').textContent = arabic ? 'English' : 'العربية';
  $('#lang').lang = arabic ? 'en' : 'ar';
  $('#sample progress').value = added ? 1000 : 750;
  $('#sample b').textContent = arabic
    ? (added ? '١٠٠٠ جنيه، الهدية اتضافت للسلة' : 'السلة ٧٥٠ جنيه، فاضل ٢٥٠ جنيه على الهدية')
    : (added ? '1,000 EGP · Gift added to your cart' : '750 EGP · Add 250 EGP for a gift');
  $('#item').textContent = arabic
    ? (added ? 'شيل المنتج' : 'ضيف منتج بـ٢٥٠ جنيه')
    : (added ? 'Remove item' : 'Add a 250 EGP item');
}
$('#lang').onclick = () => { arabic = !arabic; renderOffer(); };
$('#item').onclick = () => { added = !added; renderOffer(); };
renderOffer();

/* ---- The first 30 days, for what they need and where they are ---- */
const choose = $('#choose');
function showMonth() {
  const {need, sales} = Object.fromEntries(new FormData(choose));
  $('.month ol').replaceChildren(...MONTH[need][sales].map(([title, text], i) => {
    const item = el('li');
    item.append(el('small', ['Week 1', 'Weeks 2 and 3', 'Week 4'][i]), el('h3', title), el('p', text));
    return item;
  }));
}
choose.onchange = () => {
  showMonth();
  if (page !== SENT) {
    note.elements.want.value = choose.elements.need.value;
    note.elements.stage.value = choose.elements.sales.value;
  }
};
choose.onsubmit = e => e.preventDefault();
showMonth();
$('#plan-call').onclick = () => { const {need, sales} = Object.fromEntries(new FormData(choose)); openAsk({want: need, stage: sales}); };

/* ---- The free call: five short pages, then WhatsApp, and a copy in his private Google Sheet ---- */
// The Google Apps Script that saves a request (consultation/Code.gs, outside this repo). Empty means nothing is saved.
const LEADS = 'https://script.google.com/macros/s/AKfycbyusbatQ8FgtIt3wv1ymzhrz3leprejYXcqYsI5q1M4mUUX4emqzcZGlDq4bjHuMmKd/exec';
const groups = [
  ['What do you need?', [
    {name: 'want', label: 'I want to', wrong: 'Choose what you need.', options: {ads: 'Create ads', store: 'Build a store', both: 'Both'}},
    {name: 'stage', label: 'My store now', wrong: 'Choose how your store is doing.', options: {new: 'Not selling yet', some: 'A few orders', daily: 'Orders every day'}}]],
  ['Your business', [
    {name: 'brand', label: 'Brand name', wrong: "Write your brand name. If you don't have one yet, write what you plan to sell.", max: 80, auto: 'organization'},
    {name: 'sells', label: 'What do you sell?', hint: "Kids' clothes, 3 to 10 years", wrong: 'Write what you sell.', max: 120},
    {name: 'link', label: 'Store or Instagram link (optional)', hint: 'yourstore.com or @yourstore', wrong: 'Add a link I can open, like yourstore.com, or an Instagram name like @yourstore.', max: 200},
    {name: 'nolink', free: true, many: true, options: ["I don't have a page yet"]}]],
  ['Your numbers', [
    {name: 'price', label: 'Price of a usual order', wrong: 'Choose the price of a usual order.', options: ['Under 500 EGP', '500 to 1,000 EGP', '1,000 to 2,500 EGP', 'Over 2,500 EGP', 'Not sure yet']},
    {name: 'orders', label: 'Orders a month', wrong: 'Choose how many orders you get a month.', options: ['Under 50', '50 to 300', '300 to 1,000', 'Over 1,000']},
    {name: 'budget', label: 'Ad budget a month', wrong: 'Choose your ad budget.', options: ['Nothing yet', 'Under 20,000 EGP', '20,000 to 100,000 EGP', 'Over 100,000 EGP']},
    {name: 'platforms', label: 'Where do you advertise?', wrong: 'Choose where you advertise.', many: true, options: ['Meta', 'TikTok', 'Google', 'Nowhere yet']}]],
  ["What's the problem?", [
    {name: 'problems', label: 'Choose all that fit', wrong: 'Choose at least one problem.', many: true, options: ['Not enough orders', 'Ads cost too much', "People visit but don't buy", 'I need a store', 'I want to grow', 'Something else']},
    {name: 'goal', label: 'What do you want to reach?', hint: '10 orders a day without losing money on ads.', wrong: 'Write what you want to reach, even in a few words.', long: true, max: 500}]],
  ['How do I reach you?', [
    {name: 'name', label: 'Your name', wrong: 'Write your name.', max: 80, auto: 'name'},
    {name: 'phone', label: 'WhatsApp number', hint: '010 1234 5678', type: 'tel', wrong: 'Write a WhatsApp number with 8 to 15 digits. Add the country code if it is not Egyptian.', max: 25, auto: 'tel'},
    {name: 'day', label: 'Best day', type: 'date', wrong: 'Pick a day from today to three weeks from now. If it is late in Egypt, start from tomorrow.'},
    {name: 'time', label: 'Best time, Egypt time', wrong: 'Choose the best time for you.', options: ['12 to 3 pm', '3 to 6 pm', '6 to 9 pm', 'Any time']}]]
];
const optional = [...groups[2][1], ...groups[3][1]];
for (const q of optional) q.free = true;
const PAGES = [groups[0], ['Your product', [...groups[1][1], ...optional]], groups[4]];
const SENT = PAGES.length, KEEP = 'v2-request-c';
const ask = $('#ask'), note = $('#note'), wrong = $('#wrong');
let page = 0, offerLimit = false;
const newId = () => 'YH-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('');
let request = {id: newId(), saved: '', busy: false, failed: false};
const isoDay = ahead => { const d = new Date(); d.setDate(d.getDate() + ahead); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
const digits = text => text.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0).replace(/[^\d+]/g, '');
const isLink = text => text.split(/\s+/).some(word => /^@[\w.]{2,}$/.test(word) || /^(https?:\/\/)?([\p{L}\p{N}-]+\.)+\p{L}{2,}([/?#:]\S*)?$/iu.test(word));
PAGES.forEach(([, questions]) => {
  const section = el('section');
  const details = el('details', '', {className:'extra'});
  details.append(el('summary', 'Numbers and goals (optional)'));
  for (const q of questions) {
    const holder = el(q.options ? 'fieldset' : 'label');
    if (q.label) holder.append(el(q.options ? 'legend' : 'span', q.label));
    if (q.options) {
      const chips = el('div', '', {className: 'chips'});
      for (const [value, text] of Array.isArray(q.options) ? q.options.map(o => [o, o]) : Object.entries(q.options)) {
        const chip = el('label');
        chip.append(el('input', '', {type: q.many ? 'checkbox' : 'radio', name: q.name, value}), el('span', text));
        chips.append(chip);
      }
      holder.append(chips);
    } else {
      const field = el(q.long ? 'textarea' : 'input', '', {name: q.name, placeholder: q.hint || '', dir: q.type === 'tel' ? 'ltr' : 'auto', autocomplete: q.auto || 'off'});
      if (q.type) field.type = q.type;
      if (q.max) field.maxLength = q.max;
      if (q.type === 'date') Object.assign(field, {min: isoDay(0), max: isoDay(21)});
      holder.append(field);
    }
    q.holder = holder;
    (optional.includes(q) ? details : section).append(holder);
  }
  if (details.childElementCount > 1) section.append(details);
  $('#pages').append(section);
});
const QUESTIONS = PAGES.flatMap(([, list]) => list);
const Q = name => QUESTIONS.find(q => q.name === name);
const get = name => new FormData(note).getAll(name).join(', ').trim();
const egypt = () => Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23'}).formatToParts().map(p => [p.type, p.value]));
const over = {'12 to 3 pm': 14, '3 to 6 pm': 17, '6 to 9 pm': 20, 'Any time': 20}; // one hour before each part of the day ends
function fits(q) {
  if (q.free || q.holder.hidden) return true;
  const value = get(q.name);
  if (q.name === 'link') return !value || isLink(value);
  if (q.name === 'phone') return /^\+?\d{8,15}$/.test(digits(value));
  if (q.name === 'day') { const e = egypt(); return value >= isoDay(0) && value <= isoDay(21) && !(value === [e.year, e.month, e.day].join('-') && +e.hour >= 20); }
  return Boolean(value);
}
function collect() {
  const lead = Object.fromEntries(['want', 'stage', 'brand', 'sells', 'link', 'price', 'orders', 'budget', 'platforms', 'problems', 'goal', 'name', 'phone', 'day', 'time', 'website'].map(name => [name, get(name)]));
  // The existing receiver requires nonempty fields even for skipped questions.
  for (const q of optional) if (!lead[q.name]) lead[q.name] = 'Not provided';
  return {...lead, id: request.id, phone: digits(lead.phone), limit: $('#share').checked ? limitLine : '', link: get('nolink') ? 'No page yet' : lead.link || 'Not provided', orders: lead.stage === 'new' ? 'None yet' : lead.orders};
}
// WhatsApp opens whatever happens here. The same request keeps its number, so changed answers update its row.
async function save() {
  const mine = request, copy = mine.submitted;
  if (!copy || !LEADS || mine.busy || mine.saved === copy) return;
  Object.assign(mine, {busy: true, failed: false});
  showNote();
  try {
    // Plain text keeps this a simple request, the only kind Apps Script answers.
    const reply = await fetch(LEADS, {method: 'POST', body: copy, keepalive: true, signal: AbortSignal.timeout(15000)});
    if ((await reply.json()).ok !== true) throw new Error('refused');
    mine.saved = copy;
  } catch { mine.failed = true; }
  mine.busy = false;
  if (mine !== request) return; // they started a new request meanwhile
  keep();
  showNote();
  if (!request.failed) retry(); // they changed an answer and sent again while this was on its way
}
const retry = () => { if (page === SENT && !document.hidden) save(); };
const SAID = {ads: 'create ads for my store', store: 'build a store', both: 'build a store and create ads for it', new: 'My store is not selling yet.', some: 'I get a few orders.', daily: 'I get orders every day.'};
function draft() {
  const day = get('day') && new Date(get('day') + 'T12:00').toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'});
  const time = get('time');
  const lines = [['Name', get('name')], ['My WhatsApp', digits(get('phone'))], ['Brand', get('brand')], ['I sell', get('sells')], ['Store', get('nolink') ? 'No page yet' : get('link')], ['Usual order', get('price')],
    ['Orders a month', get('stage') === 'new' ? '' : get('orders')], ['Ad budget a month', get('budget')], ['I advertise on', get('platforms')], ['Problem', get('problems')], ['I want to reach', get('goal')],
    ['Best time', [day, time && (time === 'Any time' ? 'any time' : time + ' Egypt time')].filter(Boolean).join(', ')], ['Request', LEADS && request.id]];
  return ['Hi Yosuff, I would like the free 30 minute consultation.', `I want to ${SAID[get('want')]}.`, SAID[get('stage')], $('#share').checked && limitLine, ...lines.filter(([, v]) => v).map(([k, v]) => k + ': ' + v)].filter(Boolean).join('\n');
}
function tell(q) {
  $$('#note [aria-invalid]').forEach(f => { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
  wrong.textContent = q ? q.wrong : '';
  if (!q) return;
  q.holder.after(wrong);
  const field = q.holder.querySelector('input,textarea');
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', 'wrong');
  field.focus({preventScroll: true});
  q.holder.scrollIntoView({block: 'center', behavior: smooth});
}
function showNote() {
  [...$('#pages').children].forEach((section, i) => { section.hidden = i !== page; });
  const fresh = get('stage') === 'new';
  Q('orders').holder.hidden = fresh;
  Q('nolink').holder.hidden = !fresh;
  if (!fresh) note.elements.nolink.checked = false;
  note.elements.link.disabled = note.elements.nolink.checked;
  const e = egypt(), today = get('day') === [e.year, e.month, e.day].join('-');
  note.querySelectorAll('[name=time]').forEach(o => { o.disabled = today && +e.hour >= over[o.value]; if (o.disabled) o.checked = false; });
  $('#sent').hidden = page !== SENT;
  if (page === SENT) $('#draft').textContent = draft();
  const saved = request.saved && request.saved === JSON.stringify(collect());
  $('#saved').textContent = page === SENT && saved ? `I also saved your request, number ${request.id}.` : '';
  $('#unsaved').hidden = page !== SENT || saved || !request.failed;
  $('#consent').hidden = page !== SENT - 1 || !offerLimit || !limitLine;
  $('#consent span').textContent = 'Share only this estimate with Yosuff: ' + limitLine;
  $('#fine').hidden = page !== SENT - 1 || !LEADS;
  $('#ask-title').textContent = page === SENT ? 'Now press send in WhatsApp' : PAGES[page][0];
  $('#at').textContent = page === SENT ? '' : `${page + 1} of ${SENT}`;
  $('#far').value = page;
  $('#fresh').hidden = page !== SENT;
  $('#back').hidden = page === 0;
  $('#forward').textContent = page === SENT ? 'Open WhatsApp again' : page === SENT - 1 ? 'Send on WhatsApp' : 'Next';
}
function keep() {
  try { sessionStorage.setItem(KEEP, JSON.stringify({page, submitted: request.submitted, shared: $('#share').checked ? limitLine : '', id: request.id, saved: request.saved, fields: [...new FormData(note)]})); } catch {}
}
try {
  const kept = JSON.parse(sessionStorage.getItem(KEEP));
  if (kept) {
    page = kept.page;
    if (kept.shared) {
      limitLine = kept.shared;
      offerLimit = true;
      $('#share').checked = true;
    }
    if (kept.id) Object.assign(request, {id: kept.id, saved: kept.saved, submitted: kept.submitted});
    for (const [name, value] of kept.fields) for (const f of note.querySelectorAll(`[name="${name}"]`)) { if (f.matches('[type=radio],[type=checkbox]')) f.checked ||= f.value === value; else f.value = value; }
  }
} catch {}
function turn(to) {
  page = to;
  tell();
  showNote();
  keep();
  ask.scrollTop = 0;
  $('#ask-title').focus({preventScroll: true});
}
function openAsk({want, stage} = {}) {
  if (want) { note.querySelector(`[name=want][value=${want}]`).checked = true; page = 0; }
  if (stage) note.querySelector(`[name=stage][value=${stage}]`).checked = true;
  ask.showModal();
  turn(page);
}
$$('[data-ask]').forEach(b => b.onclick = () => openAsk({want: b.dataset.ask}));
$('#plan').onclick = () => {
  offerLimit = true;
  $('#share').checked = false;
  showLimit();
  openAsk({want: get('want') || 'both'});
};
$('#back').onclick = () => turn(page - 1);
note.oninput = ({target: {name, value, checked}}) => {
  if (name === 'platforms' && checked) note.querySelectorAll('[name=platforms]').forEach(box => { if ((box.value === 'Nowhere yet') !== (value === 'Nowhere yet')) box.checked = false; });
  tell();
  showNote();
  keep();
};
note.onsubmit = e => {
  e.preventDefault();
  // Before sending, every page is checked again, because an answer on page one can add a question later.
  for (let i = page >= SENT - 1 ? 0 : page; i <= Math.min(page, SENT - 1); i++) {
    const q = PAGES[i][1].find(q => !fits(q));
    if (q) { if (i !== page) turn(i); return tell(q); }
  }
  if (page < SENT - 1) return turn(page + 1);
  window.open('https://wa.me/201015119143?text=' + encodeURIComponent(draft()), '_blank', 'noopener,noreferrer');
  request.submitted = JSON.stringify(collect());
  turn(SENT);
  save();
};
$('#again').onclick = save;
$('#fresh').onclick = () => {
  note.reset();
  offerLimit = false;
  $('.extra').open = false;
  request = {id: newId(), saved: '', busy: false, failed: false};
  turn(0);
};
// The connection often comes back while they are in WhatsApp.
addEventListener('online', retry);
document.addEventListener('visibilitychange', () => request.failed && retry());
showNote();
retry();

$('#product').oninput = e => { $('#echo').textContent = e.target.value.trim() || e.target.placeholder; };
$('#mine').onsubmit = e => {
  e.preventDefault();
  const sells = $('#product').value.trim();
  if (sells) { note.elements.sells.value = sells; if (page === SENT) page = 0; }
  openAsk();
};

/* ---- The name tag is a small pendulum. Push it, or pass the mouse over it. ---- */
function hang(tag) {
  let angle = 0, speed = 0, running = false, before = 0;
  const swing = now => {
    const dt = Math.min(.032, (now - before) / 1000); before = now;
    speed += (-38 * angle - 1.5 * speed) * dt;
    angle += speed * dt;
    tag.style.rotate = angle.toFixed(2) + 'deg';
    running = Math.abs(angle) > .05 || Math.abs(speed) > .5;
    if (running) requestAnimationFrame(swing); else tag.style.rotate = '0deg';
  };
  return push => { if (calm) return; speed = Math.max(-190, Math.min(190, speed + push)); if (!running) { running = true; before = performance.now(); requestAnimationFrame(swing); } };
}
const [front, last] = $$('.tag').map(tag => {
  const push = hang(tag);
  let x = null;
  tag.addEventListener('pointerleave', () => { x = null; });
  tag.addEventListener('pointermove', e => { if (x !== null) push((e.clientX - x) * 2.2); x = e.clientX; });
  return push;
});
$('.tag').onclick = () => front(130);
setTimeout(() => front(150), 900);
$('#product').addEventListener('input', () => last(25));
new IntersectionObserver(([e]) => e.isIntersecting && last(140), {threshold: .5}).observe($('.tag.big'));

/* ---- Scroll ---- */
const links = $$('.top nav a');
function follow() {
  $('.top').classList.toggle('moved', scrollY > 30);
  const here = links.filter(a => $(a.hash).getBoundingClientRect().top < innerHeight * .45).pop();
  const past = $('#about').getBoundingClientRect().top < innerHeight * .45;
  links.forEach(a => a === here && !past ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', follow, {passive: true});
addEventListener('resize', follow);
follow();
$$('a[href^="#"]').forEach(a => a.onclick = e => {
  e.preventDefault();
  if (a.dataset.path) {
    choose.elements.need.value = a.dataset.path;
    showMonth();
    if (page !== SENT) note.elements.want.value = a.dataset.path;
  }
  $(a.hash).scrollIntoView({behavior: smooth});
  $(a.hash + ' [tabindex="-1"]').focus({preventScroll: true});
});
