// ─────────────────────────────────────────────
//  components.jsx  —  Shared reusable components
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
//  SharedUI.jsx  —  Shared reusable components
//  📁 src/components/Common/SharedUI.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { s } from "../../styles/styles";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const font = "'Lora', Georgia, serif";

// ── Product Card ──
export function ProductCard({ product: p }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const inWishlist = (id) => isWishlisted(id);

  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const wished = inWishlist(p.id);
  const discount = Math.round((1 - p.price / p.originalPrice) * 100);

  return (
    <div style={s.prodCard}>
      {p.badge && <span style={{ ...s.prodBadge, fontFamily: font }}>{p.badge}</span>}
      <button style={s.wishBtn} onClick={() => toggleWishlist(p)}>
        {wished ? "❤️" : "🤍"}
      </button>
      <div style={s.prodEmoji}>{p.emoji}</div>
      <p style={{ ...s.prodName, fontFamily: font }}>{p.name}</p>
      <p style={{ ...s.prodUnit, fontFamily: font }}>{p.unit}</p>
      <div style={{ display:"flex", alignItems:"center", gap:6, margin:"4px 0 8px" }}>
        <span style={{ ...s.prodRating, fontFamily: font }}>★ {p.rating}</span>
        <span style={{ fontSize:12, color:"#bbb", fontFamily: font }}>({p.reviews})</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
        <span style={{ ...s.prodPrice, fontFamily: font }}>₹{p.price}</span>
        <span style={{ ...s.prodOriginal, fontFamily: font }}>₹{p.originalPrice}</span>
        <span style={{ ...s.prodDiscount, fontFamily: font }}>{discount}% off</span>
      </div>
      <button
        style={{ ...s.addCartBtn, ...(added ? s.addedBtn : {}), fontFamily: font }}
        onClick={handleAdd}
      >
        {added ? "✓ Added!" : "+ Add to Cart"}
      </button>
    </div>
  );
}

// ── Top Icon Button ──
export function TopBtn({ children, badge, onClick }) {
  return (
    <div
      style={{ position:"relative", width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", borderRadius:10, background:"#F7FAF7", cursor:"pointer", border:"1px solid #E8F0E8", flexShrink:0 }}
      onClick={onClick}
    >
      <span style={{ fontSize:17 }}>{children}</span>
      {badge > 0 && (
        <span style={{ position:"absolute", top:4, right:4, background:"#E53935", color:"#fff", borderRadius:"50%", width:15, height:15, fontSize:9, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center" }}>
          {badge}
        </span>
      )}
    </div>
  );
}

// ── Section wrapper ──
export function Section({ title, children, action }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <h2 style={{ ...s.sectionH2, fontFamily: font }}>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

// ── Empty state ──
export function Empty({ emoji, msg, sub, action }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"60px 20px", gap:10, color:"#bbb" }}>
      <span style={{ fontSize:52 }}>{emoji}</span>
      <p style={{ margin:0, fontSize:18, fontWeight:700, color:"#aaa", fontFamily: font }}>{msg}</p>
      <p style={{ margin:0, fontSize:14, fontFamily: font }}>{sub}</p>
      {action && <div style={{ marginTop:8 }}>{action}</div>}
    </div>
  );
}

// ── Small button ──
export function SmallBtn({ children, onClick }) {
  return (
    <button style={{ ...s.smallBtn, fontFamily: font }} onClick={onClick}>
      {children}
    </button>
  );
}

// ── Cart summary row ──
export function SummaryRow({ label, value, green, bold }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
      <span style={{ fontSize:14, color:"#777", fontWeight: bold ? 700 : 400, fontFamily: font }}>{label}</span>
      <span style={{ fontSize:14, fontWeight: bold ? 800 : 600, fontFamily: font, color: green ? "#2E7D32" : bold ? "#1B5E20" : "#222" }}>
        {value}
      </span>
    </div>
  );
}

// ── Settings panel header ──
export function PanelHead({ title, children }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
      <h2 style={{ margin:0, fontSize:17, fontWeight:800, color:"#1B5E20", fontFamily: font }}>{title}</h2>
      {children}
    </div>
  );
}

// ── Settings section title ──
export function SecTitle({ children }) {
  return (
    <h3 style={{ margin:"0 0 12px", fontSize:13, fontWeight:700, color:"#888", textTransform:"uppercase", letterSpacing:0.6, fontFamily: font }}>
      {children}
    </h3>
  );
}

// ── Divider ──
export function Divider() {
  return <div style={{ height:1, background:"#F0F7F0", margin:"16px 0" }} />;
}

// ── Form field ──
export function FField({ label, val, edit, onChange }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      <label style={{ fontSize:11, color:"#999", fontWeight:700, textTransform:"uppercase", letterSpacing:0.6, fontFamily: font }}>
        {label}
      </label>
      <input
        style={{ border:"1px solid #E0EDE0", borderRadius:8, padding:"10px 13px", fontSize:14, outline:"none", fontFamily: font, background: edit ? "#fff" : "#F7FAF7", color: edit ? "#1a1a1a" : "#555", cursor: edit ? "text" : "default" }}
        value={val}
        disabled={!edit}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  ); 
}