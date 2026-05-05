// Product details, cart and checkout pages

const { useState: cdState, useMemo: cdMemo, useEffect: cdEffect } = React;

// ─── PRODUCT DETAILS ───────────────────────────────────────────────
function DetailsPage({ ctx }) {
  const product = window.PRODUCTS.find(p => p.id === ctx.params.id) || window.PRODUCTS[0];
  const vendor = window.VENDORS.find(v => v.id === product.vendorId);
  const reviews = window.REVIEWS[product.id] || window.REVIEWS.p1;
  const [qty, setQty] = cdState(1);
  const [selectedVariants, setSelectedVariants] = cdState(() => {
    const sv = {};
    if (product.variants) Object.keys(product.variants).forEach(k => sv[k] = product.variants[k][0]);
    return sv;
  });
  const [activeImg, setActiveImg] = cdState(0);
  const [tab, setTab] = cdState('description');

  const related = window.PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0,5);
  const off = product.originalPrice ? Math.round((1 - product.price/product.originalPrice)*100) : 0;

  // Synthetic alternate images: same product with different bg color
  const altColors = ['#1F2937', product.color, '#0F172A', '#475569'];

  return (
    <div className="bz-page">
      <div className="bz-container" style={{ paddingTop:16 }}>
        <div className="bz-breadcrumb">
          <a onClick={()=>ctx.go('home')}>Home</a>
          <Icon name="chevron_right" size={14}/>
          <a onClick={()=>ctx.go('listing', { category:product.category })}>{window.CATEGORIES.find(c=>c.id===product.category).name}</a>
          <Icon name="chevron_right" size={14}/>
          <span style={{ color:'var(--bz-text)' }}>{product.name}</span>
        </div>

        <div className="bz-details">
          {/* Gallery */}
          <div className="bz-details-gallery">
            <div className="bz-details-img">
              {off > 0 && <span className="bz-prod-off" style={{ fontSize:13, padding:'5px 10px' }}>−{off}%</span>}
              <ProductImg product={{ ...product, color: altColors[activeImg] || product.color }} size="xl"/>
            </div>
            <div className="bz-details-thumbs">
              {[0,1,2,3].map(i => (
                <button key={i} className={`bz-thumb${activeImg===i?' is-active':''}`} onClick={()=>setActiveImg(i)}>
                  <ProductImg product={{ ...product, color: altColors[i] || product.color }} size="sm"/>
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="bz-details-info">
            {product.brand && <div style={{ fontSize:12, color:'var(--bz-text-3)', textTransform:'uppercase', letterSpacing:'.08em', fontWeight:600 }}>{product.brand}</div>}
            <h1 className="bz-details-title">{product.name}</h1>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:8 }}>
              <StarRating value={product.rating} size={16} showValue/>
              <a className="bz-link" onClick={()=>setTab('reviews')}>{fmtN(product.reviews)} ratings</a>
              <span style={{ color:'var(--bz-text-3)', fontSize:13 }}>· {fmtN(product.sold)}+ bought this month</span>
            </div>

            <div style={{ marginTop:14 }}><VendorBadge vendor={vendor}/></div>

            <hr className="bz-hr"/>

            <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
              <span style={{ fontSize:14, color:'var(--bz-danger)', fontWeight:600 }}>−{off}%</span>
              <span className="bz-price" style={{ fontSize:32 }}>{fmt$(product.price)}</span>
              {product.originalPrice && <span className="bz-price-orig" style={{ fontSize:15 }}>List: {fmt$(product.originalPrice)}</span>}
            </div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:4 }}>Price includes all taxes</div>

            {product.variants && Object.entries(product.variants).map(([k, opts]) => (
              <div key={k} style={{ marginTop:18 }}>
                <div style={{ fontSize:13, marginBottom:6 }}>
                  <span style={{ color:'var(--bz-text-2)' }}>{k}: </span>
                  <b>{selectedVariants[k]}</b>
                </div>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                  {opts.map(o => (
                    <button key={o}
                      className={`bz-variant-btn${selectedVariants[k]===o?' is-active':''}`}
                      onClick={()=>setSelectedVariants(sv=>({...sv, [k]:o}))}>{o}</button>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ marginTop:18, display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ fontSize:13, color:'var(--bz-text-2)' }}>Qty:</span>
              <div className="bz-qty">
                <button onClick={()=>setQty(q=>Math.max(1,q-1))}><Icon name="remove" size={16}/></button>
                <span>{qty}</span>
                <button onClick={()=>setQty(q=>q+1)}><Icon name="add" size={16}/></button>
              </div>
              <span style={{ fontSize:12, color:'var(--bz-success)', fontWeight:600 }}>
                <Icon name="check_circle" size={13} filled/> In stock — {product.stock} available
              </span>
            </div>

            <div style={{ display:'flex', gap:10, marginTop:18 }}>
              <Btn variant="primary" size="lg" icon="shopping_cart" full onClick={()=>{ ctx.addToCart(product, qty); ctx.toast(`Added ${qty} × ${product.name}`); }}>Add to cart</Btn>
              <Btn variant="accent" size="lg" icon="bolt" full onClick={()=>{ ctx.addToCart(product, qty); ctx.go('checkout'); }}>Buy now</Btn>
            </div>
            <div style={{ display:'flex', gap:8, marginTop:10 }}>
              <Btn variant="ghost" size="md" icon="favorite_border">Save for later</Btn>
              <Btn variant="ghost" size="md" icon="share">Share</Btn>
            </div>

            <div className="bz-trust">
              <div className="bz-trust-row"><Icon name="bolt" size={18} style={{color:'var(--bz-accent)'}} filled/><span><b>Bazaario Express</b> — arrives <b>Thu, May 7</b> if ordered in <b>3h 40m</b></span></div>
              <div className="bz-trust-row"><Icon name="autorenew" size={18}/><span><b>Free 30-day returns</b> — no questions asked</span></div>
              <div className="bz-trust-row"><Icon name="verified_user" size={18}/><span><b>Buyer Protection</b> — full refund if item not as described</span></div>
              <div className="bz-trust-row"><Icon name="lock" size={18}/><span>Secure checkout — encrypted by industry-standard SSL</span></div>
            </div>
          </div>

          {/* Sticky offer card */}
          <aside className="bz-offer-card">
            <div className="bz-price" style={{ fontSize:24 }}>{fmt$(product.price)}</div>
            <div style={{ fontSize:13, color:'var(--bz-success)', fontWeight:600, marginTop:6 }}>FREE delivery <b>Thu, May 7</b></div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:2 }}>Order within 3h 40m</div>
            <div style={{ fontSize:13, color:'var(--bz-success)', fontWeight:600, marginTop:10 }}>In Stock</div>
            <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:4 }}>Ships from & sold by {vendor.name}</div>
            <div style={{ marginTop:14 }}>
              <div className="bz-qty bz-qty-inline">
                <button onClick={()=>setQty(q=>Math.max(1,q-1))}><Icon name="remove" size={16}/></button>
                <span>Qty: {qty}</span>
                <button onClick={()=>setQty(q=>q+1)}><Icon name="add" size={16}/></button>
              </div>
            </div>
            <Btn variant="primary" full size="md" style={{ marginTop:10 }} onClick={()=>{ ctx.addToCart(product, qty); ctx.toast(`Added ${qty} × ${product.name}`); }}>Add to Cart</Btn>
            <Btn variant="accent" full size="md" style={{ marginTop:8 }} onClick={()=>{ ctx.addToCart(product, qty); ctx.go('checkout'); }}>Buy Now</Btn>
            <hr className="bz-hr"/>
            <ul className="bz-offer-list">
              <li><span>Ships from</span><b>Bazaario Fulfilment</b></li>
              <li><span>Sold by</span><b>{vendor.name}</b></li>
              <li><span>Returns</span><b>30-day · free</b></li>
              <li><span>Payment</span><b>Secure transaction</b></li>
            </ul>
          </aside>
        </div>

        {/* Tabs */}
        <div className="bz-tabs">
          {['description','specifications','reviews','seller'].map(t => (
            <button key={t} className={tab===t?'is-active':''} onClick={()=>setTab(t)}>
              {t.charAt(0).toUpperCase()+t.slice(1)}
              {t==='reviews' && <span style={{ marginLeft:6, color:'var(--bz-text-3)', fontWeight:500 }}>({fmtN(product.reviews)})</span>}
            </button>
          ))}
        </div>

        <div style={{ padding:'24px 0' }}>
          {tab==='description' && (
            <div className="bz-prose">
              <h3>About this item</h3>
              <ul>
                <li>Premium materials and meticulous construction, designed for everyday durability.</li>
                <li>Backed by our marketplace's 30-day return policy and direct seller support.</li>
                <li>Independently tested — meets or exceeds industry quality standards.</li>
                <li>Ships ready-to-use in protective, recyclable packaging.</li>
              </ul>
              <p>This {product.name.toLowerCase()} from {vendor.name} combines thoughtful design with the kind of build quality usually reserved for far more expensive alternatives. Whether you're upgrading from an entry-level option or stepping into the category for the first time, the experience is friction-free out of the box.</p>
              <p>Compatible with all standard accessories. Comes with a {vendor.name === 'NorthPort Electronics' ? '2-year' : '1-year'} manufacturer warranty handled directly by the seller.</p>
            </div>
          )}
          {tab==='specifications' && (
            <div className="bz-specs">
              {[
                ['Brand', product.brand || vendor.name],
                ['SKU', `SKU-${product.id.toUpperCase()}-${Math.floor(Math.random()*9000+1000)}`],
                ['Category', window.CATEGORIES.find(c=>c.id===product.category).name],
                ['Weight', '0.8 kg'],
                ['Dimensions', '24 × 18 × 6 cm'],
                ['Country of origin', 'Vietnam'],
                ['Warranty', '2-year limited'],
                ['Condition', 'New'],
              ].map(([k,v])=>(<div key={k} className="bz-spec-row"><span>{k}</span><b>{v}</b></div>))}
            </div>
          )}
          {tab==='reviews' && (
            <ReviewsBlock product={product} reviews={reviews}/>
          )}
          {tab==='seller' && (
            <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:24 }}>
              <Card>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', padding:'8px 0' }}>
                  <div className="bz-vendor-logo" style={{ background:vendor.logoColor, width:64, height:64, fontSize:24 }}>
                    {vendor.name.split(' ').map(s=>s[0]).slice(0,2).join('')}
                  </div>
                  <div style={{ fontWeight:600, fontSize:18, marginTop:12 }}>{vendor.name}</div>
                  <div style={{ fontSize:13, color:'var(--bz-text-3)' }}>{vendor.tagline}</div>
                  <div style={{ marginTop:10 }}><StarRating value={vendor.rating} size={16} showValue count={vendor.reviews}/></div>
                  <Btn variant="outline" size="md" full style={{ marginTop:14 }} icon="storefront">Visit store</Btn>
                </div>
              </Card>
              <div>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12 }}>
                  <Stat label="Seller since" value={vendor.since}/>
                  <Stat label="Location" value={vendor.location}/>
                  <Stat label="Products" value="42"/>
                  <Stat label="On-time shipping" value="98.4%"/>
                </div>
                <h3 style={{ marginTop:24, marginBottom:12, fontSize:16 }}>More from this seller</h3>
                <div className="bz-prod-grid">
                  {window.PRODUCTS.filter(p=>p.vendorId===vendor.id && p.id!==product.id).slice(0,4).map(p=>(
                    <ProductCard key={p.id} product={p} vendor={vendor}
                      onOpen={()=>ctx.go('details', { id:p.id })}
                      onAdd={()=>ctx.addToCart(p)}/>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <SectionHead title="Customers also viewed"/>
        <div className="bz-prod-grid" style={{ paddingBottom:32 }}>
          {related.map(p => (
            <ProductCard key={p.id} product={p} vendor={window.VENDORS.find(v=>v.id===p.vendorId)}
              onOpen={()=>ctx.go('details', { id:p.id })}
              onAdd={()=>ctx.addToCart(p)}/>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, trend }) {
  return (
    <Card>
      <div style={{ fontSize:12, color:'var(--bz-text-3)', textTransform:'uppercase', letterSpacing:'.06em', fontWeight:600 }}>{label}</div>
      <div style={{ fontSize:22, fontWeight:700, marginTop:6, fontFeatureSettings:'"tnum"' }}>{value}</div>
      {sub && <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:4 }}>{sub}</div>}
      {trend !== undefined && (
        <div style={{ fontSize:12, color: trend>=0?'var(--bz-success)':'var(--bz-danger)', marginTop:6, fontWeight:600 }}>
          <Icon name={trend>=0?'trending_up':'trending_down'} size={14}/> {trend>=0?'+':''}{trend}% vs last period
        </div>
      )}
    </Card>
  );
}
window.Stat = Stat;

function ReviewsBlock({ product, reviews }) {
  const [filter, setFilter] = cdState(0);
  const dist = [62, 24, 9, 3, 2];
  return (
    <div style={{ display:'grid', gridTemplateColumns:'320px 1fr', gap:32 }}>
      <div>
        <div style={{ fontSize:48, fontWeight:700, lineHeight:1 }}>{product.rating.toFixed(1)}</div>
        <div style={{ marginTop:6 }}><StarRating value={product.rating} size={18}/></div>
        <div style={{ color:'var(--bz-text-3)', fontSize:13, marginTop:4 }}>{fmtN(product.reviews)} global ratings</div>
        <div style={{ marginTop:18, display:'flex', flexDirection:'column', gap:6 }}>
          {dist.map((pct, i) => (
            <button key={i} className="bz-rating-bar" onClick={()=>setFilter(5-i)}>
              <span>{5-i} star</span>
              <div className="bz-rating-track"><div style={{ width: pct+'%' }}/></div>
              <span>{pct}%</span>
            </button>
          ))}
        </div>
        <Btn variant="outline" size="md" full style={{ marginTop:18 }} icon="rate_review">Write a review</Btn>
      </div>
      <div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <h3 style={{ fontSize:16, fontWeight:600, margin:0 }}>Top reviews{filter>0?` · ${filter} stars`:''}</h3>
          <select className="bz-input bz-input-sm" style={{ width:160 }}>
            <option>Most helpful</option><option>Most recent</option><option>Highest rating</option>
          </select>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
          {reviews.map((r,i)=>(
            <div key={i} className="bz-review">
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div className="bz-avatar">{r.user.split(' ').map(s=>s[0]).join('')}</div>
                <div>
                  <div style={{ fontWeight:600, fontSize:14 }}>{r.user}</div>
                  <div style={{ fontSize:12, color:'var(--bz-text-3)' }}>{r.date}</div>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:8 }}>
                <StarRating value={r.rating} size={14}/>
                <b style={{ fontSize:14 }}>{r.title}</b>
              </div>
              {r.verified && <div style={{ fontSize:12, color:'var(--bz-success)', fontWeight:600, marginTop:4 }}><Icon name="verified" size={13} filled/> Verified Purchase</div>}
              <p style={{ fontSize:14, lineHeight:1.5, color:'var(--bz-text)', marginTop:8, marginBottom:0 }}>{r.body}</p>
              <div style={{ marginTop:10, display:'flex', gap:10, fontSize:12, color:'var(--bz-text-2)' }}>
                <button className="bz-link-btn"><Icon name="thumb_up" size={14}/> Helpful (24)</button>
                <button className="bz-link-btn"><Icon name="comment" size={14}/> Comment</button>
                <button className="bz-link-btn"><Icon name="flag" size={14}/> Report</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART ──────────────────────────────────────────────────────────
function CartPage({ ctx }) {
  const items = ctx.cart;
  // Group by vendor
  const grouped = cdMemo(() => {
    const map = {};
    items.forEach(i => {
      const p = window.PRODUCTS.find(p=>p.id===i.id);
      if (!p) return;
      if (!map[p.vendorId]) map[p.vendorId] = [];
      map[p.vendorId].push({ ...i, product: p });
    });
    return map;
  }, [items]);

  const subtotal = items.reduce((s,i)=>{
    const p = window.PRODUCTS.find(p=>p.id===i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 5.99;
  const tax = subtotal * 0.085;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="bz-page">
        <div className="bz-container" style={{ paddingTop:40, paddingBottom:40 }}>
          <Card style={{ textAlign:'center', padding:'60px 20px' }}>
            <Icon name="shopping_cart" size={64} style={{ color:'var(--bz-text-3)' }}/>
            <h2 style={{ fontSize:22, fontWeight:600, marginTop:16 }}>Your cart is empty</h2>
            <p style={{ color:'var(--bz-text-2)', marginTop:6 }}>Browse the marketplace to find something you'll love.</p>
            <Btn variant="primary" size="lg" icon="storefront" style={{ marginTop:18 }} onClick={()=>ctx.go('home')}>Continue shopping</Btn>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="bz-page">
      <div className="bz-container" style={{ paddingTop:24 }}>
        <div className="bz-breadcrumb"><a onClick={()=>ctx.go('home')}>Home</a><Icon name="chevron_right" size={14}/><span>Shopping cart</span></div>
        <h1 className="bz-h1">Shopping cart</h1>
        <div style={{ fontSize:13, color:'var(--bz-text-2)', marginBottom:18 }}>
          {items.reduce((s,i)=>s+i.qty,0)} items from {Object.keys(grouped).length} {Object.keys(grouped).length===1?'seller':'sellers'}
        </div>

        <div className="bz-cart-layout">
          <div>
            {Object.entries(grouped).map(([vid, list]) => {
              const v = window.VENDORS.find(x=>x.id===vid);
              const vSubtotal = list.reduce((s,i)=>s+i.product.price*i.qty, 0);
              const eligibleFreeShip = vSubtotal >= 50;
              return (
                <Card key={vid} className="bz-cart-vendor" padded={false}>
                  <div className="bz-cart-vendor-h">
                    <VendorBadge vendor={v}/>
                    <span style={{ fontSize:12, color:'var(--bz-success)', fontWeight:600 }}>
                      {eligibleFreeShip ? <><Icon name="local_shipping" size={13}/> Eligible for free shipping</> : <>${(50-vSubtotal).toFixed(2)} away from free shipping</>}
                    </span>
                  </div>
                  {list.map(i => (
                    <div key={i.id} className="bz-cart-item">
                      <div className="bz-cart-item-img" onClick={()=>ctx.go('details', { id:i.product.id })}>
                        <ProductImg product={i.product} size="sm"/>
                      </div>
                      <div className="bz-cart-item-body">
                        <div className="bz-cart-item-name" onClick={()=>ctx.go('details', { id:i.product.id })}>{i.product.name}</div>
                        <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:2 }}>{i.product.brand}</div>
                        <div style={{ fontSize:12, color:'var(--bz-success)', fontWeight:600, marginTop:6 }}>
                          <Icon name="check_circle" size={12} filled/> In stock
                        </div>
                        {i.product.prime && <div style={{ fontSize:12, color:'var(--bz-text-2)', marginTop:2 }}><Icon name="bolt" size={12} style={{color:'var(--bz-accent)'}} filled/> Express delivery</div>}
                        <div style={{ display:'flex', gap:14, marginTop:10, fontSize:12 }}>
                          <button className="bz-link-btn" onClick={()=>ctx.removeFromCart(i.id)}><Icon name="delete" size={14}/> Delete</button>
                          <button className="bz-link-btn"><Icon name="favorite_border" size={14}/> Save for later</button>
                          <button className="bz-link-btn"><Icon name="compare_arrows" size={14}/> Compare</button>
                        </div>
                      </div>
                      <div className="bz-cart-item-qty">
                        <div className="bz-qty">
                          <button onClick={()=>ctx.updateQty(i.id, Math.max(1, i.qty-1))}><Icon name="remove" size={14}/></button>
                          <span>{i.qty}</span>
                          <button onClick={()=>ctx.updateQty(i.id, i.qty+1)}><Icon name="add" size={14}/></button>
                        </div>
                      </div>
                      <div className="bz-cart-item-price">{fmt$(i.product.price * i.qty)}</div>
                    </div>
                  ))}
                  <div className="bz-cart-vendor-foot">
                    <span style={{ color:'var(--bz-text-2)' }}>Subtotal ({list.reduce((s,i)=>s+i.qty,0)} items):</span>
                    <b className="bz-price" style={{ fontSize:16 }}>{fmt$(vSubtotal)}</b>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Summary */}
          <aside className="bz-cart-summary">
            <Card>
              <div style={{ fontSize:18, fontWeight:600, marginBottom:14 }}>Order summary</div>
              <div className="bz-summary-rows">
                <div><span>Subtotal</span><b>{fmt$(subtotal)}</b></div>
                <div><span>Shipping</span><b>{shipping===0?<span style={{color:'var(--bz-success)'}}>FREE</span>:fmt$(shipping)}</b></div>
                <div><span>Estimated tax</span><b>{fmt$(tax)}</b></div>
                <div className="bz-summary-total"><span>Total</span><b className="bz-price" style={{ fontSize:20 }}>{fmt$(total)}</b></div>
              </div>
              <Btn variant="primary" size="lg" full icon="lock" style={{ marginTop:14 }} onClick={()=>ctx.go('checkout')}>Proceed to checkout</Btn>
              <div style={{ marginTop:14, padding:'10px 12px', background:'var(--bz-surface-2)', borderRadius:'var(--bz-radius-sm)', fontSize:12, display:'flex', gap:8, alignItems:'flex-start' }}>
                <Icon name="info" size={16} style={{color:'var(--bz-accent)', marginTop:1}}/>
                <span>Items from different sellers will ship separately. You'll only be charged once at checkout.</span>
              </div>
              <div style={{ marginTop:14 }}>
                <div style={{ fontSize:13, fontWeight:600, marginBottom:6 }}>Promo code</div>
                <div style={{ display:'flex', gap:6 }}>
                  <input className="bz-input bz-input-sm" style={{ flex:1 }} placeholder="Enter code"/>
                  <Btn variant="outline" size="sm">Apply</Btn>
                </div>
                <div style={{ fontSize:11, color:'var(--bz-text-3)', marginTop:6 }}>Try <code>SPRING20</code> for 20% off</div>
              </div>
            </Card>
            <div style={{ marginTop:14, fontSize:12, color:'var(--bz-text-3)', lineHeight:1.5 }}>
              <Icon name="lock" size={13}/> Secure SSL checkout · <Icon name="shield" size={13}/> Buyer Protection · <Icon name="autorenew" size={13}/> 30-day returns
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT ──────────────────────────────────────────────────────
function CheckoutPage({ ctx }) {
  const [step, setStep] = cdState(1);
  const [address, setAddress] = cdState({ name:'Alex Morgan', street:'1840 Pine Avenue, Apt 4B', city:'Brooklyn', state:'NY', zip:'11201', phone:'(347) 555-0148' });
  const [shipping, setShipping] = cdState('express');
  const [payment, setPayment] = cdState('card');
  const [card, setCard] = cdState({ number:'•••• •••• •••• 4242', name:'Alex Morgan', exp:'09/28', cvc:'•••' });
  const [errors, setErrors] = cdState({});

  const items = ctx.cart;
  const subtotal = items.reduce((s,i)=>{ const p=window.PRODUCTS.find(p=>p.id===i.id); return s + (p?p.price*i.qty:0); }, 0);
  const shipCost = shipping==='standard' ? (subtotal>75?0:5.99) : shipping==='express' ? 9.99 : 19.99;
  const tax = subtotal * 0.085;
  const total = subtotal + shipCost + tax;

  // Group items by vendor for split-order display
  const grouped = cdMemo(() => {
    const map = {};
    items.forEach(i => {
      const p = window.PRODUCTS.find(p=>p.id===i.id);
      if (!p) return;
      if (!map[p.vendorId]) map[p.vendorId] = [];
      map[p.vendorId].push({ ...i, product:p });
    });
    return map;
  }, [items]);

  const validateAddress = () => {
    const e = {};
    if (!address.name.trim()) e.name = 'Required';
    if (!address.street.trim()) e.street = 'Required';
    if (!address.city.trim()) e.city = 'Required';
    if (!address.zip.trim() || !/^\d{5}/.test(address.zip)) e.zip = 'Valid ZIP required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateAddress()) return;
    setStep(s => s+1);
  };

  if (items.length === 0) {
    return (<div className="bz-page"><div className="bz-container" style={{padding:'40px 0'}}>
      <Card style={{textAlign:'center',padding:40}}>Your cart is empty. <a className="bz-link" onClick={()=>ctx.go('home')}>Go shopping →</a></Card>
    </div></div>);
  }

  if (step === 4) {
    const orderId = 'BZR-' + Math.floor(Math.random()*100000+50000);
    return (
      <div className="bz-page"><div className="bz-container" style={{ paddingTop:40, paddingBottom:40, maxWidth:760 }}>
        <Card style={{ textAlign:'center', padding:'40px 32px' }}>
          <div style={{
            width:72, height:72, borderRadius:'50%', background:'var(--bz-success-bg)',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
          }}><Icon name="check" size={42} style={{ color:'var(--bz-success)' }}/></div>
          <h1 style={{ fontSize:28, fontWeight:600, marginTop:16, marginBottom:6 }}>Order placed!</h1>
          <p style={{ color:'var(--bz-text-2)' }}>Thanks, {address.name.split(' ')[0]}. We've sent a confirmation to <b>alex.morgan@email.com</b>.</p>
          <div style={{ marginTop:18, padding:14, background:'var(--bz-surface-2)', borderRadius:'var(--bz-radius-sm)', display:'inline-block' }}>
            <div style={{ fontSize:12, color:'var(--bz-text-3)' }}>Order number</div>
            <div style={{ fontSize:18, fontWeight:600, fontFamily:'ui-monospace,monospace' }}>{orderId}</div>
          </div>
          <div style={{ marginTop:24, textAlign:'left' }}>
            <div style={{ fontSize:14, fontWeight:600, marginBottom:8 }}>What happens next:</div>
            {Object.entries(grouped).map(([vid, list]) => {
              const v = window.VENDORS.find(x=>x.id===vid);
              return (
                <div key={vid} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', borderBottom:'1px solid var(--bz-line)' }}>
                  <div>
                    <VendorBadge vendor={v}/>
                    <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:2 }}>{list.length} item{list.length>1?'s':''} · ships in 1 business day</div>
                  </div>
                  <div style={{ fontSize:12, color:'var(--bz-text-2)' }}>Arriving <b>{['Thu, May 7','Fri, May 8','Mon, May 11'][list.length%3]}</b></div>
                </div>
              );
            })}
          </div>
          <div style={{ display:'flex', gap:10, justifyContent:'center', marginTop:24 }}>
            <Btn variant="primary" size="lg" icon="receipt_long">View order details</Btn>
            <Btn variant="outline" size="lg" onClick={()=>{ ctx.clearCart(); ctx.go('home'); }}>Continue shopping</Btn>
          </div>
        </Card>
      </div></div>
    );
  }

  return (
    <div className="bz-page">
      <div className="bz-container" style={{ paddingTop:24, paddingBottom:40 }}>
        <h1 className="bz-h1">Checkout</h1>

        {/* Stepper */}
        <div className="bz-stepper">
          {['Shipping address','Delivery method','Payment','Review'].map((label, i) => (
            <div key={i} className={`bz-step${step===i+1?' is-active':''}${step>i+1?' is-done':''}`}>
              <div className="bz-step-num">{step>i+1 ? <Icon name="check" size={14}/> : i+1}</div>
              <span>{label}</span>
              {i<3 && <div className="bz-step-line"/>}
            </div>
          ))}
        </div>

        <div className="bz-checkout-layout">
          <div className="bz-checkout-main">
            {step===1 && (
              <Card>
                <h2 className="bz-h2" style={{marginTop:0}}>Shipping address</h2>
                <div className="bz-form-grid">
                  <Field label="Full name" error={errors.name}><input className={`bz-input${errors.name?' is-error':''}`} value={address.name} onChange={e=>setAddress({...address,name:e.target.value})}/></Field>
                  <Field label="Phone" error={errors.phone}><input className="bz-input" value={address.phone} onChange={e=>setAddress({...address,phone:e.target.value})}/></Field>
                  <Field label="Street address" error={errors.street} full><input className={`bz-input${errors.street?' is-error':''}`} value={address.street} onChange={e=>setAddress({...address,street:e.target.value})}/></Field>
                  <Field label="City" error={errors.city}><input className={`bz-input${errors.city?' is-error':''}`} value={address.city} onChange={e=>setAddress({...address,city:e.target.value})}/></Field>
                  <Field label="State"><select className="bz-input" value={address.state} onChange={e=>setAddress({...address,state:e.target.value})}><option>NY</option><option>CA</option><option>WA</option><option>TX</option></select></Field>
                  <Field label="ZIP code" error={errors.zip}><input className={`bz-input${errors.zip?' is-error':''}`} value={address.zip} onChange={e=>setAddress({...address,zip:e.target.value})}/></Field>
                </div>
                <label className="bz-filter-check" style={{ marginTop:14 }}>
                  <input type="checkbox" defaultChecked/>
                  <span>Save this address for future orders</span>
                </label>
              </Card>
            )}

            {step===2 && (
              <Card>
                <h2 className="bz-h2" style={{marginTop:0}}>Delivery method</h2>
                <div className="bz-form-grid" style={{ gridTemplateColumns:'1fr', gap:10 }}>
                  {[
                    { id:'standard', icon:'local_shipping', name:'Standard delivery', sub:'4–6 business days', price: subtotal>75?0:5.99 },
                    { id:'express',  icon:'bolt',           name:'Bazaario Express',   sub:'2 business days · arrives Thu, May 7', price: 9.99, recommended:true },
                    { id:'priority', icon:'rocket_launch',  name:'Priority overnight', sub:'Next-day · arrives Wed, May 6', price:19.99 },
                  ].map(opt => (
                    <label key={opt.id} className={`bz-radio-card${shipping===opt.id?' is-active':''}`}>
                      <input type="radio" name="ship" checked={shipping===opt.id} onChange={()=>setShipping(opt.id)}/>
                      <Icon name={opt.icon} size={22} style={{ color: opt.recommended?'var(--bz-accent)':'var(--bz-text-2)' }} filled={opt.recommended}/>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:600, display:'flex', alignItems:'center', gap:8 }}>
                          {opt.name}
                          {opt.recommended && <Chip tone="accent" size="sm">Recommended</Chip>}
                        </div>
                        <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:2 }}>{opt.sub}</div>
                      </div>
                      <div style={{ fontWeight:600, fontSize:15 }}>{opt.price===0?<span style={{color:'var(--bz-success)'}}>FREE</span>:fmt$(opt.price)}</div>
                    </label>
                  ))}
                </div>
              </Card>
            )}

            {step===3 && (
              <Card>
                <h2 className="bz-h2" style={{marginTop:0}}>Payment</h2>
                <div style={{ display:'flex', gap:8, marginBottom:18 }}>
                  {[{id:'card',label:'Credit / debit',icon:'credit_card'},{id:'paypal',label:'PayPal',icon:'account_balance_wallet'},{id:'cod',label:'Cash on delivery',icon:'payments'}].map(m => (
                    <button key={m.id} className={`bz-pay-tab${payment===m.id?' is-active':''}`} onClick={()=>setPayment(m.id)}>
                      <Icon name={m.icon} size={18}/> {m.label}
                    </button>
                  ))}
                </div>

                {payment==='card' && (
                  <div className="bz-form-grid">
                    <Field label="Card number" full><input className="bz-input" value={card.number} onChange={e=>setCard({...card, number:e.target.value})}/></Field>
                    <Field label="Cardholder name" full><input className="bz-input" value={card.name} onChange={e=>setCard({...card, name:e.target.value})}/></Field>
                    <Field label="Expiry"><input className="bz-input" value={card.exp} onChange={e=>setCard({...card, exp:e.target.value})}/></Field>
                    <Field label="CVC"><input className="bz-input" value={card.cvc} onChange={e=>setCard({...card, cvc:e.target.value})}/></Field>
                  </div>
                )}
                {payment==='paypal' && (
                  <div style={{ padding:24, background:'var(--bz-surface-2)', borderRadius:'var(--bz-radius-sm)', textAlign:'center' }}>
                    <Icon name="account_balance_wallet" size={32} style={{ color:'var(--bz-accent)' }}/>
                    <div style={{ fontWeight:600, marginTop:8 }}>You'll be redirected to PayPal</div>
                    <div style={{ fontSize:13, color:'var(--bz-text-3)', marginTop:4 }}>Complete payment securely on PayPal's site, then return here.</div>
                  </div>
                )}
                {payment==='cod' && (
                  <div style={{ padding:16, background:'#FEF3C7', borderRadius:'var(--bz-radius-sm)', display:'flex', gap:10 }}>
                    <Icon name="info" size={20} style={{ color:'#92400E' }}/>
                    <div style={{ fontSize:13 }}><b>Pay with cash when your order arrives.</b> A handling fee of $2.50 applies. Available in select areas only.</div>
                  </div>
                )}

                <div style={{ marginTop:18, fontSize:12, color:'var(--bz-text-3)', display:'flex', alignItems:'center', gap:6 }}>
                  <Icon name="lock" size={14}/> Your payment info is encrypted and never shared with sellers.
                </div>
              </Card>
            )}

            {step===4 && (
              <Card>
                <h2 className="bz-h2" style={{marginTop:0}}>Review your order</h2>
                <ReviewBlock label="Shipping to" onEdit={()=>setStep(1)}>
                  <div><b>{address.name}</b></div>
                  <div>{address.street}</div>
                  <div>{address.city}, {address.state} {address.zip}</div>
                  <div>{address.phone}</div>
                </ReviewBlock>
                <ReviewBlock label="Delivery method" onEdit={()=>setStep(2)}>
                  <b style={{textTransform:'capitalize'}}>{shipping}</b> · {shipping==='express'?'arrives Thu, May 7':shipping==='standard'?'4–6 business days':'next-day'}
                </ReviewBlock>
                <ReviewBlock label="Payment" onEdit={()=>setStep(3)}>
                  {payment==='card' ? `Visa ending ${card.number.slice(-4)}` : payment==='paypal' ? 'PayPal' : 'Cash on delivery'}
                </ReviewBlock>
                <div style={{ marginTop:14 }}>
                  <div style={{ fontWeight:600, marginBottom:8 }}>Items</div>
                  {Object.entries(grouped).map(([vid, list]) => {
                    const v = window.VENDORS.find(x=>x.id===vid);
                    return (
                      <div key={vid} style={{ marginBottom:14 }}>
                        <div style={{ fontSize:12, color:'var(--bz-text-3)', marginBottom:6 }}>Shipped by <b style={{color:'var(--bz-text)'}}>{v.name}</b></div>
                        {list.map(i=>(
                          <div key={i.id} style={{ display:'flex', gap:10, alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--bz-line)' }}>
                            <div style={{ width:48, height:48, borderRadius:6, overflow:'hidden' }}><ProductImg product={i.product} size="sm"/></div>
                            <div style={{ flex:1 }}>
                              <div style={{ fontSize:13 }}>{i.product.name}</div>
                              <div style={{ fontSize:11, color:'var(--bz-text-3)' }}>Qty {i.qty}</div>
                            </div>
                            <div style={{ fontWeight:600 }}>{fmt$(i.product.price * i.qty)}</div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}

            <div style={{ display:'flex', justifyContent:'space-between', marginTop:18 }}>
              {step>1 ? <Btn variant="ghost" icon="arrow_back" onClick={()=>setStep(s=>s-1)}>Back</Btn> : <Btn variant="ghost" icon="arrow_back" onClick={()=>ctx.go('cart')}>Back to cart</Btn>}
              {step<4
                ? <Btn variant="primary" iconRight="arrow_forward" onClick={next}>Continue</Btn>
                : <Btn variant="accent" size="lg" icon="lock" onClick={()=>setStep(4.5) || setTimeout(()=>setStep(4), 0) || setStep(4)}><span onClick={(e)=>{ e.stopPropagation(); }}>Place order · {fmt$(total)}</span></Btn>
              }
              {step===4 && <Btn variant="primary" size="lg" icon="lock" onClick={()=>setStep(s=>s+1)} style={{ marginLeft:10 }}>Place order · {fmt$(total)}</Btn>}
            </div>
          </div>

          <aside className="bz-checkout-summary">
            <Card>
              <div style={{ fontSize:16, fontWeight:600, marginBottom:12 }}>Order summary</div>
              <div className="bz-summary-rows">
                <div><span>Items ({items.reduce((s,i)=>s+i.qty,0)})</span><b>{fmt$(subtotal)}</b></div>
                <div><span>Shipping</span><b>{shipCost===0?<span style={{color:'var(--bz-success)'}}>FREE</span>:fmt$(shipCost)}</b></div>
                <div><span>Estimated tax</span><b>{fmt$(tax)}</b></div>
                <div className="bz-summary-total"><span>Total</span><b className="bz-price" style={{ fontSize:20 }}>{fmt$(total)}</b></div>
              </div>
              <div style={{ fontSize:11, color:'var(--bz-text-3)', marginTop:10 }}>By placing your order, you agree to Bazaario's terms of service and privacy policy.</div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, full, children }) {
  return (
    <label className={`bz-field${full?' is-full':''}`}>
      <span className="bz-field-label">{label}{error && <em className="bz-field-err"> · {error}</em>}</span>
      {children}
    </label>
  );
}

function ReviewBlock({ label, onEdit, children }) {
  return (
    <div className="bz-review-block">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
        <span style={{ fontSize:12, color:'var(--bz-text-3)', textTransform:'uppercase', letterSpacing:'.06em', fontWeight:600 }}>{label}</span>
        <button className="bz-link-btn" onClick={onEdit}><Icon name="edit" size={13}/> Edit</button>
      </div>
      <div style={{ fontSize:14, lineHeight:1.5 }}>{children}</div>
    </div>
  );
}

window.DetailsPage = DetailsPage;
window.CartPage = CartPage;
window.CheckoutPage = CheckoutPage;
