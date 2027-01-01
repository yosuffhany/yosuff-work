const $ = (s) => document.querySelector(s);

/* ---- results. Sources: portfolio PDF (cases with a proof image) and the Meta and Google ad accounts, read 1 Jan 2027 ---- */
const RESULTS = [
  { x: 37.31, name: 'Coffee', spent: 79019, sales: 2947922, conversions: 1601.55, proof: 'proof-coffee', size: [816, 836], from: 'Google Ads, December 2026',
    did: ['Sold 50% more than in October while spending 18% less', 'Gave the main product lines their own campaigns and budgets', 'Ran three Performance Max campaigns and two search campaigns, one of them for Black Friday', 'About a fifth of the sales came from the search campaign that includes the brand name'] },
  { x: 10.05, name: "Women's fashion", spent: 133130, sales: 1337868, orders: 1397, proof: 'proof-fashion', size: [619, 519], from: 'Meta Ads Manager, November 2026',
    did: ['Spent 66% more than in October and the return went up, from 9.86', 'Put most of the budget behind ads that were already selling', 'Tested new photos, videos and customer-style content for every drop'] },
  { x: 9.16, name: 'A new store, first ads', spent: 15750, sales: 144330, orders: 256, proof: 'proof-newstore', size: [642, 374], from: 'Meta Ads Manager, 24 to 31 December 2026',
    did: ['Launched the first ads on a brand new ad account', 'Sent new product ads straight to the product', 'Moved budget between campaigns as the orders came in'] },
  { x: 5.96, name: 'Jackets and knitwear', spent: 69270, sales: 412970, orders: 358, proof: 'proof-jackets', size: [643, 519], from: 'Meta Ads Manager, December 2026',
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
    const span = el('span', value.toLocaleString('en-US'));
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
    ? `${r.conversions.toLocaleString('en-US')} attributed conversions at ${egp(Math.round(r.spent / r.conversions))} each. Google can split credit across ads. ${r.from}.`
    : `${r.orders.toLocaleString('en-US')} orders at ${egp(Math.round(r.spent / r.orders))} in ads each, average order ${egp(Math.round(r.sales / r.orders))}. ${r.from}.`;
  words.append(el('h3', 'What I did'), did, el('p', outcome, { className: 'from' }));
  const body = el('div', '', { className: 'case' });
  body.append(words);
  if (r.proof) {
    body.append(el('img', '', { src: 'assets/' + r.proof + '.jpg', alt: 'Screenshot from ' + r.from, loading: 'lazy', width: r.size[0], height: r.size[1] }));
    if (r.proof === 'proof-food') words.append(el('p', 'The order count uses website purchases in Results. Orders created is a separate metric.', {className:'from'}));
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
const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Africa/Cairo', hour:'2-digit', minute:'2-digit'});
function showTime() { $('#local').textContent = clock.format(new Date()); }
showTime();
setInterval(showTime, 10000);

const selectors = document.querySelectorAll('.switch button');
selectors.forEach(button => {
  button.onclick = () => {
    selectors.forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    });
  };
});
document.querySelectorAll('.proof').forEach(button => {
  button.onclick = () => $('#proof-' + button.dataset.report + ' .shot').click();
});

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
