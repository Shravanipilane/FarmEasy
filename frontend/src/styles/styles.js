// ─────────────────────────────────────────────
//  styles.js  —  All shared styles for FarmEasy
// ─────────────────────────────────────────────

export const s = {
  // Layout
  root:         { display:"flex", height:"100vh", background:"#F0F7F0", fontFamily:"'Lora', 'Georgia', serif", overflow:"hidden" },

  // Sidebar
  sidebar:      { background:"#fff", display:"flex", flexDirection:"column", borderRight:"1px solid #E8F0E8", transition:"width 0.25s ease", overflow:"hidden", flexShrink:0 },
  logo:         { display:"flex", alignItems:"center", gap:10, padding:"18px 14px 14px", borderBottom:"1px solid #F0F7F0" },
  logoIcon:     { width:36, height:36, background:"linear-gradient(135deg,#2E7D32,#66BB6A)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 },
  logoText:     { fontWeight:800, fontSize:18, color:"#1B5E20", whiteSpace:"nowrap", flex:1 },
  collapseBtn:  { background:"none", border:"none", cursor:"pointer", color:"#bbb", fontSize:11, padding:2 },
  nav:          { flex:1, padding:"12px 8px", display:"flex", flexDirection:"column", gap:2 },
  navItem:      { display:"flex", alignItems:"center", gap:12, padding:"11px 12px", borderRadius:10, cursor:"pointer", color:"#555", fontSize:14, fontWeight:500, whiteSpace:"nowrap", transition:"all 0.15s" },
  navActive:    { background:"#2E7D32", color:"#fff" },
  navIcon:      { fontSize:16, width:20, textAlign:"center", flexShrink:0 },
  navBadge:     { background:"#E53935", color:"#fff", borderRadius:20, padding:"1px 7px", fontSize:11, fontWeight:800 },
  sidebarBottom:{ padding:"8px 8px 16px", borderTop:"1px solid #F0F7F0", display:"flex", flexDirection:"column", gap:2 },

  // Topbar
  main:         { flex:1, display:"flex", flexDirection:"column", overflow:"hidden" },
  topbar:       { background:"#fff", borderBottom:"1px solid #E8F0E8", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 24px", gap:16 },
  searchBox:    { display:"flex", alignItems:"center", background:"#F7FAF7", border:"1px solid #E0EDE0", borderRadius:10, padding:"9px 14px", flex:1, maxWidth:440 },
  searchInput:  { border:"none", background:"transparent", outline:"none", fontSize:14, color:"#444", width:"100%", fontFamily:"inherit" },
  clearBtn:     { background:"none", border:"none", cursor:"pointer", color:"#aaa", fontSize:14 },
  topRight:     { display:"flex", alignItems:"center", gap:8 },
  userChip:     { display:"flex", alignItems:"center", gap:8, background:"#F7FAF7", border:"1px solid #E8F0E8", borderRadius:10, padding:"6px 12px", cursor:"pointer" },
  userAv:       { width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#2E7D32,#66BB6A)", color:"#fff", fontWeight:800, fontSize:11, display:"flex", alignItems:"center", justifyContent:"center" },
  userName:     { fontWeight:600, fontSize:14, color:"#222" },

  // Page wrapper
  pageWrap:     { flex:1, overflowY:"auto", padding:"24px 28px" },
  pageTitle:    { margin:"0 0 20px", fontSize:20, fontWeight:800, color:"#1B5E20" },
  sectionH2:    { margin:0, fontSize:16, fontWeight:800, color:"#1B5E20" },

  // Hero
  hero:         { borderRadius:20, overflow:"hidden", position:"relative", minHeight:200, display:"flex", alignItems:"center" },
  heroBg:       { position:"absolute", inset:0, background:"linear-gradient(135deg,#1B5E20 0%,#2E7D32 50%,#558B2F 100%)" },
  heroContent:  { position:"relative", zIndex:1, padding:"40px 36px", flex:1 },
  heroPill:     { background:"rgba(255,255,255,0.18)", color:"#C8E6C9", borderRadius:20, padding:"4px 14px", fontSize:12, fontWeight:700 },
  heroH1:       { margin:"12px 0 8px", fontSize:28, fontWeight:900, color:"#fff", lineHeight:1.2 },
  heroSub:      { margin:"0 0 20px", fontSize:14, color:"rgba(255,255,255,0.7)" },
  heroBtn:      { background:"#fff", color:"#1B5E20", border:"none", borderRadius:10, padding:"12px 24px", fontWeight:800, fontSize:14, cursor:"pointer", fontFamily:"inherit" },
  heroEmojis:   { position:"absolute", right:40, top:"50%", transform:"translateY(-50%)", fontSize:36, letterSpacing:8, opacity:0.25 },

  // Categories
  catGrid:      { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))", gap:12 },
  catCard:      { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"18px 8px", borderRadius:14, cursor:"pointer" },

  // Products
  prodGrid:     { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 },
  prodCard:     { background:"#fff", borderRadius:16, padding:16, position:"relative", border:"1px solid #E8F0E8", display:"flex", flexDirection:"column" },
  prodBadge:    { position:"absolute", top:10, left:10, background:"#2E7D32", color:"#fff", borderRadius:6, padding:"2px 8px", fontSize:11, fontWeight:700 },
  wishBtn:      { position:"absolute", top:10, right:10, background:"none", border:"none", cursor:"pointer", fontSize:18, padding:0 },
  prodEmoji:    { fontSize:44, textAlign:"center", margin:"20px 0 10px" },
  prodName:     { margin:0, fontWeight:700, fontSize:14, color:"#1a1a1a", lineHeight:1.3 },
  prodUnit:     { margin:"3px 0 0", fontSize:12, color:"#bbb" },
  prodRating:   { background:"#E8F5E9", color:"#2E7D32", borderRadius:6, padding:"2px 7px", fontSize:12, fontWeight:700 },
  prodPrice:    { fontWeight:800, fontSize:16, color:"#1B5E20" },
  prodOriginal: { fontSize:12, color:"#bbb", textDecoration:"line-through" },
  prodDiscount: { fontSize:11, color:"#E65100", fontWeight:700 },
  addCartBtn:   { background:"#2E7D32", color:"#fff", border:"none", borderRadius:9, padding:"10px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit", marginTop:"auto" },
  addedBtn:     { background:"#66BB6A" },

  // Offer banner
  offerBanner:  { background:"#E8F5E9", border:"1.5px solid #A5D6A7", borderRadius:16, padding:"18px 24px", display:"flex", alignItems:"center", gap:16, cursor:"pointer" },

  // Shop filters
  shopHeader:   { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:10 },
  catPills:     { display:"flex", gap:8, flexWrap:"wrap" },
  pill:         { padding:"7px 16px", borderRadius:20, border:"1.5px solid #E0EDE0", background:"#fff", cursor:"pointer", fontWeight:600, fontSize:13, color:"#555", fontFamily:"inherit" },
  pillActive:   { background:"#2E7D32", color:"#fff", border:"1.5px solid #2E7D32" },
  sortSelect:   { border:"1px solid #E0EDE0", borderRadius:8, padding:"8px 12px", fontSize:13, outline:"none", fontFamily:"inherit", background:"#fff", color:"#555" },

  // Cart
  cartLayout:   { display:"flex", gap:24, alignItems:"flex-start", flexWrap:"wrap" },
  cartItem:     { background:"#fff", borderRadius:14, padding:"16px 18px", display:"flex", alignItems:"center", gap:16, border:"1px solid #E8F0E8" },
  qtyRow:       { display:"flex", alignItems:"center", gap:8 },
  qtyBtn:       { width:30, height:30, borderRadius:8, border:"1px solid #E0EDE0", background:"#F7FAF7", cursor:"pointer", fontWeight:800, fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" },
  qtyVal:       { fontWeight:800, fontSize:15, minWidth:24, textAlign:"center" },
  removeBtn:    { background:"none", border:"none", color:"#E53935", cursor:"pointer", fontSize:12, fontWeight:700, marginTop:4, fontFamily:"inherit" },
  cartSummary:  { width:280, background:"#fff", borderRadius:16, padding:22, border:"1px solid #E8F0E8", flexShrink:0 },
  couponRow:    { display:"flex", gap:8, marginTop:14 },
  couponInput:  { flex:1, border:"1px solid #E0EDE0", borderRadius:8, padding:"8px 12px", fontSize:13, outline:"none", fontFamily:"inherit" },
  couponBtn:    { background:"#E8F5E9", color:"#2E7D32", border:"1px solid #A5D6A7", borderRadius:8, padding:"8px 12px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" },
  checkoutBtn:  { width:"100%", background:"#2E7D32", color:"#fff", border:"none", borderRadius:10, padding:"13px", cursor:"pointer", fontWeight:800, fontSize:14, fontFamily:"inherit", marginTop:14 },

  // Orders
  orderCard:    { background:"#fff", borderRadius:14, padding:"18px 20px", border:"1px solid #E8F0E8" },
  orderTop:     { display:"flex", justifyContent:"space-between", alignItems:"center" },
  orderId:      { fontWeight:800, fontSize:14, color:"#1B5E20" },
  orderDate:    { fontSize:13, color:"#aaa" },
  statusBadge:  { borderRadius:20, padding:"3px 12px", fontSize:12, fontWeight:700 },
  itemTag:      { background:"#F1F8E9", color:"#2E7D32", borderRadius:8, padding:"4px 10px", fontSize:13 },
  smallActionBtn:{ background:"none", border:"1px solid #A5D6A7", color:"#2E7D32", borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"inherit" },

  // Offers
  offersGrid:   { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 },
  offerCard:    { borderRadius:16, padding:20, display:"flex", gap:14, alignItems:"flex-start" },
  codeTag:      { border:"1.5px dashed", borderRadius:8, padding:"4px 10px", fontSize:13, fontWeight:800 },
  copyBtn:      { background:"transparent", borderRadius:8, padding:"4px 10px", cursor:"pointer", fontWeight:700, fontSize:12, fontFamily:"inherit" },

  // Settings layout
  settingsLayout: { display:"flex", gap:16, height:"100%", alignItems:"flex-start" },
  subNav:         { width:210, background:"#fff", borderRadius:14, border:"1px solid #E8F0E8", padding:"16px 10px", display:"flex", flexDirection:"column", gap:3, flexShrink:0 },
  subNavHead:     { padding:"0 8px 12px", borderBottom:"1px solid #F0F7F0", marginBottom:6 },
  subNavItem:     { display:"flex", alignItems:"center", padding:"10px 12px", borderRadius:10, cursor:"pointer", fontSize:14, color:"#555", fontWeight:500 },
  subNavActive:   { background:"#E8F5E9", color:"#2E7D32", fontWeight:700 },
  settingsPanel:  { flex:1, background:"#fff", borderRadius:14, border:"1px solid #E8F0E8", padding:"24px 28px", overflowY:"auto", maxHeight:"calc(100vh - 120px)" },

  // Form
  editBtn:      { background:"#2E7D32", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" },
  saveBtn:      { background:"#2E7D32", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" },
  cancelBtn:    { background:"#fff", color:"#666", border:"1px solid #ddd", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontWeight:600, fontSize:13, fontFamily:"inherit" },
  linkBtn:      { background:"none", border:"none", color:"#2E7D32", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" },
  addBtn:       { background:"#F1F8F1", border:"2px dashed #A5D6A7", borderRadius:12, padding:14, cursor:"pointer", fontSize:14, fontWeight:700, color:"#2E7D32", fontFamily:"inherit", width:"100%" },
  defTag:       { background:"#E8F5E9", color:"#2E7D32", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700 },
  infoCard:     { background:"#F9FCF9", border:"1px solid #E8F0E8", borderRadius:12, padding:"14px 16px" },
  infoCardDef:  { border:"1.5px solid #A5D6A7", background:"#FAFFF9" },
  prefTag:      { background:"#E8F5E9", color:"#2E7D32", borderRadius:20, padding:"7px 14px", fontSize:13, fontWeight:600, border:"1px solid #C8E6C9" },
  avatarRow:    { display:"flex", alignItems:"center", gap:16, marginBottom:20 },
  bigAv:        { width:68, height:68, borderRadius:"50%", background:"linear-gradient(135deg,#2E7D32,#81C784)", color:"#fff", fontWeight:900, fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:"0 4px 14px rgba(46,125,50,0.22)" },
  uploadBtn:    { marginTop:8, background:"none", border:"1.5px solid #A5D6A7", color:"#2E7D32", borderRadius:8, padding:"5px 12px", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"inherit" },
  fGrid:        { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px 20px" },
  smallBtn:     { background:"#F1F8F1", border:"1px solid #A5D6A7", color:"#2E7D32", borderRadius:8, padding:"7px 16px", cursor:"pointer", fontWeight:700, fontSize:13, fontFamily:"inherit" },
};