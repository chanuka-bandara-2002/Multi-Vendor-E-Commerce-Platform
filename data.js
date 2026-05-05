// Mock data for Bazaario marketplace prototype.

window.CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'devices' },
  { id: 'fashion',     name: 'Fashion',     icon: 'checkroom' },
  { id: 'home',        name: 'Home & Living', icon: 'chair' },
  { id: 'beauty',      name: 'Beauty',      icon: 'spa' },
  { id: 'sports',      name: 'Sports & Outdoors', icon: 'sports_basketball' },
  { id: 'toys',        name: 'Toys & Kids', icon: 'toys' },
  { id: 'grocery',     name: 'Grocery',     icon: 'local_grocery_store' },
  { id: 'books',       name: 'Books',       icon: 'menu_book' },
];

window.VENDORS = [
  { id: 'v1', name: 'NorthPort Electronics', rating: 4.7, reviews: 14820, since: 2019, location: 'Seattle, WA', commission: 0.12, logoColor: '#1A73E8', tagline: 'Authorized reseller · 2-day shipping' },
  { id: 'v2', name: 'Atelier Maison',        rating: 4.9, reviews:  3421, since: 2021, location: 'Brooklyn, NY', commission: 0.15, logoColor: '#7C3AED', tagline: 'Handcrafted home goods' },
  { id: 'v3', name: 'PeakGear Outfitters',   rating: 4.6, reviews:  8910, since: 2017, location: 'Denver, CO',  commission: 0.10, logoColor: '#0F766E', tagline: 'Outdoor & adventure since 2017' },
  { id: 'v4', name: 'Lumen Apparel Co.',     rating: 4.5, reviews:  6203, since: 2020, location: 'Los Angeles, CA', commission: 0.13, logoColor: '#EA580C', tagline: 'Modern essentials, ethically made' },
  { id: 'v5', name: 'Verda Naturals',        rating: 4.8, reviews:  5012, since: 2022, location: 'Austin, TX',  commission: 0.14, logoColor: '#16A34A', tagline: 'Clean beauty, plant-based' },
  { id: 'v6', name: 'BrightKid Toys',        rating: 4.4, reviews:  2918, since: 2018, location: 'Portland, OR', commission: 0.11, logoColor: '#DB2777', tagline: 'Educational toys for ages 2-12' },
  { id: 'v7', name: 'PageTurner Books',      rating: 4.9, reviews: 11203, since: 2015, location: 'Boston, MA',  commission: 0.08, logoColor: '#92400E', tagline: 'New, used & rare titles' },
];

// Helper to keep product list compact
const _p = (id, vendorId, category, name, price, originalPrice, rating, reviews, color, opts={}) => ({
  id, vendorId, category, name, price, originalPrice, rating, reviews, color,
  stock: opts.stock ?? Math.floor(Math.random()*80)+10,
  sold:  opts.sold  ?? Math.floor(Math.random()*5000)+200,
  prime: opts.prime ?? Math.random()>0.4,
  variants: opts.variants || null,
  brand: opts.brand || '',
  badge: opts.badge || null,
});

window.PRODUCTS = [
  // Electronics
  _p('p1','v1','electronics','Aurora Pro Wireless Headphones', 189.00, 249.00, 4.6, 3204, '#1F2937', { brand:'Aurora', variants:{ Color:['Midnight','Silver','Sand'] }, badge:'Best Seller' }),
  _p('p2','v1','electronics','Lumen 14" Ultrabook Laptop',  1199.00, 1349.00, 4.7, 1820, '#0EA5E9', { brand:'Lumen' }),
  _p('p3','v1','electronics','Pulse 4K Action Camera',        289.00, 329.00, 4.5,  912, '#EF4444', { brand:'Pulse', variants:{ Color:['Black','Red','White'] } }),
  _p('p4','v1','electronics','Echo Mini Smart Speaker',         59.00,  79.00, 4.4, 8421, '#10B981', { brand:'Echo' }),
  _p('p5','v1','electronics','Helix Mechanical Keyboard',      149.00, 179.00, 4.8, 2310, '#F59E0B', { brand:'Helix', variants:{ Switch:['Brown','Blue','Red'] } }),
  _p('p6','v1','electronics','Nova Wireless Charging Pad',      39.00,  49.00, 4.3, 1502, '#6366F1', { brand:'Nova' }),

  // Fashion
  _p('p10','v4','fashion','Heritage Cotton Crewneck Tee',         32.00, 42.00, 4.5, 4023, '#9CA3AF', { brand:'Lumen', variants:{ Size:['XS','S','M','L','XL'], Color:['Cream','Black','Olive'] } }),
  _p('p11','v4','fashion','Field Canvas Jacket',                 158.00, 198.00, 4.7,  912, '#78716C', { brand:'Lumen', variants:{ Size:['S','M','L','XL'] } }),
  _p('p12','v4','fashion','Selvedge Slim Denim',                  118.00, 138.00, 4.4, 1230, '#1E3A8A', { brand:'Lumen', variants:{ Size:['28','30','32','34','36'] } }),
  _p('p13','v4','fashion','Linen Camp Shirt',                      78.00,  98.00, 4.6,  504, '#FBBF24', { brand:'Lumen' }),
  _p('p14','v4','fashion','Wool-Blend Beanie',                     28.00,  36.00, 4.5, 2104, '#7F1D1D' }),

  // Home
  _p('p20','v2','home','Ceramic Stoneware Dinner Set (12pc)', 128.00, 168.00, 4.8, 1820, '#D6D3D1', { brand:'Atelier', badge:'Editor\u2019s Pick' }),
  _p('p21','v2','home','Hand-Loomed Wool Throw',               89.00, 110.00, 4.9,  612, '#A78BFA' }),
  _p('p22','v2','home','Brass Reading Lamp',                  154.00, 189.00, 4.7,  408, '#B45309' }),
  _p('p23','v2','home','Linen Bedding Set, Queen',            199.00, 249.00, 4.6, 1102, '#E5E7EB' }),
  _p('p24','v2','home','Walnut Cutting Board',                 64.00,  84.00, 4.8, 2015, '#7C2D12' }),

  // Beauty
  _p('p30','v5','beauty','Botanical Vitamin C Serum',          48.00,  62.00, 4.7, 6201, '#FCD34D', { brand:'Verda', badge:'Best Seller' }),
  _p('p31','v5','beauty','Hydra Plant Moisturizer',            36.00,  48.00, 4.6, 3104, '#86EFAC' }),
  _p('p32','v5','beauty','Rose Clay Mask',                     24.00,  32.00, 4.5, 1820, '#FCA5A5' }),
  _p('p33','v5','beauty','Squalane Facial Oil',                52.00,  68.00, 4.8,  912, '#FDE68A' }),

  // Sports
  _p('p40','v3','sports','Trailhead 45L Backpack',            179.00, 219.00, 4.8, 2304, '#16A34A', { brand:'PeakGear' }),
  _p('p41','v3','sports','Granite Insulated Bottle 32oz',      42.00,  54.00, 4.6, 5012, '#0EA5E9', { brand:'PeakGear' }),
  _p('p42','v3','sports','Summit Down Sleeping Bag',          289.00, 349.00, 4.7,  812, '#1E40AF', { brand:'PeakGear' }),
  _p('p43','v3','sports','Foldable Trekking Poles',            89.00, 109.00, 4.5, 1530, '#6B7280', { brand:'PeakGear' }),

  // Toys
  _p('p50','v6','toys','Wooden Castle Building Blocks',         58.00,  72.00, 4.7, 1810, '#F87171', { brand:'BrightKid' }),
  _p('p51','v6','toys','STEM Junior Robot Kit',                 89.00, 109.00, 4.6,  920, '#60A5FA', { brand:'BrightKid' }),
  _p('p52','v6','toys','Plush Forest Friends (Set of 4)',       34.00,  44.00, 4.8, 2510, '#FBBF24' }),

  // Grocery
  _p('p60','v5','grocery','Organic Cold-Brew Coffee Beans 1lb',  22.00,  28.00, 4.7, 4012, '#451A03' }),
  _p('p61','v5','grocery','Heritage Olive Oil 500ml',            18.00,  24.00, 4.8, 2110, '#84CC16' }),

  // Books
  _p('p70','v7','books','The Quiet Architect — Hardcover',       28.00,  34.00, 4.9, 3204, '#374151', { brand:'PageTurner', badge:'NYT Bestseller' }),
  _p('p71','v7','books','Pocket Guide to Sourdough',             18.00,  24.00, 4.7, 1102, '#92400E' }),
  _p('p72','v7','books','Modern Watercolor Field Notes',         24.00,  32.00, 4.8,  610, '#0EA5E9' }),
];

// Add image color from product color, ensure all have stock/sold
window.PRODUCTS.forEach(p => {
  if (!p.stock) p.stock = 25;
  if (!p.sold)  p.sold = 800;
});

window.REVIEWS = {
  p1: [
    { user:'Marcus R.', rating:5, date:'Apr 12, 2026', verified:true, title:'Best headphones I\u2019ve owned', body:'Noise cancellation is incredible on the subway. Battery easily lasts a full work week of meetings. The included case feels premium.' },
    { user:'Priya S.',  rating:4, date:'Apr 03, 2026', verified:true, title:'Great sound, fit could be better', body:'Sound quality is fantastic and the app is intuitive. After 4 hours my ears get a little warm — knocking off a star for that.' },
    { user:'Jordan T.', rating:5, date:'Mar 28, 2026', verified:true, title:'Worth the upgrade', body:'Coming from the v2, the call quality alone justifies it. Mic picks up my voice clearly even on a windy walk.' },
    { user:'Elena G.',  rating:5, date:'Mar 14, 2026', verified:false, title:'Beautiful design', body:'The Sand colorway is gorgeous in person. Build quality is rock solid.' },
  ],
};

window.ORDERS = [
  { id:'BZR-58210', date:'May 02, 2026', status:'Delivered',  total:227.40, items:2, vendor:'NorthPort Electronics' },
  { id:'BZR-58197', date:'Apr 28, 2026', status:'Shipped',    total: 89.00, items:1, vendor:'PeakGear Outfitters' },
  { id:'BZR-58088', date:'Apr 21, 2026', status:'Processing', total:154.00, items:1, vendor:'Atelier Maison' },
  { id:'BZR-57902', date:'Apr 12, 2026', status:'Delivered',  total: 78.00, items:2, vendor:'Verda Naturals' },
];

// Vendor (NorthPort) sales data — last 30 days
window.VENDOR_SALES = (() => {
  const days = 30;
  const out = [];
  let base = 1800;
  for (let i = 0; i < days; i++) {
    const dow = (i % 7);
    const weekendBoost = (dow === 5 || dow === 6) ? 1.35 : 1;
    const noise = 0.7 + Math.random() * 0.6;
    const trend = 1 + i * 0.012;
    base = 1800 * trend * weekendBoost * noise;
    out.push({ day: i, value: Math.round(base) });
  }
  return out;
})();

window.VENDOR_TOP = [
  { name:'Aurora Pro Wireless Headphones', units:412, revenue:77868, trend:+12 },
  { name:'Helix Mechanical Keyboard',      units:298, revenue:44402, trend:+8  },
  { name:'Echo Mini Smart Speaker',        units:980, revenue:57820, trend:+24 },
  { name:'Pulse 4K Action Camera',         units:124, revenue:35836, trend:-3  },
  { name:'Nova Wireless Charging Pad',     units:512, revenue:19968, trend:+5  },
  { name:'Lumen 14" Ultrabook Laptop',     units: 48, revenue:57552, trend:+18 },
];

window.VENDOR_ORDERS = [
  { id:'NP-9921', customer:'Marcus R.',   date:'May 04', total:189.00, status:'Pending',    items:1 },
  { id:'NP-9920', customer:'Priya S.',    date:'May 04', total:298.00, status:'Pending',    items:2 },
  { id:'NP-9919', customer:'Jordan T.',   date:'May 03', total: 59.00, status:'Packed',     items:1 },
  { id:'NP-9918', customer:'Elena G.',    date:'May 03', total:149.00, status:'Shipped',    items:1 },
  { id:'NP-9917', customer:'Aiden K.',    date:'May 02', total:1199.00,status:'Shipped',    items:1 },
  { id:'NP-9916', customer:'Sara L.',     date:'May 02', total: 39.00, status:'Delivered',  items:1 },
  { id:'NP-9915', customer:'Hugo D.',     date:'May 01', total:289.00, status:'Delivered',  items:1 },
  { id:'NP-9914', customer:'Maya P.',     date:'Apr 30', total: 98.00, status:'Delivered',  items:2 },
];

window.ADMIN_VENDORS = window.VENDORS.map(v => ({
  ...v,
  status: ['Active','Active','Active','Active','Pending Review','Active','Active'][window.VENDORS.indexOf(v)],
  products: [42, 28, 64, 36, 22, 18, 91][window.VENDORS.indexOf(v)],
  monthlyGmv: [148200, 62300, 198400, 94100, 41200, 28700, 124800][window.VENDORS.indexOf(v)],
}));

window.PENDING_PRODUCTS = [
  { id:'pp1', name:'Quantum Bluetooth Earbuds Pro Max',     vendor:'NorthPort Electronics', category:'Electronics', submitted:'May 04, 2026', price:79.00 },
  { id:'pp2', name:'Vintage Wool Overshirt — Forest Green', vendor:'Lumen Apparel Co.',     category:'Fashion',     submitted:'May 04, 2026', price:128.00 },
  { id:'pp3', name:'Ceramic Pour-Over Coffee Set',          vendor:'Atelier Maison',        category:'Home',        submitted:'May 03, 2026', price:64.00 },
  { id:'pp4', name:'Trail Runner GTX Sneaker',              vendor:'PeakGear Outfitters',   category:'Sports',      submitted:'May 03, 2026', price:148.00 },
  { id:'pp5', name:'Hyaluronic Repair Night Cream',         vendor:'Verda Naturals',        category:'Beauty',      submitted:'May 02, 2026', price:42.00 },
];
