// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { RiArrowDownSLine, RiMenuLine, RiCloseLine } from "react-icons/ri";
// import axios from "axios";
// import { API_URL } from '../../config';

// const API = `${API_URL}`;

// // single nav item with hover/click dropdown
// const NavItem = ({
//   title,
//   items,
//   onClick,
//   isOpen,
//   onMouseEnter,
//   onToggle,
//   onItemSelect,
//   isMobileLayout,
//   useTapInteraction,
// }) => {
//   const navigate = useNavigate();

//   return (
//     <div
//       className={`relative ${isMobileLayout ? "w-full border-b border-emerald-500/35 last:border-b-0" : ""}`}
//       onMouseEnter={useTapInteraction ? undefined : onMouseEnter}
//     >
//       {/* Title — click goes to category page, hover opens dropdown */}
//       <div
//         className={`cursor-pointer text-white ${
//           isMobileLayout
//             ? "flex w-full items-center justify-between py-2.5"
//             : "flex items-center gap-1 py-3 md:py-0.5"
//         }`}
//         onClick={(e) => {
//           e.stopPropagation();
//           if (useTapInteraction && items && items.length > 0) {
//             if (onToggle) onToggle();
//             return;
//           }
//           if (onClick) {
//             onClick();
//             if (onItemSelect) onItemSelect();
//           }
//         }}
//       >
//         <span className={`hover:text-emerald-200 transition-colors text-nowrap ${
//           isMobileLayout
//             ? "text-[14px] font-semibold uppercase tracking-[0.03em]"
//             : "text-[13px] font-semibold uppercase tracking-wide"
//         }`}>
//           {title}
//         </span>
//         {items && items.length > 0 && (
//           <RiArrowDownSLine
//             size={isMobileLayout ? 20 : 18}
//             className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
//           />
//         )}
//       </div>

//       {/* Dropdown — shows products under this category */}
//       {isOpen && items && items.length > 0 && (
//         <div
//           className={`${
//             isMobileLayout
//               ? "mt-1 mb-2 w-full bg-white/95 text-slate-800 rounded-lg shadow-lg max-h-52 overflow-y-auto border border-slate-200"
//               : "absolute left-0 top-full w-56 bg-white text-slate-800 rounded-b-xl shadow-2xl z-50 max-h-80 overflow-y-auto border border-slate-100"
//           }`}
//         >
//           {/* first item: "View All" link for this category */}
//           {onClick && (
//             <button
//               onClick={() => {
//                 onClick();
//                 if (onItemSelect) onItemSelect();
//               }}
//               className={`w-full text-left py-2.5 text-xs font-bold uppercase text-emerald-600 hover:bg-emerald-50 border-b border-slate-100 transition-colors ${
//                 isMobileLayout ? "px-3" : "px-4"
//               }`}
//             >
//               View All {title} →
//             </button>
//           )}
//           <ul className="py-1">
//             {items.map((item, index) => (
//               <li key={index}>
//                 <button
//                   onClick={() => {
//                     navigate(item.path);
//                     if (onItemSelect) onItemSelect();
//                   }}
//                   className={`w-full text-left hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition-colors ${
//                     isMobileLayout
//                       ? "px-3 py-2 text-[13px] leading-snug font-semibold normal-case"
//                       : "px-4 py-2.5 text-xs font-bold uppercase"
//                   }`}
//                 >
//                   {item.name}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// // Fallback categories if API fails
// const FALLBACK_CATEGORIES = [
//   { id: 1, name: 'Fertilizers', product_cat_name: 'Fertilizers', icon: '🌾', subcategories: [] },
//   { id: 2, name: 'Seeds', product_cat_name: 'Seeds', icon: '🌱', subcategories: [] },
//   { id: 3, name: 'Irrigation', product_cat_name: 'Irrigation', icon: '💧', subcategories: [] },
//   { id: 4, name: 'Cattle Feeds', product_cat_name: 'Cattle Feeds', icon: '🐄', subcategories: [] },
//   { id: 5, name: 'Pulses', product_cat_name: 'Pulses', icon: '🌾', subcategories: [] },
//   { id: 6, name: 'Pesticides', product_cat_name: 'Pesticides', icon: '🔬', subcategories: [] },
//   { id: 7, name: 'Tools', product_cat_name: 'Tools', icon: '⚙️', subcategories: [] },
//   { id: 8, name: 'Equipment', product_cat_name: 'Equipment', icon: '🛠️', subcategories: [] },
// ];

// const Thirdbar = () => {
//   const [navOpen, setNavOpen] = useState(false);
//   const [categories, setCategories] = useState([]);
//   const [brands, setBrands] = useState([]);
//   const [openIndex, setOpenIndex] = useState(null);
//   const [isTouchDevice, setIsTouchDevice] = useState(false);
//   const navigate = useNavigate();
//   const navRef = useRef(null);

//   const closeMenu = () => {
//     setNavOpen(false);
//     setOpenIndex(null);
//   };

//   const toggleDropdown = (key) => {
//     setOpenIndex((prev) => (prev === key ? null : key));
//   };

//   useEffect(() => {
//     const detectTouch = () => {
//       if (typeof window === "undefined") return;
//       const touch = window.matchMedia && window.matchMedia("(hover: none)").matches;
//       setIsTouchDevice(!!touch);
//     };

//     detectTouch();
//     window.addEventListener("resize", detectTouch);
//     return () => window.removeEventListener("resize", detectTouch);
//   }, []);

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (navRef.current && !navRef.current.contains(event.target)) {
//         closeMenu();
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);
//     document.addEventListener("touchstart", handleOutsideClick);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//       document.removeEventListener("touchstart", handleOutsideClick);
//     };
//   }, []);

//   // Fetch categories with subcategories from database
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         console.log("📡 Fetching categories from:", `${API}/api/categories`);
//         const categoryRes = await axios.get(`${API}/api/categories`);
//         console.log("📥 Categories response:", categoryRes.data);

//         // API returns: { success: true, data: [...] } where data is array of categories
//         // Each category object includes subcategories array
//         let categoryData = categoryRes.data?.data || categoryRes.data || [];

//         // If API returns { data: { categories: [...] } }, use that
//         if (Array.isArray(categoryData) === false && categoryData.categories) {
//           categoryData = categoryData.categories;
//         }

//         // Ensure we have an array
//         if (!Array.isArray(categoryData)) {
//           categoryData = [];
//         }

//         console.log("🔍 Parsed category data:", categoryData);
//         console.log("📋 Categories found:", categoryData.length);

//         if (categoryData.length === 0) {
//           console.warn("⚠️ No categories found from API, using fallback");
//           setCategories(FALLBACK_CATEGORIES);
//           return;
//         }

//         // API response already includes subcategories - use them directly
//         console.log("✅ Categories loaded successfully:", categoryData.length);
//         setCategories(categoryData);
//       } catch (error) {
//         console.error("❌ Error fetching categories:", error);
//         console.warn("⚠️ Using fallback categories");
//         setCategories(FALLBACK_CATEGORIES);
//       }
//     };

//     fetchCategories();
//   }, []);

//   // Fetch brands from database
//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         console.log("📡 Fetching brands from:", `${API}/api/brands`);
//         const brandsRes = await axios.get(`${API}/api/brands`);
//         console.log("📥 Brands response:", brandsRes.data);

//         const brandsData = brandsRes.data?.data || brandsRes.data || [];

//         if (Array.isArray(brandsData) && brandsData.length > 0) {
//           console.log("✅ Brands loaded:", brandsData.length);
//           setBrands(brandsData);
//         } else {
//           console.warn("⚠️ No brands found, using fallback");
//           setBrands([
//             { id: 1, name: 'Syngenta' },
//             { id: 2, name: 'Bayer' },
//             { id: 3, name: 'BASF' },
//             { id: 4, name: 'IFFCO' },
//             { id: 5, name: 'Godrej' },
//             { id: 6, name: 'Tata Rallis' },
//             { id: 7, name: 'UPL' },
//             { id: 8, name: 'PI Industries' },
//           ]);
//         }
//       } catch (error) {
//         console.error("❌ Error fetching brands:", error);
//         console.warn("⚠️ Using fallback brands");
//         setBrands([
//           { id: 1, name: 'Syngenta' },
//           { id: 2, name: 'Bayer' },
//           { id: 3, name: 'BASF' },
//           { id: 4, name: 'IFFCO' },
//           { id: 5, name: 'Godrej' },
//           { id: 6, name: 'Tata Rallis' },
//           { id: 7, name: 'UPL' },
//           { id: 8, name: 'PI Industries' },
//         ]);
//       }
//     };

//     fetchBrands();
//   }, []);

//   // build brand dropdown items from database brands
//   const brandItems = brands.map((brand) => ({
//     name: brand.name,
//     path: `/products?search=${encodeURIComponent(brand.name)}`,
//   }));

//   // Map categories to navigation items
//   // No longer need hardcoded mapping since we're using real category IDs from database

//   return (
//     <div className="bg-gradient-to-r from-[#0a5e43] via-[#0b6e4f] to-[#0a5e43] text-white shadow-md">
//       {navOpen && (
//         <button
//           type="button"
//           aria-label="Close mobile menu"
//           onClick={closeMenu}
//           className="md:hidden fixed inset-0 bg-black/35 z-40"
//         />
//       )}

//       <nav ref={navRef} className="relative container mx-auto flex items-center justify-between py-2 px-4 md:px-6">

//         {/* Mobile menu button */}
//         <div
//           className="md:hidden flex items-center cursor-pointer"
//           onClick={() => setNavOpen(!navOpen)}
//         >
//           {navOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={28} />}
//           <span className="ml-2 font-bold uppercase text-sm">Menu</span>
//         </div>

//         {/* Menu Links — dynamic from DB */}
//         <div
//           onMouseLeave={() => setOpenIndex(null)}
//           className={`
//             absolute md:static top-full left-0 w-full md:w-auto
//             bg-[#0b6e4f] md:bg-transparent
//             rounded-b-2xl md:rounded-none border-t border-emerald-400/30 md:border-0
//             flex-col md:flex-row md:items-center md:space-x-5 px-4 md:px-0 py-2 md:py-0
//             max-h-[62vh] overflow-y-auto md:overflow-visible
//             ${navOpen ? "flex z-50 shadow-xl" : "hidden md:flex"}
//           `}
//         >
//           {/* All Products — goes to /products page */}
//           <NavItem
//             title="All Products"
//             onClick={() => navigate("/products")}
//             onItemSelect={closeMenu}
//             isMobileLayout={navOpen}
//             useTapInteraction={navOpen || isTouchDevice}
//           />

//           {/* Brands — dropdown of real brand names */}
//           <NavItem
//             title="Brands"
//             items={brandItems}
//             isOpen={openIndex === "brands"}
//             onMouseEnter={() => setOpenIndex("brands")}
//             onToggle={() => toggleDropdown("brands")}
//             onItemSelect={closeMenu}
//             isMobileLayout={navOpen}
//             useTapInteraction={navOpen || isTouchDevice}
//           />

//           {/* Dynamic Categories from Database — subcategories inside each dropdown */}
//           {categories.map((category) => (
//             <NavItem
//               key={category.id}
//               title={category.name}
//               isOpen={openIndex === category.id}
//               onMouseEnter={() => setOpenIndex(category.id)}
//               onClick={() => navigate(`/category/${category.id}`)}
//               onToggle={() => toggleDropdown(category.id)}
//               onItemSelect={closeMenu}
//               isMobileLayout={navOpen}
//               useTapInteraction={navOpen || isTouchDevice}
//               items={
//                 category.subcategories && category.subcategories.length > 0
//                   ? category.subcategories.map((sub) => ({
//                     name: sub.name,
//                     // Navigate to subcategory page
//                     path: `/category/${sub.id}`,
//                   }))
//                   : null
//               }
//             />
//           ))}
//         </div>

//         {/* Delivery info banner */}
//         <div className="hidden md:flex items-center gap-2 text-xs font-bold uppercase text-emerald-200">
//           <span>🚚</span> Free Delivery on orders over ₹3,000
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Thirdbar;


import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { RiMenuLine, RiCloseLine, RiArrowRightSLine } from "react-icons/ri";
import axios from "axios";
import { API_URL } from "../../config";

const Thirdbar = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSub, setActiveSub] = useState(null);
  const [navOpen, setNavOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const navigate = useNavigate();
  const megaRef = useRef(null);
  const closeTimer = useRef(null);

  // Fetch categories
  useEffect(() => {
    axios.get(`${API_URL}/api/categories`)
      .then((res) => {
        const data = res.data?.data || [];
        setCategories(data);
        if (data.length > 0) {
          setActiveCategory(data[0]);
          setActiveSub(data[0].subcategories?.[0] || null);
        }
      })
      .catch(() => setCategories([]));
  }, []);

  // Fetch brands
  useEffect(() => {
    axios.get(`${API_URL}/api/brands`)
      .then((res) => {
        const data = res.data?.data || res.data || [];
        setBrands(Array.isArray(data) ? data : []);
      })
      .catch(() => setBrands([]));
  }, []);

  const handleMegaMouseEnter = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const handleMegaMouseLeave = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  const handleCategoryHover = (cat) => {
    setActiveCategory(cat);
    setActiveSub(cat.subcategories?.[0] || null);
  };

  const handleSubHover = (sub) => {
    setActiveSub(sub);
  };

  return (
    <div className="bg-gradient-to-r from-[#0a5e43] via-[#0b6e4f] to-[#0a5e43] text-white shadow-md">
      <nav className="relative container mx-auto flex items-center justify-between py-2 px-4 md:px-6">

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center cursor-pointer" onClick={() => setNavOpen(!navOpen)}>
          {navOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={28} />}
          <span className="ml-2 font-bold uppercase text-sm">Menu</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">

          {/* All Products */}
          <button
            onClick={() => navigate("/products")}
            className="px-3 py-2 text-[13px] font-semibold uppercase tracking-wide hover:bg-white/10 rounded transition-colors"
          >
            All Products
          </button>

          {/* Brands simple dropdown */}
          <div className="relative group">
            <button className="px-3 py-2 text-[13px] font-semibold uppercase tracking-wide hover:bg-white/10 rounded transition-colors flex items-center gap-1">
              Brands <RiArrowRightSLine className="rotate-90 text-xs" />
            </button>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white text-slate-800 rounded-xl shadow-2xl z-50 w-52 py-2 border border-slate-100">
              {brands.slice(0, 8).map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => navigate(`/products?search=${encodeURIComponent(brand.name)}`)}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>

          {/* MEGA MENU TRIGGER */}
          <div
            className="relative"
            onMouseEnter={handleMegaMouseEnter}
            onMouseLeave={handleMegaMouseLeave}
            ref={megaRef}
          >
            <button className="px-3 py-2 text-[13px] font-semibold uppercase tracking-wide hover:bg-white/10 rounded transition-colors flex items-center gap-1">
              Categories <RiArrowRightSLine className="rotate-90 text-xs" />
            </button>

            {/* MEGA MENU PANEL */}
            {megaOpen && (
              <div className="absolute left-0 top-full z-50 bg-white text-slate-800 rounded-b-xl shadow-2xl border border-slate-100 flex"
                style={{ width: "580px" }}
                onMouseEnter={handleMegaMouseEnter}
                onMouseLeave={handleMegaMouseLeave}
              >
                {/* LEFT — Categories */}
                <div className="w-44 bg-slate-50 border-r border-slate-100 py-2 rounded-bl-xl">
                  <p className="px-4 py-1 text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
                    Categories
                  </p>
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      onMouseEnter={() => handleCategoryHover(cat)}
                      onClick={() => { navigate(`/category/${cat.id}`); setMegaOpen(false); }}
                      className={`flex items-center justify-between px-4 py-2.5 cursor-pointer text-[13px] transition-colors ${activeCategory?.id === cat.id
                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                        : "hover:bg-slate-100 text-slate-700"
                        }`}
                    >
                      <span>{cat.name}</span>
                      {cat.subcategories?.length > 0 && (
                        <RiArrowRightSLine className="text-slate-400 text-sm" />
                      )}
                    </div>
                  ))}
                </div>

                {/* MIDDLE — Subcategories */}
                <div className="w-44 border-r border-slate-100 py-2">
                  {activeCategory && (
                    <>
                      <p className="px-4 py-1 text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
                        {activeCategory.name}
                      </p>
                      {activeCategory.subcategories?.length > 0 ? (
                        activeCategory.subcategories.map((sub) => (
                          <div
                            key={sub.id}
                            onMouseEnter={() => handleSubHover(sub)}
                            onClick={() => { navigate(`/category/${activeCategory.id}?sub=${sub.id}`); setMegaOpen(false); }}
                            className={`flex items-center justify-between px-4 py-2.5 cursor-pointer text-[13px] transition-colors ${activeSub?.id === sub.id
                              ? "bg-emerald-50 text-emerald-700 font-semibold"
                              : "hover:bg-slate-100 text-slate-700"
                              }`}
                          >
                            <span>{sub.name}</span>
                            {sub.children?.length > 0 && (
                              <RiArrowRightSLine className="text-slate-400 text-sm" />
                            )}
                          </div>
                        ))
                      ) : (
                        <p className="px-4 py-2 text-xs text-slate-400 italic">No subcategories</p>
                      )}
                    </>
                  )}
                </div>

                {/* RIGHT — Sub-subcategories */}
                <div className="flex-1 py-2">
                  {activeSub && activeSub.children?.length > 0 && (
                    <>
                      <p className="px-4 py-1 text-[10px] font-bold text-emerald-700 uppercase tracking-widest">
                        {activeSub.name}
                      </p>
                      <div className="grid grid-cols-1 gap-0.5 px-2">
                        {activeSub.children.map((child) => (
                          <button
                            key={child.id}
                            onClick={() => { navigate(`/products?sub=${child.id}&name=${encodeURIComponent(child.name)}`); setMegaOpen(false); }}
                            className="text-left px-3 py-2 text-[12px] text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                            {child.name}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  {activeSub && (!activeSub.children || activeSub.children.length === 0) && (
                    <p className="px-4 py-4 text-xs text-slate-400 italic">No items</p>
                  )}
                  {/* View All */}
                  {activeCategory && (
                    <div className="px-4 mt-3 pt-3 border-t border-slate-100">
                      <button
                        onClick={() => { navigate(`/category/${activeCategory.id}`); setMegaOpen(false); }}
                        className="text-[12px] font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
                      >
                        View all {activeCategory.name} →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Individual category quick links */}
          {categories.slice(0, 6).map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/category/${cat.id}`)}
              className="px-3 py-2 text-[13px] font-semibold uppercase tracking-wide hover:bg-white/10 rounded transition-colors whitespace-nowrap"
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu */}
        {navOpen && (
          <div className="absolute top-full left-0 w-full bg-[#0b6e4f] z-50 shadow-xl rounded-b-2xl border-t border-emerald-400/30 max-h-[70vh] overflow-y-auto">
            <button onClick={() => { navigate("/products"); setNavOpen(false); }}
              className="w-full text-left px-5 py-3 text-sm font-semibold uppercase border-b border-emerald-500/30 hover:bg-white/10">
              All Products
            </button>
            {categories.map((cat) => (
              <div key={cat.id} className="border-b border-emerald-500/30">
                <button
                  onClick={() => { navigate(`/category/${cat.id}`); setNavOpen(false); }}
                  className="w-full text-left px-5 py-3 text-sm font-semibold uppercase hover:bg-white/10"
                >
                  {cat.name}
                </button>
                {cat.subcategories?.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => { navigate(`/category/${cat.id}?sub=${sub.id}`); setNavOpen(false); }}
                    className="w-full text-left px-8 py-2 text-xs text-emerald-200 hover:bg-white/10"
                  >
                    → {sub.name}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Delivery badge */}
        <div className="hidden md:flex items-center gap-2 text-xs font-bold uppercase text-emerald-200">
          <span>🚚</span> Free Delivery on orders over ₹3,000
        </div>
      </nav>
    </div>
  );
};

export default Thirdbar;