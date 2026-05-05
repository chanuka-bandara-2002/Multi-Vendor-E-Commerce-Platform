// Shared UI primitives for Bazaario.

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ─── Icon ──────────────────────────────────────────────────────────
function Icon({ name, size = 20, className = '', style = {}, filled = false }) {
  return (
    <span
      className={`material-symbols-rounded ${className}`}
      style={{ fontSize: size, fontVariationSettings: filled ? '"FILL" 1' : '"FILL" 0', ...style }}
      aria-hidden="true"
    >{name}</span>
  );
}

// ─── Currency ──────────────────────────────────────────────────────
function fmt$(n) {
  return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function fmtN(n) {
  if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n/1000).toFixed(1) + 'k';
  return String(n);
}

// ─── Star Rating ──────────────────────────────────────────────────
function StarRating({ value, size = 14, showValue = false, count = null }) {
  const full = Math.floor(value);
  const half = value - full >= 0.25 && value - full < 0.75;
  const stars = [];
  for (let i = 0; i < 5; i++) {
    let icon = 'star';
    let filled = false;
    if (i < full) { filled = true; }
    else if (i === full && half) { icon = 'star_half'; filled = true; }
    stars.push(
      <Icon key={i} name={icon} size={size} filled={filled}
        style={{ color: i < full || (i === full && half) ? 'var(--bz-rating)' : 'var(--bz-line)' }} />
    );
  }
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:4, lineHeight:1 }}>
      <span style={{ display:'inline-flex' }}>{stars}</span>
      {showValue && <span style={{ fontSize: size-1, color:'var(--bz-text-2)', marginLeft:2 }}>{value.toFixed(1)}</span>}
      {count !== null && <span style={{ fontSize: size-1, color:'var(--bz-link)', marginLeft:2 }}>({fmtN(count)})</span>}
    </span>
  );
}

// ─── Product image placeholder (solid SVG) ────────────────────────
function ProductImg({ product, size = 'md', rounded = true }) {
  const [w, h] = { sm:[120,120], md:[220,220], lg:[420,420], xl:[560,560], wide:[280,180] }[size] || [220,220];
  const initials = product.name.split(' ').slice(0,2).map(s=>s[0]).join('').toUpperCase();
  // Lighten the color for background, use color for accent shape
  const bg = product.color + '22';
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
      style={{ display:'block', borderRadius: rounded ? 'var(--bz-radius-sm)' : 0, background: bg }}>
      <defs>
        <linearGradient id={`g-${product.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={product.color} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={product.color} stopOpacity="0.04"/>
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#g-${product.id})`}/>
      {/* abstract product silhouette */}
      <g opacity="0.85">
        {productGlyph(product, w, h)}
      </g>
      <text x={w/2} y={h-14} textAnchor="middle" fontFamily="Inter, system-ui" fontSize={Math.max(10, w/22)} fontWeight="600" fill={product.color} opacity="0.55" letterSpacing="0.04em">
        {product.name.length > 26 ? product.name.slice(0,24) + '…' : product.name}
      </text>
    </svg>
  );
}

function productGlyph(p, w, h) {
  const cx = w/2, cy = h/2 - 6;
  const c = p.color;
  switch (p.category) {
    case 'electronics':
      return (
        <g>
          <rect x={cx-w*0.22} y={cy-h*0.18} width={w*0.44} height={h*0.32} rx={w*0.04} fill={c} opacity="0.18"/>
          <rect x={cx-w*0.18} y={cy-h*0.14} width={w*0.36} height={h*0.24} rx={w*0.02} fill={c} opacity="0.45"/>
          <circle cx={cx} cy={cy} r={w*0.06} fill="#fff" opacity="0.7"/>
          <circle cx={cx} cy={cy} r={w*0.03} fill={c}/>
        </g>
      );
    case 'fashion':
      return (
        <g>
          <path d={`M ${cx-w*0.2},${cy-h*0.16} L ${cx-w*0.08},${cy-h*0.22} L ${cx+w*0.08},${cy-h*0.22} L ${cx+w*0.2},${cy-h*0.16} L ${cx+w*0.16},${cy+h*0.16} L ${cx-w*0.16},${cy+h*0.16} Z`} fill={c} opacity="0.55"/>
          <path d={`M ${cx-w*0.08},${cy-h*0.22} Q ${cx},${cy-h*0.12} ${cx+w*0.08},${cy-h*0.22}`} fill="none" stroke={c} strokeWidth={w*0.012} opacity="0.7"/>
        </g>
      );
    case 'home':
      return (
        <g>
          <rect x={cx-w*0.22} y={cy-h*0.05} width={w*0.44} height={h*0.18} rx={w*0.02} fill={c} opacity="0.45"/>
          <rect x={cx-w*0.18} y={cy-h*0.18} width={w*0.36} height={h*0.13} rx={w*0.02} fill={c} opacity="0.65"/>
          <line x1={cx-w*0.12} y1={cy+h*0.13} x2={cx-w*0.12} y2={cy+h*0.2} stroke={c} strokeWidth={w*0.015} opacity="0.7"/>
          <line x1={cx+w*0.12} y1={cy+h*0.13} x2={cx+w*0.12} y2={cy+h*0.2} stroke={c} strokeWidth={w*0.015} opacity="0.7"/>
        </g>
      );
    case 'beauty':
      return (
        <g>
          <rect x={cx-w*0.08} y={cy-h*0.18} width={w*0.16} height={h*0.34} rx={w*0.02} fill={c} opacity="0.55"/>
          <rect x={cx-w*0.06} y={cy-h*0.22} width={w*0.12} height={h*0.06} rx={w*0.01} fill={c} opacity="0.8"/>
          <rect x={cx-w*0.05} y={cy-h*0.04} width={w*0.1} height={h*0.06} fill="#fff" opacity="0.7"/>
        </g>
      );
    case 'sports':
      return (
        <g>
          <circle cx={cx} cy={cy} r={w*0.18} fill={c} opacity="0.4"/>
          <path d={`M ${cx-w*0.18},${cy} Q ${cx},${cy-h*0.18} ${cx+w*0.18},${cy}`} fill="none" stroke={c} strokeWidth={w*0.012} opacity="0.7"/>
          <path d={`M ${cx-w*0.18},${cy} Q ${cx},${cy+h*0.18} ${cx+w*0.18},${cy}`} fill="none" stroke={c} strokeWidth={w*0.012} opacity="0.7"/>
        </g>
      );
    case 'toys':
      return (
        <g>
          <rect x={cx-w*0.18} y={cy-h*0.04} width={w*0.16} height={h*0.16} fill={c} opacity="0.5"/>
          <rect x={cx-w*0.02} y={cy-h*0.12} width={w*0.16} height={h*0.24} fill={c} opacity="0.65"/>
          <circle cx={cx-w*0.1} cy={cy-h*0.12} r={w*0.04} fill={c} opacity="0.4"/>
        </g>
      );
    case 'grocery':
      return (
        <g>
          <ellipse cx={cx} cy={cy+h*0.14} rx={w*0.12} ry={h*0.04} fill={c} opacity="0.3"/>
          <path d={`M ${cx-w*0.1},${cy+h*0.14} L ${cx-w*0.07},${cy-h*0.14} L ${cx+w*0.07},${cy-h*0.14} L ${cx+w*0.1},${cy+h*0.14} Z`} fill={c} opacity="0.55"/>
        </g>
      );
    case 'books':
      return (
        <g>
          <rect x={cx-w*0.13} y={cy-h*0.18} width={w*0.26} height={h*0.34} rx={w*0.01} fill={c} opacity="0.55"/>
          <rect x={cx-w*0.13} y={cy-h*0.18} width={w*0.04} height={h*0.34} fill={c} opacity="0.85"/>
          <line x1={cx-w*0.06} y1={cy-h*0.08} x2={cx+w*0.1} y2={cy-h*0.08} stroke="#fff" strokeWidth={w*0.005} opacity="0.6"/>
          <line x1={cx-w*0.06} y1={cy-h*0.04} x2={cx+w*0.06} y2={cy-h*0.04} stroke="#fff" strokeWidth={w*0.005} opacity="0.6"/>
        </g>
      );
    default:
      return <rect x={cx-w*0.2} y={cy-h*0.2} width={w*0.4} height={h*0.4} rx={w*0.04} fill={c} opacity="0.4"/>;
  }
}

// ─── Button ────────────────────────────────────────────────────────
function Btn({ children, variant='primary', size='md', icon, iconRight, full, onClick, disabled, type='button', style={} }) {
  const cls = `bz-btn bz-btn-${variant} bz-btn-${size}` + (full ? ' bz-btn-full' : '');
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} style={style}>
      {icon && <Icon name={icon} size={size==='sm'?16:18}/>}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size==='sm'?16:18}/>}
    </button>
  );
}

// ─── Chip / Badge ──────────────────────────────────────────────────
function Chip({ children, tone='neutral', icon, onClick, active, size='md' }) {
  return (
    <span className={`bz-chip bz-chip-${tone} bz-chip-${size}${active?' is-active':''}${onClick?' is-clickable':''}`}
      onClick={onClick} role={onClick?'button':undefined} tabIndex={onClick?0:undefined}>
      {icon && <Icon name={icon} size={14}/>}
      {children}
    </span>
  );
}

// ─── Vendor badge ──────────────────────────────────────────────────
function VendorBadge({ vendor, size = 'md' }) {
  const dim = size === 'sm' ? 18 : 22;
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize: size==='sm'?12:13, color:'var(--bz-text-2)' }}>
      <span style={{
        width:dim, height:dim, borderRadius:'50%', display:'inline-flex',
        alignItems:'center', justifyContent:'center', fontSize:dim*0.5,
        fontWeight:600, color:'#fff', background: vendor.logoColor, flexShrink:0,
      }}>{vendor.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</span>
      <span style={{ fontWeight:500 }}>{vendor.name}</span>
    </span>
  );
}

// ─── Status pill ───────────────────────────────────────────────────
function StatusPill({ status }) {
  const map = {
    Pending:    { bg:'#FEF3C7', fg:'#92400E', icon:'schedule' },
    Processing: { bg:'#FEF3C7', fg:'#92400E', icon:'inventory_2' },
    Packed:     { bg:'#DBEAFE', fg:'#1E40AF', icon:'inventory' },
    Shipped:    { bg:'#DBEAFE', fg:'#1E40AF', icon:'local_shipping' },
    Delivered:  { bg:'#D1FAE5', fg:'#065F46', icon:'task_alt' },
    Cancelled:  { bg:'#FEE2E2', fg:'#991B1B', icon:'cancel' },
    Active:     { bg:'#D1FAE5', fg:'#065F46', icon:'check_circle' },
    'Pending Review': { bg:'#FEF3C7', fg:'#92400E', icon:'hourglass_top' },
  };
  const s = map[status] || { bg:'var(--bz-surface-2)', fg:'var(--bz-text-2)', icon:'circle' };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:4, padding:'2px 8px',
      background:s.bg, color:s.fg, borderRadius:999, fontSize:11.5, fontWeight:600,
    }}>
      <Icon name={s.icon} size={12} filled/>
      {status}
    </span>
  );
}

// ─── Section header ────────────────────────────────────────────────
function SectionHead({ title, subtitle, action }) {
  return (
    <div className="bz-section-head">
      <div>
        <h2 className="bz-h2">{title}</h2>
        {subtitle && <p className="bz-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Card ──────────────────────────────────────────────────────────
function Card({ children, padded = true, className = '', style = {}, onClick, hover }) {
  return (
    <div className={`bz-card${padded?' bz-card-padded':''}${hover?' is-hover':''} ${className}`}
      onClick={onClick} style={style}>{children}</div>
  );
}

// Expose globals
Object.assign(window, {
  Icon, fmt$, fmtN, StarRating, ProductImg, Btn, Chip, VendorBadge, StatusPill, SectionHead, Card,
});
