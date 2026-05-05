// Customer-facing pages for Bazaario.

const { useState: cuState, useEffect: cuEffect, useMemo: cuMemo, useRef: cuRef } = React;

// ─── Product Card ──────────────────────────────────────────────────
function ProductCard({ product, vendor, onOpen, onAdd, density='balanced' }) {
  const off = product.originalPrice ? Math.round((1 - product.price/product.originalPrice)*100) : 0;
  return (
    <div className="bz-prod-card" onClick={onOpen} role="button" tabIndex={0}>
      <div className="bz-prod-card-img">
        {product.badge && <span className="bz-prod-badge">{product.badge}</span>}
        {off>0 && <span className="bz-prod-off">−{off}%</span>}
        <ProductImg product={product} size="md" />
        <button className="bz-prod-quick" onClick={(e)=>{ e.stopPropagation(); onAdd && onAdd(product); }}
          aria-label="Add to cart">
          <Icon name="add_shopping_cart" size={18}/>
        </button>
      </div>
      <div className="bz-prod-card-body">
        {product.brand && <div className="bz-prod-brand">{product.brand}</div>}
        <div className="bz-prod-name">{product.name}</div>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
          <StarRating value={product.rating} size={13} />
          <span style={{ fontSize:12, color:'var(--bz-link)' }}>({fmtN(product.reviews)})</span>
        </div>
        <div style={{ display:'flex', alignItems:'baseline', gap:8, marginTop:6 }}>
          <span className="bz-price">{fmt$(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="bz-price-orig">{fmt$(product.originalPrice)}</span>
          )}
        </div>
        {product.prime && (
          <div style={{ marginTop:6, fontSize:11.5, color:'var(--bz-text-2)', display:'flex', alignItems:'center', gap:4 }}>
            <Icon name="bolt" size={12} style={{ color:'var(--bz-accent)' }} filled/>
            <span><b style={{ color:'var(--bz-accent)' }}>Bazaario Express</b> · 2-day delivery</span>
          </div>
        )}
        <div style={{ marginTop:6, fontSize:11.5, color:'var(--bz-text-3)' }}>by {vendor.name}</div>
      </div>
    </div>
  );
}

// ─── HOME ──────────────────────────────────────────────────────────
function HomePage({ ctx }) {
  const featured = window.PRODUCTS.filter(p => p.badge).slice(0,5);
  const deals    = window.PRODUCTS.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 8);
  const trending = window.PRODUCTS.slice(6, 14);
  const newArrivals = window.PRODUCTS.slice(20, 28);
  const vendor = (id) => window.VENDORS.find(v=>v.id===id);

  return (
    <div className="bz-page">
      {/* Category strip */}
      <div className="bz-cat-strip">
        <div className="bz-container">
          {window.CATEGORIES.map(c => (
            <button key={c.id} className="bz-cat-pill" onClick={()=>ctx.go('listing', { category:c.id })}>
              <Icon name={c.icon} size={16}/>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Hero */}
      {ctx.tweaks.showDealsBanner && (
        <section className="bz-container" style={{ marginTop:20 }}>
          <div className="bz-hero">
            <div className="bz-hero-text">
              <Chip tone="warning" icon="local_fire_department">Spring Sale · Up to 60% off</Chip>
              <h1 className="bz-hero-h1">Spring refresh, <em>shipped</em>.</h1>
              <p className="bz-hero-p">Thousands of products from independent sellers — express delivered. New deals every hour, ends Sunday.</p>
              <div style={{ display:'flex', gap:10, marginTop:18 }}>
                <Btn variant="primary" size="lg" icon="local_offer" onClick={()=>ctx.go('listing', { sort:'discount' })}>Shop the sale</Btn>
                <Btn variant="ghost" size="lg" iconRight="arrow_forward" onClick={()=>ctx.go('listing')}>Browse all</Btn>
              </div>
              <div style={{ display:'flex', gap:24, marginTop:24, fontSize:13, color:'var(--bz-text-2)' }}>
                <span style={{ display:'flex', alignItems:'center', gap:6 }}><Icon name="bolt" size={16} style={{color:'var(--bz-accent)'}}/> Free express shipping</span>
                <span style={{ display:'flex', alignItems:'center', gap:6 }}><Icon name="verified" size={16} style={{color:'var(--bz-accent)'}}/> Vetted sellers</span>
                <span style={{ display:'flex', alignItems:'center', gap:6 }}><Icon name="autorenew" size={16} style={{color:'var(--bz-accent)'}}/> 30-day returns</span>
              </div>
            </div>
            <div className="bz-hero-art">
              <div className="bz-hero-grid">
                {featured.slice(0,4).map(p => (
                  <div key={p.id} className="bz-hero-tile" style={{ background: p.color + '18' }}>
                    <ProductImg product={p} size="md" />
                  </div>
                ))}
              </div>
              <div className="bz-hero-card">
                <div style={{ fontSize:11, fontWeight:600, color:'var(--bz-text-3)', textTransform:'uppercase', letterSpacing:'.06em' }}>Today's Deal</div>
                <div style={{ fontSize:15, fontWeight:600, marginTop:4 }}>{featured[0].name}</div>
                <div style={{ display:'flex', alignItems:'baseline', gap:8, marginTop:4 }}>
                  <span className="bz-price">{fmt$(featured[0].price)}</span>
                  <span className="bz-price-orig">{fmt$(featured[0].originalPrice)}</span>
                  <span style={{ fontSize:12, color:'var(--bz-success)', fontWeight:600 }}>−24%</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Shop by category */}
      <section className="bz-container bz-section">
        <SectionHead title="Shop by category" />
        <div className="bz-cat-grid">
          {window.CATEGORIES.map((c,i) => {
            const sample = window.PRODUCTS.find(p=>p.category===c.id);
            return (
              <div key={c.id} className="bz-cat-card" onClick={()=>ctx.go('listing', { category:c.id })}>
                <div className="bz-cat-card-img" style={{ background: sample.color+'18' }}>
                  <ProductImg product={sample} size="md" rounded={false}/>
                </div>
                <div className="bz-cat-card-name">
                  <Icon name={c.icon} size={16}/>
                  <span>{c.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Today's deals */}
      <section className="bz-container bz-section">
        <SectionHead title="Today's deals" subtitle="Up to 60% off · ends in 14h 22m"
          action={<Btn variant="ghost" iconRight="arrow_forward" onClick={()=>ctx.go('listing', { sort:'discount' })}>See all</Btn>}/>
        <div className="bz-prod-grid">
          {deals.map(p => (
            <ProductCard key={p.id} product={p} vendor={vendor(p.vendorId)}
              onOpen={()=>ctx.go('details', { id:p.id })}
              onAdd={()=>ctx.addToCart(p)}/>
          ))}
        </div>
      </section>

      {/* Featured vendors */}
      <section className="bz-container bz-section">
        <SectionHead title="Featured sellers" subtitle="Independent brands and makers worth knowing"/>
        <div className="bz-vendor-grid">
          {window.VENDORS.slice(0,4).map(v => (
            <Card key={v.id} hover>
              <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                <div className="bz-vendor-logo" style={{ background:v.logoColor }}>
                  {v.name.split(' ').map(s=>s[0]).slice(0,2).join('')}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:14 }}>{v.name}</div>
                  <div style={{ fontSize:12, color:'var(--bz-text-3)', marginTop:1 }}>{v.tagline}</div>
                  <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
                    <StarRating value={v.rating} size={12}/>
                    <span style={{ fontSize:11.5, color:'var(--bz-text-2)' }}>{v.rating} · {fmtN(v.reviews)} reviews</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="bz-container bz-section">
        <SectionHead title="Trending now" subtitle="What everyone's buying this week"/>
        <div className="bz-prod-grid">
          {trending.map(p => (
            <ProductCard key={p.id} product={p} vendor={vendor(p.vendorId)}
              onOpen={()=>ctx.go('details', { id:p.id })}
              onAdd={()=>ctx.addToCart(p)}/>
          ))}
        </div>
      </section>

      {/* Recently restocked / new arrivals */}
      <section className="bz-container bz-section">
        <SectionHead title="New arrivals" subtitle="Just listed by our sellers"/>
        <div className="bz-prod-grid">
          {newArrivals.map(p => (
            <ProductCard key={p.id} product={p} vendor={vendor(p.vendorId)}
              onOpen={()=>ctx.go('details', { id:p.id })}
              onAdd={()=>ctx.addToCart(p)}/>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── LISTING ───────────────────────────────────────────────────────
function ListingPage({ ctx }) {
  const [filters, setFilters] = cuState({
    category: ctx.params.category || 'all',
    priceMin: 0, priceMax: 1500,
    rating: 0,
    vendors: new Set(),
    prime: false,
    onSale: false,
  });
  const [sort, setSort] = cuState(ctx.params.sort || 'featured');
  const [view, setView] = cuState('grid');

  cuEffect(() => {
    if (ctx.params.category) setFilters(f => ({ ...f, category: ctx.params.category }));
    if (ctx.params.sort) setSort(ctx.params.sort);
  }, [ctx.params.category, ctx.params.sort]);

  const filtered = cuMemo(() => {
    let r = window.PRODUCTS.filter(p => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
      if (p.rating < filters.rating) return false;
      if (filters.vendors.size > 0 && !filters.vendors.has(p.vendorId)) return false;
      if (filters.prime && !p.prime) return false;
      if (filters.onSale && !(p.originalPrice && p.originalPrice > p.price)) return false;
      if (ctx.params.q) {
        const q = ctx.params.q.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !(p.brand||'').toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (sort === 'price-asc') r.sort((a,b)=>a.price-b.price);
    else if (sort === 'price-desc') r.sort((a,b)=>b.price-a.price);
    else if (sort === 'rating') r.sort((a,b)=>b.rating-a.rating);
    else if (sort === 'discount') r.sort((a,b)=>{
      const da = a.originalPrice ? (a.originalPrice-a.price)/a.originalPrice : 0;
      const db = b.originalPrice ? (b.originalPrice-b.price)/b.originalPrice : 0;
      return db - da;
    });
    else if (sort === 'popularity') r.sort((a,b)=>b.sold-a.sold);
    return r;
  }, [filters, sort, ctx.params.q]);

  const cat = window.CATEGORIES.find(c=>c.id===filters.category);
  const vendor = (id) => window.VENDORS.find(v=>v.id===id);

  const toggleVendor = (id) => {
    setFilters(f => {
      const next = new Set(f.vendors);
      if (next.has(id)) next.delete(id); else next.add(id);
      return { ...f, vendors: next };
    });
  };

  return (
    <div className="bz-page">
      <div className="bz-container" style={{ paddingTop:16 }}>
        {/* Breadcrumbs */}
        <div className="bz-breadcrumb">
          <a onClick={()=>ctx.go('home')}>Home</a>
          <Icon name="chevron_right" size={14}/>
          {cat ? <><a onClick={()=>ctx.go('listing')}>All</a><Icon name="chevron_right" size={14}/><span>{cat.name}</span></> : <span>All products</span>}
          {ctx.params.q && <><Icon name="chevron_right" size={14}/><span>"{ctx.params.q}"</span></>}
        </div>

        <div className="bz-listing">
          {/* Filters sidebar */}
          <aside className="bz-filters">
            <div className="bz-filter-section">
              <div className="bz-filter-h">Category</div>
              <ul className="bz-filter-list">
                <li className={filters.category==='all'?'is-active':''} onClick={()=>setFilters(f=>({...f, category:'all'}))}>All categories</li>
                {window.CATEGORIES.map(c=>(
                  <li key={c.id} className={filters.category===c.id?'is-active':''} onClick={()=>setFilters(f=>({...f, category:c.id}))}>{c.name}</li>
                ))}
              </ul>
            </div>

            <div className="bz-filter-section">
              <div className="bz-filter-h">Price</div>
              <div style={{ display:'flex', gap:8, alignItems:'center', fontSize:13 }}>
                <input type="number" className="bz-input bz-input-sm" value={filters.priceMin}
                  onChange={e=>setFilters(f=>({...f, priceMin: +e.target.value || 0}))} style={{ width:70 }}/>
                <span style={{ color:'var(--bz-text-3)' }}>to</span>
                <input type="number" className="bz-input bz-input-sm" value={filters.priceMax}
                  onChange={e=>setFilters(f=>({...f, priceMax: +e.target.value || 0}))} style={{ width:80 }}/>
              </div>
              <input type="range" min="0" max="1500" step="10" value={filters.priceMax}
                onChange={e=>setFilters(f=>({...f, priceMax: +e.target.value }))} style={{ width:'100%', marginTop:10, accentColor:'var(--bz-accent)' }}/>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:8 }}>
                {[[0,50],[50,100],[100,250],[250,1500]].map(([lo,hi])=>(
                  <Chip key={lo} size="sm" tone="neutral" onClick={()=>setFilters(f=>({...f, priceMin:lo, priceMax:hi}))}>
                    ${lo}–${hi===1500?'1500+':hi}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="bz-filter-section">
              <div className="bz-filter-h">Customer rating</div>
              {[4,3,2,0].map(r => (
                <label key={r} className="bz-filter-check">
                  <input type="radio" name="rating" checked={filters.rating===r} onChange={()=>setFilters(f=>({...f, rating:r}))}/>
                  <span style={{ display:'inline-flex', alignItems:'center', gap:6 }}>
                    {r>0 ? <><StarRating value={r} size={13}/> & up</> : <span>All ratings</span>}
                  </span>
                </label>
              ))}
            </div>

            <div className="bz-filter-section">
              <div className="bz-filter-h">Seller</div>
              {window.VENDORS.map(v => (
                <label key={v.id} className="bz-filter-check">
                  <input type="checkbox" checked={filters.vendors.has(v.id)} onChange={()=>toggleVendor(v.id)}/>
                  <span>{v.name}</span>
                </label>
              ))}
            </div>

            <div className="bz-filter-section">
              <div className="bz-filter-h">Shipping & deals</div>
              <label className="bz-filter-check">
                <input type="checkbox" checked={filters.prime} onChange={e=>setFilters(f=>({...f, prime:e.target.checked}))}/>
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>
                  <Icon name="bolt" size={14} style={{color:'var(--bz-accent)'}} filled/> Express only
                </span>
              </label>
              <label className="bz-filter-check">
                <input type="checkbox" checked={filters.onSale} onChange={e=>setFilters(f=>({...f, onSale:e.target.checked}))}/>
                <span>On sale</span>
              </label>
            </div>
          </aside>

          {/* Results */}
          <div className="bz-results">
            <div className="bz-results-bar">
              <div>
                <div style={{ fontSize:18, fontWeight:600 }}>
                  {ctx.params.q ? `Results for "${ctx.params.q}"` : (cat ? cat.name : 'All products')}
                </div>
                <div style={{ fontSize:13, color:'var(--bz-text-2)', marginTop:2 }}>
                  {filtered.length} {filtered.length===1?'result':'results'}
                  {filters.vendors.size > 0 && ` · ${filters.vendors.size} seller${filters.vendors.size>1?'s':''}`}
                </div>
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <select className="bz-input bz-input-sm" value={sort} onChange={e=>setSort(e.target.value)} style={{ width:200 }}>
                  <option value="featured">Sort: Featured</option>
                  <option value="popularity">Best selling</option>
                  <option value="rating">Avg. customer review</option>
                  <option value="price-asc">Price: Low to high</option>
                  <option value="price-desc">Price: High to low</option>
                  <option value="discount">Biggest discount</option>
                </select>
                <div className="bz-view-toggle">
                  <button className={view==='grid'?'is-active':''} onClick={()=>setView('grid')} aria-label="Grid view"><Icon name="grid_view" size={18}/></button>
                  <button className={view==='list'?'is-active':''} onClick={()=>setView('list')} aria-label="List view"><Icon name="view_list" size={18}/></button>
                </div>
              </div>
            </div>

            {view === 'grid' ? (
              <div className="bz-prod-grid">
                {filtered.map(p => (
                  <ProductCard key={p.id} product={p} vendor={vendor(p.vendorId)}
                    onOpen={()=>ctx.go('details', { id:p.id })}
                    onAdd={()=>ctx.addToCart(p)}/>
                ))}
              </div>
            ) : (
              <div className="bz-prod-list">
                {filtered.map(p => {
                  const v = vendor(p.vendorId);
                  return (
                    <div key={p.id} className="bz-prod-row" onClick={()=>ctx.go('details', { id:p.id })}>
                      <div style={{ width:160, height:160, flexShrink:0, borderRadius:'var(--bz-radius-sm)', overflow:'hidden' }}>
                        <ProductImg product={p} size="md"/>
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontSize:11, color:'var(--bz-text-3)', textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 }}>{p.brand}</div>
                        <div style={{ fontSize:16, fontWeight:600 }}>{p.name}</div>
                        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:6 }}>
                          <StarRating value={p.rating} size={14}/>
                          <span style={{ fontSize:13, color:'var(--bz-link)' }}>{p.rating} ({fmtN(p.reviews)})</span>
                          <span style={{ fontSize:12, color:'var(--bz-text-3)' }}>· {fmtN(p.sold)} sold</span>
                        </div>
                        <div style={{ marginTop:8 }}><VendorBadge vendor={v}/></div>
                        {p.prime && <div style={{ marginTop:6, fontSize:12, color:'var(--bz-text-2)' }}>
                          <Icon name="bolt" size={13} style={{color:'var(--bz-accent)'}} filled/> <b style={{color:'var(--bz-accent)'}}>Express</b> · arrives in 2 days
                        </div>}
                      </div>
                      <div style={{ width:160, textAlign:'right', display:'flex', flexDirection:'column', gap:8 }}>
                        <div>
                          <div className="bz-price" style={{ fontSize:22 }}>{fmt$(p.price)}</div>
                          {p.originalPrice && <div className="bz-price-orig">{fmt$(p.originalPrice)}</div>}
                        </div>
                        <Btn variant="primary" size="sm" full onClick={(e)=>{ e.stopPropagation(); ctx.addToCart(p); }}>Add to cart</Btn>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {filtered.length === 0 && (
              <Card><div style={{ textAlign:'center', padding:'60px 20px', color:'var(--bz-text-2)' }}>
                <Icon name="search_off" size={48} style={{ color:'var(--bz-text-3)', marginBottom:8 }}/>
                <div style={{ fontSize:16, fontWeight:600, color:'var(--bz-text)' }}>No products match your filters</div>
                <div style={{ fontSize:13, marginTop:4 }}>Try widening your price range or removing some filters.</div>
              </div></Card>
            )}

            {filtered.length > 0 && (
              <div className="bz-pagination">
                <button className="bz-page-btn" disabled><Icon name="chevron_left" size={16}/></button>
                <button className="bz-page-btn is-active">1</button>
                <button className="bz-page-btn">2</button>
                <button className="bz-page-btn">3</button>
                <span style={{ padding:'0 8px', color:'var(--bz-text-3)' }}>…</span>
                <button className="bz-page-btn">12</button>
                <button className="bz-page-btn"><Icon name="chevron_right" size={16}/></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

window.HomePage = HomePage;
window.ListingPage = ListingPage;
window.ProductCard = ProductCard;
