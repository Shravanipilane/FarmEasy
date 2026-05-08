// ─────────────────────────────────────────────
//  OffersPage.jsx  —  Offers & Deals Page
//  📁 src/Pages/OffersPage.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { s } from "../styles/styles";
import { OFFERS } from "../Data/data";

const font = "'Lora', Georgia, serif";

export default function OffersPage() {
  const [copied, setCopied] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ fontFamily: font }}>

      {/* ── Page Title ── */}
      <h2 style={{ ...s.pageTitle, fontFamily: font }}>🎟️ Offers & Deals</h2>
      <p style={{ color:"#888", fontSize:14, margin:"-12px 0 20px", fontFamily: font }}>
        Exclusive coupons for seeds, fertilizers, tools & more!
      </p>

      {/* ── Offers Grid ── */}
      <div style={s.offersGrid}>
        {OFFERS.map(offer => (
          <div
            key={offer.id}
            style={{
              ...s.offerCard,
              background: offer.bg,
              border: `1.5px solid ${offer.accent}33`,
            }}
          >
            {/* Emoji */}
            <span style={{ fontSize:38 }}>{offer.emoji}</span>

            {/* Content */}
            <div style={{ flex:1 }}>

              {/* Title */}
              <p style={{
                margin:0,
                fontWeight:800,
                fontSize:16,
                color: offer.accent,
                fontFamily: font,
              }}>
                {offer.title}
              </p>

              {/* Subtitle */}
              <p style={{
                margin:"5px 0 12px",
                fontSize:13,
                color:"#555",
                fontFamily: font,
              }}>
                {offer.sub}
              </p>

              {/* Coupon Code + Copy Button */}
              <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                <span style={{
                  ...s.codeTag,
                  borderColor: offer.accent,
                  color: offer.accent,
                  fontFamily: font,
                  fontWeight:800,
                  letterSpacing:1,
                }}>
                  {offer.code}
                </span>

                <button
                  style={{
                    ...s.copyBtn,
                    color: offer.accent,
                    border: `1px solid ${offer.accent}55`,
                    fontFamily: font,
                    fontWeight:700,
                    borderRadius:8,
                    padding:"5px 12px",
                    cursor:"pointer",
                    transition:"all 0.2s",
                  }}
                   onClick={() => handleCopy(offer.code)}
                >
                  {copied === offer.code ? "✓ Copied!" : "Copy Code"}
                </button>
              </div>
 
            {/* Expiry */}
              <p style={{
                margin:"10px 0 0",
                fontSize:11,
                color:"#aaa",
                fontFamily: font,
              }}>
                🕐 Valid till: {offer.expires}
              </p>

            </div>
          </div>
        ))}
      </div>

      {/* ── Bottom Note ── */}
      <div style={{
        marginTop:28,
        padding:"16px 20px",
        background:"#F1F8E9",
        borderRadius:12,
        border:"1px solid #C8E6C9",
        fontFamily: font,
      }}>
        <p style={{ margin:0, fontSize:13, color:"#555", fontFamily: font }}>
          💡 <strong>How to use:</strong> Copy the coupon code and paste it at checkout to get your discount. Offers cannot be combined.
        </p>
      </div>

    </div>
  );
}