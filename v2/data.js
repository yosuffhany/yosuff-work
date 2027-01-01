// Copied from the first version. Sources: portfolio PDF and the ad accounts, read 1 Jan 2027.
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

// Each period is [spend, attributed sales, orders or conversions].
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
