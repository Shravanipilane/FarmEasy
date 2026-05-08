// ─────────────────────────────────────────────
//  OrdersPage.jsx  —  My Orders Page
//  📁 src/Pages/OrdersPage.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { s } from "../styles/styles";
import { ORDERS, STATUS_STYLE } from "../Data/data";
import { Empty } from "../components/Common/SharedUI";

const font = "'Lora', Georgia, serif";
const FILTERS = ["All", "Processing", "Delivered", "Cancelled"];

export default function OrdersPage() {
  const [filter, setFilter] = useState("All");

  const filtered = ORDERS.filter(o => filter === "All" || o.status === filter);

  return (
    <div style={{ fontFamily: font }}>

      {/* ── Page Title ── */}
      <h2 style={{ ...s.pageTitle, fontFamily: font }}>📦 My Orders</h2>

      {/* ── Filter Pills ── */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {FILTERS.map(f => (
          <button
            key={f}
            style={{
              ...s.pill,
              ...(filter === f ? s.pillActive : {}),
              fontFamily: font,
            }}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── Orders List ── */}
      {filtered.length === 0 ? (
        <Empty emoji="📦" msg="No orders found" sub="Try a different filter" />
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {filtered.map(order => (
            <div key={order.id} style={s.orderCard}>

              {/* Order Header */}
              <div style={s.orderTop}>
                <div>
                  <span style={{ ...s.orderId, fontFamily: font }}>{order.id}</span>
                  <span style={{ ...s.orderDate, fontFamily: font }}> · {order.date}</span>
                </div>
                <span
                  style={{
                    ...s.statusBadge,
                    fontFamily: font,
                    background: STATUS_STYLE[order.status]?.bg,
                    color: STATUS_STYLE[order.status]?.color,
                  }}
                >
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, margin:"10px 0" }}>
                {order.items.map((item, i) => (
                  <span key={i} style={{ ...s.itemTag, fontFamily: font }}>
                    🌿 {item}
                  </span>
                ))}
              </div>

              {/* Order Footer */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, color:"#888", fontFamily: font }}>
                  Seller: {order.seller}
                </span>
                <span style={{ fontWeight:800, color:"#1B5E20", fontSize:15, fontFamily: font }}>
                  {order.total}
                </span>
              </div>

              {/* Action Buttons */}
              {order.status === "Delivered" && (
                <button style={{ ...s.smallActionBtn, marginTop:10, fontFamily: font }}>
                  ⭐ Rate & Review
                </button>
              )}
              {order.status === "Processing" && (
                <button
                  style={{
                    ...s.smallActionBtn,
                    marginTop:10,
                    fontFamily: font,
                    color:"#1565C0",
                    border:"1px solid #90CAF9",
                  }}
                >
                  📍 Track Order
                </button>
              )}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}