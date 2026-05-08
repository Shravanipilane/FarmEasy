// ─────────────────────────────────────────────
//  ShopPage.jsx  —  Shop / All Products Page
//  📁 src/components/Products/ShopPage.jsx
// ─────────────────────────────────────────────

import { useState } from "react";
import { s } from "../../styles/styles";
import { ALL_PRODUCTS, CATEGORIES } from "../../Data/data";
import { ProductCard, Empty } from "../Common/SharedUI";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const font = "'Lora', Georgia, serif";

export default function ShopPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const inWishlist = (id) => isWishlisted(id);

  const [cat, setCat]   = useState("All");
  const [sort, setSort] = useState("popular");

  let products = ALL_PRODUCTS
    .filter(p => cat === "All" || p.category === cat);

  if (sort === "low")    products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "high")   products = [...products].sort((a, b) => b.price - a.price);
  if (sort === "rating") products = [...products].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ fontFamily: font }}>

      {/* ── Page Title ── */}
      <h2 style={{ ...s.pageTitle, fontFamily: font }}>🛍️ Shop Products</h2>

      {/* ── Filters Row ── */}
      <div style={s.shopHeader}>
        {/* Category pills */}
        <div style={s.catPills}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              style={{
                ...s.pill,
                ...(cat === c ? s.pillActive : {}),
                fontFamily: font,
              }}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          style={{ ...s.sortSelect, fontFamily: font }}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="popular">Sort: Popular</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* ── Product Count ── */}
      <p style={{ color:"#999", fontSize:13, margin:"0 0 16px", fontFamily: font }}>
        {products.length} products found
      </p>

      {/* ── Products Grid ── */}
      {products.length === 0 ? (
        <Empty
          emoji="🔍"
          msg="No products found"
          sub="Try a different category or search term"
        />
      ) : (
        <div style={s.prodGrid}>
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              inWishlist={inWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}