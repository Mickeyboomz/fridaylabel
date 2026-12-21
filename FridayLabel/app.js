// ============================================================================
// Friday Label — Main Application Script
// Real Ordering + Cloud Sheets Sync + 5-Step Journey + 8-Topic Studio + AI Bot
// ============================================================================

const DEFAULT_WEBHOOK_URL = "";
// Optional: Put your real Google Cloud OAuth 2.0 Client ID when hosting on https:// or http://localhost
const GOOGLE_CLIENT_ID = "";

const THAI_MONTHS = [
  "",
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม"
];

const products = [
  {
    id: 1,
    name: "Everyday Graphic Tee & Denim Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดเซต 2 ชิ้น",
    label: "เด็กผู้ชาย · Boys",
    fabric: "Combed Cotton 100% + Soft Stretch Denim",
    desc: "ชุดเซตเสื้อยืดปักโลโก้ Friday Label คู่กางเกงยีนส์เดนิมยืดหยุ่น ผ้านุ่มระบายอากาศดีเยี่ยม คล่องตัวทั้งวัน",
    price: 1890,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-boy-tee.jpg",
    stockNote: "ชุดเซต · สยามพารากอน"
  },
  {
    id: 2,
    name: "Breezy Linen-Blend Shirt & Shorts Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดเซต 2 ชิ้น",
    label: "เด็กผู้ชาย · Boys",
    fabric: "Airy Linen-Cotton Blend",
    desc: "ชุดเซตเชิ้ตสีฟ้าพาสเทลอ่อนปักโลโก้ร้าน คู่กางเกงขาสั้นสีครีม ทอโปร่งสบาย ไม่อับชื้น",
    price: 1790,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-boy-linen.jpg",
    stockNote: "ชุดเซต · ยอดนิยม"
  },
  {
    id: 3,
    name: "Cloud-Soft Pastel Hoodie Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดเซต 2 ชิ้น",
    label: "เด็กผู้ชาย · Boys",
    fabric: "Organic Cotton Modal",
    desc: "ชุดเซตฮู้ดดี้และกางเกงขายาวสีฟ้าพาสเทลอ่อนติดโลโก้แบรนด์ สัมผัสเนียนนุ่มอ่อนโยนต่อผิว",
    price: 2190,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-boy-hoodie.jpg",
    stockNote: "ชุดเซต · New Arrival"
  },
  {
    id: 4,
    name: "Ruffle Tier White Dress",
    category: "girls",
    kind: "single",
    kindLabel: "ตัวเดียว",
    label: "เด็กผู้หญิง · Girls",
    fabric: "Double-Gauze Soft Cotton",
    desc: "เดรสขาวแขนระบายตัวเดียวปักโลโก้ Friday Label เนื้อผ้านุ่มเบา ระบายอากาศดีเยี่ยม ไม่ระคายเคืองผิวเด็ก",
    price: 1390,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-girl-dress.jpg",
    stockNote: "ตัวเดียว · Best Seller"
  },
  {
    id: 5,
    name: "Pastel Breeze Ribbed Top & Skirt Set",
    category: "girls",
    kind: "set",
    kindLabel: "ชุดเซต 2 ชิ้น",
    label: "เด็กผู้หญิง · Girls",
    fabric: "Breathable Ribbed Knit & Cotton Twill",
    desc: "ชุดเซตเสื้อสีชมพูพาสเทลปักเย็บโลโก้ร้านเนียนไปกับเนื้อผ้า คู่กระโปรงพลีตสีฟ้าพาสเทล คล่องตัวทุกการเคลื่อนไหว",
    price: 1690,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-girl-ribbed.jpg",
    stockNote: "ชุดเซต · Pastel Signature"
  },
  {
    id: 6,
    name: "Blossom Cardigan & Floral Dress Set",
    category: "girls",
    kind: "set",
    kindLabel: "ชุดเซต 2 ชิ้น",
    label: "เด็กผู้หญิง · Girls",
    fabric: "Fine Knit Cotton + Muslin Dress",
    desc: "ชุดเซตคาร์ดิแกนถักสีชมพูพาสเทลปักเย็บโลโก้ Friday Label คู่เดรสลายดอกละมุน สัมผัสอ่อนโยน",
    price: 2390,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-girl-cardigan.jpg",
    stockNote: "ชุดเซต · ส่งฟรีทันที"
  },
  {
    id: 7,
    name: "Sky Linen Short-Sleeve Shirt",
    category: "boys",
    kind: "single",
    kindLabel: "ตัวเดียว",
    label: "เด็กผู้ชาย · Boys",
    fabric: "Airy Linen-Cotton Blend",
    desc: "เสื้อเชิ้ตแขนสั้นตัวเดียวสีฟ้าพาสเทลอ่อนติดโลโก้ร้าน ใส่สบาย ระบายอากาศเป็นเลิศ",
    price: 1190,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-boy-shirt-single.jpg",
    stockNote: "ตัวเดียว · พร้อมส่ง"
  },
  {
    id: 8,
    name: "Pastel Breeze Ribbed Top",
    category: "girls",
    kind: "single",
    kindLabel: "ตัวเดียว",
    label: "เด็กผู้หญิง · Girls",
    fabric: "Breathable Ribbed Knit Cotton",
    desc: "เสื้อยืดผ้าร่องสีชมพูพาสเทลตัวเดียวปักเย็บโลโก้ร้านเข้ากับเนื้อผ้า นุ่มละมุนไม่อับชื้น",
    price: 1090,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-girl-top-single.jpg",
    stockNote: "ตัวเดียว · พร้อมส่ง"
  },
  // --- LUXURY WEDDING COLLECTION (BOYS 3 + GIRLS 3) ---
  {
    id: 9,
    name: "Royal Ivory Silk-Linen Wedding Suit Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดงานแต่งชาย · Couture",
    isWedding: true,
    label: "เด็กผู้ชาย · Boys",
    fabric: "Italian Silk-Linen + Pearl Buttons",
    desc: "ชุดสูทงานแต่งเด็กชายกระดุมคู่สีขาวงาช้าง พร้อมเชิ้ตจีบหน้า หูกระต่ายผ้าซาตินแชมเปญ กางเกงสแล็คคัตติ้งเนี๊ยบ ปักตรา FL Friday Label สีทอง",
    price: 2490,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-boy-wedding1.jpg",
    stockNote: "งานแต่ง · Flagship"
  },
  {
    id: 10,
    name: "Sky Champagne Tailored Blazer & Trousers Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดงานแต่งชาย · Couture",
    isWedding: true,
    label: "เด็กผู้ชาย · Boys",
    fabric: "Fine Wool-Blend + Silk Lapel Trim",
    desc: "ชุดเบลเซอร์สีฟ้าพาสเทลขลิบปกซาตินคู่เชิ้ตขาวปักตรา FL หูกระต่ายกรมท่าและกางเกงสแล็คทรงหรู ใส่ออกงานแต่งดูแพงเหนือระดับ",
    price: 2350,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-boy-wedding2.jpg",
    stockNote: "งานแต่ง · Prestige"
  },
  {
    id: 11,
    name: "Little Prince Pearl-Grey Vest & Trousers Set",
    category: "boys",
    kind: "set",
    kindLabel: "ชุดงานแต่งชาย · Couture",
    isWedding: true,
    label: "เด็กผู้ชาย · Boys",
    fabric: "Fine Silk-Wool Vest + French-Cuff Cotton",
    desc: "ชุดเสื้อกั๊กสีเทาไข่มุกกระดุมมุกแท้ปักโลโก้ FL ทับเชิ้ตแขนยาวพร้อมเนกไทไหมและกางเกงสแล็คเทาเข้ม หรูหราคล่องตัว",
    price: 2180,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-boy-wedding3.jpg",
    stockNote: "งานแต่ง · Limited"
  },
  {
    id: 12,
    name: "Ivory Silk-Satin & Blush Tulle Wedding Dress",
    category: "girls",
    kind: "single",
    kindLabel: "ชุดงานแต่งหญิง · Couture",
    isWedding: true,
    label: "เด็กผู้หญิง · Girls",
    fabric: "Duchess Silk Satin + Soft Misty Tulle",
    desc: "เดรสงานแต่งเด็กหญิงท่อนบนผ้าซาตินไข่มุกแขนระบายปักโลโก้ FL พร้อมโบว์เอวซาตินและกระโปรงทูลเล่ฟูละมุนดุจเจ้าหญิง",
    price: 2480,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-girl-wedding1.jpg",
    stockNote: "งานแต่ง · Couture"
  },
  {
    id: 13,
    name: "Rose Silk-Organza Layered Skirt & Blouse Set",
    category: "girls",
    kind: "set",
    kindLabel: "ชุดงานแต่งหญิง · Couture",
    isWedding: true,
    label: "เด็กผู้หญิง · Girls",
    fabric: "Sheer Silk Organza + Pearl Collar",
    desc: "ชุดเซตเสื้อแขนตุ๊กตาผ้าไหมออร์แกนซ่ากระดุมมุกปัก FL คู่กระโปรงพลีตซ้อนชั้นสีชมพูระเรื่อ พลิ้วไหวหรูหราสง่างาม",
    price: 2290,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-girl-wedding2.jpg",
    stockNote: "งานแต่ง · Elegance"
  },
  {
    id: 14,
    name: "Atelier Ivory Tweed Jacket & Chiffon Skirt Set",
    category: "girls",
    kind: "set",
    kindLabel: "ชุดงานแต่งหญิง · Couture",
    isWedding: true,
    label: "เด็กผู้หญิง · Girls",
    fabric: "French Bouclé Tweed + Champagne Chiffon",
    desc: "ชุดเซตแจ็กเก็ตผ้าทวีดถักดิ้นทองกระดุมมุกติดเข็มกลัดตรา FL คู่กระโปรงพลีตชีฟองแชมเปญ หรูหราระดับแฟชั่นชั้นนำ",
    price: 2420,
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    image: "./assets/prod-lux-girl-wedding3.jpg",
    stockNote: "งานแต่ง · Atelier"
  },
  // --- LUXURY SOCKS (BOYS 1, GIRLS 1), BLACK SUNGLASSES (1), LUXURY CAP (1) ---
  {
    id: 15,
    name: "Boys' Heritage Combed-Cotton Dress Socks",
    category: "boys",
    kind: "accessory",
    kindLabel: "ถุงเท้าเด็กชาย · Luxury",
    label: "เด็กผู้ชาย · Boys",
    fabric: "Fine Combed Cotton + Silver Knit",
    desc: "ถุงเท้าเด็กชายเนื้อผ้าคอตตอนหวีละเอียดสีขาวงาช้างขลิบฟ้า-เงิน ทอตราโลโก้ FL พร้อมช่อมะกอก สวมใส่คู่ชุดสูทหรือลำลองได้ลงตัว",
    price: 300,
    sizes: ["S (2-4Y)", "M (5-7Y)", "L (8-11Y)"],
    image: "./assets/prod-lux-boy-socks.jpg",
    stockNote: "ถุงเท้า · ฿300"
  },
  {
    id: 16,
    name: "Girls' Pearl-Trim Silk-Cotton Dress Socks",
    category: "girls",
    kind: "accessory",
    kindLabel: "ถุงเท้าเด็กหญิง · Luxury",
    label: "เด็กผู้หญิง · Girls",
    fabric: "Mercerized Cotton-Silk + Satin Bow",
    desc: "ถุงเท้าเด็กหญิงหรูหราสีขาวมุกแต่งขอบหยักชมพูพาสเทล โบว์ซาตินเล็ก และงานปักโลโก้ FL สี Rose Gold นุ่มละมุนผิว",
    price: 300,
    sizes: ["S (2-4Y)", "M (5-7Y)", "L (8-11Y)"],
    image: "./assets/prod-lux-girl-socks.jpg",
    stockNote: "ถุงเท้า · ฿300"
  },
  {
    id: 17,
    name: "Friday Label Noir Couture Kids Sunglasses (UV400)",
    category: "unisex",
    kind: "accessory",
    kindLabel: "แว่นตาสีดำ · Luxury",
    label: "Unisex · ชาย/หญิง",
    fabric: "Sculpted Jet-Black Acetate + Champagne Gold",
    desc: "แว่นกันแดดเด็กกรอบสีดำเงาหรูอะไหล่ทองแชมเปญ สลักโลโก้ FL Friday Label ที่ขาแว่น ป้องกัน UV400 พร้อมกล่องหนังสีงาช้างปั๊มตราแบรนด์",
    price: 750,
    sizes: ["Free Size (3-11Y)"],
    image: "./assets/prod-lux-black-glasses.jpg",
    stockNote: "แว่นดำ · ฿750"
  },
  {
    id: 18,
    name: "Friday Label Heritage Embroidered Couture Cap",
    category: "unisex",
    kind: "accessory",
    kindLabel: "หมวกแก๊ป · Luxury",
    label: "Unisex · ชาย/หญิง",
    fabric: "Premium Cotton Twill + 3D Gold Crest",
    desc: "หมวกแก๊ปเด็กผ้าทอทวิลล์พรีเมียมสีขาวงาช้างขลิบดำ ปักโลโก้มงกุฎ FL สีทองและอักษร Friday Label นูน 3 มิติสุดหรู",
    price: 890,
    sizes: ["S/M (2-6Y)", "L (7-11Y)"],
    image: "./assets/prod-lux-cap.jpg",
    stockNote: "หมวกแก๊ป · ฿890"
  }
];

const sizeGuideRows = [
  { size: "2-3Y", age: "2 – 3 ปี", height: "90 – 100 ซม.", chest: "22 นิ้ว", weight: "11 – 14 กก." },
  { size: "4-5Y", age: "4 – 5 ปี", height: "101 – 115 ซม.", chest: "24 นิ้ว", weight: "15 – 19 กก." },
  { size: "6-7Y", age: "6 – 7 ปี", height: "116 – 125 ซม.", chest: "26 นิ้ว", weight: "20 – 24 กก." },
  { size: "8-9Y", age: "8 – 9 ปี", height: "126 – 135 ซม.", chest: "28 นิ้ว", weight: "25 – 30 กก." },
  { size: "10-11Y", age: "10 – 11 ปี", height: "136 – 145 ซม.", chest: "30 นิ้ว", weight: "31 – 38 กก." }
];

const promoCodes = {
  FRIDAY10: { type: "percent", value: 10, desc: "ส่วนลด 10% สำหรับคอลเลกชัน Friday Label" },
  PARAGON: { type: "freeship", value: 0, desc: "ส่งฟรีทุกออเดอร์ทันที" }
};

// ============================================================================
// STATE MANAGEMENT & VISITOR ANALYTICS
// ============================================================================
let cart = JSON.parse(localStorage.getItem("friday_label_cart") || "[]");
let selectedSizes = {};
products.forEach((p) => { selectedSizes[p.id] = p.sizes[1] || p.sizes[0]; }); // default fit size

let activeFilter = "all";
let searchQuery = "";
let activePromoCode = "";
let pendingSlipDataUrl = "";
let pendingSlipFileName = "";

// ============================================================================
// GOOGLE ACCOUNT AUTHENTICATION (WORKS OFFLINE/FILE:// & OPTIONAL GIS OAUTH)
// ============================================================================
function getGoogleUser() {
  try {
    const raw = localStorage.getItem("friday_label_google_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setGoogleUser(user) {
  localStorage.setItem("friday_label_google_user", JSON.stringify(user));
  localStorage.setItem("friday_label_google_dismissed", "1");
  syncGoogleAuthUI();
}

function logoutGoogleUser() {
  localStorage.removeItem("friday_label_google_user");
  syncGoogleAuthUI();
  showToast("ออกจากระบบบัญชี Google แล้ว");
}

function openGoogleLoginModal() {
  const modal = document.getElementById("google-login-modal");
  if (!modal) return;
  modal.classList.add("open");
}

function closeGoogleLoginModal() {
  const modal = document.getElementById("google-login-modal");
  if (!modal) return;
  modal.classList.remove("open");
  localStorage.setItem("friday_label_google_dismissed", "1");
}

function syncGoogleAuthUI() {
  const user = getGoogleUser();
  const navArea = document.getElementById("google-nav-area");
  const checkoutGate = document.getElementById("checkout-login-gate");
  const checkoutGrid = document.getElementById("checkout-authenticated-grid");
  const checkoutBanner = document.getElementById("checkout-user-banner");

  if (navArea) {
    if (user) {
      const initial = (user.name || user.email || "G").trim().charAt(0).toUpperCase();
      const avatarHtml = user.picture
        ? `<img src="${user.picture}" alt="${user.name}" />`
        : initial;
      navArea.innerHTML = `
        <div class="user-pill" title="${user.email}">
          <span class="user-avatar">${avatarHtml}</span>
          <span class="user-name">${user.name}</span>
          <button type="button" class="btn-logout-mini" id="google-logout-nav-btn">ออก</button>
        </div>
      `;
      document.getElementById("google-logout-nav-btn")?.addEventListener("click", logoutGoogleUser);
    } else {
      navArea.innerHTML = `
        <button type="button" class="btn-google-nav" id="google-signin-nav-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.41-.19-2.08H12z"/><path fill="#34A853" d="M12 21.8c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64C4.57 19.51 8.01 21.8 12 21.8z"/><path fill="#4A90E2" d="M6.3 13.54A5.87 5.87 0 0 1 6 11.7c0-.64.11-1.26.3-1.84V7.22H2.89A9.77 9.77 0 0 0 1.85 11.7c0 1.58.38 3.08 1.04 4.48l3.41-2.64z"/><path fill="#FBBC05" d="M12 5.66c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 2.61 14.75 1.6 12 1.6 8.01 1.6 4.57 3.89 2.89 7.22l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2z"/></svg>
          <span>เข้าสู่ระบบ Google</span>
        </button>
      `;
      document.getElementById("google-signin-nav-btn")?.addEventListener("click", openGoogleLoginModal);
    }
  }

  if (checkoutGate && checkoutGrid && checkoutBanner) {
    if (user) {
      checkoutGate.style.display = "none";
      checkoutGrid.style.display = "grid";
      checkoutBanner.style.display = "flex";
      const initial = (user.name || user.email || "G").trim().charAt(0).toUpperCase();
      const avatarHtml = user.picture ? `<img src="${user.picture}" alt="${user.name}" />` : initial;
      checkoutBanner.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <span class="user-avatar" style="width: 34px; height: 34px;">${avatarHtml}</span>
          <div>
            <strong style="display: block; font-size: 0.92rem; color: var(--ink-strong);">เข้าสู่ระบบ Google แล้ว: ${user.name}</strong>
            <span style="font-size: 0.8rem; color: var(--muted);">${user.email} · พร้อมสั่งซื้อสินค้าและแนบสลิป</span>
          </div>
        </div>
        <button type="button" class="btn-outline-sm" id="checkout-switch-account-btn">สลับบัญชี / ออกจากระบบ</button>
      `;
      document.getElementById("checkout-switch-account-btn")?.addEventListener("click", logoutGoogleUser);

      const custNameEl = document.getElementById("customer-name");
      if (custNameEl && !custNameEl.value.trim()) {
        custNameEl.value = user.name || "";
      }
    } else {
      checkoutGate.style.display = "block";
      checkoutGrid.style.display = "none";
      checkoutBanner.style.display = "none";
    }
  }
}

function trackWebsiteVisit() {
  try {
    if (!sessionStorage.getItem("friday_label_visited")) {
      const v = Number(localStorage.getItem("friday_label_visitors") || "0") + 1;
      localStorage.setItem("friday_label_visitors", String(v));
      sessionStorage.setItem("friday_label_visited", "1");
    }
    const pv = Number(localStorage.getItem("friday_label_pageviews") || "0") + 1;
    localStorage.setItem("friday_label_pageviews", String(pv));
  } catch {}
}

function getVisitorMetrics() {
  return {
    visitors: Number(localStorage.getItem("friday_label_visitors") || "1"),
    pageviews: Number(localStorage.getItem("friday_label_pageviews") || "1")
  };
}

function isAdminAuthenticated() {
  return sessionStorage.getItem("friday_label_admin_auth") === "true";
}

const formatBaht = (num) => `฿${Number(num || 0).toLocaleString("th-TH")}`;

function getWebhookUrl() {
  return localStorage.getItem("friday_label_webhook_url") || DEFAULT_WEBHOOK_URL;
}

function getStoredOrders() {
  try {
    return JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("friday_label_cart", JSON.stringify(cart));
}

function showToast(msg) {
  const box = document.getElementById("toast-box");
  box.textContent = msg;
  box.classList.add("show");
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.remove("show"), 2600);
}

// ============================================================================
// MULTI-PAGE ROUTER (SEPARATE PAGES FOR NAVBAR & PORTAL CARDS)
// ============================================================================
const validPages = ["home", "checkout", "dashboard"];

function navigateTo(pageId, scrollTarget = null, updateHash = true) {
  const targetPage = validPages.includes(pageId) ? pageId : "home";
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.toggle("active", view.dataset.page === targetPage);
  });
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navPage === targetPage);
  });

  if (targetPage === "dashboard") {
    syncAdminGateUI();
  }
  if (targetPage === "checkout") {
    syncGoogleAuthUI();
  }

  if (updateHash && window.location.hash !== `#${targetPage}`) {
    history.pushState(null, "", `#${targetPage}`);
  }

  if (scrollTarget) {
    setTimeout(() => {
      document.querySelector(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

document.addEventListener("click", (e) => {
  const navLink = e.target.closest("[data-nav-page]");
  if (navLink) {
    e.preventDefault();
    navigateTo(navLink.dataset.navPage);
    return;
  }
  const gotoBtn = e.target.closest("[data-goto-page]");
  if (gotoBtn) {
    e.preventDefault();
    navigateTo(gotoBtn.dataset.gotoPage);
  }
});

window.addEventListener("hashchange", () => {
  const hashPage = window.location.hash.replace("#", "").trim();
  if (validPages.includes(hashPage)) {
    navigateTo(hashPage, null, false);
  } else if (hashPage === "store") {
    navigateTo("home", "#store", false);
  } else if (hashPage === "location") {
    navigateTo("checkout", "#location", false);
  } else if (hashPage === "live-dashboard") {
    navigateTo("dashboard", null, false);
  }
});

document.getElementById("hero-shop-btn")?.addEventListener("click", () => {
  document.getElementById("store")?.scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("click", (e) => {
  const lbBtn = e.target.closest("[data-lookbook-pid]");
  if (lbBtn) {
    addToCart(Number(lbBtn.dataset.lookbookPid), lbBtn.dataset.lookbookSize || "4-5Y");
  }
});

// ============================================================================
// 2. STOREFRONT PRODUCTS & CART
// ============================================================================
let sortMode = "featured";

function renderProducts() {
  const listEl = document.getElementById("product-list");
  const filtered = products
    .filter((p) => {
      const matchCat =
        activeFilter === "all" ||
        (activeFilter === "wedding" && Boolean(p.isWedding)) ||
        p.category === activeFilter ||
        p.kind === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQ = !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.kindLabel.toLowerCase().includes(q) ||
        p.label.toLowerCase().includes(q);
      return matchCat && matchQ;
    })
    .slice();

  if (sortMode === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-desc") filtered.sort((a, b) => b.price - a.price);

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="glass-card panel" style="grid-column: 1 / -1; text-align: center;">ไม่พบสินค้าที่ค้นหา ลองคำอื่นหรือเลือกดูทั้งหมดได้เลยครับ</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const currentSize = selectedSizes[item.id] || item.sizes[0];
      return `
        <article class="glass-card product-card">
          <div>
            <div class="product-media">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <div class="product-badge-row">
                <span class="cat-tag ${item.category}">${item.category === "boys" ? "Boys" : item.category === "girls" ? "Girls" : "Unisex"}</span>
                <span class="stock-tag">${item.stockNote}</span>
              </div>
            </div>
            <div class="product-body" style="margin-top: 10px;">
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
              <div style="font-size: 0.74rem; color: var(--blue-deep); font-weight: 700; margin-bottom: 8px;">
                🧵 ${item.fabric}
              </div>
              <div class="size-picker" role="group" aria-label="เลือกไซซ์">
                ${item.sizes
                  .map(
                    (sz) =>
                      `<button type="button" class="size-chip ${sz === currentSize ? "selected" : ""}" data-pid="${item.id}" data-size="${sz}">${sz}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="product-footer">
            <div class="price-block">
              <strong>${formatBaht(item.price)}</strong>
              <span>ไซซ์ ${currentSize}</span>
            </div>
            <div class="product-btn-group">
              <button type="button" class="btn-outline-sm" style="padding: 7px 11px; font-size: 0.78rem;" data-quickview="${item.id}">ดูเพิ่ม</button>
              <button type="button" class="btn-sm" style="padding: 8px 12px; font-size: 0.8rem;" data-addcart="${item.id}">+ ตะกร้า</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

document.getElementById("store-sort")?.addEventListener("change", (e) => {
  sortMode = e.target.value;
  renderProducts();
});

document.getElementById("product-list").addEventListener("click", (e) => {
  const sizeBtn = e.target.closest("[data-size]");
  if (sizeBtn) {
    const pid = Number(sizeBtn.dataset.pid);
    selectedSizes[pid] = sizeBtn.dataset.size;
    renderProducts();
    return;
  }

  const addBtn = e.target.closest("[data-addcart]");
  if (addBtn) {
    const pid = Number(addBtn.dataset.addcart);
    addToCart(pid, selectedSizes[pid] || "4-5Y");
    return;
  }

  const qvBtn = e.target.closest("[data-quickview]");
  if (qvBtn) {
    openProductModal(Number(qvBtn.dataset.quickview));
  }
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProducts();
  });
});

document.getElementById("store-search").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

function addToCart(productId, size = "4-5Y") {
  const prod = products.find((p) => p.id === productId);
  if (!prod) return;

  const existing = cart.find((c) => c.id === productId && c.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: prod.id, size, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`เพิ่ม ${prod.name} (ไซซ์ ${size}) ลงตะกร้าแล้ว`);
}

function changeCartQty(productId, size, delta) {
  const idx = cart.findIndex((c) => c.id === productId && c.size === size);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  renderCart();
}

function getSelectedCarrier() {
  const checked = document.querySelector('input[name="shipping-carrier"]:checked');
  return checked ? checked.value : "Kerry Express";
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);

  let discount = 0;
  let forceFreeShip = false;
  if (activePromoCode && promoCodes[activePromoCode]) {
    const promo = promoCodes[activePromoCode];
    if (promo.type === "percent") {
      discount = Math.round((subtotal * promo.value) / 100);
    } else if (promo.type === "freeship") {
      forceFreeShip = true;
    }
  }

  const carrier = getSelectedCarrier();
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || forceFreeShip || afterDiscount >= 3000 ? 0 : 35;
  const total = afterDiscount + shipping;

  return { subtotal, discount, shipping, total, carrier };
}

function renderCart() {
  const navCountEl = document.getElementById("nav-cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  const drawerItemsEl = document.getElementById("drawer-cart-items");
  const drawerSubEl = document.getElementById("drawer-subtotal");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  navCountEl.textContent = totalQty;
  const mobileBadgeEl = document.getElementById("mobile-nav-cart-count");
  if (mobileBadgeEl) {
    mobileBadgeEl.textContent = totalQty;
    mobileBadgeEl.style.display = totalQty > 0 ? "inline-flex" : "none";
  }

  const { subtotal, discount, shipping, total, carrier } = calculateTotals();
  document.getElementById("summary-subtotal").textContent = formatBaht(subtotal);
  document.getElementById("summary-discount").textContent = `-${formatBaht(discount)}`;
  const shipLabelEl = document.getElementById("summary-shipping-label");
  if (shipLabelEl) {
    shipLabelEl.textContent = `ค่าจัดส่ง (${carrier} · ฟรีเมื่อครบ ฿3,000)`;
  }
  document.getElementById("summary-shipping").textContent = shipping === 0 && subtotal > 0 ? "ฟรี!" : formatBaht(shipping);
  document.getElementById("cart-total-price").textContent = formatBaht(total);
  document.getElementById("qr-amount-text").textContent = formatBaht(total);

  const badgeText = subtotal > 0 && shipping === 0 ? "ส่งฟรี!" : "฿35";
  const kerryBadge = document.getElementById("badge-kerry-fee");
  const flashBadge = document.getElementById("badge-flash-fee");
  if (kerryBadge) kerryBadge.textContent = badgeText;
  if (flashBadge) flashBadge.textContent = badgeText;

  drawerSubEl.textContent = formatBaht(subtotal);

  const renderListHtml = () => {
    if (cart.length === 0) {
      return `<p style="color: var(--muted); font-size: 0.9rem; padding: 12px 0;">ยังไม่มีสินค้าในตะกร้า เลือกสินค้าจากหมวด Boys &amp; Girls ด้านบนได้เลยครับ</p>`;
    }
    return cart
      .map((item) => {
        const prod = products.find((p) => p.id === item.id);
        if (!prod) return "";
        return `
          <div class="cart-item">
            <img src="${prod.image}" alt="${prod.name}" />
            <div class="cart-item-info">
              <div class="cart-item-title">${prod.name}</div>
              <div class="cart-item-sub">ไซซ์ ${item.size} · ${formatBaht(prod.price)}/ชิ้น</div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-pid="${item.id}" data-qty-size="${item.size}" data-delta="-1">-</button>
              <span style="min-width: 20px; text-align: center; font-weight: 700;">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-pid="${item.id}" data-qty-size="${item.size}" data-delta="1">+</button>
            </div>
          </div>
        `;
      })
      .join("");
  };

  const html = renderListHtml();
  cartItemsEl.innerHTML = html;
  drawerItemsEl.innerHTML = html;
}

function handleQtyClick(e) {
  const btn = e.target.closest("[data-qty-pid]");
  if (!btn) return;
  changeCartQty(Number(btn.dataset.qtyPid), btn.dataset.qtySize, Number(btn.dataset.delta));
}

document.getElementById("cart-items").addEventListener("click", handleQtyClick);
document.getElementById("drawer-cart-items").addEventListener("click", handleQtyClick);

document.getElementById("shipping-carrier-group")?.addEventListener("change", () => {
  const carrier = getSelectedCarrier();
  document.getElementById("ship-opt-kerry")?.classList.toggle("selected", carrier === "Kerry Express");
  document.getElementById("ship-opt-flash")?.classList.toggle("selected", carrier === "Flash Express");
  renderCart();
});

document.getElementById("get-gps-btn")?.addEventListener("click", () => {
  const input = document.getElementById("addr-map-link");
  if (!navigator.geolocation) {
    showToast("เบราว์เซอร์ไม่รองรับ GPS กรุณาวางลิงก์ Google Maps ได้เลยครับ");
    return;
  }
  showToast("กำลังดึงพิกัด Google Map ปัจจุบัน...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      if (input) input.value = `https://maps.google.com/?q=${lat},${lng}`;
      showToast("ปักหมุดพิกัด Google Maps สำเร็จ!");
    },
    () => {
      showToast("ไม่สามารถเข้าถึง GPS ได้ กรุณากดเปิด Maps แล้วคัดลอกลิงก์มาวางครับ");
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

function compressSlipImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 760;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.getElementById("payment-slip-input")?.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  const previewBox = document.getElementById("slip-preview-box");
  const previewImg = document.getElementById("slip-preview-img");
  const fileNameEl = document.getElementById("slip-file-name");
  if (!file) {
    pendingSlipDataUrl = "";
    pendingSlipFileName = "";
    if (previewBox) previewBox.style.display = "none";
    return;
  }
  try {
    pendingSlipDataUrl = await compressSlipImage(file);
    pendingSlipFileName = file.name;
    if (previewImg) previewImg.src = pendingSlipDataUrl;
    if (fileNameEl) fileNameEl.textContent = `✓ แนบสลิปแล้ว: ${file.name}`;
    if (previewBox) previewBox.style.display = "flex";
    showToast("แนบสลิปโอนเงินเรียบร้อยแล้ว!");
  } catch {
    pendingSlipDataUrl = "";
    showToast("ไม่สามารถอ่านไฟล์รูปสลิปได้ กรุณาลองไฟล์ JPG/PNG อื่นครับ");
  }
});

document.getElementById("slip-clear-btn")?.addEventListener("click", () => {
  const input = document.getElementById("payment-slip-input");
  const previewBox = document.getElementById("slip-preview-box");
  if (input) input.value = "";
  pendingSlipDataUrl = "";
  pendingSlipFileName = "";
  if (previewBox) previewBox.style.display = "none";
});

document.getElementById("apply-promo-btn").addEventListener("click", () => {
  const input = document.getElementById("promo-input");
  const msgEl = document.getElementById("promo-msg");
  const code = input.value.trim().toUpperCase();
  if (!code) {
    activePromoCode = "";
    msgEl.textContent = "";
    renderCart();
    return;
  }
  if (promoCodes[code]) {
    activePromoCode = code;
    msgEl.style.color = "#0f766e";
    msgEl.textContent = `✓ ใช้โค้ด ${code} สำเร็จ: ${promoCodes[code].desc}`;
    showToast(`ใช้โค้ดส่วนลด ${code} สำเร็จ!`);
  } else {
    activePromoCode = "";
    msgEl.style.color = "#be123c";
    msgEl.textContent = "ไม่พบโค้ดนี้ (ลองใช้ FRIDAY10 หรือ PARAGON)";
  }
  renderCart();
});

function renderQRPattern(amount) {
  const svg = document.getElementById("qr-svg");
  if (!svg) return;
  const seed = Math.max(101, Math.round(amount) + 7919);
  const cells = [];
  const size = 15;
  const cellPx = 8;

  const isFinder = (r, c) =>
    (r < 4 && c < 4) || (r < 4 && c >= size - 4) || (r >= size - 4 && c < 4);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r >= size - 4 ? r - (size - 4) : r;
        const lc = c >= size - 4 ? c - (size - 4) : c;
        dark = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2 && (lr === 1 || lc === 2));
      } else {
        dark = ((r * 31 + c * 17 + seed) % 11) < 5;
      }
      if (dark) {
        cells.push(`<rect x="${c * cellPx}" y="${r * cellPx}" width="${cellPx - 0.6}" height="${cellPx - 0.6}" rx="1.2" fill="#1e293b"/>`);
      }
    }
  }
  svg.innerHTML = cells.join("");
}

// Drawer open / close
function openDrawer() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("drawer-backdrop").classList.add("open");
}

function closeDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("drawer-backdrop").classList.remove("open");
}

document.getElementById("open-drawer-btn").addEventListener("click", openDrawer);
document.getElementById("close-drawer-btn").addEventListener("click", closeDrawer);
document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
document.getElementById("drawer-go-checkout").addEventListener("click", () => {
  closeDrawer();
  navigateTo("checkout");
});
document.getElementById("hero-open-checkout").addEventListener("click", () => {
  navigateTo("checkout");
});

// ============================================================================
// 4. ADMIN AUTH GATE & LIVE MEASUREMENT DASHBOARD
// ============================================================================
function syncAdminGateUI() {
  const gate = document.getElementById("admin-gate-card");
  const dash = document.getElementById("admin-dashboard-content");
  if (!gate || !dash) return;
  if (isAdminAuthenticated()) {
    gate.style.display = "none";
    dash.style.display = "block";
    renderDashboard();
  } else {
    gate.style.display = "block";
    dash.style.display = "none";
  }
}

document.getElementById("admin-login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const idVal = document.getElementById("admin-id-input").value.trim();
  const passVal = document.getElementById("admin-pass-input").value.trim();
  const errEl = document.getElementById("admin-login-error");

  if (idVal === "Admin" && passVal === "1234") {
    sessionStorage.setItem("friday_label_admin_auth", "true");
    errEl.style.display = "none";
    e.target.reset();
    syncAdminGateUI();
    showToast("เข้าสู่ระบบ Admin Dashboard สำเร็จ!");
  } else {
    errEl.style.display = "block";
    errEl.textContent = "รหัสผู้ดูแล (ID หรือ Password) ไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง";
  }
});

document.getElementById("admin-logout-btn")?.addEventListener("click", () => {
  sessionStorage.removeItem("friday_label_admin_auth");
  syncAdminGateUI();
  showToast("ออกจากระบบ Admin แล้ว");
});

function openSlipLightbox(orderId) {
  const order = getStoredOrders().find((o) => o.orderId === orderId);
  if (!order) return;
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict || "-"} เขต/อำเภอ ${order.district || "-"} จ.${order.province || "-"} ${order.zipcode || ""}`
    : order.addressNote || "-";
  const mapBtn = order.mapLink
    ? `<a href="${order.mapLink}" target="_blank" rel="noopener noreferrer" class="btn-outline-sm" style="display:inline-block;margin-top:6px;">🗺️ เปิดโลเคชั่น Google Map</a>`
    : "";

  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h3>🧾 สลิปและรายละเอียดออเดอร์ ${order.orderId}</h3>
      <button type="button" class="btn-outline-sm" id="slip-lb-close">✕ ปิด</button>
    </div>
    <div style="text-align: center; margin-bottom: 14px;">
      ${
        order.slipDataUrl
          ? `<img src="${order.slipDataUrl}" alt="Slip ${order.orderId}" style="max-width: 100%; max-height: 360px; border-radius: 14px; border: 1px solid #cbd5e1;" />`
          : `<p style="color: var(--muted); padding: 24px; background: #f8fafc; border-radius: 12px;">ไม่มีรูปสลิปแนบในออเดอร์นี้</p>`
      }
    </div>
    <div style="background: #f8fafc; border-radius: 14px; padding: 12px; font-size: 0.86rem; line-height: 1.55;">
      <div><strong>วัน-เวลา:</strong> ${new Date(order.timestamp).toLocaleString("th-TH")}</div>
      <div><strong>บัญชี Google:</strong> ${order.googleUserName || "-"} (${order.googleEmail || "-"})</div>
      <div><strong>ผู้รับ / เบอร์โทร:</strong> ${order.customerName} (${order.contact})</div>
      <div><strong>ที่อยู่จัดส่ง:</strong> ${fullAddr}</div>
      <div><strong>ขนส่งที่เลือก:</strong> ${order.deliveryMethod || order.shippingCarrier || "-"}</div>
      <div><strong>สินค้า:</strong> ${order.items}</div>
      <div><strong>หมายเหตุถึงร้าน:</strong> ${order.storeNote || "-"}</div>
      <div><strong>ยอดโอนสุทธิ:</strong> <strong style="color: var(--pink-deep);">${formatBaht(order.totalAmount)}</strong></div>
      ${mapBtn}
    </div>
  `);
  document.getElementById("slip-lb-close")?.addEventListener("click", closeModal);
}

function getOrderDateParts(order) {
  if (order.year && order.month && order.day && order.dateKey) {
    return { year: Number(order.year), month: Number(order.month), day: Number(order.day), dateKey: order.dateKey };
  }
  const d = new Date(order.timestamp || Date.now());
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const dateKey = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { year: y, month: m, day, dateKey };
}

function populateSlipDateFilters(orders) {
  const yearSel = document.getElementById("slip-filter-year");
  const monthSel = document.getElementById("slip-filter-month");
  const daySel = document.getElementById("slip-filter-day");
  if (!yearSel || !monthSel || !daySel) return;

  const curYear = yearSel.value || "all";
  const curMonth = monthSel.value || "all";
  const curDay = daySel.value || "all";

  const years = new Set();
  orders.forEach((o) => years.add(getOrderDateParts(o).year));
  const sortedYears = Array.from(years).sort((a, b) => b - a);

  yearSel.innerHTML = `<option value="all">ทุกปี (ทั้งหมด)</option>` +
    sortedYears.map((y) => `<option value="${y}">ปี ${y + 543} (${y})</option>`).join("");

  monthSel.innerHTML = `<option value="all">ทุกเดือน</option>` +
    THAI_MONTHS.slice(1).map((mName, idx) => `<option value="${idx + 1}">${mName}</option>`).join("");

  daySel.innerHTML = `<option value="all">ทุกวัน</option>` +
    Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">วันที่ ${i + 1}</option>`).join("");

  if (sortedYears.includes(Number(curYear)) || curYear === "all") yearSel.value = curYear;
  monthSel.value = curMonth;
  daySel.value = curDay;
}

function renderAdminSlips() {
  const container = document.getElementById("admin-slips-container");
  if (!container) return;
  const orders = getStoredOrders();
  populateSlipDateFilters(orders);

  const fYear = document.getElementById("slip-filter-year")?.value || "all";
  const fMonth = document.getElementById("slip-filter-month")?.value || "all";
  const fDay = document.getElementById("slip-filter-day")?.value || "all";
  const fCarrier = document.getElementById("slip-filter-carrier")?.value || "all";

  const filtered = orders.filter((o) => {
    const dp = getOrderDateParts(o);
    if (fYear !== "all" && dp.year !== Number(fYear)) return false;
    if (fMonth !== "all" && dp.month !== Number(fMonth)) return false;
    if (fDay !== "all" && dp.day !== Number(fDay)) return false;
    const carrier = o.shippingCarrier || o.deliveryMethod || "";
    if (fCarrier !== "all" && !carrier.includes(fCarrier)) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="font-size: 0.88rem; color: var(--muted); padding: 14px; background: #f8fafc; border-radius: 14px;">ยังไม่มีสลิปหรือคำสั่งซื้อในเงื่อนไขวัน/เดือน/ปีที่เลือกครับ</p>`;
    return;
  }

  const groups = {};
  filtered.slice().reverse().forEach((o) => {
    const dp = getOrderDateParts(o);
    if (!groups[dp.dateKey]) groups[dp.dateKey] = { dp, items: [] };
    groups[dp.dateKey].items.push(o);
  });

  const sortedKeys = Object.keys(groups).sort((a, b) => (a < b ? 1 : -1));
  container.innerHTML = sortedKeys
    .map((key) => {
      const grp = groups[key];
      const { day, month, year } = grp.dp;
      const dayTotal = grp.items.reduce((s, x) => s + Number(x.totalAmount || 0), 0);
      const headingText = `📅 วันที่ ${day} ${THAI_MONTHS[month] || month} ${year + 543} (${key})`;
      const cardsHtml = grp.items
        .map((o) => {
          const timeStr = new Date(o.timestamp).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
          const thumb = o.slipDataUrl
            ? `<button type="button" class="slip-thumb-btn" data-view-slip="${o.orderId}" title="คลิกดูสลิปขนาดเต็ม"><img src="${o.slipDataUrl}" alt="สลิป ${o.orderId}" /></button>`
            : `<button type="button" class="slip-thumb-btn" data-view-slip="${o.orderId}" style="width:72px;height:92px;border-radius:10px;border:1px dashed #cbd5e1;font-size:0.72rem;color:#64748b;">ไม่มีสลิป</button>`;
          return `
            <div class="slip-admin-card">
              ${thumb}
              <div class="slip-card-meta">
                <strong>${o.orderId} · ${formatBaht(o.totalAmount)}</strong>
                <div>🕒 เวลา ${timeStr} น. · ${o.shippingCarrier || o.deliveryMethod || "-"}</div>
                <div>👤 ${o.customerName} (${o.contact})</div>
                <div>📧 ${o.googleEmail || "Guest"}</div>
                <div>📍 จ.${o.province || "-"} ${o.zipcode || ""} ${o.storeNote ? `· 💬 ${o.storeNote}` : ""}</div>
                <button type="button" class="btn-outline-sm" data-view-slip="${o.orderId}" style="margin-top:6px;padding:3px 9px;font-size:0.75rem;">🔍 ดูสลิป &amp; ที่อยู่เต็ม</button>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <div class="slip-date-group">
          <div class="slip-date-heading">
            <span>${headingText}</span>
            <span>${grp.items.length} ออเดอร์ · รวม ${formatBaht(dayTotal)}</span>
          </div>
          <div class="slip-admin-grid">${cardsHtml}</div>
        </div>
      `;
    })
    .join("");
}

["slip-filter-year", "slip-filter-month", "slip-filter-day", "slip-filter-carrier"].forEach((id) => {
  document.getElementById(id)?.addEventListener("change", renderAdminSlips);
});
document.getElementById("slip-filter-reset")?.addEventListener("click", () => {
  ["slip-filter-year", "slip-filter-month", "slip-filter-day", "slip-filter-carrier"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "all";
  });
  renderAdminSlips();
});
document.getElementById("admin-slips-container")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-view-slip]");
  if (btn) openSlipLightbox(btn.dataset.viewSlip);
});

function renderDashboard() {
  if (!isAdminAuthenticated()) return;
  const orders = getStoredOrders();
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const { visitors, pageviews } = getVisitorMetrics();

  let boysCount = 0;
  let girlsCount = 0;
  orders.forEach((o) => {
    if (Array.isArray(o.itemDetails)) {
      o.itemDetails.forEach((d) => {
        if (d.category === "boys") boysCount += d.qty;
        if (d.category === "girls") girlsCount += d.qty;
      });
    }
  });

  const kpiEl = document.getElementById("dashboard-kpis");
  kpiEl.innerHTML = `
    <div class="kpi-card">
      <span>ยอดขายจากออเดอร์จริงบนเว็บ</span>
      <strong>${formatBaht(totalRevenue)}</strong>
    </div>
    <div class="kpi-card">
      <span>จำนวนออเดอร์ทั้งหมด</span>
      <strong>${totalOrders} รายการ</strong>
    </div>
    <div class="kpi-card">
      <span>ผู้เข้าชมเว็บไซต์ (Visitors / Views)</span>
      <strong>${visitors} คน · ${pageviews} ครั้ง</strong>
    </div>
    <div class="kpi-card">
      <span>สถานะเชื่อมต่อ Cloud Sheets</span>
      <strong style="font-size: 1.05rem; margin-top: 8px;">${getWebhookUrl() ? "🟢 Online Sync" : "🟡 Local Mode"}</strong>
    </div>
  `;

  const totalCategoryQty = boysCount + girlsCount;
  const boysPct = totalCategoryQty > 0 ? Math.round((boysCount / totalCategoryQty) * 100) : 50;
  const girlsPct = totalCategoryQty > 0 ? 100 - boysPct : 50;

  const chartsEl = document.getElementById("dashboard-charts");
  chartsEl.innerHTML = `
    <div class="studio-box">
      <h4 style="margin-bottom: 10px;">สัดส่วนสินค้า Boys vs Girls (${totalCategoryQty > 0 ? "จากออเดอร์จริง" : "ยังไม่มีออเดอร์ — รอรับรายการแรก"})</h4>
      <div class="chart-bar-row">
        <span style="width: 110px;">👦 Boys (${boysCount})</span>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width: ${totalCategoryQty > 0 ? boysPct : 0}%; background: linear-gradient(90deg, #81d4fa, #4aa3df);"></div></div>
        <strong>${totalCategoryQty > 0 ? boysPct : 0}%</strong>
      </div>
      <div class="chart-bar-row">
        <span style="width: 110px;">👧 Girls (${girlsCount})</span>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width: ${totalCategoryQty > 0 ? girlsPct : 0}%; background: linear-gradient(90deg, #ffa6cb, #ec6b9f);"></div></div>
        <strong>${totalCategoryQty > 0 ? girlsPct : 0}%</strong>
      </div>
    </div>

    <div class="studio-box">
      <h4 style="margin-bottom: 8px;">ออเดอร์ล่าสุดบนระบบ</h4>
      ${
        orders.length === 0
          ? `<p style="font-size: 0.86rem; color: var(--muted);">ยังไม่มีรายการสั่งซื้อ ลองเพิ่มสินค้าลงตะกร้าและกดยืนยันเพื่อดูข้อมูลอัปเดตทันที!</p>`
          : orders
              .slice(-4)
              .reverse()
              .map(
                (o) => `
              <div style="display: flex; justify-content: space-between; font-size: 0.84rem; padding: 6px 0; border-bottom: 1px dashed rgba(148,163,184,0.25);">
                <span><strong>${o.orderId}</strong> · ${o.customerName} (${o.shippingCarrier || "-"})</span>
                <strong style="color: var(--pink-deep);">${formatBaht(o.totalAmount)}</strong>
              </div>
            `
              )
              .join("")
      }
    </div>
  `;

  renderAdminSlips();
}

// ============================================================================
// 5. REAL ORDER SUBMISSION + E-RECEIPT + ORDER TRACKER + MODALS
// ============================================================================
document.getElementById("order-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const googleUser = getGoogleUser();
  if (!googleUser) {
    showToast("กรุณาเข้าสู่ระบบด้วยบัญชี Google ก่อนยืนยันคำสั่งซื้อครับ");
    openGoogleLoginModal();
    return;
  }

  if (cart.length === 0) {
    showToast("กรุณาเลือกสินค้าลงตะกร้าก่อนยืนยันคำสั่งซื้อครับ");
    navigateTo("home", "#store");
    return;
  }

  if (!pendingSlipDataUrl) {
    showToast("กรุณาแนบสลิปโอนเงินจริงก่อนกดยืนยันคำสั่งซื้อครับ");
    document.getElementById("payment-slip-input")?.focus();
    return;
  }

  const { subtotal, discount, shipping, total, carrier } = calculateTotals();
  const itemDetails = cart.map((c) => {
    const prod = products.find((p) => p.id === c.id);
    return {
      id: c.id,
      name: prod.name,
      category: prod.category,
      label: prod.label,
      size: c.size,
      qty: c.qty,
      price: prod.price
    };
  });

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const datePart = `${year}${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;
  const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const randPart = Math.floor(1000 + Math.random() * 9000);
  const orderId = `FL-${datePart}-${randPart}`;

  const customerName = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const houseAddress = document.getElementById("addr-house").value.trim();
  const subdistrict = document.getElementById("addr-subdistrict").value.trim();
  const district = document.getElementById("addr-district").value.trim();
  const province = document.getElementById("addr-province").value.trim();
  const zipcode = document.getElementById("addr-zipcode").value.trim();
  const mapLink = document.getElementById("addr-map-link").value.trim();
  const storeNote = document.getElementById("store-note")?.value.trim() || "";
  const etaText = carrier === "Flash Express" ? "1-2 วัน" : "1-3 วัน";
  const fullAddress = `${houseAddress} แขวง/ตำบล ${subdistrict} เขต/อำเภอ ${district} จ.${province} ${zipcode}`;

  const payload = {
    orderId,
    timestamp: now.toISOString(),
    year,
    month,
    day,
    dateKey,
    googleUserName: googleUser.name,
    googleEmail: googleUser.email,
    customerName,
    contact: phone,
    houseAddress,
    subdistrict,
    district,
    province,
    zipcode,
    mapLink,
    shippingCarrier: carrier,
    deliveryMethod: `${carrier} (${etaText})`,
    paymentMethod: "QR Code PromptPay (แนบสลิปแล้ว)",
    storeNote,
    addressNote: storeNote ? `${fullAddress} | หมายเหตุ: ${storeNote}` : fullAddress,
    slipDataUrl: pendingSlipDataUrl,
    slipFileName: pendingSlipFileName || "slip.jpg",
    items: itemDetails.map((i) => `${i.name} [ไซซ์ ${i.size}] x${i.qty} = ${formatBaht(i.price * i.qty)}`).join(" | "),
    itemDetails,
    subtotal,
    discount,
    shipping,
    totalAmount: total,
    promoCode: activePromoCode || "-",
    status: "ยืนยันคำสั่งซื้อ & แนบสลิปแล้ว (รอตรวจสอบ)"
  };

  const orders = getStoredOrders();
  orders.push(payload);
  try {
    localStorage.setItem("friday_label_orders", JSON.stringify(orders));
  } catch {
    showToast("พื้นที่จัดเก็บสลิปเต็ม กรุณาสำรองข้อมูลเก่าใน Dashboard");
    return;
  }

  let cloudNote = "บันทึกออเดอร์และสลิปเข้าสู่ Dashboard (แยกวัน/เดือน/ปี) เรียบร้อยแล้ว";
  const webhookUrl = getWebhookUrl();
  if (webhookUrl) {
    try {
      const sheetPayload = { ...payload, slipDataUrl: `[Attached Slip: ${payload.slipFileName}]` };
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sheetPayload)
      });
      cloudNote = "บันทึกสลิปใน Dashboard และส่งข้อมูลเข้า Google Sheets เรียบร้อย ✓";
    } catch {
      cloudNote = "บันทึกออเดอร์และสลิปในเครื่องแล้ว แต่ส่งเข้า Webhook ไม่สำเร็จ";
    }
  }

  cart = [];
  activePromoCode = "";
  pendingSlipDataUrl = "";
  pendingSlipFileName = "";
  document.getElementById("promo-input").value = "";
  document.getElementById("promo-msg").textContent = "";
  const slipBox = document.getElementById("slip-preview-box");
  if (slipBox) slipBox.style.display = "none";
  saveCart();
  e.target.reset();
  document.getElementById("ship-opt-kerry")?.classList.add("selected");
  document.getElementById("ship-opt-flash")?.classList.remove("selected");
  syncGoogleAuthUI();
  renderCart();
  renderDashboard();
  openReceiptModal(payload, cloudNote);
});

// Order Tracker
document.getElementById("track-order-btn").addEventListener("click", () => {
  const q = document.getElementById("track-order-input").value.trim().toLowerCase();
  const resEl = document.getElementById("track-order-result");
  if (!q) {
    resEl.textContent = "กรุณากรอก Order ID (เช่น FL-...) หรือเบอร์โทรครับ";
    return;
  }
  const orders = getStoredOrders();
  const found = orders.slice().reverse().find(
    (o) =>
      (o.orderId && o.orderId.toLowerCase().includes(q)) ||
      (o.contact && o.contact.toLowerCase().includes(q))
  );

  if (!found) {
    resEl.innerHTML = `<span style="color: #be123c;">ไม่พบออเดอร์ที่ตรงกับ "${q}" บนเบราว์เซอร์นี้</span>`;
    return;
  }
  resEl.innerHTML = `
    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px 12px; border-radius: 12px; color: #166534;">
      <strong>รหัส: ${found.orderId}</strong> · ${found.status}<br/>
      ผู้สั่ง: ${found.customerName} (${found.contact})<br/>
      รายการ: ${found.items}<br/>
      ยอดสุทธิ: <strong>${formatBaht(found.totalAmount)}</strong>
    </div>
  `;
});

// Modal helpers
const modalBackdrop = document.getElementById("app-modal");
const modalContent = document.getElementById("app-modal-content");

function openModal(html) {
  modalContent.innerHTML = html;
  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
}

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

function openProductModal(productId) {
  const p = products.find((x) => x.id === productId);
  if (!p) return;
  const currentSize = selectedSizes[p.id] || p.sizes[1];
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <span class="cat-tag ${p.category}">${p.label}</span>
      <button type="button" class="btn-outline-sm" id="modal-close-btn">✕ ปิด</button>
    </div>
    <img src="${p.image}" alt="${p.name}" style="width: 100%; max-height: 280px; object-fit: cover; border-radius: 18px; margin-bottom: 14px;" />
    <h3 style="font-size: 1.25rem; margin-bottom: 6px;">${p.name}</h3>
    <p style="font-size: 0.92rem; color: var(--muted); margin-bottom: 10px;">${p.desc}</p>
    <p style="font-size: 0.85rem; color: var(--blue-deep); font-weight: 700; margin-bottom: 12px;">🧵 เนื้อผ้า: ${p.fabric} · ระบายอากาศดี ไม่อับชื้น ไม่ระคายเคืองผิว</p>
    <div style="margin-bottom: 14px;">
      <label>เลือกไซซ์:</label>
      <div class="size-picker" id="modal-size-picker">
        ${p.sizes.map((sz) => `<button type="button" class="size-chip ${sz === currentSize ? "selected" : ""}" data-msize="${sz}">${sz}</button>`).join("")}
      </div>
    </div>
    <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid #e2e8f0;">
      <strong style="font-size: 1.3rem;">${formatBaht(p.price)}</strong>
      <button type="button" class="btn-primary" id="modal-add-btn">+ เพิ่มลงตะกร้า</button>
    </div>
  `);

  document.getElementById("modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("modal-size-picker").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-msize]");
    if (!b) return;
    selectedSizes[p.id] = b.dataset.msize;
    document.querySelectorAll("#modal-size-picker .size-chip").forEach((c) => {
      c.classList.toggle("selected", c.dataset.msize === selectedSizes[p.id]);
    });
    renderProducts();
  });
  document.getElementById("modal-add-btn").addEventListener("click", () => {
    addToCart(p.id, selectedSizes[p.id] || p.sizes[1]);
    closeModal();
  });
}

document.getElementById("open-size-guide-btn").addEventListener("click", () => {
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
      <h3>📏 ตารางเทียบไซซ์มาตรฐาน Friday Label</h3>
      <button type="button" class="btn-outline-sm" id="sg-close-btn">✕ ปิด</button>
    </div>
    <p style="font-size: 0.88rem; color: var(--muted); margin-bottom: 12px;">
      แนะนำเลือกเผื่อ 1 ไซซ์หากต้องการใส่หลวมสบายสำหรับน้องที่กำลังโตครับ
    </p>
    <table class="deliverables-table" style="min-width: 100%;">
      <thead>
        <tr>
          <th>ไซซ์</th>
          <th>อายุแนะนำ</th>
          <th>ส่วนสูง</th>
          <th>รอบอก</th>
          <th>น้ำหนัก</th>
        </tr>
      </thead>
      <tbody>
        ${sizeGuideRows
          .map(
            (r) => `
          <tr>
            <td><strong>${r.size}</strong></td>
            <td>${r.age}</td>
            <td>${r.height}</td>
            <td>${r.chest}</td>
            <td>${r.weight}</td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `);
  document.getElementById("sg-close-btn").addEventListener("click", closeModal);
});

function openReceiptModal(order, cloudNote) {
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict} เขต/อำเภอ ${order.district} จ.${order.province} ${order.zipcode}`
    : order.addressNote;

  const lineSummary =
    `คำสั่งซื้อ Friday Label\n` +
    `รหัสออเดอร์: ${order.orderId}\n` +
    `บัญชี Google: ${order.googleEmail || "-"}\n` +
    `ผู้รับ: ${order.customerName} (${order.contact})\n` +
    `ที่อยู่: ${fullAddr}\n` +
    `Google Map: ${order.mapLink || "-"}\n` +
    `ขนส่ง: ${order.deliveryMethod}\n` +
    `สินค้า: ${order.items}\n` +
    `หมายเหตุถึงร้าน: ${order.storeNote || "-"}\n` +
    `ยอดสุทธิ: ${formatBaht(order.totalAmount)}`;

  openModal(`
    <div style="text-align: center; margin-bottom: 12px;">
      <img src="./assets/logo.png" alt="Friday Label" style="width: 56px; height: 56px; border-radius: 14px; margin-bottom: 6px;" />
      <h3 style="color: var(--ink-strong);">✨ ยืนยันคำสั่งซื้อสำเร็จ (E-Receipt)</h3>
      <p style="font-size: 0.84rem; color: #0f766e; font-weight: 700;">${cloudNote}</p>
    </div>

    <div style="background: #fdf7fa; border: 1px solid #fbcfe8; border-radius: 16px; padding: 14px; font-size: 0.86rem; margin-bottom: 12px; line-height: 1.55;">
      <div><strong>Order ID:</strong> ${order.orderId}</div>
      <div><strong>บัญชี Google:</strong> ${order.googleUserName || "-"} (${order.googleEmail || "-"})</div>
      <div><strong>ผู้รับ / เบอร์โทร:</strong> ${order.customerName} (${order.contact})</div>
      <div><strong>ที่อยู่จัดส่ง:</strong> ${fullAddr}</div>
      ${order.mapLink ? `<div><strong>Google Map:</strong> <a href="${order.mapLink}" target="_blank" rel="noopener noreferrer" style="color: var(--blue-deep);">เปิดดูพิกัดที่ปักหมุด</a></div>` : ""}
      <div><strong>ขนส่งที่เลือก:</strong> ${order.deliveryMethod}</div>
      <div><strong>ชำระเงิน:</strong> ${order.paymentMethod}</div>
      ${order.storeNote ? `<div><strong>หมายเหตุถึงร้าน:</strong> ${order.storeNote}</div>` : ""}
      <hr style="border: none; border-top: 1px dashed #f9a8d4; margin: 10px 0;" />
      <div><strong>รายการ:</strong> ${order.items}</div>
      <div style="margin-top: 6px;">ราคาสินค้า: ${formatBaht(order.subtotal)} | ส่วนลด: -${formatBaht(order.discount)} | ค่าส่ง: ${order.shipping === 0 ? "ฟรี!" : formatBaht(order.shipping)}</div>
      <div style="font-size: 1.08rem; font-weight: 800; color: var(--pink-deep); margin-top: 4px;">ยอดชำระสุทธิ: ${formatBaht(order.totalAmount)}</div>
      ${order.slipDataUrl ? `<div style="margin-top:10px;text-align:center;"><img src="${order.slipDataUrl}" alt="สลิปที่แนบ" style="max-width:130px;max-height:150px;border-radius:10px;border:1px solid #cbd5e1;" /></div>` : ""}
    </div>

    <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;">
      <button type="button" class="btn-sm" id="rc-copy-btn">📋 คัดลอกสรุปส่ง LINE OA</button>
      <button type="button" class="btn-outline-sm" id="rc-print-btn">🖨️ พิมพ์ / บันทึก PDF</button>
      <button type="button" class="btn-outline-sm" id="rc-close-btn">เสร็จสิ้น</button>
    </div>
  `);

  document.getElementById("rc-copy-btn").addEventListener("click", () => {
    navigator.clipboard?.writeText(lineSummary).then(() => showToast("คัดลอกสรุปออเดอร์สำหรับ LINE OA แล้ว"));
  });
  document.getElementById("rc-print-btn").addEventListener("click", () => window.print());
  document.getElementById("rc-close-btn").addEventListener("click", closeModal);
}

function openCloudConfigModal() {
  const currentUrl = getWebhookUrl();
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h3>☁️ ตั้งค่าระบบรับออเดอร์ Google Sheets</h3>
      <button type="button" class="btn-outline-sm" id="cc-close-btn">✕ ปิด</button>
    </div>
    <p style="font-size: 0.88rem; color: var(--muted); margin-bottom: 12px;">
      นำโค้ดจากไฟล์ <code>script.js</code> ในโฟลเดอร์โปรเจกต์ไป Deploy เป็น Google Apps Script Web App แล้ววาง URL ด้านล่าง ระบบจะบันทึกออเดอร์เข้า Google Sheets และแจ้งเตือนได้ทันที
    </p>
    <div class="form-group">
      <label for="cc-url-input">Google Apps Script Web App URL</label>
      <input type="url" id="cc-url-input" value="${currentUrl}" placeholder="https://script.google.com/macros/s/.../exec" />
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <button type="button" class="btn-primary" id="cc-save-btn">บันทึกการเชื่อมต่อ</button>
      <button type="button" class="btn-outline-sm" id="cc-clear-btn">ล้าง URL</button>
    </div>
  `);

  document.getElementById("cc-close-btn").addEventListener("click", closeModal);
  document.getElementById("cc-save-btn").addEventListener("click", () => {
    const val = document.getElementById("cc-url-input").value.trim();
    localStorage.setItem("friday_label_webhook_url", val);
    renderDashboard();
    showToast(val ? "บันทึก Google Sheets Webhook URL เรียบร้อย!" : "ใช้โหมดบันทึกลงเบราว์เซอร์");
    closeModal();
  });
  document.getElementById("cc-clear-btn").addEventListener("click", () => {
    localStorage.removeItem("friday_label_webhook_url");
    renderDashboard();
    showToast("ล้างค่า Webhook URL แล้ว");
    closeModal();
  });
}

document.getElementById("open-cloud-config-btn").addEventListener("click", openCloudConfigModal);
document.getElementById("open-cloud-config-btn-2").addEventListener("click", openCloudConfigModal);

// ============================================================================
// 6. BOTTOM-RIGHT GROUNDED AI CHATBOT (STRICTLY WEBSITE KNOWLEDGE ONLY)
// ============================================================================
const aiWindow = document.getElementById("ai-chat-window");
const aiMessages = document.getElementById("ai-messages");
const aiInput = document.getElementById("ai-chat-input");

function openAiChat() {
  aiWindow.classList.add("open");
  aiInput.focus();
}

function closeAiChat() {
  aiWindow.classList.remove("open");
}

document.getElementById("ai-chat-launcher").addEventListener("click", () => {
  aiWindow.classList.contains("open") ? closeAiChat() : openAiChat();
});
document.getElementById("open-ai-top").addEventListener("click", openAiChat);
document.getElementById("ai-chat-close").addEventListener("click", closeAiChat);
document.getElementById("mobile-nav-chat")?.addEventListener("click", () => {
  aiWindow.classList.contains("open") ? closeAiChat() : openAiChat();
});
document.getElementById("mobile-nav-cart")?.addEventListener("click", openDrawer);

function appendChatMessage(sender, text, actions = []) {
  const bubble = document.createElement("div");
  bubble.className = `chat-msg ${sender}`;
  bubble.textContent = text;

  if (actions.length > 0) {
    const row = document.createElement("div");
    row.className = "chat-action-row";
    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-action-btn";
      btn.textContent = act.label;
      btn.addEventListener("click", () => {
        if (act.type === "addCart") {
          addToCart(act.productId, selectedSizes[act.productId] || "4-5Y");
        } else if (act.type === "scroll") {
          const pageMap = {
            "#store": "home",
            "#home": "home",
            "#dashboard": "dashboard",
            "#live-dashboard": "dashboard",
            "#checkout": "checkout",
            "#location": "checkout"
          };
          const targetPage = pageMap[act.target] || "home";
          const innerTarget = (act.target === "#location" || act.target === "#store") ? act.target : null;
          navigateTo(targetPage, innerTarget);
        } else if (act.type === "filter") {
          activeFilter = act.filter;
          document.querySelectorAll(".filter-btn").forEach((b) => {
            b.classList.toggle("active", b.dataset.filter === act.filter);
          });
          renderProducts();
          navigateTo("home", "#store");
        } else if (act.type === "sizeGuide") {
          document.getElementById("open-size-guide-btn").click();
        }
      });
      row.appendChild(btn);
    });
    bubble.appendChild(row);
  }

  aiMessages.appendChild(bubble);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

/**
 * Grounded Response Engine:
 * ตอบคำถามลูกค้าโดยอ้างอิงเฉพาะข้อมูลที่มีอยู่บนเว็บไซต์ Friday Label เท่านั้น
 * หากลูกค้าถามนอกเหนือจากข้อมูลในเว็บ จะตอบอย่างสุภาพว่าไม่มีข้อมูลนี้บนเว็บ
 */
function generateGroundedAnswer(rawQuery) {
  const q = rawQuery.trim();
  const lower = q.toLowerCase();

  // 1. Order ID lookup from localStorage (FL-...)
  const orderMatch = q.match(/fl-\d{8}-\d{4}/i);
  if (orderMatch) {
    const idUpper = orderMatch[0].toUpperCase();
    const found = getStoredOrders().find((o) => o.orderId === idUpper);
    if (found) {
      return {
        text:
          `พบข้อมูลออเดอร์ ${found.orderId} บนเว็บไซต์แล้วครับ:\n` +
          `• ผู้สั่ง: ${found.customerName}\n` +
          `• รายการ: ${found.items}\n` +
          `• ยอดสุทธิ: ${formatBaht(found.totalAmount)}\n` +
          `• สถานะ: ${found.status}`,
        actions: [{ label: "ไปที่หน้าสั่งซื้อ", type: "scroll", target: "#checkout" }]
      };
    }
    return {
      text: `ไม่พบรหัสออเดอร์ ${idUpper} ในข้อมูลของเบราว์เซอร์นี้ครับ หากเพิ่งสั่งซื้อหรือใช้เครื่องอื่น รบกวนตรวจสอบในช่องค้นหาออเดอร์ที่ส่วนสั่งซื้อได้เลยครับ`,
      actions: [{ label: "ไปช่องค้นหาออเดอร์", type: "scroll", target: "#checkout" }]
    };
  }

  // 2. Greeting
  if (/^(สวัสดี|หวัดดี|ดีครับ|ดีค่ะ|ทักทาย|hello|hi|hey)\b/i.test(lower)) {
    return {
      text:
        "สวัสดีครับ! ยินดีต้อนรับสู่ช่องติดต่อสอบถามร้าน Friday Label (Kids' Fashion) 🎀🩵\n" +
        "ผมเป็น AI ผู้ช่วยประจำร้านที่ตอบคำถามเฉพาะข้อมูลที่มีในเว็บไซต์นี้ครับ สอบถามเรื่องชุดเด็กผู้ชาย-เด็กผู้หญิง โลโก้ปักเย็บ วิดีโอโชว์สินค้าหน้าแรก ไซซ์ เนื้อผ้า ราคา โปรโมชัน หรือพิกัด Siam Paragon ได้เลยครับ",
      actions: [
        { label: "ดูสินค้าทั้งหมด", type: "scroll", target: "#store" },
        { label: "ดูวิดีโอหน้าแรก", type: "scroll", target: "#home" },
        { label: "พิกัด Siam Paragon", type: "scroll", target: "#location" }
      ]
    };
  }

  // 3. Wedding Couture & Luxury Accessories inquiry
  if (/งานแต่ง|สูท|กั๊ก|เบลเซอร์|แว่น|หมวก|ถุงเท้า|wedding|suit|blazer|sock|sunglass|cap/i.test(lower)) {
    const wed = products.filter((p) => p.isWedding);
    const acc = products.filter((p) => p.kind === "accessory");
    return {
      text:
        `🎩 คอลเลกชันงานแต่งสุดหรู & แอคเซสซอรี Friday Label:\n` +
        `• ชุดงานแต่งเด็กชาย (3 ชุด): ฿2,180 – ฿2,490\n` +
        `• ชุดงานแต่งเด็กหญิง (3 ชุด): ฿2,290 – ฿2,480\n` +
        `• ถุงเท้าหรูชาย / หญิง (2 รุ่น): คู่ละ ฿300\n` +
        `• แว่นตากันแดดสีดำ UV400 พร้อมกล่องหนัง: ฿750\n` +
        `• หมวกแก๊ปปักตรา Friday Label 3 มิติ: ฿890\n` +
        wed.map((p) => `  - ${p.name}: ${formatBaht(p.price)}`).join("\n") + "\n" +
        acc.map((p) => `  - ${p.name}: ${formatBaht(p.price)}`).join("\n"),
      actions: [
        { label: "🎩 ดูชุดงานแต่ง (6 ชุด)", type: "filter", filter: "wedding" },
        { label: "🕶️ แว่นดำ·หมวก·ถุงเท้า", type: "filter", filter: "accessory" }
      ]
    };
  }

  // 3b. Specific product inquiry or Boys / Girls catalog
  if (/ผู้ชาย|เด็กชาย|boy|ยีนส์|เชิ้ต|ลินิน|ฮู้ด|denim|linen|hoodie|tee/i.test(lower)) {
    const boys = products.filter((p) => p.category === "boys");
    return {
      text:
        `👦 คอลเลกชันเด็กผู้ชาย (Boys) ที่มีจำหน่ายบนเว็บไซต์ มี ${boys.length} รุ่นครับ:\n` +
        boys.map((p, i) => `${i + 1}. ${p.name} [${p.kindLabel}] — ${formatBaht(p.price)}`).join("\n") +
        "\nมีไซซ์ 2-3Y ถึง 10-11Y ครับ",
      actions: [
        { label: "ดูหมวด Boys", type: "filter", filter: "boys" },
        { label: "+ ใส่สูทงานแต่ง Ivory (฿2,490)", type: "addCart", productId: 9 },
        { label: "+ ใส่เชิ้ตตัวเดียว (฿1,190)", type: "addCart", productId: 7 }
      ]
    };
  }

  if (/ผู้หญิง|เด็กหญิง|girl|เดรส|กระโปรง|คาร์ดิแกน|dress|ribbed|cardigan|ruffle/i.test(lower)) {
    const girls = products.filter((p) => p.category === "girls");
    return {
      text:
        `👧 คอลเลกชันเด็กผู้หญิง (Girls) ที่มีจำหน่ายบนเว็บไซต์ มี ${girls.length} รุ่นครับ:\n` +
        girls.map((p, i) => `${i + 1}. ${p.name} [${p.kindLabel}] — ${formatBaht(p.price)}`).join("\n") +
        "\nมีไซซ์ 2-3Y ถึง 10-11Y ครับ",
      actions: [
        { label: "ดูหมวด Girls", type: "filter", filter: "girls" },
        { label: "+ ใส่เดรสงานแต่ง Satin (฿2,480)", type: "addCart", productId: 12 },
        { label: "+ ใส่เสื้อชมพูตัวเดียว (฿1,090)", type: "addCart", productId: 8 }
      ]
    };
  }

  if (/สินค้า|มีอะไรขาย|กี่แบบ|ราคา|ชุดเด็ก|ตัวเดียว|ชุดเซต|เซต|collection|catalog|แนะนำ/i.test(lower)) {
    return {
      text:
        `สินค้าทั้งหมดบนเว็บไซต์ Friday Label มี ${products.length} รุ่น (แฟชั่น 8 รุ่น + ชุดงานแต่งหรูชาย/หญิง 6 ชุด + ถุงเท้าชาย/หญิง ฿300 + แว่นตาดำ ฿750 + หมวกแก๊ป ฿890) ปักโลโก้แบรนด์ทุกชิ้นครับ`,
      actions: [
        { label: "ไปที่หน้าร้าน (18 รุ่น)", type: "scroll", target: "#store" },
        { label: "🎩 ชุดงานแต่ง (6)", type: "filter", filter: "wedding" },
        { label: "🕶️ แว่น·หมวก·ถุงเท้า", type: "filter", filter: "accessory" }
      ]
    };
  }

  // 4. Fabric & Sizes
  if (/ผ้า|เนื้อผ้า|ระบาย|นุ่ม|แพ้|ระคาย|ไซซ์|ขนาด|อายุ|ขวบ|ส่วนสูง|size|fabric|breathable/i.test(lower)) {
    return {
      text:
        "☁️ จุดเด่นเนื้อผ้าและไซซ์ของ Friday Label ตามข้อมูลบนเว็บ:\n" +
        "• เนื้อผ้า: นุ่มละมุน อ่อนโยนต่อผิวเด็ก ระบายอากาศดีเยี่ยม ไม่อับชื้น ไม่ระคายเคืองผิว สวมใส่คล่องตัวทั้งวัน\n" +
        "• ไซซ์ที่มีจำหน่าย: 2-3Y (90–100 ซม.), 4-5Y (101–115 ซม.), 6-7Y (116–125 ซม.), 8-9Y (126–135 ซม.), 10-11Y (136–145 ซม.)",
      actions: [
        { label: "เปิดตารางเทียบไซซ์", type: "sizeGuide" },
        { label: "เลือกซื้อสินค้า", type: "scroll", target: "#store" }
      ]
    };
  }

  // 5. Location & Opening Hours (Image 1)
  if (/ที่อยู่|ร้านอยู่|พิกัด|สาขา|สยาม|พารากอน|แผนที่|เปิด|กี่โมง|location|paragon|map|hour|floor|ชั้น/i.test(lower)) {
    return {
      text:
        "📍 ที่ตั้งร้าน Friday Label:\n" +
        "Friday Label (Kids' Planet Zone, 3rd Floor)\n" +
        "Siam Paragon, 991/1 Rama 1 Road, Pathumwan, Bangkok 10330, Thailand\n" +
        "🕒 เวลาเปิดบริการ: ทุกวัน 10:00 – 22:00 น.\n" +
        "ลูกค้าสามารถมาลองเนื้อผ้าจริงหรือนัดรับสินค้าที่สาขาได้ฟรีค่าจัดส่งครับ",
      actions: [{ label: "ดูแผนที่ Google Maps", type: "scroll", target: "#location" }]
    };
  }

  // 6. Ordering, Login, Shipping, Promo Codes, QR Payment, Slips
  if (/สั่ง|ซื้อ|ค่าส่ง|ส่งฟรี|โค้ด|ส่วนลด|จ่าย|ชำระ|โอน|สลิป|qr|kerry|flash|login|google|ล็อกอิน|เข้าสู่ระบบ|โปร/i.test(lower)) {
    return {
      text:
        "💳 ข้อมูลการสั่งซื้อและชำระเงินบนเว็บไซต์:\n" +
        "• ระบบสมาชิก: ต้องเข้าสู่ระบบผ่านบัญชี Google ก่อนทำการสั่งซื้อที่หน้า 'ข้อมูลและรายการสั่งซื้อ'\n" +
        "• ขนส่งให้เลือก 2 แบบ: Kerry Express (1–3 วัน) และ Flash Express (1–2 วัน) ค่าส่ง ฿35 (ส่งฟรีเมื่อซื้อครบ ฿3,000)\n" +
        "• โค้ดส่วนลด: ใส่ FRIDAY10 ลด 10% หรือ PARAGON ส่งฟรี\n" +
        "• ชำระเงิน: สแกน QR Code จากหน้าเว็บ แล้วแนบสลิปโอนเงินจริงก่อนกดยืนยันคำสั่งซื้อครับ",
      actions: [{ label: "ไปหน้าสั่งซื้อ & แนบสลิป", type: "scroll", target: "#checkout" }]
    };
  }

  // 7. Cart status
  if (/ตะกร้า|ยอดรวม|cart/i.test(lower)) {
    if (cart.length === 0) {
      return {
        text: "ตอนนี้ยังไม่มีสินค้าในตะกร้าครับ สามารถเลือกสินค้าหมวด Boys & Girls แล้วกด '+ หยิบใส่ตะกร้า' ได้เลยครับ",
        actions: [{ label: "ไปเลือกสินค้า", type: "scroll", target: "#store" }]
      };
    }
    const { total } = calculateTotals();
    const lines = cart.map((c) => {
      const p = products.find((x) => x.id === c.id);
      return `• ${p.name} (ไซซ์ ${c.size}) x${c.qty}`;
    });
    return {
      text: `🛍️ สินค้าในตะกร้าของคุณตอนนี้:\n${lines.join("\n")}\nยอดสุทธิปัจจุบัน: ${formatBaht(total)}`,
      actions: [{ label: "ไปหน้าชำระเงิน", type: "scroll", target: "#checkout" }]
    };
  }

  // 8. Admin Dashboard inquiry (do NOT expose admin credentials in chat!)
  if (/dashboard|แดชบอร์ด|ยอดขาย|ผู้เข้าชม|admin|รหัสผ่าน/i.test(lower)) {
    return {
      text:
        "🔒 หน้า Dashboard สำหรับวัดผลยอดขาย ออเดอร์จริง และสถิติผู้เข้าชมเว็บไซต์ เป็นพื้นที่เฉพาะผู้ดูแลร้าน (Admin) ครับ ต้องเข้าสู่ระบบด้วย Admin ID และ Password ที่หน้า Dashboard จึงจะเปิดดูข้อมูลได้ครับ",
      actions: [{ label: "ไปหน้า Dashboard", type: "scroll", target: "#dashboard" }]
    };
  }

  // 8b. Video Showcase & Brand Logo on Clothes
  if (/วิดีโอ|ตัวอย่าง|นายแบบ|นางแบบ|ผมทอง|ใส่แว่น|โลโก้|logo|video|lookbook|แฟชั่น|โพส/i.test(lower)) {
    return {
      text:
        "🎬 ข้อมูลวิดีโอโชว์สินค้าและโลโก้แบรนด์บนเว็บไซต์:\n" +
        "• วิดีโอโชว์สินค้าหน้าแรก: แสดงคลิปวิดีโอจริงความละเอียด HD (16:9) ของน้องๆ สวมใส่ชุด Friday Label ที่ด้านบนของหน้าแรก\n" +
        "• โลโก้ร้าน: เสื้อผ้าทั้ง 8 รุ่นบนเว็บไซต์มีการปักเย็บ/พิมพ์โลโก้แบรนด์ Friday Label ประจำร้านชัดเจนครับ",
      actions: [
        { label: "ดูวิดีโอหน้าแรก", type: "scroll", target: "#home" },
        { label: "ดูสินค้าปักโลโก้ทั้งหมด", type: "scroll", target: "#store" }
      ]
    };
  }

  // 9. Strict Grounding Guardrail for Anything Not On Website
  const isEnglish = /^[a-z0-9\s?.,!'"]+$/i.test(q);
  if (isEnglish) {
    return {
      text:
        "Sorry, I can only answer questions based on information available on the Friday Label website. I don't have that specific information.\n" +
        "You can ask me about our Boys & Girls clothing collection, prices (single items ฿1,090–฿1,390, sets ฿1,690–฿2,390), sizes (2-3Y to 10-11Y), fabric details, promo codes (FRIDAY10 / PARAGON), or Siam Paragon location!",
      actions: [
        { label: "View Collection", type: "scroll", target: "#store" },
        { label: "Siam Paragon Map", type: "scroll", target: "#location" }
      ]
    };
  }

  return {
    text:
      "ขออภัยครับ ข้อมูลส่วนนี้ไม่ได้ระบุไว้บนเว็บไซต์ของ Friday Label ผมจึงไม่สามารถให้ข้อมูลนอกเหนือจากหน้าเว็บได้ครับ 🙏\n\n" +
      "คุณสามารถถามผมเกี่ยวกับข้อมูลที่มีบนเว็บไซต์ได้ เช่น:\n" +
      "• สินค้าเด็กผู้ชาย-เด็กผู้หญิง (ตัวเดียว ฿1,090–฿1,390 / ชุดเซต ฿1,690–฿2,390)\n" +
      "• ไซซ์ (2-3Y ถึง 10-11Y) และเนื้อผ้า\n" +
      "• โค้ดส่วนลด (FRIDAY10 / PARAGON) ค่าจัดส่ง และวิธีสั่งซื้อ\n" +
      "• พิกัด Siam Paragon ชั้น 3 โซน Kids' Planet ครับ",
    actions: [
      { label: "ดูสินค้าทั้งหมด", type: "scroll", target: "#store" },
      { label: "ดูวิธีสั่งซื้อ", type: "scroll", target: "#checkout" }
    ]
  };
}

function submitChatQuery(text) {
  const clean = text.trim();
  if (!clean) return;
  appendChatMessage("user", clean);
  const reply = generateGroundedAnswer(clean);
  setTimeout(() => {
    appendChatMessage("bot", reply.text, reply.actions || []);
  }, 220);
}

document.getElementById("ai-chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = aiInput.value;
  aiInput.value = "";
  submitChatQuery(val);
});

document.getElementById("ai-quick-chips").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-q]");
  if (!chip) return;
  submitChatQuery(chip.dataset.q);
});

// ============================================================================
// GOOGLE LOGIN MODAL BINDINGS & INITIALIZATION
// ============================================================================
document.getElementById("checkout-google-login-btn")?.addEventListener("click", openGoogleLoginModal);
document.getElementById("google-modal-close")?.addEventListener("click", closeGoogleLoginModal);
document.getElementById("google-browse-guest-btn")?.addEventListener("click", closeGoogleLoginModal);
document.getElementById("google-login-modal")?.addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeGoogleLoginModal();
});

document.getElementById("google-login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("google-name-input").value.trim();
  const email = document.getElementById("google-email-input").value.trim();
  if (!name || !email) return;
  setGoogleUser({ name, email, loginMode: "google-web" });
  closeGoogleLoginModal();
  e.target.reset();
  showToast(`เข้าสู่ระบบ Google (${email}) สำเร็จ!`);
});

document.querySelectorAll("[data-gpreset-email]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.gpresetName;
    const email = btn.dataset.gpresetEmail;
    setGoogleUser({ name, email, loginMode: "google-preset" });
    closeGoogleLoginModal();
    showToast(`เข้าสู่ระบบด้วยบัญชี ${email} แล้ว!`);
  });
});

function initOptionalGoogleGIS() {
  if (!GOOGLE_CLIENT_ID || !window.location.protocol.startsWith("http")) return;
  const script = document.createElement("script");
  script.src = "https://accounts.google.com/gsi/client";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (!window.google?.accounts?.id) return;
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (resp) => {
        try {
          const payload = JSON.parse(atob(resp.credential.split(".")[1]));
          setGoogleUser({
            name: payload.name || payload.email,
            email: payload.email,
            picture: payload.picture || "",
            loginMode: "google-gis"
          });
          closeGoogleLoginModal();
          showToast(`ลงชื่อเข้าใช้ Google (${payload.email}) สำเร็จ!`);
        } catch {}
      }
    });
    const container = document.getElementById("gsi-button-container");
    if (container) {
      window.google.accounts.id.renderButton(container, { theme: "outline", size: "large" });
    }
  };
  document.head.appendChild(script);
}

// ============================================================================
// INITIALIZE PAGE
// ============================================================================
trackWebsiteVisit();
syncGoogleAuthUI();
initOptionalGoogleGIS();
const initialHash = window.location.hash.replace("#", "").trim();
if (validPages.includes(initialHash)) {
  navigateTo(initialHash, null, false);
} else {
  navigateTo("home", null, false);
}
if (!getGoogleUser() && !localStorage.getItem("friday_label_google_dismissed") && initialHash !== "checkout" && initialHash !== "dashboard") {
  setTimeout(openGoogleLoginModal, 350);
}
renderProducts();
renderCart();
syncAdminGateUI();

appendChatMessage(
  "bot",
  "สวัสดีครับ! ยินดีต้อนรับสู่ช่องติดต่อสอบถามร้าน Friday Label ✨\nผมใช้ AI ตอบคำถามลูกค้าอัตโนมัติจากข้อมูลที่มีในเว็บไซต์นี้เท่านั้น สอบถามสินค้า Boys & Girls ไซซ์ เนื้อผ้า พิกัด Siam Paragon หรือการสั่งซื้อได้เลยครับ",
  [
    { label: "👦 ชุดเด็กผู้ชาย", type: "filter", filter: "boys" },
    { label: "👧 ชุดเด็กผู้หญิง", type: "filter", filter: "girls" },
    { label: "📍 พิกัด Siam Paragon", type: "scroll", target: "#location" }
  ]
);
