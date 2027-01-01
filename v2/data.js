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

// The first 30 days for each need and stage.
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
