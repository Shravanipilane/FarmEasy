// ─────────────────────────────────────────────
//  data.js  —  All shared data for FarmEasy
// ─────────────────────────────────────────────

export const ALL_PRODUCTS = [
  { id:1,  name:"Hybrid Tomato Seeds",   category:"Seeds",       price:120,  originalPrice:150, unit:"50g pack",    emoji:"🍅", rating:4.5, reviews:128, badge:"Bestseller", desc:"High-yield hybrid variety, disease resistant." },
  { id:2,  name:"NPK Fertilizer",        category:"Fertilizers", price:340,  originalPrice:400, unit:"1 kg bag",    emoji:"🌿", rating:4.3, reviews:94,  badge:"Popular",    desc:"Balanced nutrition for all crops." },
  { id:3,  name:"Drip Irrigation Kit",   category:"Irrigation",  price:1299, originalPrice:1600,unit:"16 emitters", emoji:"💧", rating:4.7, reviews:212, badge:"Top Rated",  desc:"Save up to 60% water, easy DIY install." },
  { id:4,  name:"Neem Oil Pesticide",    category:"Pesticides",  price:180,  originalPrice:220, unit:"500 ml",      emoji:"🌱", rating:4.4, reviews:76,  badge:"Organic",    desc:"100% natural, safe for vegetables." },
  { id:5,  name:"Paddy Seeds (Basmati)", category:"Seeds",       price:95,   originalPrice:110, unit:"1 kg bag",    emoji:"🌾", rating:4.6, reviews:183, badge:"Seasonal",   desc:"Premium aromatic long-grain variety." },
  { id:6,  name:"Hand Weeder Tool",      category:"Tools",       price:245,  originalPrice:280, unit:"1 piece",     emoji:"🔧", rating:4.2, reviews:55,  badge:null,         desc:"Ergonomic handle, stainless steel blade." },
  { id:7,  name:"Vermicompost",          category:"Fertilizers", price:199,  originalPrice:240, unit:"2 kg bag",    emoji:"🪱", rating:4.8, reviews:301, badge:"Organic",    desc:"Rich in nutrients, improves soil health." },
  { id:8,  name:"Sprinkler Set",         category:"Irrigation",  price:560,  originalPrice:700, unit:"6 heads",     emoji:"💦", rating:4.1, reviews:42,  badge:null,         desc:"360° rotating, covers 30 sq ft each." },
  { id:9,  name:"Onion Seeds",           category:"Seeds",       price:75,   originalPrice:90,  unit:"25g pack",    emoji:"🧅", rating:4.3, reviews:67,  badge:null,         desc:"Fast germination, high density variety." },
  { id:10, name:"Garden Spade",          category:"Tools",       price:395,  originalPrice:450, unit:"1 piece",     emoji:"⛏️", rating:4.5, reviews:89,  badge:null,         desc:"Heavy-duty forged steel, 4ft handle." },
  { id:11, name:"Fungicide Spray",       category:"Pesticides",  price:210,  originalPrice:250, unit:"1 L bottle",  emoji:"🧪", rating:4.0, reviews:38,  badge:null,         desc:"Broad-spectrum, controls 15+ diseases." },
  { id:12, name:"Marigold Seeds",        category:"Seeds",       price:45,   originalPrice:55,  unit:"10g pack",    emoji:"🌼", rating:4.7, reviews:145, badge:"Popular",    desc:"Natural pest repellent & pollinator attractor." },
];

export const CATEGORIES = ["All", "Seeds", "Fertilizers", "Irrigation", "Pesticides", "Tools"];

export const ORDERS = [
  { id:"#FE-2071", date:"Mar 5, 2026",  status:"Processing", items:["Hybrid Tomato Seeds","Neem Oil Pesticide"], total:"₹300",   seller:"Agro Seeds Co." },
  { id:"#FE-2048", date:"Feb 28, 2026", status:"Delivered",  items:["Drip Irrigation Kit"],                      total:"₹1,299", seller:"KisanKit Store" },
  { id:"#FE-2031", date:"Feb 14, 2026", status:"Delivered",  items:["NPK Fertilizer","Vermicompost"],            total:"₹539",   seller:"GreenGrow Farms" },
  { id:"#FE-2019", date:"Jan 30, 2026", status:"Delivered",  items:["Paddy Seeds","Hand Weeder Tool"],           total:"₹340",   seller:"Punjab Agri Hub" },
  { id:"#FE-2008", date:"Jan 10, 2026", status:"Cancelled",  items:["Sprinkler Set"],                            total:"₹560",   seller:"WaterWise Tools" },
];

export const OFFERS = [
  { id:1, title:"Monsoon Seed Sale",    sub:"Up to 40% off on all seeds",          code:"SEED40",   bg:"#E8F5E9", accent:"#2E7D32", emoji:"🌱", expires:"Mar 31" },
  { id:2, title:"Irrigation Bonanza",  sub:"Buy 2 get 1 free on irrigation kits", code:"IRRI3FOR2",bg:"#E3F2FD", accent:"#1565C0", emoji:"💧", expires:"Apr 15" },
  { id:3, title:"Organic Special",     sub:"₹50 off on orders above ₹500",        code:"ORG50",    bg:"#FFF8E1", accent:"#E65100", emoji:"🌿", expires:"Mar 20" },
  { id:4, title:"New User Bonus",      sub:"Flat 10% off on your first order",    code:"FIRST10",  bg:"#FCE4EC", accent:"#880E4F", emoji:"🎁", expires:"No expiry" },
  { id:5, title:"Bulk Fertilizer Deal",sub:"15% off when you buy 5kg or more",    code:"BULK15",   bg:"#F3E5F5", accent:"#6A1B9A", emoji:"🪱", expires:"Apr 30" },
  { id:6, title:"Tool Kit Combo",      sub:"Save ₹200 on any 3 tools together",   code:"TOOLS200", bg:"#E0F7FA", accent:"#00695C", emoji:"🔧", expires:"Mar 25" },
];

export const USER = {
  firstName:"Priya", lastName:"Sharma",
  email:"priya.sharma@gmail.com", phone:"+91 98765 43210",
  bio:"Home Gardener & Organic Farming Enthusiast",
  gender:"Female", dob:"14 August, 1995",
  customerId:"FE-CUST-2048",
  country:"India", city:"Pune, Maharashtra", postalCode:"411045",
};

export const STATUS_STYLE = {
  Processing:  { bg:"#FFF8E1", color:"#F57F17" },
  Delivered:   { bg:"#E8F5E9", color:"#2E7D32" },
  Cancelled:   { bg:"#FFEBEE", color:"#C62828" },
  "In Transit":{ bg:"#E3F2FD", color:"#1565C0" },
};