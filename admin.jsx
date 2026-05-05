// Admin panel

const { useState: adState } = React;

function AdminPage({ ctx }) {
  const [tab, setTab] = adState('overview');
  return (
    <div className="bz-page" style={{ background:'var(--bz-surface-2)' }}>
      <div className="bz-vendor-shell">
        <aside className="bz-vendor-sidebar">
          <div className="bz-vendor-brand">
            <div style={{
              width:40, height:40, borderRadius:10, background:'linear-gradient(135deg,#0F172A,#1E293B)',
              display:'flex', alignItems:'center', justifyContent:'center', color:'#fff'
            }}><Icon name="shield" size={22} filled/></div>
            <div>
              <div style={{ fontSize:14, fontWeight:600 }}>Bazaario Admin</div>
              <div style={{ fontSize:11, color:'var(--bz-text-3)' }}>Platform Operations</div>
            </div>
          </div>
          <nav className="bz-vendor-nav">
            {[
              { id:'overview', label:'Overview', icon:'dashboard' },
              { id:'vendors',  label:'Vendors',  icon:'storefront' },
              { id:'products', label:'Product approvals', icon:'fact_check', badge:5 },
              { id:'commission', label:'Commission', icon:'percent' },
              { id:'orders',   label:'All orders', icon:'receipt_long' },
              { id:'users',    label:'Users',    icon:'group' },
              { id:'moderation', label:'Moderation', icon:'gavel', badge:3 },
              { id:'settings', label:'Platform settings', icon:'settings' },
            ].map(item => (
              <button key={item.id} className={`bz-vendor-nav-item${tab===item.id?' is-active':''}`} onClick={()=>setTab(item.id)}>
                <Icon name={item.icon} size={18}/>
                <span>{item.label}</span>
                {item.badge && <span className="bz-nav-badge">{item.badge}</span>}
              </button>
            ))}
          </nav>
        </aside>
        <main className="bz-vendor-main">
          {tab==='overview' && <AdminOverview/>}
          {tab==='vendors' && <AdminVendors/>}
          {tab==='products' && <AdminPendingProducts/>}
          {tab==='commission' && <AdminCommission/>}
          {tab==='orders' && <AdminOrders/>}
          {tab==='users' && <AdminUsers/>}
          {tab==='moderation' && <AdminModeration/>}
          {tab==='settings' && <AdminSettings/>}
        </main>
      </div>
    </div>
  );
}

function AdminOverview() {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Platform overview</h1>
      <div className="bz-kpi-grid">
        <Stat label="GMV (this month)" value="$2.84M" trend={14.2}/>
        <Stat label="Platform revenue" value="$348k" sub="Avg. commission 12.3%" trend={11.8}/>
        <Stat label="Active vendors" value="218" sub="6 pending review" trend={4.1}/>
        <Stat label="Active customers" value="42.1k" trend={7.6}/>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16, marginTop:16 }}>
        <Card>
          <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>GMV by category</div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {window.CATEGORIES.slice(0,6).map((c,i)=>{
              const val = [820,624,512,348,294,248][i];
              const max = 820;
              return (
                <div key={c.id} style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <span style={{ width:140, fontSize:13 }}>{c.name}</span>
                  <div style={{ flex:1, height:24, background:'var(--bz-surface-2)', borderRadius:4, overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${val/max*100}%`, background:`hsl(${i*55}, 60%, 55%)` }}/>
                  </div>
                  <span style={{ width:60, textAlign:'right', fontSize:13, fontWeight:600 }}>${val}k</span>
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Action queue</div>
          {[
            { icon:'fact_check', color:'#1A73E8', label:'5 products awaiting approval', sub:'Oldest: 18 hours ago' },
            { icon:'gavel',      color:'#DC2626', label:'3 reviews flagged for spam', sub:'Auto-flagged this morning' },
            { icon:'storefront', color:'#7C3AED', label:'1 vendor application', sub:'Verda Naturals · Beauty' },
            { icon:'support',    color:'#EA580C', label:'12 open dispute tickets', sub:'2 SLA-breaching' },
          ].map((a,i)=>(
            <div key={i} style={{ display:'flex', gap:12, padding:'10px 0', borderBottom:i<3?'1px solid var(--bz-line)':'none', alignItems:'center' }}>
              <div style={{ width:36, height:36, borderRadius:8, background:a.color+'18', color:a.color, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icon name={a.icon} size={20}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500 }}>{a.label}</div>
                <div style={{ fontSize:12, color:'var(--bz-text-3)' }}>{a.sub}</div>
              </div>
              <Icon name="chevron_right" size={18} style={{ color:'var(--bz-text-3)' }}/>
            </div>
          ))}
        </Card>
      </div>
      <Card style={{ marginTop:16 }}>
        <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Top vendors by GMV</div>
        <table className="bz-table">
          <thead><tr><th>Vendor</th><th>Status</th><th>Products</th><th>Monthly GMV</th><th>Commission</th><th>Rating</th></tr></thead>
          <tbody>
            {window.ADMIN_VENDORS.sort((a,b)=>b.monthlyGmv-a.monthlyGmv).map(v => (
              <tr key={v.id}>
                <td><VendorBadge vendor={v}/></td>
                <td><StatusPill status={v.status}/></td>
                <td>{v.products}</td>
                <td style={{fontWeight:600}}>{fmt$(v.monthlyGmv)}</td>
                <td>{(v.commission*100).toFixed(0)}%</td>
                <td><StarRating value={v.rating} size={12} showValue/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminVendors() {
  return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
        <h1 className="bz-h1" style={{margin:0}}>Vendors</h1>
        <Btn variant="primary" icon="add">Invite vendor</Btn>
      </div>
      <Card>
        <div style={{ display:'flex', gap:8, marginBottom:14 }}>
          <input className="bz-input bz-input-sm" placeholder="Search vendors…" style={{flex:1, maxWidth:300}}/>
          <select className="bz-input bz-input-sm" style={{width:150}}><option>All status</option><option>Active</option><option>Pending</option><option>Suspended</option></select>
        </div>
        <table className="bz-table">
          <thead><tr><th>Vendor</th><th>Joined</th><th>Location</th><th>Products</th><th>Monthly GMV</th><th>Commission</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {window.ADMIN_VENDORS.map(v => (
              <tr key={v.id}>
                <td><VendorBadge vendor={v}/></td>
                <td>{v.since}</td>
                <td>{v.location}</td>
                <td>{v.products}</td>
                <td style={{fontWeight:600}}>{fmt$(v.monthlyGmv)}</td>
                <td>{(v.commission*100).toFixed(0)}%</td>
                <td><StatusPill status={v.status}/></td>
                <td><div style={{display:'flex',gap:4}}><button className="bz-icon-btn"><Icon name="visibility" size={15}/></button><button className="bz-icon-btn"><Icon name="more_horiz" size={15}/></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminPendingProducts() {
  const [items, setItems] = adState(window.PENDING_PRODUCTS);
  const decide = (id, ok) => setItems(prev => prev.filter(p=>p.id!==id));

  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Product approvals</h1>
      <Card>
        <div style={{ fontSize:13, color:'var(--bz-text-2)', marginBottom:14 }}>
          {items.length} products awaiting review · oldest submitted 18 hours ago
        </div>
        <table className="bz-table">
          <thead><tr><th>Product</th><th>Vendor</th><th>Category</th><th>Price</th><th>Submitted</th><th>Action</th></tr></thead>
          <tbody>
            {items.map(p => (
              <tr key={p.id}>
                <td style={{fontWeight:500}}>{p.name}</td>
                <td>{p.vendor}</td>
                <td>{p.category}</td>
                <td style={{fontWeight:600}}>{fmt$(p.price)}</td>
                <td style={{color:'var(--bz-text-3)'}}>{p.submitted}</td>
                <td>
                  <div style={{display:'flex', gap:6}}>
                    <Btn variant="ghost" size="sm">Preview</Btn>
                    <Btn variant="primary" size="sm" icon="check" onClick={()=>decide(p.id, true)}>Approve</Btn>
                    <Btn variant="outline" size="sm" icon="close" onClick={()=>decide(p.id, false)}>Reject</Btn>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan="6" style={{textAlign:'center', padding:'40px 0', color:'var(--bz-text-3)'}}>
                <Icon name="check_circle" size={32}/> Nothing to review. Nice work!
              </td></tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminCommission() {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Commission rules</h1>
      <Card>
        <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Default rates by category</div>
        <table className="bz-table">
          <thead><tr><th>Category</th><th>Rate</th><th>Effective</th><th>Last change</th><th></th></tr></thead>
          <tbody>
            {[
              { c:'Electronics', r:'10%' }, { c:'Fashion', r:'13%' }, { c:'Home & Living', r:'15%' },
              { c:'Beauty', r:'14%' }, { c:'Sports', r:'10%' }, { c:'Toys & Kids', r:'11%' },
              { c:'Grocery', r:'8%' }, { c:'Books', r:'8%' },
            ].map((row,i)=>(
              <tr key={i}>
                <td>{row.c}</td>
                <td style={{fontWeight:600}}>{row.r}</td>
                <td>Apr 1, 2026</td>
                <td style={{color:'var(--bz-text-3)'}}>2 weeks ago</td>
                <td><Btn variant="ghost" size="sm" icon="edit">Edit</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card style={{ marginTop:16 }}>
        <div style={{ fontSize:16, fontWeight:600, marginBottom:14 }}>Custom vendor overrides</div>
        <table className="bz-table">
          <thead><tr><th>Vendor</th><th>Tier</th><th>Override rate</th><th>Reason</th><th></th></tr></thead>
          <tbody>
            <tr><td><VendorBadge vendor={window.VENDORS[0]}/></td><td>Gold</td><td>12%</td><td style={{color:'var(--bz-text-3)'}}>Top-tier seller</td><td><Btn variant="ghost" size="sm">Edit</Btn></td></tr>
            <tr><td><VendorBadge vendor={window.VENDORS[6]}/></td><td>Platinum</td><td>8%</td><td style={{color:'var(--bz-text-3)'}}>Long tenure (since 2015)</td><td><Btn variant="ghost" size="sm">Edit</Btn></td></tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminOrders() {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>All orders</h1>
      <Card>
        <table className="bz-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Vendor</th><th>Date</th><th>Total</th><th>Commission</th><th>Status</th></tr></thead>
          <tbody>
            {window.VENDOR_ORDERS.map(o => (
              <tr key={o.id}>
                <td style={{fontFamily:'ui-monospace,monospace',fontSize:12}}>{o.id}</td>
                <td>{o.customer}</td>
                <td>NorthPort Electronics</td>
                <td>{o.date}</td>
                <td style={{fontWeight:600}}>{fmt$(o.total)}</td>
                <td style={{color:'var(--bz-success)'}}>+{fmt$(o.total*0.12)}</td>
                <td><StatusPill status={o.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminUsers() {
  const users = [
    { name:'Alex Morgan', email:'alex.morgan@email.com', orders:12, spent:1842, joined:'Jan 2024' },
    { name:'Marcus Reyes', email:'marcus.r@email.com', orders:34, spent:4218, joined:'Mar 2023' },
    { name:'Priya Shah', email:'priya.s@email.com', orders:18, spent:2104, joined:'Sep 2024' },
    { name:'Jordan Tate', email:'jordan.t@email.com', orders:8,  spent:892,  joined:'Feb 2025' },
    { name:'Elena Garcia', email:'elena.g@email.com', orders:24, spent:3120, joined:'Nov 2023' },
  ];
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Users</h1>
      <Card>
        <table className="bz-table">
          <thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Lifetime spend</th><th>Joined</th><th></th></tr></thead>
          <tbody>
            {users.map((u,i)=>(
              <tr key={i}>
                <td><div style={{display:'flex',gap:10,alignItems:'center'}}><div className="bz-avatar" style={{width:30,height:30,fontSize:11}}>{u.name.split(' ').map(s=>s[0]).join('')}</div>{u.name}</div></td>
                <td style={{color:'var(--bz-text-3)'}}>{u.email}</td>
                <td>{u.orders}</td>
                <td style={{fontWeight:600}}>{fmt$(u.spent)}</td>
                <td>{u.joined}</td>
                <td><Btn variant="ghost" size="sm">View</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AdminModeration() {
  const flagged = [
    { type:'Review', target:'"Aurora Pro Headphones"', author:'AnonymousBuyer42', reason:'Suspected paid review', date:'2h ago' },
    { type:'Listing', target:'"Quantum Bluetooth Earbuds Pro Max"', author:'NorthPort Electronics', reason:'Possible counterfeit branding', date:'5h ago' },
    { type:'Review', target:'"Linen Bedding Set"', author:'GuestUser', reason:'Spam — repeated link', date:'1d ago' },
  ];
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Moderation queue</h1>
      <Card>
        {flagged.map((f,i)=>(
          <div key={i} style={{ display:'flex', gap:14, padding:'14px 0', borderBottom:i<flagged.length-1?'1px solid var(--bz-line)':'none' }}>
            <div style={{ width:36, height:36, borderRadius:8, background:'#FEE2E2', color:'#991B1B', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <Icon name="flag" size={20} filled/>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <Chip size="sm" tone="danger">{f.type}</Chip>
                <span style={{ fontSize:13, fontWeight:600 }}>{f.target}</span>
                <span style={{ fontSize:12, color:'var(--bz-text-3)' }}>· by {f.author}</span>
                <span style={{ fontSize:12, color:'var(--bz-text-3)', marginLeft:'auto' }}>{f.date}</span>
              </div>
              <div style={{ fontSize:13, color:'var(--bz-text-2)', marginTop:6 }}>Auto-detected: <b>{f.reason}</b></div>
              <div style={{ display:'flex', gap:6, marginTop:8 }}>
                <Btn variant="primary" size="sm" icon="check">Keep</Btn>
                <Btn variant="outline" size="sm" icon="delete">Remove</Btn>
                <Btn variant="ghost" size="sm">Investigate</Btn>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function AdminSettings() {
  return (
    <div>
      <h1 className="bz-h1" style={{margin:'0 0 18px'}}>Platform settings</h1>
      <Card>
        <h3 style={{margin:'0 0 14px',fontSize:16}}>General</h3>
        <div className="bz-form-grid">
          <Field label="Platform name"><input className="bz-input" defaultValue="Bazaario"/></Field>
          <Field label="Support email"><input className="bz-input" defaultValue="help@bazaario.com"/></Field>
          <Field label="Default currency"><select className="bz-input"><option>USD ($)</option><option>EUR (€)</option></select></Field>
          <Field label="Sales tax (default)"><input className="bz-input" defaultValue="8.5%"/></Field>
        </div>
      </Card>
      <Card style={{marginTop:16}}>
        <h3 style={{margin:'0 0 14px',fontSize:16}}>Feature flags</h3>
        {[
          ['AI product recommendations', true],
          ['Buyer–seller chat', false],
          ['Subscription vendors', false],
          ['Multi-language support', true],
          ['Voice search', false],
        ].map(([f, on], i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 0',borderBottom:i<4?'1px solid var(--bz-line)':'none'}}>
            <span style={{fontSize:14}}>{f}</span>
            <span style={{
              padding:'2px 10px', borderRadius:999, fontSize:12, fontWeight:600,
              background: on?'#D1FAE5':'var(--bz-surface-2)', color: on?'#065F46':'var(--bz-text-3)'
            }}>{on?'Enabled':'Disabled'}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

window.AdminPage = AdminPage;
