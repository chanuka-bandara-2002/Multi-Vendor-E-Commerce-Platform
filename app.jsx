// App shell: top nav, role switcher, routing, Tweaks panel.

const { useState: aState, useEffect: aEffect, useMemo: aMemo, useRef: aRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#1A73E8",
  "dark": false,
  "density": "balanced",
  "cardStyle": "elevated",
  "radius": 8,
  "showDealsBanner": true,
  "role": "customer"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = aState({ page:'home', params:{} });
  const [cart, setCart] = aState([]);
  const [searchQ, setSearchQ] = aState('');
  const [searchOpen, setSearchOpen] = aState(false);
  const [cartOpen, setCartOpen] = aState(false);
  const [toast, setToast] = aState(null);

  const go = (page, params={}) => { setRoute({ page, params }); window.scrollTo(0, 0); };

  const addToCart = (product, qty=1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id===product.id ? { ...i, qty:i.qty+qty } : i);
      return [...prev, { id: product.id, qty }];
    });
    setCartOpen(true);
    setTimeout(()=>setCartOpen(false), 2200);
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i=>i.id!==id));
  const updateQty = (id, qty) => setCart(prev => prev.map(i=>i.id===id?{...i, qty}:i));
  const clearCart = () => setCart([]);

  const showToast = (msg) => { setToast(msg); setTimeout(()=>setToast(null), 2400); };

  const ctx = {
    params: route.params, go, cart, addToCart, removeFromCart, updateQty, clearCart,
    toast: showToast, tweaks: t, setTweak,
  };

  // Apply theme variables to root
  aEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bz-accent', t.accent);
    root.style.setProperty('--bz-radius', t.radius + 'px');
    root.style.setProperty('--bz-radius-sm', Math.max(2, t.radius - 4) + 'px');
    root.style.setProperty('--bz-radius-lg', (t.radius + 4) + 'px');
    if (t.dark) root.classList.add('is-dark'); else root.classList.remove('is-dark');
    root.dataset.density = t.density;
    root.dataset.cardStyle = t.cardStyle;
  }, [t.accent, t.radius, t.dark, t.density, t.cardStyle]);

  // Sync route role with tweak role when in customer/vendor/admin top-level pages
  aEffect(() => {
    if (t.role === 'vendor' && !['vendor'].includes(route.page)) go('vendor');
    else if (t.role === 'admin' && !['admin'].includes(route.page)) go('admin');
    else if (t.role === 'customer' && ['vendor','admin'].includes(route.page)) go('home');
  }, [t.role]);

  const cartCount = cart.reduce((s,i)=>s+i.qty, 0);

  return (
    <div className={`bz-app${t.dark?' is-dark':''}`} data-density={t.density}>
      {t.role === 'customer' && (
        <TopNav role={t.role} onRoleChange={(r)=>setTweak('role', r)}
          cartCount={cartCount} onCart={()=>go('cart')} go={go}
          searchQ={searchQ} setSearchQ={setSearchQ}/>
      )}
      {(t.role === 'vendor' || t.role === 'admin') && (
        <RoleTopBar role={t.role} onRoleChange={(r)=>setTweak('role', r)}/>
      )}

      {/* Routes */}
      {t.role === 'customer' && route.page === 'home' && <HomePage ctx={ctx}/>}
      {t.role === 'customer' && route.page === 'listing' && <ListingPage ctx={ctx}/>}
      {t.role === 'customer' && route.page === 'details' && <DetailsPage ctx={ctx}/>}
      {t.role === 'customer' && route.page === 'cart' && <CartPage ctx={ctx}/>}
      {t.role === 'customer' && route.page === 'checkout' && <CheckoutPage ctx={ctx}/>}
      {t.role === 'vendor' && <VendorPage ctx={ctx}/>}
      {t.role === 'admin' && <AdminPage ctx={ctx}/>}

      {t.role === 'customer' && <Footer/>}

      {/* Cart drawer mini */}
      {cartOpen && cart.length > 0 && (
        <div className="bz-cart-drawer">
          <div style={{display:'flex',alignItems:'center',gap:10,padding:'14px 16px',borderBottom:'1px solid var(--bz-line)'}}>
            <Icon name="check_circle" size={20} style={{color:'var(--bz-success)'}} filled/>
            <b style={{fontSize:14}}>Added to cart</b>
            <button className="bz-icon-btn" style={{marginLeft:'auto'}} onClick={()=>setCartOpen(false)}><Icon name="close" size={16}/></button>
          </div>
          <div style={{padding:14, fontSize:13}}>
            <div>{cartCount} item{cartCount>1?'s':''} in your cart</div>
            <div style={{marginTop:10, display:'flex', gap:8}}>
              <Btn variant="outline" size="sm" full onClick={()=>{ setCartOpen(false); go('cart'); }}>View cart</Btn>
              <Btn variant="primary" size="sm" full onClick={()=>{ setCartOpen(false); go('checkout'); }}>Checkout</Btn>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="bz-toast">{toast}</div>}

      <TweaksPanel>
        <TweakSection label="Branding"/>
        <TweakColor label="Accent color" value={t.accent} onChange={v=>setTweak('accent', v)}/>
        <TweakToggle label="Dark mode" value={t.dark} onChange={v=>setTweak('dark', v)}/>
        <TweakSection label="Layout"/>
        <TweakRadio label="Density" value={t.density} options={['compact','balanced','comfy']} onChange={v=>setTweak('density', v)}/>
        <TweakRadio label="Card style" value={t.cardStyle} options={['elevated','outlined','flat']} onChange={v=>setTweak('cardStyle', v)}/>
        <TweakSlider label="Border radius" value={t.radius} min={0} max={20} unit="px" onChange={v=>setTweak('radius', v)}/>
        <TweakSection label="Content"/>
        <TweakToggle label="Show deals banner" value={t.showDealsBanner} onChange={v=>setTweak('showDealsBanner', v)}/>
        <TweakSection label="Role"/>
        <TweakSelect label="View as" value={t.role}
          options={[{value:'customer',label:'Customer (shopper)'},{value:'vendor',label:'Vendor (NorthPort)'},{value:'admin',label:'Admin (platform ops)'}]}
          onChange={v=>setTweak('role', v)}/>
      </TweaksPanel>
    </div>
  );
}

// ─── TOP NAV (customer) ────────────────────────────────────────────
function TopNav({ role, onRoleChange, cartCount, onCart, go, searchQ, setSearchQ }) {
  const [openCat, setOpenCat] = aState(false);
  const submitSearch = () => { go('listing', { q: searchQ }); };

  return (
    <header className="bz-topbar">
      <div className="bz-topbar-mini">
        <div className="bz-container" style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:14, fontSize:12, color:'var(--bz-text-3)' }}>
            <span><Icon name="local_shipping" size={13}/> Free shipping on orders over $75</span>
            <span>·</span>
            <span>Help</span>
            <span>Sell on Bazaario</span>
            <span>Track order</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:10, fontSize:12, color:'var(--bz-text-3)' }}>
            <span><Icon name="language" size={13}/> EN · USD</span>
            <span>·</span>
            <span>Customer service</span>
          </div>
        </div>
      </div>

      <div className="bz-container bz-topbar-main">
        <a className="bz-logo" onClick={()=>go('home')}>
          <span className="bz-logo-mark">B</span>
          <span className="bz-logo-text">bazaario</span>
        </a>

        <div className="bz-deliver">
          <Icon name="location_on" size={18} style={{color:'var(--bz-text-3)'}}/>
          <div>
            <div style={{fontSize:11, color:'var(--bz-text-3)', lineHeight:1}}>Deliver to</div>
            <div style={{fontSize:13, fontWeight:600, lineHeight:1.2}}>Brooklyn 11201</div>
          </div>
        </div>

        <div className="bz-search">
          <select className="bz-search-cat">
            <option>All</option>
            {window.CATEGORIES.map(c=><option key={c.id}>{c.name}</option>)}
          </select>
          <input className="bz-search-input" placeholder="Search across thousands of products and sellers"
            value={searchQ} onChange={e=>setSearchQ(e.target.value)}
            onKeyDown={e=>e.key==='Enter'&&submitSearch()} onFocus={()=>{}}/>
          <button className="bz-search-btn" onClick={submitSearch}><Icon name="search" size={20}/></button>
        </div>

        <div className="bz-topbar-actions">
          <button className="bz-topbar-btn" onClick={()=>go('home')}>
            <span style={{fontSize:11, color:'var(--bz-text-3)'}}>Hello, Alex</span>
            <span style={{fontSize:13, fontWeight:600, display:'flex',alignItems:'center',gap:2}}>Account <Icon name="expand_more" size={14}/></span>
          </button>
          <button className="bz-topbar-btn">
            <span style={{fontSize:11, color:'var(--bz-text-3)'}}>Returns</span>
            <span style={{fontSize:13, fontWeight:600}}>& Orders</span>
          </button>
          <button className="bz-topbar-btn bz-cart-btn" onClick={onCart}>
            <div style={{position:'relative'}}>
              <Icon name="shopping_cart" size={26}/>
              {cartCount > 0 && <span className="bz-cart-badge">{cartCount}</span>}
            </div>
            <span style={{fontSize:13, fontWeight:600, marginLeft:6}}>Cart</span>
          </button>
        </div>
      </div>

      <div className="bz-nav-strip">
        <div className="bz-container" style={{display:'flex', alignItems:'center', gap:18}}>
          <button className="bz-nav-link bz-nav-all" onClick={()=>setOpenCat(!openCat)}>
            <Icon name="menu" size={18}/>All
          </button>
          {window.CATEGORIES.slice(0,7).map(c=>(
            <a key={c.id} className="bz-nav-link" onClick={()=>go('listing', { category:c.id })}>{c.name}</a>
          ))}
          <span className="bz-nav-link" style={{marginLeft:'auto', color:'var(--bz-warning)'}}>
            <Icon name="local_fire_department" size={14}/> Today's Deals
          </span>
          <a className="bz-nav-link" onClick={()=>onRoleChange('vendor')}>Sell on Bazaario</a>
          <a className="bz-nav-link" onClick={()=>onRoleChange('admin')}>Admin</a>
        </div>
      </div>
    </header>
  );
}

// ─── ROLE TOP BAR (vendor/admin) ───────────────────────────────────
function RoleTopBar({ role, onRoleChange }) {
  return (
    <header className="bz-roletop">
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <a className="bz-logo" onClick={()=>onRoleChange('customer')}>
          <span className="bz-logo-mark">B</span>
          <span className="bz-logo-text">bazaario</span>
        </a>
        <span style={{ color:'var(--bz-text-3)' }}>·</span>
        <span style={{ fontSize:13, fontWeight:600, color:'var(--bz-text-2)' }}>
          {role==='vendor' ? 'Seller Central' : 'Admin Console'}
        </span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div className="bz-role-switch">
          {[
            {id:'customer', label:'Customer', icon:'person'},
            {id:'vendor', label:'Vendor', icon:'storefront'},
            {id:'admin', label:'Admin', icon:'shield'},
          ].map(r=>(
            <button key={r.id} className={role===r.id?'is-active':''} onClick={()=>onRoleChange(r.id)}>
              <Icon name={r.icon} size={14}/> {r.label}
            </button>
          ))}
        </div>
        <button className="bz-icon-btn"><Icon name="notifications" size={18}/></button>
        <button className="bz-icon-btn"><Icon name="help_outline" size={18}/></button>
        <div className="bz-avatar" style={{ width:30, height:30, fontSize:11 }}>AM</div>
      </div>
    </header>
  );
}

// ─── FOOTER ────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bz-footer">
      <div className="bz-footer-cta" onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}>
        <Icon name="keyboard_arrow_up" size={16}/> Back to top
      </div>
      <div className="bz-footer-main">
        <div className="bz-container bz-footer-grid">
          <div>
            <h4>Get to know us</h4>
            <a>About Bazaario</a><a>Careers</a><a>Press releases</a><a>Sustainability</a><a>Investor relations</a>
          </div>
          <div>
            <h4>Make money with us</h4>
            <a>Sell on Bazaario</a><a>Become an affiliate</a><a>Advertise products</a><a>Self-publish</a>
          </div>
          <div>
            <h4>Payment & shipping</h4>
            <a>Bazaario Card</a><a>Currency converter</a><a>Shipping rates</a><a>Free returns</a>
          </div>
          <div>
            <h4>Help & support</h4>
            <a>Customer service</a><a>Track an order</a><a>Returns center</a><a>Accessibility</a><a>Contact us</a>
          </div>
        </div>
      </div>
      <div className="bz-footer-mini">
        <div className="bz-container" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <span className="bz-logo-mark" style={{width:24,height:24, fontSize:13}}>B</span>
            <span style={{fontSize:13}}>© 2026 Bazaario, Inc.</span>
          </div>
          <div style={{display:'flex', gap:18, fontSize:12, color:'var(--bz-text-3)'}}>
            <a>Conditions of use</a><a>Privacy notice</a><a>Cookies</a><a>Interest-based ads</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
