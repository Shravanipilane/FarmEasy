// ─────────────────────────────────────────────
//  SettingsPage.jsx  —  Profile & Settings Page
//  📁 src/components/profile/SettingsPage.jsx
// ─────────────────────────────────────────────
import { useState } from "react";
import { s } from "../../styles/styles";
import { USER } from "../../Data/data";
import { PanelHead, SecTitle, Divider, FField } from "../Common/SharedUI";

const font = "'Lora', Georgia, serif";

const SETTINGS_NAV = [
  { icon:"👤", label:"My Profile",       key:"profile" },
  { icon:"📍", label:"Delivery Address", key:"address" },
  { icon:"💳", label:"Payment Methods",  key:"payment" },
  { icon:"🔔", label:"Notifications",    key:"notifications" },
  { icon:"🔒", label:"Security",         key:"security" },
  { icon:"🌿", label:"Preferences",      key:"preferences" },
];

const ADDRESSES = [
  { id:1, label:"Home", address:"Flat 4B, Green Valley Apts, Baner Road", city:"Pune, MH 411045", def:true },
  { id:2, label:"Farm", address:"Survey No. 45, Khed Taluka, Near Chakan", city:"Pune, MH 410501", def:false },
];

const PAYMENTS = [
  { type:"UPI",    detail:"priya@oksbi",            icon:"📲", def:true },
  { type:"Card",   detail:"•••• •••• •••• 4231",    icon:"💳", def:false },
  { type:"Wallet", detail:"FarmEasy Wallet — ₹240", icon:"👛", def:false },
];

const DEFAULT_NOTIFS = [
  { key:"orders",   label:"Order Updates",     sub:"Shipping & delivery alerts",  on:true },
  { key:"offers",   label:"Offers & Deals",    sub:"Coupons & flash sales",       on:true },
  { key:"restock",  label:"Back in Stock",     sub:"Wishlist item alerts",        on:false },
  { key:"seasonal", label:"Seasonal Arrivals", sub:"New products each season",    on:true },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab]   = useState("profile");
  const [editMode, setEditMode]     = useState(false);
  const [form, setForm]             = useState(USER);
  const [saved, setSaved]           = useState(USER);
  const [notifs, setNotifs]         = useState(DEFAULT_NOTIFS);

  const handleSave   = () => { setSaved(form); setEditMode(false); };
  const handleCancel = () => { setForm(saved); setEditMode(false); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleNotif  = (key) =>
    setNotifs(prev => prev.map(n => n.key === key ? { ...n, on: !n.on } : n));

  return (
    <div style={{ display:"flex", gap:16, fontFamily: font, alignItems:"flex-start" }}>

      {/* ── Settings Sub Nav ── */}
      <div style={{
        width:220,
        background:"#fff",
        borderRadius:14,
        border:"1px solid #E8F0E8",
        padding:"18px 12px",
        display:"flex",
        flexDirection:"column",
        gap:3,
        flexShrink:0,
      }}>
        <div style={{ padding:"0 8px 12px", borderBottom:"1px solid #F0F7F0", marginBottom:6 }}>
          <p style={{ margin:0, fontWeight:800, fontSize:15, color:"#1B5E20", fontFamily: font }}>Settings</p>
          <p style={{ margin:"3px 0 0", fontSize:12, color:"#aaa", fontFamily: font }}>Manage your account.</p>
        </div>

        {SETTINGS_NAV.map(item => (
          <div
            key={item.key}
            style={{
              display:"flex",
              alignItems:"center",
              padding:"10px 12px",
              borderRadius:10,
              cursor:"pointer",
              fontSize:14,
              fontFamily: font,
              fontWeight: activeTab === item.key ? 700 : 500,
              color: activeTab === item.key ? "#2E7D32" : "#555",
              background: activeTab === item.key ? "#E8F5E9" : "transparent",
              transition:"all 0.15s",
            }}
            onClick={() => { setActiveTab(item.key); setEditMode(false); }}
          >
            <span style={{ marginRight:10 }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      {/* ── Settings Panel ── */}
      <div style={{
        flex:1,
        background:"#fff",
        borderRadius:14,
        border:"1px solid #E8F0E8",
        padding:"24px 28px",
        overflowY:"auto",
        maxHeight:"calc(100vh - 140px)",
      }}>

        {/* ── MY PROFILE ── */}
        {activeTab === "profile" && (
          <>
            <PanelHead title="Profile Information">
              {!editMode ? (
                <button style={{ ...s.editBtn, fontFamily: font }} onClick={() => setEditMode(true)}>
                  ✏ Edit
                </button>
              ) : (
                <div style={{ display:"flex", gap:8 }}>
                  <button style={{ ...s.saveBtn, fontFamily: font }} onClick={handleSave}>Save</button>
                  <button style={{ ...s.cancelBtn, fontFamily: font }} onClick={handleCancel}>Cancel</button>
                </div>
              )}
            </PanelHead>

            {/* Avatar */}
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
              <div style={{
                width:68, height:68, borderRadius:"50%",
                background:"linear-gradient(135deg,#2E7D32,#81C784)",
                color:"#fff", fontWeight:900, fontSize:20,
                display:"flex", alignItems:"center", justifyContent:"center",
                flexShrink:0, boxShadow:"0 4px 14px rgba(46,125,50,0.22)",
                fontFamily: font,
              }}>
                {saved.firstName[0]}{saved.lastName[0]}
              </div>
              <div>
                <p style={{ margin:0, fontWeight:800, fontSize:16, color:"#1a1a1a", fontFamily: font }}>
                  {saved.firstName} {saved.lastName}
                </p>
                <p style={{ margin:"3px 0 0", fontSize:13, color:"#888", fontFamily: font }}>
                  {saved.bio}
                </p>
                {editMode && (
                  <button style={{ ...s.uploadBtn, fontFamily: font }}>📷 Change Photo</button>
                )}
              </div>
            </div>

            <Divider />
            <SecTitle>Personal Details</SecTitle>
            <div style={s.fGrid}>
              <FField label="First Name"    val={form.firstName}  edit={editMode} onChange={v => set("firstName", v)} />
              <FField label="Last Name"     val={form.lastName}   edit={editMode} onChange={v => set("lastName", v)} />
              <FField label="Email"         val={form.email}      edit={editMode} onChange={v => set("email", v)} />
              <FField label="Phone"         val={form.phone}      edit={editMode} onChange={v => set("phone", v)} />
              <FField label="Bio"           val={form.bio}        edit={editMode} onChange={v => set("bio", v)} />
              <FField label="Gender"        val={form.gender}     edit={editMode} onChange={v => set("gender", v)} />
              <FField label="Date of Birth" val={form.dob}        edit={editMode} onChange={v => set("dob", v)} />
              <FField label="Customer ID"   val={form.customerId} edit={false}    onChange={() => {}} />
            </div>

            <Divider />
            <SecTitle>Address</SecTitle>
            <div style={s.fGrid}>
              <FField label="Country"     val={form.country}    edit={editMode} onChange={v => set("country", v)} />
              <FField label="City/State"  val={form.city}       edit={editMode} onChange={v => set("city", v)} />
              <FField label="Postal Code" val={form.postalCode} edit={editMode} onChange={v => set("postalCode", v)} />
            </div>
          </>
        )}

        {/* ── DELIVERY ADDRESS ── */}
        {activeTab === "address" && (
          <>
            <PanelHead title="Delivery Addresses" />
            {ADDRESSES.map(a => (
              <div
                key={a.id}
                style={{
                  background: a.def ? "#FAFFF9" : "#F9FCF9",
                  border: a.def ? "1.5px solid #A5D6A7" : "1px solid #E8F0E8",
                  borderRadius:12, padding:"14px 16px", marginBottom:12,
                }}
              >
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span>{a.label === "Home" ? "🏠" : "🌾"}</span>
                    <span style={{ fontWeight:800, color:"#1B5E20", fontFamily: font }}>{a.label}</span>
                    {a.def && (
                      <span style={{ background:"#E8F5E9", color:"#2E7D32", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700, fontFamily: font }}>
                        Default
                      </span>
                    )}
                  </div>
                  <button style={{ ...s.linkBtn, fontFamily: font }}>Edit</button>
                </div>
                <p style={{ margin:0, fontSize:14, color:"#444", fontFamily: font }}>{a.address}</p>
                <p style={{ margin:"3px 0 0", fontSize:13, color:"#999", fontFamily: font }}>{a.city}</p>
              </div>
            ))}
            <button style={{ ...s.addBtn, fontFamily: font }}>＋ Add New Address</button>
          </>
        )}

        {/* ── PAYMENT METHODS ── */}
        {activeTab === "payment" && (
          <>
            <PanelHead title="Payment Methods" />
            {PAYMENTS.map((p, i) => (
              <div
                key={i}
                style={{
                  background: p.def ? "#FAFFF9" : "#F9FCF9",
                  border: p.def ? "1.5px solid #A5D6A7" : "1px solid #E8F0E8",
                  borderRadius:12, padding:"14px 16px", marginBottom:12,
                }}
              >
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontSize:24 }}>{p.icon}</span>
                    <div>
                      <p style={{ margin:0, fontWeight:700, fontSize:14, color:"#222", fontFamily: font }}>{p.type}</p>
                      <p style={{ margin:0, fontSize:13, color:"#888", fontFamily: font }}>{p.detail}</p>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    {p.def && (
                      <span style={{ background:"#E8F5E9", color:"#2E7D32", borderRadius:20, padding:"2px 10px", fontSize:11, fontWeight:700, fontFamily: font }}>
                        Default
                      </span>
                    )}
                    <button style={{ ...s.linkBtn, fontFamily: font }}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
            <button style={{ ...s.addBtn, fontFamily: font }}>＋ Add Payment Method</button>
          </>
        )}

        {/* ── NOTIFICATIONS ── */}
        {activeTab === "notifications" && (
          <>
            <PanelHead title="Notification Preferences" />
            {notifs.map(n => (
              <div
                key={n.key}
                style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:"1px solid #F0F7F0" }}
              >
                <div>
                  <p style={{ margin:0, fontWeight:700, fontSize:14, color:"#1B5E20", fontFamily: font }}>{n.label}</p>
                  <p style={{ margin:"2px 0 0", fontSize:12, color:"#aaa", fontFamily: font }}>{n.sub}</p>
                </div>
                <div
                  style={{ width:44, height:24, borderRadius:12, background: n.on ? "#2E7D32" : "#ddd", position:"relative", cursor:"pointer", transition:"background 0.2s", flexShrink:0 }}
                  onClick={() => toggleNotif(n.key)}
                >
                  <div style={{ position:"absolute", top:3, width:18, height:18, borderRadius:"50%", background:"#fff", boxShadow:"0 1px 4px rgba(0,0,0,0.2)", transition:"transform 0.2s", transform: n.on ? "translateX(20px)" : "translateX(2px)" }} />
                </div>
              </div>
            ))}
          </>
        )}

        {/* ── SECURITY ── */}
        {activeTab === "security" && (
          <>
            <PanelHead title="Security" />
            {[
              { icon:"🔑", label:"Change Password",           sub:"Last changed 3 months ago",        danger:false },
              { icon:"📱", label:"Two-Factor Authentication", sub:"Add an extra layer of security",    danger:false },
              { icon:"📋", label:"Active Sessions",           sub:"Manage logged-in devices",          danger:false },
              { icon:"🗑️", label:"Delete Account",            sub:"Permanently remove your data",      danger:true  },
            ].map((item, i) => (
              <div
                key={i}
                style={{ background:"#F9FCF9", border:"1px solid #E8F0E8", borderRadius:12, padding:"14px 16px", marginBottom:10, cursor:"pointer" }}
              >
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <span style={{ fontSize:22 }}>{item.icon}</span>
                    <div>
                      <p style={{ margin:0, fontWeight:700, fontSize:14, color: item.danger ? "#C62828" : "#222", fontFamily: font }}>{item.label}</p>
                      <p style={{ margin:0, fontSize:12, color:"#aaa", fontFamily: font }}>{item.sub}</p>
                    </div>
                  </div>
                  <span style={{ color:"#bbb", fontSize:18 }}>›</span>
                </div>
              </div>
            ))}
          </>
        )}

        {/* ── PREFERENCES ── */}
        {activeTab === "preferences" && (
          <>
            <PanelHead title="Shopping Preferences" />
            <SecTitle>Favourite Categories</SecTitle>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginBottom:16 }}>
              {["🌱 Seeds","🌿 Fertilizers","💧 Irrigation","🔧 Tools","🐛 Pesticides","🌾 Organic","🪴 Gardening","🚜 Machinery"].map(tag => (
                <span
                  key={tag}
                  style={{ background:"#E8F5E9", color:"#2E7D32", borderRadius:20, padding:"7px 14px", fontSize:13, fontWeight:600, border:"1px solid #C8E6C9", fontFamily: font }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <Divider />
            <SecTitle>Language & Region</SecTitle>
            <div style={s.fGrid}>
              <FField label="Language" val="English" edit={false} onChange={() => {}} />
              <FField label="Currency" val="INR (₹)" edit={false} onChange={() => {}} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}