// ─────────────────────────────────────────────
//  Layout.jsx  —  Sidebar + Topbar shell
//  📁 src/components/Layout/Layout.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { s } from "../../styles/styles";
import { TopBtn } from "../Common/SharedUI";

const NAV_ITEMS = [
  { icon:"🏠", label:"Home",           key:"home",    path:"/" },
  { icon:"🛍️", label:"Shop",           key:"shop",    path:"/shop" },
  { icon:"🛒", label:"My Cart",        key:"cart",    path:"/cart" },
  { icon:"📦", label:"My Orders",      key:"orders",  path:"/orders" },
  { icon:"❤️", label:"Wishlist",       key:"wishlist",path:"/wishlist" },
  { icon:"🎟️", label:"Offers & Deals", key:"offers",  path:"/offers" },
  { icon:"⚙️", label:"Settings",       key:"settings",path:"/settings" },
];

const font = "'Lora', Georgia, serif";

export default function Layout({ cartCount, wishlistCount, search, setSearch, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ ...s.root, fontFamily: font }}>

      {/* ── Sidebar ── */}
      <aside style={{ ...s.sidebar, width: sidebarOpen ? 224 : 68 }}>

        {/* Logo */}
        <div style={s.logo}>
          <div style={s.logoIcon}>🌱</div>
          {sidebarOpen && (
            <span style={{ ...s.logoText, fontFamily: font }}>FarmEasy</span>
          )}
          <button style={s.collapseBtn} onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        {/* Nav items */}
        <nav style={s.nav}>
          {NAV_ITEMS.map(item => {
            const badge =
              item.key === "cart" ? cartCount :
              item.key === "wishlist" ? wishlistCount : null;
            return (
              <div
                key={item.key}
                style={{
                  ...s.navItem,
                  fontFamily: font,
                  ...(isActive(item.path) ? s.navActive : {}),
                }}
                onClick={() => navigate(item.path)}
              >
                <span style={s.navIcon}>{item.icon}</span>
                {sidebarOpen && <span style={{ flex:1 }}>{item.label}</span>}
                {sidebarOpen && badge > 0 && (
                  <span style={s.navBadge}>{badge}</span>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom links */}
        <div style={s.sidebarBottom}>
          <div style={{ ...s.navItem, fontFamily: font }}>
            <span style={s.navIcon}>❓</span>
            {sidebarOpen && <span>Help & Support</span>}
          </div>
          <div style={{ ...s.navItem, fontFamily: font }}>
            <span style={s.navIcon}>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </div>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div style={s.main}>

        {/* Topbar */}
        <header style={s.topbar}>
          <div style={s.searchBox}>
            <span style={{ color:"#aaa", marginRight:8 }}>🔍</span>
            <input
              style={{ ...s.searchInput, fontFamily: font }}
              placeholder="Search seeds, fertilizers, tools..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button style={s.clearBtn} onClick={() => setSearch("")}>✕</button>
            )}
          </div>

          <div style={s.topRight}>
            {/* Cart icon → your existing cart page */}
            <TopBtn badge={cartCount} onClick={() => navigate("/cart")}>🛒</TopBtn>

            {/* Wishlist icon → your existing wishlist page */}
            <TopBtn badge={wishlistCount} onClick={() => navigate("/wishlist")}>❤️</TopBtn>

            {/* User chip → settings page */}
            <div
              style={{ ...s.userChip, fontFamily: font, cursor:"pointer" }}
              onClick={() => navigate("/settings")}
            >
              <div style={s.userAv}>PS</div>
              <span style={{ ...s.userName, fontFamily: font }}>Priya S.</span>
              <span style={{ color:"#aaa", fontSize:11 }}>▾</span>
            </div>
          </div>
        </header>

        {/* Page content goes here */}
        <div style={s.pageWrap}>
          {children}
        </div>
      </div>
    </div>
  );
}