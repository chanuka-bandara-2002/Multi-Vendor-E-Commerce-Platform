// Vendor dashboard pages

const { useState: vdState, useMemo: vdMemo } = React;

function VendorPage({ ctx }) {
  const [tab, setTab] = vdState('overview');
  const vendor = window.VENDORS[0]; // NorthPort

  return (
    <div className="bz-page" style={{ background:'var(--bz-surface-2)' }}>
      <div className="bz-vendor-shell">
        {/* Sidebar */}
        <aside className="bz-vendor-sidebar">
          <div className="bz-vendor-brand">
            <div className="bz-vendor-logo" style={{ background:vendor.logoColor, width:40, height:40, fontSize:15 }}>{vendor.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
            <div>
              <div style={{ fontSize:14, fontWeight:600 }}>{vendor.name}</div>
              <div style={{ fontSize:11, color:'var(--bz-text-3)' }}>Seller Central</div>
            </div>
          </div>
          <nav className="bz-vendor-nav">
            {[
              { id:'overview',  label:'Overview',     icon:'dashboard' },
              { id:'orders',    label:'Orders',       icon:'receipt_long', badge:2 },
              { id:'products',  label:'Products',     icon:'inventory_2' },
              { id:'analytics', label:'Analytics',    icon:'analytics' },
              { id:'payouts',   label:'Payouts',      icon:'account_balance' },
              { id:'reviews',   label:'Reviews',      icon:'star' },
              { id:'settings',  label:'Store settings', icon:'settings' },
            ].map(item => (
              <button key={item.id} className={`bz-vendor-nav-item${tab===item.id?' is-active':''}`} onClick={()=>setTab(item.id)}>
                <Icon name={item.icon} size={18}/>
                <span>{item.label}</span>
                {item.badge && <span className="bz-nav-badge">{item.badge}</span>}
              </button>
            ))}
          </nav>
          <div className="bz-vendor-help">
            <Icon name="support_agent" size={20} style={{ color:'var(--bz-accent)' }}/>
            <div style={{ fontSize:12, marginTop:6 }}><b>Need help?</b><br/>Chat with seller support 24/7</div>
            <Btn variant="outline" size="sm" full style={{marginTop:10}}>Open chat</Btn>
          </div>
        </aside>

        {/* Main */}
        <main className="bz-vendor-main">
          {tab==='overview' && <VendorOverview vendor={vendor}/>}
          {tab==='orders' && <VendorOrders/>}
          {tab==='products' && <VendorProducts vendor={vendor}/>}
          {tab==='analytics' && <VendorAnalytics/>}
          {tab==='payouts' && <VendorPayouts vendor={vendor}/>}
          {tab==='reviews' && <VendorReviews/>}
          {tab==='settings' && <VendorSettings vendor={vendor}/>}
        </main>
      </div>
    </div>
  );
}

function VendorOverview({ vendor }) {
  const sales = window.VENDOR_SALES;
  const totalRev = sales.reduce((s,d)=>s+d.value,0);
  const totalOrders = 1284;
  const conversionRate = 4.7;
  const avgOrder = totalRev / totalOrders;
  const commission = totalRev * vendor.commission;
  const payout = totalRev - commission;

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:18 }}>
        <div>
          <h1 className="bz-h1" style={{margin:0}}>Good morning, NorthPort</h1>
          <div style={{ fontSize:14, color:'var(--bz-text-2)', marginTop:4 }}>Here's what's happening in your store today.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <select className="bz-input bz-input-sm" defaultValue="30">
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
          <Btn variant="primary" icon="add">Add product</Btn>
        </div>
      </div>

      {/* KPI cards */}
      <div className="bz-kpi-grid">
        <Stat label="Revenue" value={fmt$(totalRev)} sub="Last 30 days" trend={12.4}/>
        <Stat label="Orders" value={totalOrders.toLocaleString()} sub="Last 30 days" trend={8.1}/>
        <Stat label="Avg. order value" value={fmt$(avgOrder)} sub="Last 30 days" trend={3.2}/>
        <Stat label="Conversion rate" value={conversionRate+'%'} sub="Visitors → orders" trend={-0.4}/>
      </div>

      {/* Chart */}
      <Card style={{ marginTop:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
          <div>
            <div style={{ fontSize:16, fontWeight:600 }}>Revenue trend</div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)' }}>Daily gross merchandise value · last 30 days</div>
          </div>
          <div style={{ display:'flex', gap:6 }}>
            <Chip size="sm" tone="accent" active>Revenue</Chip>
            <Chip size="sm" tone="neutral">Orders</Chip>
            <Chip size="sm" tone="neutral">Visitors</Chip>
          </div>
        </div>
        <SalesChart data={sales}/>
      </Card>

      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16, marginTop:16 }}>
        {/* Top products */}
        <Card>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <div style={{ fontSize:16, fontWeight:600 }}>Top products</div>
            <a className="bz-link" style={{fontSize:13}}>View all →</a>
          </div>
          <table className="bz-table">
            <thead><tr><th>Product</th><th style={{textAlign:'right'}}>Units</th><th style={{textAlign:'right'}}>Revenue</th><th style={{textAlign:'right'}}>Trend</th></tr></thead>
            <tbody>
              {window.VENDOR_TOP.map((p,i)=>(
                <tr key={i}>
                  <td><div style={{display:'flex',alignItems:'center',gap:10}}>
                    <div style={{width:32,height:32,borderRadius:6,background:`hsl(${i*55},60%,90%)`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:600,color:`hsl(${i*55},60%,30%)`}}>{i+1}</div>
                    <span style={{fontSize:13,fontWeight:500}}>{p.name}</span>
                  </div></td>
                  <td style={{textAlign:'right',fontVariantNumeric:'tabular-nums'}}>{p.units.toLocaleString()}</td>
                  <td style={{textAlign:'right',fontVariantNumeric:'tabular-nums',fontWeight:600}}>{fmt$(p.revenue)}</td>
                  <td style={{textAlign:'right',fontSize:12,color:p.trend>=0?'var(--bz-success)':'var(--bz-danger)',fontWeight:600}}>
                    <Icon name={p.trend>=0?'arrow_upward':'arrow_downward'} size={12}/> {Math.abs(p.trend)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Inventory alerts + payout */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <Card>
            <div style={{ fontSize:16, fontWeight:600, marginBottom:10 }}>Next payout</div>
            <div style={{ fontSize:28, fontWeight:700 }}>{fmt$(payout/4)}</div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:4 }}>Releases <b>Mon, May 11</b></div>
            <hr className="bz-hr"/>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--bz-text-2)' }}>
              <span>Gross sales</span><b style={{color:'var(--bz-text)'}}>{fmt$(totalRev/4)}</b>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--bz-text-2)', marginTop:4 }}>
              <span>Commission ({(vendor.commission*100).toFixed(0)}%)</span><b style={{color:'var(--bz-danger)'}}>−{fmt$(commission/4)}</b>
            </div>
            <Btn variant="outline" size="sm" full style={{ marginTop:12 }} icon="account_balance">Withdraw to bank</Btn>
          </Card>

          <Card>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <div style={{ fontSize:16, fontWeight:600 }}>Inventory alerts</div>
              <Chip size="sm" tone="warning">3</Chip>
            </div>
            {[
              { name:'Pulse 4K Action Camera', stock:4, threshold:10 },
              { name:'Helix Mechanical Keyboard', stock:7, threshold:15 },
              { name:'Aurora Pro Headphones (Sand)', stock:2, threshold:8 },
            ].map((it,i)=>(
              <div key={i} style={{ padding:'8px 0', borderBottom:i<2?'1px solid var(--bz-line)':'none' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <span style={{ fontSize:13 }}>{it.name}</span>
                  <span style={{ fontSize:12, color:'var(--bz-danger)', fontWeight:600 }}>{it.stock} left</span>
                </div>
                <div style={{ height:4, background:'var(--bz-line)', borderRadius:2, marginTop:6 }}>
                  <div style={{ height:'100%', width:`${(it.stock/it.threshold)*100}%`, background:'var(--bz-danger)', borderRadius:2 }}/>
                </div>
              </div>
            ))}
            <Btn variant="ghost" size="sm" full style={{ marginTop:8 }} iconRight="arrow_forward">Manage inventory</Btn>
          </Card>
        </div>
      </div>

      <Card style={{ marginTop:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Recent orders</div>
          <a className="bz-link" style={{fontSize:13}}>View all →</a>
        </div>
        <table className="bz-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {window.VENDOR_ORDERS.slice(0,5).map(o => (
              <tr key={o.id}>
                <td style={{fontFamily:'ui-monospace,monospace',fontSize:12}}>{o.id}</td>
                <td>{o.customer}</td>
                <td style={{color:'var(--bz-text-3)'}}>{o.date}</td>
                <td>{o.items}</td>
                <td style={{fontWeight:600}}>{fmt$(o.total)}</td>
                <td><StatusPill status={o.status}/></td>
                <td><button className="bz-link-btn">Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function SalesChart({ data }) {
  const w = 800, h = 220, pad = 28;
  const max = Math.max(...data.map(d=>d.value)) * 1.1;
  const x = (i) => pad + (i / (data.length-1)) * (w - pad*2);
  const y = (v) => h - pad - (v / max) * (h - pad*2);
  const path = data.map((d,i)=>`${i===0?'M':'L'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const area = path + ` L${x(data.length-1).toFixed(1)},${h-pad} L${x(0).toFixed(1)},${h-pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width:'100%', height:220 }}>
      <defs>
        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--bz-accent)" stopOpacity="0.25"/>
          <stop offset="100%" stopColor="var(--bz-accent)" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0,0.25,0.5,0.75,1].map((t,i)=>(
        <line key={i} x1={pad} x2={w-pad} y1={pad + t*(h-pad*2)} y2={pad + t*(h-pad*2)} stroke="var(--bz-line)" strokeDasharray={t===1?'':'2 4'}/>
      ))}
      <path d={area} fill="url(#chart-grad)"/>
      <path d={path} stroke="var(--bz-accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {data.map((d,i)=> i%5===0 && (
        <g key={i}>
          <circle cx={x(i)} cy={y(d.value)} r="3.5" fill="white" stroke="var(--bz-accent)" strokeWidth="2"/>
          <text x={x(i)} y={h-8} textAnchor="middle" fontSize="10" fill="var(--bz-text-3)">D{i+1}</text>
        </g>
      ))}
      <text x={pad-8} y={pad+4} textAnchor="end" fontSize="10" fill="var(--bz-text-3)">{fmt$(max)}</text>
      <text x={pad-8} y={h-pad+4} textAnchor="end" fontSize="10" fill="var(--bz-text-3)">$0</text>
    </svg>
  );
}

function VendorOrders() {
  const [filter, setFilter] = vdState('all');
  const orders = window.VENDOR_ORDERS;
  const filtered = filter==='all' ? orders : orders.filter(o=>o.status.toLowerCase()===filter);

  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Orders</h1>
      <Card>
        <div style={{ display:'flex', gap:10, marginBottom:14, alignItems:'center' }}>
          <div style={{ display:'flex', gap:6 }}>
            {['all','pending','packed','shipped','delivered'].map(f=>(
              <button key={f} className={`bz-tab-btn${filter===f?' is-active':''}`} onClick={()=>setFilter(f)}>
                {f.charAt(0).toUpperCase()+f.slice(1)}
                <span style={{ marginLeft:6, color:'var(--bz-text-3)' }}>
                  {f==='all'?orders.length:orders.filter(o=>o.status.toLowerCase()===f).length}
                </span>
              </button>
            ))}
          </div>
          <div style={{ flex:1 }}/>
          <input className="bz-input bz-input-sm" placeholder="Search orders…" style={{ width:220 }}/>
          <Btn variant="outline" size="sm" icon="file_download">Export CSV</Btn>
        </div>
        <table className="bz-table">
          <thead><tr><th><input type="checkbox"/></th><th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id}>
                <td><input type="checkbox"/></td>
                <td style={{fontFamily:'ui-monospace,monospace',fontSize:12}}>{o.id}</td>
                <td>{o.customer}</td>
                <td style={{color:'var(--bz-text-3)'}}>{o.date}</td>
                <td>{o.items}</td>
                <td style={{fontWeight:600}}>{fmt$(o.total)}</td>
                <td><StatusPill status={o.status}/></td>
                <td>
                  <div style={{ display:'flex', gap:6 }}>
                    {o.status==='Pending' && <Btn variant="primary" size="sm">Mark packed</Btn>}
                    {o.status==='Packed' && <Btn variant="primary" size="sm" icon="local_shipping">Ship</Btn>}
                    <button className="bz-icon-btn" aria-label="More"><Icon name="more_horiz" size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function VendorProducts({ vendor }) {
  const [search, setSearch] = vdState('');
  const products = window.PRODUCTS.filter(p=>p.vendorId===vendor.id);
  const filtered = products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
        <h1 className="bz-h1" style={{margin:0}}>Products</h1>
        <div style={{ display:'flex', gap:8 }}>
          <Btn variant="outline" icon="file_upload">Import CSV</Btn>
          <Btn variant="primary" icon="add">New product</Btn>
        </div>
      </div>
      <Card>
        <div style={{ display:'flex', gap:10, marginBottom:14 }}>
          <input className="bz-input bz-input-sm" placeholder="Search products…" value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1, maxWidth:300}}/>
          <select className="bz-input bz-input-sm" style={{width:150}}><option>All categories</option><option>Electronics</option></select>
          <select className="bz-input bz-input-sm" style={{width:150}}><option>All status</option><option>Active</option><option>Draft</option><option>Out of stock</option></select>
        </div>
        <table className="bz-table">
          <thead><tr><th><input type="checkbox"/></th><th>Product</th><th>SKU</th><th>Price</th><th>Stock</th><th>Sold</th><th>Rating</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><input type="checkbox"/></td>
                <td><div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{width:36,height:36,borderRadius:6,overflow:'hidden',background:p.color+'18',flexShrink:0}}><ProductImg product={p} size="sm"/></div>
                  <span style={{fontSize:13,fontWeight:500}}>{p.name}</span>
                </div></td>
                <td style={{fontFamily:'ui-monospace,monospace',fontSize:12,color:'var(--bz-text-3)'}}>SKU-{p.id.toUpperCase()}</td>
                <td style={{fontWeight:600}}>{fmt$(p.price)}</td>
                <td style={{color:p.stock<10?'var(--bz-danger)':'var(--bz-text)',fontWeight:p.stock<10?600:400}}>{p.stock}</td>
                <td style={{color:'var(--bz-text-2)'}}>{fmtN(p.sold)}</td>
                <td><StarRating value={p.rating} size={12} showValue/></td>
                <td><StatusPill status="Active"/></td>
                <td><div style={{display:'flex',gap:4}}>
                  <button className="bz-icon-btn"><Icon name="edit" size={15}/></button>
                  <button className="bz-icon-btn"><Icon name="more_horiz" size={15}/></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function VendorAnalytics() {
  const sales = window.VENDOR_SALES;
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Analytics</h1>
      <div className="bz-kpi-grid">
        <Stat label="Page views" value="48.2k" trend={9.4}/>
        <Stat label="Sessions" value="12.8k" trend={6.1}/>
        <Stat label="Add to cart" value="2,041" trend={11.2}/>
        <Stat label="Checkout rate" value="62%" trend={-1.8}/>
      </div>
      <Card style={{ marginTop:16 }}>
        <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Funnel · last 30 days</div>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {[
            {label:'Visitors', value:48200, pct:100, color:'#1A73E8'},
            {label:'Product views', value:31420, pct:65, color:'#2563EB'},
            {label:'Add to cart', value:2041, pct:4.2, color:'#7C3AED'},
            {label:'Initiated checkout', value:1422, pct:2.95, color:'#DB2777'},
            {label:'Completed orders', value:1284, pct:2.66, color:'#16A34A'},
          ].map((s,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:14 }}>
              <span style={{ width:160, fontSize:13 }}>{s.label}</span>
              <div style={{ flex:1, height:32, background:'var(--bz-surface-2)', borderRadius:6, position:'relative', overflow:'hidden' }}>
                <div style={{ height:'100%', width:s.pct+'%', background:s.color, opacity:0.2 }}/>
                <div style={{ position:'absolute', inset:0, padding:'0 12px', display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:12 }}>
                  <b>{s.value.toLocaleString()}</b>
                  <span style={{ color:'var(--bz-text-3)' }}>{s.pct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card style={{ marginTop:16 }}>
        <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Sales by category</div>
        <CategoryChart/>
      </Card>
    </div>
  );
}

function CategoryChart() {
  const data = [
    {name:'Headphones', val:42, color:'#1A73E8'},
    {name:'Laptops',    val:28, color:'#7C3AED'},
    {name:'Cameras',    val:14, color:'#EA580C'},
    {name:'Speakers',   val: 9, color:'#16A34A'},
    {name:'Other',      val: 7, color:'#94A3B8'},
  ];
  let acc = 0;
  return (
    <div style={{ display:'flex', gap:32, alignItems:'center' }}>
      <svg viewBox="0 0 200 200" width="220" height="220">
        {data.map((d,i)=>{
          const start = acc / 100 * 360; acc += d.val;
          const end = acc / 100 * 360;
          const r = 80, ir = 50, cx=100, cy=100;
          const sa = (start-90) * Math.PI/180, ea = (end-90) * Math.PI/180;
          const x1 = cx + r*Math.cos(sa), y1 = cy + r*Math.sin(sa);
          const x2 = cx + r*Math.cos(ea), y2 = cy + r*Math.sin(ea);
          const x3 = cx + ir*Math.cos(ea), y3 = cy + ir*Math.sin(ea);
          const x4 = cx + ir*Math.cos(sa), y4 = cy + ir*Math.sin(sa);
          const large = end-start > 180 ? 1 : 0;
          return <path key={i} d={`M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} L${x3},${y3} A${ir},${ir} 0 ${large} 0 ${x4},${y4} Z`} fill={d.color}/>
        })}
        <text x="100" y="98" textAnchor="middle" fontSize="22" fontWeight="700">$182k</text>
        <text x="100" y="115" textAnchor="middle" fontSize="11" fill="#666">total</text>
      </svg>
      <div style={{ flex:1 }}>
        {data.map((d,i)=>(
          <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:i<data.length-1?'1px solid var(--bz-line)':'none' }}>
            <span style={{ width:12, height:12, borderRadius:3, background:d.color }}/>
            <span style={{ flex:1, fontSize:13 }}>{d.name}</span>
            <span style={{ fontSize:13, fontWeight:600 }}>{d.val}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VendorPayouts({ vendor }) {
  const payouts = [
    { id:'PO-2026-04-28', date:'Apr 28, 2026', amount:18420.50, commission:2510.98, status:'Paid', orders:142 },
    { id:'PO-2026-04-21', date:'Apr 21, 2026', amount:21080.10, commission:2873.42, status:'Paid', orders:168 },
    { id:'PO-2026-04-14', date:'Apr 14, 2026', amount:16702.80, commission:2277.65, status:'Paid', orders:124 },
    { id:'PO-2026-04-07', date:'Apr 07, 2026', amount:19320.00, commission:2634.55, status:'Paid', orders:152 },
  ];
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Payouts</h1>
      <div className="bz-kpi-grid" style={{ gridTemplateColumns:'repeat(3,1fr)' }}>
        <Stat label="Available balance" value={fmt$(8240.50)} sub="Releases Mon, May 11"/>
        <Stat label="Pending clearance" value={fmt$(3210.00)} sub="14 orders awaiting delivery confirmation"/>
        <Stat label="Lifetime payouts" value={fmt$(284820.30)} sub="Since Jan 2019"/>
      </div>
      <Card style={{ marginTop:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Payout history</div>
          <Btn variant="outline" size="sm" icon="file_download">Export</Btn>
        </div>
        <table className="bz-table">
          <thead><tr><th>Payout ID</th><th>Date</th><th>Orders</th><th>Gross</th><th>Commission ({(vendor.commission*100).toFixed(0)}%)</th><th>Net payout</th><th>Status</th></tr></thead>
          <tbody>
            {payouts.map(p => (
              <tr key={p.id}>
                <td style={{fontFamily:'ui-monospace,monospace',fontSize:12}}>{p.id}</td>
                <td>{p.date}</td>
                <td>{p.orders}</td>
                <td>{fmt$(p.amount + p.commission)}</td>
                <td style={{color:'var(--bz-danger)'}}>−{fmt$(p.commission)}</td>
                <td style={{fontWeight:600}}>{fmt$(p.amount)}</td>
                <td><StatusPill status="Delivered"/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function VendorReviews() {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Reviews</h1>
      <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:16 }}>
        <Card>
          <div style={{ fontSize:48, fontWeight:700, lineHeight:1 }}>4.7</div>
          <div style={{ marginTop:6 }}><StarRating value={4.7} size={18}/></div>
          <div style={{ color:'var(--bz-text-3)', fontSize:13, marginTop:4 }}>14,820 store reviews</div>
        </Card>
        <Card>
          <div style={{ fontSize:14, fontWeight:600, marginBottom:10 }}>Recent reviews</div>
          {window.REVIEWS.p1.map((r,i)=>(
            <div key={i} style={{ padding:'10px 0', borderBottom:i<window.REVIEWS.p1.length-1?'1px solid var(--bz-line)':'none' }}>
              <div style={{ display:'flex', justifyContent:'space-between' }}>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <StarRating value={r.rating} size={13}/>
                  <b style={{ fontSize:13 }}>{r.title}</b>
                </div>
                <span style={{ fontSize:12, color:'var(--bz-text-3)' }}>{r.date}</span>
              </div>
              <div style={{ fontSize:13, color:'var(--bz-text-2)', marginTop:6 }}>{r.body}</div>
              <div style={{ marginTop:8, display:'flex', gap:8 }}>
                <Btn variant="outline" size="sm" icon="reply">Reply</Btn>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function VendorSettings({ vendor }) {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Store settings</h1>
      <Card>
        <h3 style={{ margin:'0 0 14px', fontSize:16 }}>Store profile</h3>
        <div className="bz-form-grid">
          <Field label="Store name"><input className="bz-input" defaultValue={vendor.name}/></Field>
          <Field label="Tagline"><input className="bz-input" defaultValue={vendor.tagline}/></Field>
          <Field label="Location"><input className="bz-input" defaultValue={vendor.location}/></Field>
          <Field label="Commission tier"><input className="bz-input" defaultValue={`${(vendor.commission*100).toFixed(0)}% (Gold seller)`} disabled/></Field>
        </div>
      </Card>
      <Card style={{marginTop:16}}>
        <h3 style={{ margin:'0 0 14px', fontSize:16 }}>Payout method</h3>
        <div style={{ padding:14, background:'var(--bz-surface-2)', borderRadius:'var(--bz-radius-sm)', display:'flex', alignItems:'center', gap:12 }}>
          <Icon name="account_balance" size={28}/>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:600 }}>First Republic Bank ····6182</div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)' }}>Weekly automatic transfers · USD</div>
          </div>
          <Btn variant="outline" size="sm">Change</Btn>
        </div>
      </Card>
    </div>
  );
}

window.VendorPage = VendorPage;
