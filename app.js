// ============================================================================
// Friday Label — Main Application Script
// Real Ordering + Cloud Sheets Sync + 5-Step Journey + 8-Topic Studio + AI Bot
// ============================================================================

const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzedHVZEJv_PGHQUW5sYr6KlMrrkNPMWX8Vkk5apEpTDY22LlujX54GnG-bnr0kF7I1/exec";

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

const DEFAULT_PRODUCTS = [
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

function createDefaultSizeStock(sizesList, existingStock = {}) {
  const map = {};
  (sizesList || []).forEach((sz) => {
    map[sz] = existingStock[sz] !== undefined && existingStock[sz] !== null ? Number(existingStock[sz]) : 10;
  });
  return map;
}

const EAN13_L_CODES = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
const EAN13_G_CODES = ["0100111", "0110011", "0011011", "0100001", "0011101", "0111001", "0000101", "0010001", "0001001", "0010111"];
const EAN13_R_CODES = ["1110010", "1100110", "1101100", "1000010", "1011100", "1001110", "1010000", "1000100", "1001000", "1110100"];
const EAN13_PARITY_BY_FIRST = ["AAAAAA", "AABABB", "AABBAB", "AABBBA", "ABAABB", "ABBAAB", "ABBBAA", "ABABAB", "ABABBA", "ABBABA"];

const STANDARD_SIZE_BARCODE_CODES = {
  "2-3Y": "001",
  "4-5Y": "002",
  "6-7Y": "003",
  "8-9Y": "004",
  "10-11Y": "005",
  "S (2-4Y)": "006",
  "M (5-7Y)": "007",
  "L (8-11Y)": "008",
  "Free Size (3-11Y)": "009",
  "S/M (2-6Y)": "010",
  "L (7-11Y)": "011",
  "Free Size": "012"
};

function computeEan13CheckDigit(digits12) {
  const clean = String(digits12 || "").replace(/\D/g, "").slice(0, 12).padStart(12, "0");
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(clean[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return String((10 - (sum % 10)) % 10);
}

function encodeSizeShortCode(sizeStr, fallbackIdx = 0) {
  const s = String(sizeStr || "").trim();
  if (STANDARD_SIZE_BARCODE_CODES[s]) return STANDARD_SIZE_BARCODE_CODES[s];
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) % 880;
  }
  return String(100 + ((hash + fallbackIdx) % 880)).padStart(3, "0");
}

function generateInternalEan13(productId, sizeStr, sizeIndex = 0) {
  const numericId = Number.isFinite(Number(productId))
    ? Math.max(0, Math.floor(Number(productId))) % 10000
    : Math.abs(Array.from(String(productId || "0")).reduce((a, ch) => (a * 33 + ch.charCodeAt(0)) % 10000, 7));
  const prodPart = String(numericId).padStart(4, "0");
  const sizePart = encodeSizeShortCode(sizeStr, sizeIndex);
  const idxPart = String((sizeIndex + 1) % 100).padStart(2, "0");
  const base12 = `200${prodPart}${idxPart}${sizePart}`;
  return `${base12}${computeEan13CheckDigit(base12)}`;
}

function buildSizeBarcodes(productId, sizesList, existingBarcodes = {}) {
  const map = {};
  (sizesList || []).forEach((sz, idx) => {
    const existing = String(existingBarcodes?.[sz] || "").replace(/\D/g, "");
    if (/^\d{13}$/.test(existing)) {
      map[sz] = existing;
    } else {
      map[sz] = generateInternalEan13(productId, sz, idx);
    }
  });
  return map;
}

function renderEan13Svg(code13, opts = {}) {
  const digits = String(code13 || "").replace(/\D/g, "");
  if (digits.length !== 13) return "";
  const firstDigit = Number(digits[0]);
  const parity = EAN13_PARITY_BY_FIRST[firstDigit] || "AABBAB";

  let bits = "101"; // Left guard
  for (let i = 1; i <= 6; i++) {
    const d = Number(digits[i]);
    bits += parity[i - 1] === "A" ? EAN13_L_CODES[d] : EAN13_G_CODES[d];
  }
  bits += "01010"; // Center guard
  for (let i = 7; i <= 12; i++) {
    bits += EAN13_R_CODES[Number(digits[i])];
  }
  bits += "101"; // Right guard

  const moduleW = opts.moduleWidth || 1.8;
  const barH = opts.barHeight || 52;
  const quietX = 14;
  const totalW = Math.round(quietX * 2 + bits.length * moduleW);
  const totalH = barH + 22;

  let rects = "";
  let runStart = -1;
  for (let i = 0; i <= bits.length; i++) {
    if (i < bits.length && bits[i] === "1") {
      if (runStart < 0) runStart = i;
    } else if (runStart >= 0) {
      const x = (quietX + runStart * moduleW).toFixed(2);
      const w = ((i - runStart) * moduleW).toFixed(2);
      rects += `<rect x="${x}" y="4" width="${w}" height="${barH}" fill="#000000"/>`;
      runStart = -1;
    }
  }

  const formattedText = `${digits[0]}  ${digits.slice(1, 7)}  ${digits.slice(7, 13)}`;
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="EAN-13 Barcode ${digits}" style="background:#ffffff;max-width:100%;height:auto;">
      <rect x="0" y="0" width="${totalW}" height="${totalH}" fill="#ffffff"/>
      ${rects}
      <text x="${totalW / 2}" y="${barH + 17}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="600" letter-spacing="1.2" fill="#000000">${formattedText}</text>
    </svg>
  `;
}

function normalizeProductRecord(raw) {
  const sizes = Array.isArray(raw.sizes) && raw.sizes.length > 0 ? raw.sizes : ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"];
  const normalizedId = Number.isFinite(Number(raw.id)) ? Number(raw.id) : String(raw.id);
  return {
    ...raw,
    id: normalizedId,
    price: Number(raw.price || 0),
    sizes,
    sizeStock: createDefaultSizeStock(sizes, raw.sizeStock || {}),
    sizeBarcodes: buildSizeBarcodes(normalizedId, sizes, raw.sizeBarcodes || {}),
    isActive: raw.isActive !== false
  };
}

let products = DEFAULT_PRODUCTS.map((p) => normalizeProductRecord(p));

function getProductImageAlt(product) {
  if (!product) return "เสื้อผ้าเด็กแฟชั่น Friday Label";
  const parts = [
    `Friday Label ${product.name || ""}`.trim(),
    product.kindLabel || "",
    product.label || "",
    product.fabric ? `เนื้อผ้า ${product.fabric}` : ""
  ].filter(Boolean);
  return parts.join(" · ");
}

function getProductImageDimensions(product) {
  const src = String(product?.image || "");
  if (src.includes("prod-boy-shirt-single")) return { width: 760, height: 520 };
  if (src.includes("prod-girl-top-single")) return { width: 740, height: 485 };
  if (src.includes("lookbook-girl")) return { width: 222, height: 520 };
  if (src.includes("lookbook-boy")) return { width: 864, height: 1152 };
  return { width: 1024, height: 1024 };
}

function getSizeStock(product, size) {
  if (!product) return 0;
  if (product.sizeStock && product.sizeStock[size] !== undefined) {
    return Math.max(0, Number(product.sizeStock[size]));
  }
  return 10;
}

function getLowStockAlerts(threshold = 2) {
  const alerts = [];
  products.forEach((p) => {
    if (p.isActive === false) return;
    (p.sizes || []).forEach((sz) => {
      const qty = getSizeStock(p, sz);
      if (qty <= threshold) {
        alerts.push({ id: p.id, name: p.name, size: sz, qty });
      }
    });
  });
  return alerts;
}

const DEFAULT_PRODUCT_CATEGORIES = [
  { id: "set", slug: "set", label: "ชุดเซต & สูท", kindLabel: "ชุดเซต", builtin: true },
  { id: "single", slug: "single", label: "เสื้อ & เดรสเดี่ยว", kindLabel: "ตัวเดียว", builtin: true },
  { id: "accessory", slug: "accessory", label: "แว่นตา · หมวก · ถุงเท้า", kindLabel: "แอคเซสซอรี", builtin: true }
];
const FL_CATEGORIES_CACHE_KEY = "fl_categories_cache";

function loadProductCategoriesCache() {
  try {
    const raw = localStorage.getItem(FL_CATEGORIES_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveProductCategoriesCache(list) {
  try {
    localStorage.setItem(FL_CATEGORIES_CACHE_KEY, JSON.stringify(Array.isArray(list) ? list : []));
  } catch {}
}

function generateCategorySlug(rawSlug, rawLabel, usedSlugs = []) {
  const taken = new Set((usedSlugs || []).map((s) => String(s || "").toLowerCase()));
  let base = String(rawSlug || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!base) {
    base = String(rawLabel || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  if (!base) {
    let h = 2166136261 >>> 0;
    const txt = String(rawLabel || "").trim();
    for (let i = 0; i < txt.length; i += 1) {
      h ^= txt.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    base = `cat-${(h >>> 0).toString(36)}`;
  }
  let candidate = base;
  let suffix = 2;
  while (taken.has(candidate.toLowerCase())) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

function mergeProductCategories(rawList) {
  const bySlug = new Map();
  DEFAULT_PRODUCT_CATEGORIES.forEach((d) => bySlug.set(d.slug, { ...d }));
  if (Array.isArray(rawList)) {
    rawList.forEach((item) => {
      if (!item || typeof item !== "object") return;
      const label = String(item.label || "").trim();
      const slug = String(item.slug || item.id || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "");
      if (!slug || !label) return;
      if (bySlug.has(slug)) {
        const builtin = bySlug.get(slug);
        bySlug.set(slug, {
          ...builtin,
          label,
          kindLabel: String(item.kindLabel || label)
        });
      } else {
        bySlug.set(slug, {
          id: slug,
          slug,
          label,
          kindLabel: String(item.kindLabel || label),
          builtin: false
        });
      }
    });
  }
  return Array.from(bySlug.values());
}

let productCategories = mergeProductCategories(loadProductCategoriesCache());

function getProductKindDisplayLabel(kindSlug) {
  const clean = String(kindSlug || "").trim();
  const matched = productCategories.find((c) => c.slug === clean || c.id === clean);
  if (matched) return matched.kindLabel || matched.label;
  return clean || "ชุดเซต";
}

function renderProductKindSelectOptions(selectedSlug = "set") {
  const activeSlug = String(selectedSlug || "set").trim() || "set";
  const hasMatch = productCategories.some((c) => c.slug === activeSlug);
  const items = hasMatch
    ? productCategories
    : [...productCategories, { id: activeSlug, slug: activeSlug, label: activeSlug, kindLabel: activeSlug, builtin: false }];
  return items
    .map((c) => {
      const sel = c.slug === activeSlug ? "selected" : "";
      return `<option value="${escapeHtml(c.slug)}" ${sel}>${escapeHtml(c.label)} (${escapeHtml(c.slug)})</option>`;
    })
    .join("");
}

window.handleFirebaseCategoriesUpdate = function handleFirebaseCategoriesUpdate(cloudList) {
  productCategories = mergeProductCategories(cloudList);
  saveProductCategoriesCache(productCategories);
  updateStoreFilterBadges();
  const kindSelectEl = document.getElementById("pe-kind");
  if (kindSelectEl) {
    const prevVal = kindSelectEl.value || "set";
    kindSelectEl.innerHTML = renderProductKindSelectOptions(prevVal);
  }
  renderProducts();
  if (isAdminAuthenticated()) {
    renderAdminInventory();
  }
};

function updateStoreFilterBadges() {
  const active = products.filter((p) => p.isActive !== false);
  const bar = document.getElementById("store-filter-bar") || document.querySelector(".filter-bar");
  const filterItems = [
    { key: "all", label: "ทั้งหมด", count: active.length },
    { key: "wedding", label: "ชุดงานแต่ง", count: active.filter((p) => Boolean(p.isWedding)).length },
    { key: "boys", label: "เด็กผู้ชาย", count: active.filter((p) => p.category === "boys").length },
    { key: "girls", label: "เด็กผู้หญิง", count: active.filter((p) => p.category === "girls").length },
    ...productCategories.map((c) => ({
      key: c.slug,
      label: c.label,
      count: active.filter((p) => p.kind === c.slug).length
    }))
  ];
  if (!bar) return;
  bar.innerHTML = filterItems
    .map((item) => {
      const isActive = activeFilter === item.key ? "active" : "";
      return `<button type="button" class="filter-btn ${isActive}" data-filter="${escapeHtml(item.key)}">${escapeHtml(item.label)} (${item.count})</button>`;
    })
    .join("");
}

const sizeGuideRows = [
  { size: "2-3Y", age: "2 – 3 ปี", height: "90 – 100 ซม.", chest: "22 นิ้ว", weight: "11 – 14 กก." },
  { size: "4-5Y", age: "4 – 5 ปี", height: "101 – 115 ซม.", chest: "24 นิ้ว", weight: "15 – 19 กก." },
  { size: "6-7Y", age: "6 – 7 ปี", height: "116 – 125 ซม.", chest: "26 นิ้ว", weight: "20 – 24 กก." },
  { size: "8-9Y", age: "8 – 9 ปี", height: "126 – 135 ซม.", chest: "28 นิ้ว", weight: "25 – 30 กก." },
  { size: "10-11Y", age: "10 – 11 ปี", height: "136 – 145 ซม.", chest: "30 นิ้ว", weight: "31 – 38 กก." }
];

// Cumulative Spending Tier Thresholds (Confirmed/Shipped orders only)
const MEMBER_LOYALTY_TIERS = [
  { min: 10000, discountPct: 10, label: "Atelier Gold (ลด 10%)" },
  { min: 5000, discountPct: 5, label: "Maison Silver (ลด 5%)" },
  { min: 3000, discountPct: 3, label: "Club Member (ลด 3%)" }
];

// ============================================================================
// STATE MANAGEMENT & VISITOR ANALYTICS
// ============================================================================
let cart = JSON.parse(localStorage.getItem("friday_label_cart") || "[]");
let selectedSizes = {};
products.forEach((p) => { selectedSizes[p.id] = p.sizes[1] || p.sizes[0]; }); // default fit size

let activeFilter = "all";
let searchQuery = "";
let activeCheckoutTab = "order";
let latestCreatedOrderId = "";
let pendingSlipDataUrl = "";
let pendingSlipFileName = "";

// ============================================================================
// FIREBASE GOOGLE AUTHENTICATION STATE & UI SYNC
// ============================================================================
const ADMIN_OWNER_EMAIL = "propolovexyz@gmail.com";
const FL_ORDERS_CACHE_KEY = "fl_orders_cache";
const FL_ADMIN_EMAILS_CACHE_KEY = "fl_admin_emails_cache";

function loadAdminEmailsCache() {
  try {
    const raw = localStorage.getItem(FL_ADMIN_EMAILS_CACHE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const set = new Set([ADMIN_OWNER_EMAIL]);
    if (Array.isArray(arr)) {
      arr.forEach((em) => {
        const clean = String(em || "").trim().toLowerCase();
        if (clean) set.add(clean);
      });
    }
    return Array.from(set);
  } catch {
    return [ADMIN_OWNER_EMAIL];
  }
}

function saveAdminEmailsCache(list) {
  try {
    const set = new Set([ADMIN_OWNER_EMAIL]);
    (Array.isArray(list) ? list : []).forEach((em) => {
      const clean = String(em || "").trim().toLowerCase();
      if (clean) set.add(clean);
    });
    localStorage.setItem(FL_ADMIN_EMAILS_CACHE_KEY, JSON.stringify(Array.from(set)));
  } catch {}
}

let adminEmailsList = loadAdminEmailsCache();
let adminSettingsResolved = false;

function loadOrdersCache() {
  try {
    const raw = localStorage.getItem(FL_ORDERS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function isNonEmptyVal(v) {
  if (v === undefined || v === null) return false;
  if (typeof v === "string") return v.trim() !== "" && v.trim() !== "-";
  if (Array.isArray(v)) return v.length > 0;
  return true;
}

function mergeOrderData(prevOrder, nextPatch) {
  const prev = prevOrder && typeof prevOrder === "object" ? prevOrder : {};
  const next = nextPatch && typeof nextPatch === "object" ? nextPatch : {};
  const merged = { ...prev, ...next };

  // Never erase rich order details (name/address/items/total/slip) when merging partial or stub records
  const preservedFields = [
    "orderId",
    "uid",
    "customerName",
    "contact",
    "houseAddress",
    "subdistrict",
    "district",
    "province",
    "zipcode",
    "addressNote",
    "mapLink",
    "deliveryMethod",
    "shippingCarrier",
    "items",
    "itemDetails",
    "slipDataUrl",
    "slipFileName",
    "timestamp",
    "storeNote",
    "memberDiscountPct",
    "memberTierLabel",
    "dateKey",
    "year",
    "month",
    "day"
  ];
  preservedFields.forEach((f) => {
    if (!isNonEmptyVal(next[f]) && isNonEmptyVal(prev[f])) {
      merged[f] = prev[f];
    }
  });
  if (!(Number(next.totalAmount) > 0) && Number(prev.totalAmount) > 0) {
    merged.totalAmount = prev.totalAmount;
  }
  if (!(Number(next.subtotal) > 0) && Number(prev.subtotal) > 0) {
    merged.subtotal = prev.subtotal;
  }
  if (!isNonEmptyVal(merged.docId)) {
    merged.docId = next.docId || next.id || prev.docId || prev.id || merged.orderId;
  }
  if (!isNonEmptyVal(merged.id)) {
    merged.id = merged.docId || merged.orderId;
  }
  return merged;
}

function mergeOrdersLists(prevList, nextList) {
  const byKey = new Map();
  const addMerged = (item) => {
    if (!item || typeof item !== "object") return;
    const key = String(item.orderId || item.docId || item.id || "").trim();
    if (!key) return;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, mergeOrderData({}, item));
    } else {
      // Keep full details from whichever record has rich fields, while applying newer status/tracking
      const merged = mergeOrderData(existing, item);
      // Prefer the docId belonging to the rich original record if incoming is a partial stub lacking customerName/totalAmount
      const prevRich = isNonEmptyVal(existing.customerName) || Number(existing.totalAmount) > 0;
      const nextRich = isNonEmptyVal(item.customerName) || Number(item.totalAmount) > 0;
      if (prevRich && !nextRich && isNonEmptyVal(existing.docId)) {
        merged.docId = existing.docId;
        merged.id = existing.docId;
      }
      byKey.set(key, merged);
    }
  };
  (Array.isArray(prevList) ? prevList : []).forEach(addMerged);
  (Array.isArray(nextList) ? nextList : []).forEach(addMerged);
  return Array.from(byKey.values()).sort((a, b) =>
    String(b.timestamp || "").localeCompare(String(a.timestamp || ""))
  );
}

function removeOrderFromCache(targetDocId, targetOrderId) {
  try {
    const cur = loadOrdersCache();
    const filtered = cur.filter(
      (o) =>
        !(
          (targetDocId && (String(o.docId || "") === targetDocId || String(o.id || "") === targetDocId)) ||
          (targetOrderId && String(o.orderId || "") === targetOrderId)
        )
    );
    localStorage.setItem(FL_ORDERS_CACHE_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.warn("Unable to remove order from fl_orders_cache:", err?.message || err);
  }
}

function saveOrdersCache(ordersList) {
  if (!Array.isArray(ordersList) || ordersList.length === 0) return;
  const mergedList = mergeOrdersLists(loadOrdersCache(), ordersList);
  try {
    localStorage.setItem(FL_ORDERS_CACHE_KEY, JSON.stringify(mergedList));
  } catch (err) {
    // Fallback: keep essential fields if full slip base64 data exceeds localStorage quota
    try {
      const compact = mergedList.map((o) => ({
        ...o,
        slipDataUrl: o.slipDataUrl && String(o.slipDataUrl).length > 4000 ? "" : o.slipDataUrl
      }));
      localStorage.setItem(FL_ORDERS_CACHE_KEY, JSON.stringify(compact));
    } catch {
      console.warn("Unable to persist fl_orders_cache:", err?.message || err);
    }
  }
}

let currentGoogleUser = null;
let firebaseAuthResolved = false;
let cloudOrders = loadOrdersCache();
let hasCloudOrdersSnapshot = false;
let pendingDashboardRefresh = false;
let customerCloudOrders = [];
let hasCustomerCloudOrdersSnapshot = false;
let cloudMetrics = { visitors: 0, pageviews: 0, loaded: false };
let cloudConnectionState = "connecting";
let cloudLastErrorMsg = "";
let visitDispatchedToCloud = false;

window.hasExistingAdminOrders = function hasExistingAdminOrders() {
  return cloudOrders.length > 0 || loadOrdersCache().length > 0;
};

window.isAdminEditingDashboard = function isAdminEditingDashboard() {
  const active = document.activeElement;
  if (!active) return false;
  return Boolean(active.closest("#admin-dashboard-content") && active.matches("input, textarea, select"));
};

function renderDashboardSafe() {
  if (!isAdminAuthenticated()) return;
  if (window.isAdminEditingDashboard()) {
    pendingDashboardRefresh = true;
    return;
  }
  pendingDashboardRefresh = false;
  renderDashboard();
}

document.addEventListener("focusout", (e) => {
  if (!pendingDashboardRefresh) return;
  if (e.target && e.target.closest?.("#admin-dashboard-content")) {
    setTimeout(() => {
      if (pendingDashboardRefresh && !window.isAdminEditingDashboard() && isAdminAuthenticated()) {
        pendingDashboardRefresh = false;
        renderDashboard();
      }
    }, 180);
  }
});

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getGoogleUser() {
  return currentGoogleUser;
}

function isSuperAdminAuthenticated() {
  const email = (currentGoogleUser?.email || "").trim().toLowerCase();
  return Boolean(email && email === ADMIN_OWNER_EMAIL);
}

function isAdminAuthenticated() {
  const email = (currentGoogleUser?.email || "").trim().toLowerCase();
  return Boolean(email && (email === ADMIN_OWNER_EMAIL || adminEmailsList.includes(email)));
}

function syncAdminNavVisibility() {
  const isAdmin = isAdminAuthenticated();
  const isSuper = isSuperAdminAuthenticated();
  document.querySelectorAll(".admin-only-nav").forEach((el) => {
    el.style.display = isAdmin ? "" : "none";
  });
  document.querySelectorAll(".super-admin-only").forEach((el) => {
    el.style.display = isSuper ? "" : "none";
  });
  document.getElementById("mobile-bottom-nav")?.classList.toggle("mobile-nav-4cols", !isAdmin);
  document.querySelector(".portal-grid")?.classList.toggle("single-portal", !isAdmin);
  if (!isSuper && typeof activeDashTab !== "undefined" && activeDashTab === "logs") {
    switchDashTab("overview");
  }
}

function renderAvatarHtml(user, sizePx = 26) {
  const safeName = escapeHtml(user?.name || user?.email || "G");
  const initial = (user?.name || user?.email || "G").trim().charAt(0).toUpperCase();
  if (user?.picture) {
    const safePic = escapeHtml(user.picture);
    return `<img src="${safePic}" alt="${safeName}" width="${sizePx}" height="${sizePx}" decoding="async" referrerpolicy="no-referrer" onerror="this.remove();" style="width:${sizePx}px;height:${sizePx}px;" />`;
  }
  return escapeHtml(initial);
}

window.handleExplicitSignOut = function handleExplicitSignOut() {
  hasCloudOrdersSnapshot = false;
  hasCustomerCloudOrdersSnapshot = false;
};

window.handleFirebaseAuthUser = function handleFirebaseAuthUser(user, meta = {}) {
  const prevEmail = (currentGoogleUser?.email || "").trim().toLowerCase();
  const nextEmail = (user?.email || "").trim().toLowerCase();
  currentGoogleUser = user || null;
  firebaseAuthResolved = true;

  if (!user && prevEmail) {
    hasCustomerCloudOrdersSnapshot = false;
  }
  const wasPrevAdmin = Boolean(
    prevEmail && (prevEmail === ADMIN_OWNER_EMAIL || adminEmailsList.includes(prevEmail))
  );
  // Never clear cloudOrders on transient auth updates; hydrate from fl_orders_cache if needed for admins
  if (isAdminAuthenticated()) {
    if (cloudOrders.length === 0) {
      const cached = loadOrdersCache();
      if (cached.length > 0) {
        cloudOrders = cached;
      }
    }
  } else if (wasPrevAdmin && nextEmail && !isAdminAuthenticated()) {
    // Switched to a non-admin account: hide/protect view while keeping local cache untouched
    hasCloudOrdersSnapshot = false;
  }
  syncAdminNavVisibility();
  syncAdminGateUI();

  const dashView = document.querySelector('.page-view[data-page="dashboard"]');
  if (!isAdminAuthenticated() && (dashView?.classList.contains("active") || window.location.hash === "#dashboard" || window.location.hash === "#live-dashboard")) {
    navigateTo("home", null, false);
    if (window.location.hash === "#dashboard" || window.location.hash === "#live-dashboard") {
      history.replaceState(null, "", "#home");
    }
    if (user && meta.fromLoginAction) {
      showToast(`เข้าสู่ระบบ Google (${user.name || user.email}) สำเร็จ!`);
    } else if (user) {
      showToast("หน้า Dashboard สงวนสิทธิ์เฉพาะผู้ดูแลระบบเท่านั้น");
    }
  } else if (user) {
    localStorage.setItem("friday_label_google_dismissed", "1");
    closeGoogleLoginModal();
    if (meta.fromLoginAction) {
      showToast(`เข้าสู่ระบบ Google (${user.name || user.email}) สำเร็จ!`);
    }
  }
  syncGoogleAuthUI();
};

window.handleFirebaseAdminsUpdate = function handleFirebaseAdminsUpdate(list, meta = {}) {
  const set = new Set([ADMIN_OWNER_EMAIL]);
  (Array.isArray(list) ? list : []).forEach((em) => {
    const clean = String(em || "").trim().toLowerCase();
    if (clean) set.add(clean);
  });
  adminEmailsList = Array.from(set);
  if (meta?.resolved) adminSettingsResolved = true;
  saveAdminEmailsCache(adminEmailsList);

  syncAdminNavVisibility();
  syncAdminGateUI();
  renderAdminManager();

  const dashView = document.querySelector('.page-view[data-page="dashboard"]');
  if (!isAdminAuthenticated() && (dashView?.classList.contains("active") || window.location.hash === "#dashboard" || window.location.hash === "#live-dashboard")) {
    hasCloudOrdersSnapshot = false;
    navigateTo("home", null, false);
    if (window.location.hash === "#dashboard" || window.location.hash === "#live-dashboard") {
      history.replaceState(null, "", "#home");
    }
    if (currentGoogleUser) {
      showToast("สิทธิ์ผู้ดูแลระบบของคุณถูกยกเลิกแล้ว");
    }
  }
};

window.handleFirebaseCloudStatus = function handleFirebaseCloudStatus(state, errMsg = "") {
  cloudConnectionState = state || "connected";
  cloudLastErrorMsg = errMsg || "";
  if (isAdminAuthenticated()) {
    renderDashboardSafe();
  }
};

window.handleFirebaseMetricsUpdate = function handleFirebaseMetricsUpdate(metrics) {
  cloudMetrics = {
    visitors: Number(metrics?.visitors || 0),
    pageviews: Number(metrics?.pageviews || 0),
    loaded: true
  };
  if (isAdminAuthenticated()) {
    renderDashboardSafe();
  }
};

window.handleFirebaseOrdersUpdate = function handleFirebaseOrdersUpdate(ordersList, meta = {}) {
  if (!isAdminAuthenticated()) return;
  const incoming = Array.isArray(ordersList) ? ordersList : [];
  const cached = loadOrdersCache();
  const existingCount = cloudOrders.length;

  // Never wipe existing non-empty orders with an empty cached/offline/unverified snapshot
  if (incoming.length === 0) {
    if (meta.fromCache || !navigator.onLine) {
      if (existingCount === 0 && cached.length > 0) {
        cloudOrders = cached;
        hasCloudOrdersSnapshot = true;
        renderDashboardSafe();
      }
      return;
    }
    if ((existingCount > 0 || cached.length > 0) && !meta.verifiedServerEmpty) {
      if (existingCount === 0 && cached.length > 0) {
        cloudOrders = cached;
        hasCloudOrdersSnapshot = true;
        renderDashboardSafe();
      }
      return;
    }
  }

  if (incoming.length > 0) {
    let localFallback = [];
    try {
      localFallback = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
    } catch {}
    const enriched = mergeOrdersLists(mergeOrdersLists(localFallback, cached), incoming);
    // Keep authoritative server fields when server docs exist, only preserving details that would otherwise be blank stubs
    const byKey = new Map();
    const prevPool = mergeOrdersLists(localFallback, mergeOrdersLists(cached, cloudOrders));
    prevPool.forEach((p) => {
      const k = String(p.orderId || p.docId || p.id || "").trim();
      if (k) byKey.set(k, p);
    });
    const finalIncoming = [];
    const seenKeys = new Set();
    incoming.forEach((inc) => {
      const k = String(inc.orderId || inc.docId || inc.id || "").trim();
      if (!k) return;
      const prev = byKey.get(k);
      const merged = prev ? mergeOrderData(prev, inc) : mergeOrderData({}, inc);
      if (seenKeys.has(k)) {
        const idx = finalIncoming.findIndex((x) => String(x.orderId || x.docId || x.id || "") === k);
        if (idx >= 0) finalIncoming[idx] = mergeOrderData(finalIncoming[idx], merged);
      } else {
        seenKeys.add(k);
        finalIncoming.push(merged);
      }
    });
    finalIncoming.sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")));
    cloudOrders = finalIncoming.length > 0 ? finalIncoming : enriched;
    hasCloudOrdersSnapshot = true;
    saveOrdersCache(cloudOrders);
  } else if (meta.verifiedServerEmpty && navigator.onLine && !meta.fromCache) {
    cloudOrders = [];
    hasCloudOrdersSnapshot = true;
  }
  renderDashboardSafe();
};

let deletedCatalogIds = new Set();

window.handleFirebaseProductsUpdate = function handleFirebaseProductsUpdate(cloudList, meta = {}) {
  if (Array.isArray(meta?.deletedDefaultIds)) {
    deletedCatalogIds = new Set(meta.deletedDefaultIds.map((x) => String(x)));
  }
  const byId = new Map();
  DEFAULT_PRODUCTS.forEach((p) => {
    const key = String(p.id);
    if (!deletedCatalogIds.has(key)) {
      byId.set(key, normalizeProductRecord(p));
    }
  });
  (cloudList || []).forEach((cp) => {
    if (!cp || cp.id === undefined) return;
    const key = String(cp.id);
    if (deletedCatalogIds.has(key)) return;
    const base = byId.get(key) || {};
    byId.set(key, normalizeProductRecord({ ...base, ...cp }));
  });
  products = Array.from(byId.values());
  products.forEach((p) => {
    if (!selectedSizes[p.id] || !p.sizes.includes(selectedSizes[p.id])) {
      selectedSizes[p.id] = p.sizes[1] || p.sizes[0];
    }
  });
  updateStoreFilterBadges();
  renderProducts();
  if (isAdminAuthenticated()) {
    renderDashboardSafe();
  }
};

window.handleFirebaseCustomerOrdersUpdate = function handleFirebaseCustomerOrdersUpdate(ordersList) {
  customerCloudOrders = Array.isArray(ordersList) ? ordersList : [];
  hasCustomerCloudOrdersSnapshot = true;
  renderCustomerOrderHistory();
  renderCart();
};

window.onFridayFirebaseReady = function onFridayFirebaseReady() {
  if (!visitDispatchedToCloud) {
    dispatchCloudVisit();
  }
};

function triggerFirebaseGoogleLogin() {
  if (window.fridayFirebaseAuth?.signInWithGoogle) {
    window.fridayFirebaseAuth.signInWithGoogle();
  } else {
    const box = document.getElementById("firebase-auth-status");
    if (box) {
      box.style.display = "block";
      box.textContent =
        window.location.protocol === "file:"
          ? "ไม่สามารถเชื่อมต่อ Firebase Auth บน file:// ได้ กรุณาเปิดผ่าน HTTPS (เช่น GitHub Pages) หรือ http://localhost"
          : "กำลังเชื่อมต่อ Firebase Authentication กรุณาลองอีกครั้งสักครู่ครับ";
    }
    openGoogleLoginModal();
  }
}

function logoutGoogleUser() {
  if (window.fridayFirebaseAuth?.signOutUser) {
    window.fridayFirebaseAuth.signOutUser();
  } else {
    currentGoogleUser = null;
    syncGoogleAuthUI();
    showToast("ออกจากระบบบัญชี Google แล้ว");
  }
}

function openGoogleLoginModal() {
  const modal = document.getElementById("google-login-modal");
  if (!modal) return;
  modal.classList.add("open");
}
window.openGoogleLoginModal = openGoogleLoginModal;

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
  const checkoutShell = document.getElementById("checkout-authenticated-shell");
  const checkoutBanner = document.getElementById("checkout-user-banner");

  if (navArea) {
    if (user) {
      const safeName = escapeHtml(user.name || user.email || "Google User");
      const safeEmail = escapeHtml(user.email || "");
      const avatarHtml = renderAvatarHtml(user, 28);
      navArea.innerHTML = `
        <div class="user-pill" title="${safeEmail}">
          <span class="user-avatar">${avatarHtml}</span>
          <span class="user-name">${safeName}</span>
          <button type="button" class="btn-logout-mini" id="google-logout-nav-btn">Logout</button>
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
      document.getElementById("google-signin-nav-btn")?.addEventListener("click", triggerFirebaseGoogleLogin);
    }
  }

  if (checkoutGate && checkoutShell && checkoutBanner) {
    if (user) {
      checkoutGate.style.display = "none";
      checkoutShell.style.display = "block";
      checkoutBanner.style.display = "flex";
      const safeName = escapeHtml(user.name || user.email || "Google User");
      const safeEmail = escapeHtml(user.email || "");
      const avatarHtml = renderAvatarHtml(user, 36);
      checkoutBanner.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
          <span class="user-avatar" style="width: 36px; height: 36px;">${avatarHtml}</span>
          <div>
            <strong style="display: block; font-size: 0.92rem; color: var(--ink-strong);">เข้าสู่ระบบ Google แล้ว: ${safeName}</strong>
            <span style="font-size: 0.8rem; color: var(--muted);">${safeEmail} · พร้อมสั่งซื้อและสะสมยอดสมาชิกรับส่วนลดสูงสุด 10%</span>
          </div>
        </div>
        <button type="button" class="btn-outline-sm" id="checkout-switch-account-btn">Logout / ออกจากระบบ</button>
      `;
      document.getElementById("checkout-switch-account-btn")?.addEventListener("click", logoutGoogleUser);

      const custNameEl = document.getElementById("customer-name");
      if (custNameEl && !custNameEl.value.trim()) {
        custNameEl.value = user.name || "";
      }
      renderCustomerOrderHistory();
      renderCart();
      switchCheckoutTab(activeCheckoutTab);
    } else {
      checkoutGate.style.display = "block";
      checkoutShell.style.display = "none";
      checkoutBanner.style.display = "none";
    }
  }
}

let pendingIsNewSessionVisitor = false;

function dispatchCloudVisit() {
  if (visitDispatchedToCloud || !window.fridayFirebaseDb?.trackSiteVisit) return;
  visitDispatchedToCloud = true;
  window.fridayFirebaseDb.trackSiteVisit(pendingIsNewSessionVisitor);
}

function trackWebsiteVisit() {
  try {
    if (!sessionStorage.getItem("friday_label_visited")) {
      pendingIsNewSessionVisitor = true;
      const v = Number(localStorage.getItem("friday_label_visitors") || "0") + 1;
      localStorage.setItem("friday_label_visitors", String(v));
      sessionStorage.setItem("friday_label_visited", "1");
    }
    const pv = Number(localStorage.getItem("friday_label_pageviews") || "0") + 1;
    localStorage.setItem("friday_label_pageviews", String(pv));
    dispatchCloudVisit();
  } catch {}
}

function getVisitorMetrics() {
  if (cloudMetrics.loaded) {
    return {
      visitors: Math.max(1, cloudMetrics.visitors),
      pageviews: Math.max(1, cloudMetrics.pageviews)
    };
  }
  return {
    visitors: Number(localStorage.getItem("friday_label_visitors") || "1"),
    pageviews: Number(localStorage.getItem("friday_label_pageviews") || "1")
  };
}

const formatBaht = (num) => `฿${Number(num || 0).toLocaleString("th-TH")}`;

let cloudWebhookUrl = DEFAULT_WEBHOOK_URL;

window.handleFirebaseSheetsUpdate = function handleFirebaseSheetsUpdate(url) {
  cloudWebhookUrl = String(url || "").trim() || DEFAULT_WEBHOOK_URL;
};

function getWebhookUrl() {
  return cloudWebhookUrl || DEFAULT_WEBHOOK_URL;
}

function getStoredOrders() {
  if (isAdminAuthenticated()) {
    if (cloudOrders.length > 0) {
      return cloudOrders;
    }
    const cached = loadOrdersCache();
    if (cached.length > 0) {
      cloudOrders = cached;
      return cloudOrders;
    }
    if (hasCloudOrdersSnapshot) {
      return cloudOrders;
    }
  }
  try {
    const local = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
    if (Array.isArray(local) && local.length > 0) return local;
    return isAdminAuthenticated() ? loadOrdersCache() : [];
  } catch {
    return isAdminAuthenticated() ? loadOrdersCache() : [];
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
  let targetPage = validPages.includes(pageId) ? pageId : "home";
  if (targetPage === "dashboard" && !isAdminAuthenticated()) {
    if (firebaseAuthResolved) {
      showToast("หน้า Dashboard สงวนสิทธิ์เฉพาะอีเมลเจ้าของร้านเท่านั้น");
    }
    targetPage = "home";
    scrollTarget = null;
    if (window.location.hash === "#dashboard" || window.location.hash === "#live-dashboard") {
      history.replaceState(null, "", "#home");
    }
  }
  if (document.getElementById("ai-chat-window")?.classList.contains("open")) {
    if (typeof closeAiChat === "function") {
      closeAiChat({ restoreScroll: false });
    }
  }
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.toggle("active", view.dataset.page === targetPage);
  });
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    link.classList.toggle("active", link.dataset.navPage === targetPage);
  });

  if (targetPage === "dashboard") {
    syncAdminGateUI();
  } else if (typeof stopPosCameraScanner === "function") {
    stopPosCameraScanner();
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
    navigateTo("home", "#location", false);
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
// 2. STOREFRONT PRODUCTS, DAILY FEATURED SALE & CART
// ============================================================================
let sortMode = "featured";
let dailyFeaturedSaleCache = { signature: "", map: new Map() };

function getDailySaleDateKey(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function hashDailySeed(seedStr) {
  let h = 2166136261 >>> 0;
  const text = `FridayLabelDailySale:${seedStr}`;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createDailyPrng(seedInt) {
  let a = seedInt >>> 0;
  return function nextRand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getDailyFeaturedSaleMap(dateKey = getDailySaleDateKey()) {
  const activePool = (Array.isArray(products) ? products : [])
    .filter((p) => p && p.isActive !== false && Number(p.price) > 0)
    .slice()
    .sort((a, b) => String(a.id).localeCompare(String(b.id), undefined, { numeric: true }));

  const signature = `${dateKey}|${activePool.map((p) => String(p.id)).join(",")}`;
  if (dailyFeaturedSaleCache.signature === signature) {
    return dailyFeaturedSaleCache.map;
  }

  const map = new Map();
  if (activePool.length > 0) {
    const rand = createDailyPrng(hashDailySeed(dateKey));
    const shuffled = activePool.slice();
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    const saleCount = Math.min(shuffled.length, rand() < 0.5 ? 2 : 3);
    for (let k = 0; k < saleCount; k += 1) {
      const item = shuffled[k];
      const discountPct = rand() < 0.5 ? 5 : 10;
      map.set(String(item.id), discountPct);
    }
  }

  dailyFeaturedSaleCache = { signature, map };
  return map;
}

function getProductSalePricing(prod, dateKey = getDailySaleDateKey()) {
  const originalPrice = Math.round(Number(prod?.price || 0));
  if (!prod || prod.isActive === false || originalPrice <= 0) {
    return {
      isOnSale: false,
      discountPct: 0,
      originalPrice,
      finalPrice: originalPrice
    };
  }
  const saleMap = getDailyFeaturedSaleMap(dateKey);
  const discountPct = saleMap.get(String(prod.id)) || 0;
  if (!discountPct) {
    return {
      isOnSale: false,
      discountPct: 0,
      originalPrice,
      finalPrice: originalPrice
    };
  }
  const finalPrice = Math.max(1, Math.round(originalPrice * (1 - discountPct / 100)));
  return {
    isOnSale: true,
    discountPct,
    originalPrice,
    finalPrice
  };
}

function getCartItemPricing(cartItem, prod) {
  if (cartItem && typeof cartItem.unitPrice === "number" && Number.isFinite(cartItem.unitPrice) && cartItem.unitPrice > 0) {
    const originalPrice =
      typeof cartItem.originalPrice === "number" && Number.isFinite(cartItem.originalPrice)
        ? Math.round(cartItem.originalPrice)
        : Math.round(Number(prod?.price || cartItem.unitPrice));
    const discountPct = Number(cartItem.dailySaleDiscountPct || 0);
    const finalPrice = Math.round(cartItem.unitPrice);
    return {
      isOnSale: discountPct > 0 && finalPrice < originalPrice,
      discountPct,
      originalPrice,
      finalPrice
    };
  }
  return getProductSalePricing(prod);
}

function lockLegacyCartItemPrices() {
  let changed = false;
  cart.forEach((item) => {
    if (!item || (typeof item.unitPrice === "number" && Number.isFinite(item.unitPrice) && item.unitPrice > 0)) {
      return;
    }
    const prod = products.find((p) => String(p.id) === String(item.id));
    if (!prod) return;
    const pricing = getProductSalePricing(prod);
    item.unitPrice = pricing.finalPrice;
    item.originalPrice = pricing.originalPrice;
    item.dailySaleDiscountPct = pricing.discountPct;
    item.saleDateKey = pricing.isOnSale ? getDailySaleDateKey() : "";
    changed = true;
  });
  if (changed) saveCart();
}

let currentDailySaleKey = getDailySaleDateKey();
let dailySaleCountdownTimerId = null;

function getRemainingDailySaleText(now = new Date()) {
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  const diffSec = Math.max(0, Math.floor((endOfDay.getTime() - now.getTime()) / 1000));
  const hrs = String(Math.floor(diffSec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
  const secs = String(diffSec % 60).padStart(2, "0");
  return `โปรวันนี้จบใน ${hrs}:${mins}:${secs}`;
}

function updateDailySaleCountdowns() {
  const now = new Date();
  const latestKey = getDailySaleDateKey(now);
  if (latestKey !== currentDailySaleKey) {
    currentDailySaleKey = latestKey;
    // Rotate storefront featured items at midnight without mutating locked cart item prices
    renderProducts();
  }
  const timerText = getRemainingDailySaleText(now);
  document.querySelectorAll("[data-daily-sale-timer]").forEach((el) => {
    el.textContent = timerText;
  });
}

function startDailySaleCountdown() {
  updateDailySaleCountdowns();
  if (dailySaleCountdownTimerId) clearInterval(dailySaleCountdownTimerId);
  dailySaleCountdownTimerId = setInterval(updateDailySaleCountdowns, 1000);
}

function renderProducts() {
  const listEl = document.getElementById("product-list");
  updateStoreFilterBadges();
  const filtered = products
    .filter((p) => {
      if (p.isActive === false) return false;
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

  if (sortMode === "price-asc") {
    filtered.sort((a, b) => getProductSalePricing(a).finalPrice - getProductSalePricing(b).finalPrice);
  } else if (sortMode === "price-desc") {
    filtered.sort((a, b) => getProductSalePricing(b).finalPrice - getProductSalePricing(a).finalPrice);
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="glass-card panel" style="grid-column: 1 / -1; text-align: center;">ไม่พบสินค้าที่ค้นหา ลองคำอื่นหรือเลือกดูทั้งหมดได้เลยครับ</div>`;
    return;
  }

  const timerText = getRemainingDailySaleText();
  listEl.innerHTML = filtered
    .map((item) => {
      const totalStock = (item.sizes || []).reduce((acc, sz) => acc + getSizeStock(item, sz), 0);
      const dims = getProductImageDimensions(item);
      const pricing = getProductSalePricing(item);
      const badgeHtml = pricing.isOnSale
        ? `<span class="sale-badge-top-left" aria-label="ลดราคา ${pricing.discountPct}%">-${pricing.discountPct}%</span>`
        : "";
      const priceHtml = pricing.isOnSale
        ? `<s class="price-orig-strike">${formatBaht(pricing.originalPrice)}</s><strong class="price-sale-now">${formatBaht(pricing.finalPrice)}</strong>`
        : `<span>${formatBaht(pricing.originalPrice)}</span>`;
      const timerHtml = pricing.isOnSale
        ? `<span class="product-sale-timer" data-daily-sale-timer>${escapeHtml(timerText)}</span>`
        : `<span class="product-sale-timer product-sale-timer-spacer" aria-hidden="true">&nbsp;</span>`;
      return `
        <article class="product-card" data-quickview="${escapeHtml(String(item.id))}" role="button" tabindex="0" aria-label="ดูรายละเอียด ${escapeHtml(item.name)}">
          <div class="product-media">
            ${badgeHtml}
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(getProductImageAlt(item))}" width="${dims.width}" height="${dims.height}" loading="lazy" decoding="async" />
          </div>
          <div class="product-minimal-info">
            <h3>${escapeHtml(item.name)}</h3>
            <span class="product-minimal-price">${priceHtml}${totalStock <= 0 ? "<span class=\"price-stock-note\"> · สินค้าหมด</span>" : ""}</span>
            ${timerHtml}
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
  const card = e.target.closest("[data-quickview]");
  if (card) {
    openProductModal(card.dataset.quickview);
  }
});
document.getElementById("product-list").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest("[data-quickview]");
    if (card) {
      e.preventDefault();
      openProductModal(card.dataset.quickview);
    }
  }
});

const storeFilterBarEl = document.getElementById("store-filter-bar") || document.querySelector(".filter-bar");
storeFilterBarEl?.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeFilter = btn.dataset.filter || "all";
  updateStoreFilterBadges();
  renderProducts();
});

document.getElementById("store-search").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

function addToCart(productId, size = "4-5Y") {
  const prod = products.find((p) => String(p.id) === String(productId));
  if (!prod || prod.isActive === false) return;

  const avail = getSizeStock(prod, size);
  const existing = cart.find((c) => String(c.id) === String(productId) && c.size === size);
  const nextQty = (existing ? existing.qty : 0) + 1;
  if (avail <= 0) {
    showToast(`ขออภัย ${prod.name} (ไซซ์ ${size}) สินค้าหมดชั่วคราวครับ`);
    return;
  }
  if (nextQty > avail) {
    showToast(`ไซซ์ ${size} มีสต็อกคงเหลือ ${avail} ชิ้นครับ`);
    return;
  }

  const pricing = getProductSalePricing(prod);
  if (existing) {
    existing.qty += 1;
    // Lock unitPrice once if not already set; preserve existing locked price across midnight
    if (typeof existing.unitPrice !== "number" || !Number.isFinite(existing.unitPrice)) {
      existing.unitPrice = pricing.finalPrice;
      existing.originalPrice = pricing.originalPrice;
      existing.dailySaleDiscountPct = pricing.discountPct;
      existing.saleDateKey = pricing.isOnSale ? getDailySaleDateKey() : "";
    }
  } else {
    cart.push({
      id: prod.id,
      size,
      qty: 1,
      unitPrice: pricing.finalPrice,
      originalPrice: pricing.originalPrice,
      dailySaleDiscountPct: pricing.discountPct,
      saleDateKey: pricing.isOnSale ? getDailySaleDateKey() : ""
    });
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

function getCumulativeMemberTier(user = getGoogleUser()) {
  if (!user) {
    return {
      totalSpent: 0,
      qualifyingCount: 0,
      discountPct: 0,
      tierLabel: "Standard Member (0%)",
      nextThreshold: 3000,
      nextDiscountPct: 3,
      remainingToNext: 3000,
      progressPct: 0
    };
  }
  const orders = getCustomerOrdersList();
  // Strictly count ONLY completed/confirmed ONLINE orders ("ยืนยันแล้ว (รอแพ็ก)" or "จัดส่งแล้ว"), never POS
  const qualifying = orders.filter((o) => {
    if (o.channel === "pos") return false;
    const st = normalizeOrderStatus(o.status);
    return st === "ยืนยันแล้ว (รอแพ็ก)" || st === "จัดส่งแล้ว";
  });
  const totalSpent = qualifying.reduce((sum, o) => sum + Number(o.totalAmount || o.subtotal || 0), 0);

  let discountPct = 0;
  let tierLabel = "Standard Member (0%)";
  for (const tier of MEMBER_LOYALTY_TIERS) {
    if (totalSpent >= tier.min) {
      discountPct = tier.discountPct;
      tierLabel = tier.label;
      break;
    }
  }

  let nextThreshold = null;
  let nextDiscountPct = null;
  let prevThreshold = 0;
  if (totalSpent < 3000) {
    nextThreshold = 3000;
    nextDiscountPct = 3;
    prevThreshold = 0;
  } else if (totalSpent < 5000) {
    nextThreshold = 5000;
    nextDiscountPct = 5;
    prevThreshold = 3000;
  } else if (totalSpent < 10000) {
    nextThreshold = 10000;
    nextDiscountPct = 10;
    prevThreshold = 5000;
  }

  const remainingToNext = nextThreshold !== null ? Math.max(0, nextThreshold - totalSpent) : 0;
  const progressPct =
    nextThreshold !== null
      ? Math.min(100, Math.max(0, Math.round(((totalSpent - prevThreshold) / (nextThreshold - prevThreshold)) * 100)))
      : 100;

  return {
    totalSpent,
    qualifyingCount: qualifying.length,
    discountPct,
    tierLabel,
    nextThreshold,
    nextDiscountPct,
    remainingToNext,
    progressPct
  };
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const prod = products.find((p) => String(p.id) === String(item.id));
    if (!prod && typeof item.unitPrice !== "number") return sum;
    const pricing = getCartItemPricing(item, prod);
    return sum + pricing.finalPrice * item.qty;
  }, 0);

  const memberTier = getCumulativeMemberTier(getGoogleUser());
  const discountPct = memberTier.discountPct;
  const discount = discountPct > 0 ? Math.round((subtotal * discountPct) / 100) : 0;

  const carrier = getSelectedCarrier();
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = subtotal === 0 || afterDiscount >= 3000 ? 0 : 35;
  const total = afterDiscount + shipping;

  return { subtotal, discount, discountPct, memberTier, shipping, total, carrier };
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

  const { subtotal, discount, discountPct, memberTier, shipping, total, carrier } = calculateTotals();
  document.getElementById("summary-subtotal").textContent = formatBaht(subtotal);
  const discountLabelEl = document.getElementById("summary-discount-label");
  if (discountLabelEl) {
    discountLabelEl.textContent = `ส่วนลดสมาชิกสะสม (${discountPct}%)`;
  }
  document.getElementById("summary-discount").textContent = `-${formatBaht(discount)}`;
  const tierBarTextEl = document.getElementById("checkout-member-tier-text");
  if (tierBarTextEl) {
    if (discountPct > 0) {
      tierBarTextEl.textContent = `${memberTier.tierLabel} · ยอดสะสมสำเร็จ ${formatBaht(memberTier.totalSpent)} (รับส่วนลด ${discountPct}% อัตโนมัติ)`;
    } else {
      tierBarTextEl.textContent = `ยอดสะสมสำเร็จ ${formatBaht(memberTier.totalSpent)} · ซื้อเพิ่มอีก ${formatBaht(memberTier.remainingToNext)} เพื่อรับส่วนลด 3%`;
    }
  }
  const shipLabelEl = document.getElementById("summary-shipping-label");
  if (shipLabelEl) {
    shipLabelEl.textContent = `ค่าจัดส่ง (${carrier} · ฟรีเมื่อครบ ฿3,000)`;
  }
  document.getElementById("summary-shipping").textContent = shipping === 0 && subtotal > 0 ? "ฟรี!" : formatBaht(shipping);
  document.getElementById("cart-total-price").textContent = formatBaht(total);
  document.getElementById("qr-amount-text").textContent = formatBaht(total);

  const qrWrap = document.getElementById("qr-code-wrap");
  const qrOverlay = document.getElementById("qr-empty-overlay");
  const hasPayableCart = cart.length > 0 && total > 0;
  if (qrWrap) qrWrap.classList.toggle("is-locked", !hasPayableCart);
  if (qrOverlay) qrOverlay.style.display = hasPayableCart ? "none" : "flex";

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
        const prod = products.find((p) => String(p.id) === String(item.id));
        if (!prod) return "";
        const pricing = getCartItemPricing(item, prod);
        const unitPriceHtml = pricing.isOnSale
          ? `<s class="price-orig-strike">${formatBaht(pricing.originalPrice)}</s> <strong class="price-sale-now">${formatBaht(pricing.finalPrice)}</strong>`
          : `${formatBaht(pricing.originalPrice)}`;
        return `
          <div class="cart-item">
            <img src="${escapeHtml(prod.image)}" alt="${escapeHtml(getProductImageAlt(prod))}" width="52" height="64" loading="lazy" decoding="async" />
            <div class="cart-item-info">
              <div class="cart-item-title">${prod.name}</div>
              <div class="cart-item-sub">ไซซ์ ${item.size} · ${unitPriceHtml}/ชิ้น</div>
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

function syncMapPinPreview(rawUrl) {
  const previewBtn = document.getElementById("preview-map-pin-btn");
  const hintEl = document.getElementById("map-pin-hint");
  const trimmed = (rawUrl || "").trim();
  const isValidUrl = /^https?:\/\/(www\.)?(google\.com\/maps|maps\.google\.com|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(trimmed) || /^https?:\/\//i.test(trimmed);
  if (previewBtn) {
    if (isValidUrl) {
      previewBtn.href = trimmed;
      previewBtn.style.display = "inline-flex";
    } else {
      previewBtn.href = "#";
      previewBtn.style.display = "none";
    }
  }
  if (hintEl) {
    if (isValidUrl) {
      hintEl.style.display = "block";
      hintEl.textContent = "พร้อมแนบพิกัด Google Maps ไปกับออเดอร์ — กด \"ดูหมุดที่ปัก\" เพื่อตรวจสอบตำแหน่งได้ครับ";
    } else {
      hintEl.style.display = "none";
      hintEl.textContent = "";
    }
  }
}

document.getElementById("addr-map-link")?.addEventListener("input", (e) => {
  syncMapPinPreview(e.target.value);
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
      const mapUrl = `https://www.google.com/maps?q=${lat},${lng}`;
      if (input) {
        input.value = mapUrl;
        syncMapPinPreview(mapUrl);
      }
      showToast("ปักหมุดพิกัด Google Maps สำเร็จ! กด \"ดูหมุดที่ปัก\" เพื่อตรวจสอบได้เลย");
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
        const maxWidth = 800;
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const encodeAt = (tw, th, q) => {
          const canvas = document.createElement("canvas");
          canvas.width = tw;
          canvas.height = th;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, tw, th);
          ctx.drawImage(img, 0, 0, tw, th);
          return canvas.toDataURL("image/jpeg", q);
        };
        let dataUrl = encodeAt(w, h, 0.7);
        // Safety guard: guarantee Base64 remains well below Firestore 1MB document limit
        if (dataUrl.length > 750000) {
          const scale = Math.min(0.75, 600 / Math.max(1, w));
          dataUrl = encodeAt(Math.round(w * scale), Math.round(h * scale), 0.58);
        }
        resolve(dataUrl);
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
    if (fileNameEl) fileNameEl.textContent = `แนบสลิปแล้ว: ${file.name}`;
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

function switchCheckoutTab(tabName) {
  activeCheckoutTab = tabName === "history" ? "history" : "order";
  const orderBtn = document.getElementById("checkout-tab-btn-order");
  const histBtn = document.getElementById("checkout-tab-btn-history");
  const orderTab = document.getElementById("checkout-tab-order");
  const histTab = document.getElementById("checkout-tab-history");
  if (orderBtn) orderBtn.classList.toggle("active", activeCheckoutTab === "order");
  if (histBtn) histBtn.classList.toggle("active", activeCheckoutTab === "history");
  if (orderTab) orderTab.style.display = activeCheckoutTab === "order" ? "block" : "none";
  if (histTab) histTab.style.display = activeCheckoutTab === "history" ? "block" : "none";
  if (activeCheckoutTab === "history") {
    renderCustomerOrderHistory();
  }
}

document.addEventListener("click", (e) => {
  const ctab = e.target.closest("[data-checkout-tab]");
  if (ctab) {
    switchCheckoutTab(ctab.dataset.checkoutTab);
  }
});

// Drawer open / close
function openDrawer() {
  if (typeof closeAiChat === "function") closeAiChat();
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

// ============================================================================
// 4. ADMIN ROLE GUARD & LIVE MEASUREMENT DASHBOARD
// ============================================================================
function syncAdminGateUI() {
  const gate = document.getElementById("admin-gate-card");
  const dash = document.getElementById("admin-dashboard-content");
  if (!gate || !dash) return;
  if (isAdminAuthenticated()) {
    gate.style.display = "none";
    dash.style.display = "block";
    window.fridayFirebaseDb?.subscribeAdminOrders?.();
    if (!hasCloudOrdersSnapshot) {
      window.fridayFirebaseDb?.refreshAdminOrders?.("admin-gate-open");
    }
    renderDashboard();
    renderAdminManager();
  } else {
    gate.style.display = "block";
    dash.style.display = "none";
    renderAdminManager();
  }
}

document.getElementById("admin-gate-google-btn")?.addEventListener("click", triggerFirebaseGoogleLogin);
document.getElementById("admin-logout-btn")?.addEventListener("click", logoutGoogleUser);

const ORDER_STATUSES = ["รอตรวจสลิป", "ยืนยันแล้ว (รอแพ็ก)", "กำลังจัดส่ง", "จัดส่งแล้ว", "ยกเลิก / สลิปไม่ถูกต้อง"];

function normalizeOrderStatus(rawStatus) {
  const s = String(rawStatus || "").trim();
  if (s === "จัดส่งแล้ว") return "จัดส่งแล้ว";
  if (s === "กำลังจัดส่ง" || s.toLowerCase() === "shipping") return "กำลังจัดส่ง";
  if (s === "ยืนยันแล้ว (รอแพ็ก)" || s === "ยืนยันแล้ว / รอแพ็ก") return "ยืนยันแล้ว (รอแพ็ก)";
  if (s.includes("ยกเลิก") || s.includes("ไม่ถูกต้อง")) return "ยกเลิก / สลิปไม่ถูกต้อง";
  return "รอตรวจสลิป";
}

function getOrderStatusMeta(rawStatus) {
  const normalized = normalizeOrderStatus(rawStatus);
  if (normalized === "จัดส่งแล้ว") {
    return { label: "จัดส่งแล้ว", text: normalized, cls: "status-shipped" };
  }
  if (normalized === "กำลังจัดส่ง") {
    return { label: "กำลังจัดส่ง", text: normalized, cls: "status-shipping" };
  }
  if (normalized === "ยืนยันแล้ว (รอแพ็ก)") {
    return { label: "ยืนยันแล้ว (รอแพ็ก)", text: normalized, cls: "status-packed" };
  }
  if (normalized === "ยกเลิก / สลิปไม่ถูกต้อง") {
    return { label: "ยกเลิก / สลิปไม่ถูกต้อง", text: normalized, cls: "status-cancelled" };
  }
  return { label: "รอตรวจสลิป", text: normalized, cls: "status-pending" };
}

function getCustomerOrdersList() {
  const user = getGoogleUser();
  if (!user) return [];
  const mergedMap = new Map();
  if (hasCustomerCloudOrdersSnapshot) {
    customerCloudOrders.forEach((o) => {
      if (o?.orderId && o.channel !== "pos") mergedMap.set(o.orderId, o);
    });
  }
  try {
    const localList = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
    localList.forEach((o) => {
      if (!o?.orderId || o.channel === "pos") return;
      const sameUser =
        (user.uid && o.uid === user.uid) ||
        (user.email && o.googleEmail && o.googleEmail.toLowerCase() === user.email.toLowerCase());
      if (sameUser && !mergedMap.has(o.orderId)) {
        mergedMap.set(o.orderId, o);
      }
    });
  } catch {}
  return Array.from(mergedMap.values()).sort((a, b) =>
    String(b.timestamp || "").localeCompare(String(a.timestamp || ""))
  );
}

function renderCustomerOrderHistory() {
  const container = document.getElementById("customer-order-history-list");
  const loyaltyCard = document.getElementById("customer-membership-card");
  const countBadge = document.getElementById("checkout-history-count-badge");
  const successBanner = document.getElementById("checkout-success-banner");
  const user = getGoogleUser();

  if (successBanner) {
    if (latestCreatedOrderId && user) {
      successBanner.style.display = "flex";
      successBanner.innerHTML = `
        <span><strong>สั่งซื้อสำเร็จ รอแอดมินตรวจสอบสลิป</strong> (รหัสออเดอร์: ${escapeHtml(latestCreatedOrderId)}) — สามารถดูใบเสร็จและติดตามสถานะได้ด้านล่างครับ</span>
        <button type="button" class="btn-outline-sm" id="dismiss-success-banner-btn" style="padding: 4px 10px;">ปิดข้อความ</button>
      `;
      document.getElementById("dismiss-success-banner-btn")?.addEventListener("click", () => {
        latestCreatedOrderId = "";
        successBanner.style.display = "none";
      });
    } else {
      successBanner.style.display = "none";
    }
  }

  if (!user) {
    if (container) container.innerHTML = "";
    if (loyaltyCard) loyaltyCard.innerHTML = "";
    if (countBadge) countBadge.style.display = "none";
    return;
  }

  const orders = getCustomerOrdersList();
  if (countBadge) {
    countBadge.textContent = String(orders.length);
    countBadge.style.display = orders.length > 0 ? "inline-block" : "none";
  }

  // Render Cumulative Spending Tier Card
  if (loyaltyCard) {
    const tier = getCumulativeMemberTier(user);
    const nextMsg =
      tier.nextThreshold !== null
        ? `ซื้อเพิ่มอีก <strong>${formatBaht(tier.remainingToNext)}</strong> เพื่อรับส่วนลด <strong>${tier.nextDiscountPct}%</strong> (ยอดสะสมคิดเฉพาะออเดอร์ที่ยืนยันแล้ว / จัดส่งแล้ว)`
        : `คุณได้รับสิทธิ์ส่วนลดสมาชิกระดับสูงสุด <strong>10%</strong> ทุกการสั่งซื้อแล้ว`;

    loyaltyCard.innerHTML = `
      <div class="loyalty-head">
        <div>
          <span class="section-kicker" style="margin-bottom: 6px;">MEMBERSHIP REWARDS · คิดจากยอดที่ยืนยัน/จัดส่งแล้วเท่านั้น</span>
          <h3 style="font-size: 1.25rem; color: var(--ink);">ระดับสมาชิก &amp; ยอดสะสมของคุณ</h3>
        </div>
        <span class="loyalty-tier-badge">ส่วนลดสมาชิกปัจจุบัน: ${tier.discountPct}%</span>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 10px;">
        <div>
          <span style="font-size: 0.82rem; color: var(--muted);">ยอดสั่งซื้อสะสมสำเร็จ (${tier.qualifyingCount} ออเดอร์)</span>
          <div style="font-family: var(--font-editorial); font-size: 1.9rem; font-weight: 600; color: var(--ink); line-height: 1.2;">${formatBaht(tier.totalSpent)}</div>
        </div>
        <div style="font-size: 0.84rem; color: var(--ink);">${tier.tierLabel}</div>
      </div>
      <div class="loyalty-progress-track" role="progressbar" aria-valuenow="${tier.progressPct}" aria-valuemin="0" aria-valuemax="100">
        <div class="loyalty-progress-fill" style="width: ${tier.progressPct}%;"></div>
      </div>
      <div style="font-size: 0.82rem; color: var(--muted);">${nextMsg}</div>
      <div class="loyalty-milestones">
        <div class="loyalty-milestone ${tier.totalSpent >= 3000 ? "reached" : ""}">
          <strong>ครบ ฿3,000 → ลด 3%</strong>
          <span>Club Member</span>
        </div>
        <div class="loyalty-milestone ${tier.totalSpent >= 5000 ? "reached" : ""}">
          <strong>ครบ ฿5,000 → ลด 5%</strong>
          <span>Maison Silver</span>
        </div>
        <div class="loyalty-milestone ${tier.totalSpent >= 10000 ? "reached" : ""}">
          <strong>ครบ ฿10,000 → ลด 10%</strong>
          <span>Atelier Gold</span>
        </div>
      </div>
    `;
  }

  if (!container) return;
  if (orders.length === 0) {
    container.innerHTML = `<p style="font-size: 0.86rem; color: var(--muted); padding: 14px; background: var(--bg-ivory); border: 1px solid var(--border); border-radius: 0px;">ยังไม่มีประวัติคำสั่งซื้อสำหรับบัญชี ${escapeHtml(user.email || user.name)} เมื่อสั่งซื้อแล้วสถานะ ใบเสร็จ และเลขพัสดุจะแสดงที่แท็บนี้ทันทีครับ</p>`;
    return;
  }

  container.innerHTML = orders
    .map((o) => {
      const meta = getOrderStatusMeta(o.status);
      const timeLabel = o.timestamp ? new Date(o.timestamp).toLocaleString("th-TH") : "-";
      const itemsText =
        Array.isArray(o.itemDetails) && o.itemDetails.length > 0
          ? o.itemDetails.map((it) => `${escapeHtml(it.name)} (ไซซ์ ${escapeHtml(it.size)} × ${Number(it.qty || 1)})`).join(", ")
          : escapeHtml(o.items || "-");
      const discountNote =
        Number(o.discount || 0) > 0
          ? ` · ส่วนลดสมาชิก${Number(o.memberDiscountPct || 0) > 0 ? ` (${Number(o.memberDiscountPct)}%)` : ""}: -${formatBaht(o.discount)}`
          : "";
      const trackingHtml = o.trackingNumber
        ? `<div class="cust-tracking-pill">
             <span>เลขพัสดุ (${escapeHtml(o.shippingCarrier || "ขนส่ง")}): <strong>${escapeHtml(o.trackingNumber)}</strong></span>
             <button type="button" class="btn-outline-sm" data-copy-tracking="${escapeHtml(o.trackingNumber)}" style="padding: 4px 12px; font-size: 0.74rem;">คัดลอกเลขพัสดุ</button>
           </div>`
        : `<div class="cust-tracking-empty">เลขพัสดุ: รอแอดมินตรวจสอบสลิปและอัปเดตเลขพัสดุ</div>`;
      return `
        <div class="customer-order-card">
          <div class="cust-order-head">
            <div>
              <strong>${escapeHtml(o.orderId)}</strong>
              <span style="font-size: 0.78rem; color: var(--muted); margin-left: 6px;">${escapeHtml(timeLabel)}</span>
            </div>
            <span class="order-status-pill ${meta.cls}">${meta.label}</span>
          </div>
          <div style="font-size: 0.83rem; color: var(--ink); line-height: 1.55; margin: 8px 0;">
            <div><strong>รายการสินค้า:</strong> ${itemsText}</div>
            <div><strong>ขนส่ง &amp; ยอดสุทธิ:</strong> ${escapeHtml(o.deliveryMethod || o.shippingCarrier || "-")} · <strong style="color: var(--slate-blue);">${formatBaht(o.totalAmount)}</strong>${discountNote}</div>
          </div>
          ${trackingHtml}
          <div class="cust-order-actions">
            <button type="button" class="btn-outline-sm" data-cust-receipt="${escapeHtml(o.orderId)}" style="padding: 6px 12px; font-size: 0.76rem;">ดู / พิมพ์ใบเสร็จ</button>
            <button type="button" class="btn-sm" data-cust-label="${escapeHtml(o.orderId)}" style="padding: 6px 12px; font-size: 0.76rem;">พิมพ์ใบปะหน้า / เลขพัสดุ (A6)</button>
          </div>
        </div>
      `;
    })
    .join("");
}

document.getElementById("customer-order-history-list")?.addEventListener("click", async (e) => {
  const copyBtn = e.target.closest("[data-copy-tracking]");
  if (copyBtn) {
    const code = copyBtn.dataset.copyTracking;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`คัดลอกเลขพัสดุ ${code} แล้ว`);
    } catch {
      showToast(`เลขพัสดุของคุณคือ ${code}`);
    }
    return;
  }
  const receiptBtn = e.target.closest("[data-cust-receipt]");
  if (receiptBtn) {
    const ord = findStoredOrder(null, receiptBtn.dataset.custReceipt);
    if (ord) {
      openReceiptModal(ord, "ใบเสร็จรับเงินอิเล็กทรอนิกส์อย่างเป็นทางการ (E-Receipt)");
    } else {
      showToast("ไม่พบข้อมูลใบเสร็จสำหรับออเดอร์นี้");
    }
    return;
  }
  const labelBtn = e.target.closest("[data-cust-label]");
  if (labelBtn) {
    openShippingLabelModal(labelBtn.dataset.custLabel);
  }
});

async function adjustOrderStockOnce(orderObj, mode = "deduct") {
  if (!orderObj || !Array.isArray(orderObj.itemDetails) || orderObj.itemDetails.length === 0) return false;
  if (mode === "deduct" && orderObj.stockDeducted) return false;
  if (mode === "restore" && !orderObj.stockDeducted) return false;

  const sign = mode === "deduct" ? -1 : 1;
  const touched = new Set();
  orderObj.itemDetails.forEach((it) => {
    const p = products.find((x) => String(x.id) === String(it.id));
    if (!p) return;
    if (!p.sizeStock) p.sizeStock = createDefaultSizeStock(p.sizes);
    const cur = Number(p.sizeStock[it.size] ?? 10);
    p.sizeStock[it.size] = Math.max(0, cur + sign * Number(it.qty || 1));
    touched.add(p);
  });

  if (window.fridayFirebaseDb?.saveProduct) {
    for (const prod of touched) {
      try {
        await window.fridayFirebaseDb.saveProduct(prod);
      } catch (err) {
        console.warn("Firestore product stock sync notice:", err?.code || err?.message);
      }
    }
  }
  updateStoreFilterBadges();
  renderProducts();
  renderAdminInventory();
  return mode === "deduct";
}

function findStoredOrder(docId, orderId) {
  const dId = String(docId || "").trim();
  const oId = String(orderId || "").trim();
  const all = [...getStoredOrders(), ...getCustomerOrdersList()];
  return (
    all.find(
      (o) =>
        (dId && (String(o.docId || "") === dId || String(o.id || "") === dId)) ||
        (oId && (String(o.orderId || "") === oId || String(o.docId || "") === oId || String(o.id || "") === oId))
    ) || null
  );
}

async function updateOrderRecord(orderId, updates, opts = {}) {
  if (!isAdminAuthenticated()) {
    const authErr = "กรุณาเข้าสู่ระบบบัญชีผู้ดูแลร้าน (propolovexyz@gmail.com) ก่อนดำเนินการ";
    console.error("Admin auth guard blocked updateOrderRecord:", authErr);
    showToast(authErr);
    return;
  }

  const existingOrder = findStoredOrder(opts.docId, orderId);
  const targetDocId = String(opts.docId || existingOrder?.docId || existingOrder?.id || existingOrder?.orderId || orderId || "").trim();
  const targetOrderId = String(existingOrder?.orderId || orderId || targetDocId || "").trim();

  if (!targetDocId && !targetOrderId) {
    console.error("Missing order identifiers in updateOrderRecord:", { orderId, opts });
    showToast("ไม่พบรหัสออเดอร์หรือ Document ID สำหรับอัปเดต");
    return;
  }

  const shouldDeduct = Boolean(opts.deductStock && existingOrder && !existingOrder.stockDeducted);
  const shouldRestore = Boolean(opts.restoreStock && existingOrder && existingOrder.stockDeducted);
  const nextPayload = { ...updates };
  if (shouldDeduct) {
    nextPayload.stockDeducted = true;
  } else if (shouldRestore) {
    nextPayload.stockDeducted = false;
  }

  const btn = opts.triggerBtn || null;
  const origBtnText = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "กำลังอัปเดต...";
  }

  // Send only the required Firestore updateDoc fields (status + optional trackingNumber; index.html adds updatedAt)
  const firestoreUpdates = {};
  if (typeof updates.status === "string" && updates.status.trim()) {
    firestoreUpdates.status = updates.status.trim();
  }
  if (updates.trackingNumber !== undefined) {
    firestoreUpdates.trackingNumber = String(updates.trackingNumber || "");
  }

  let resolvedDocId = targetDocId;
  try {
    if (window.fridayFirebaseDb?.updateOrder) {
      await Promise.race([
        window.fridayFirebaseDb
          .updateOrder(targetDocId, firestoreUpdates, { orderId: targetOrderId })
          .then((res) => {
            if (res?.updatedDocId) {
              resolvedDocId = res.updatedDocId;
            }
          }),
        new Promise((_, rej) =>
          setTimeout(() => rej(new Error("การเชื่อมต่อ Firestore ใช้เวลานานเกินกำหนด (Timeout 12s)")), 12000)
        )
      ]);
    }

    // Merge updated fields into cloudOrders, fl_orders_cache, and friday_label_orders (never wipe existing order data)
    if (cloudOrders.length === 0) {
      cloudOrders = loadOrdersCache();
    }
    const matchesOrder = (o) =>
      (resolvedDocId && (String(o.docId || "") === resolvedDocId || String(o.id || "") === resolvedDocId)) ||
      (targetDocId && (String(o.docId || "") === targetDocId || String(o.id || "") === targetDocId)) ||
      (targetOrderId && String(o.orderId || "") === targetOrderId);

    const localPatch = {
      ...nextPayload,
      docId: resolvedDocId || existingOrder?.docId || existingOrder?.id || targetDocId
    };

    const updatedInCloud = cloudOrders.some(matchesOrder);
    if (updatedInCloud) {
      cloudOrders = cloudOrders.map((o) => (matchesOrder(o) ? mergeOrderData(o, localPatch) : o));
    } else if (existingOrder) {
      cloudOrders = [mergeOrderData(existingOrder, localPatch), ...cloudOrders];
    }
    hasCloudOrdersSnapshot = true;
    saveOrdersCache(cloudOrders);

    try {
      const localList = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
      const nextLocal = localList.map((o) => (matchesOrder(o) ? mergeOrderData(o, localPatch) : o));
      localStorage.setItem("friday_label_orders", JSON.stringify(nextLocal));
    } catch {}

    renderDashboard();
    renderCustomerOrderHistory();

    showToast(`อัปเดตสถานะสำเร็จ: ${firestoreUpdates.status || "อัปเดตข้อมูล"} (${targetOrderId})`);

    const orderDiffParts = [];
    if (firestoreUpdates.status && firestoreUpdates.status !== existingOrder?.status) {
      orderDiffParts.push(`สถานะ: ${existingOrder?.status || "-"} → ${firestoreUpdates.status}`);
    } else if (firestoreUpdates.status) {
      orderDiffParts.push(`สถานะ: ${firestoreUpdates.status}`);
    }
    if (firestoreUpdates.trackingNumber !== undefined) {
      const prevTrack = String(existingOrder?.trackingNumber || "").trim();
      const nextTrack = String(firestoreUpdates.trackingNumber || "").trim();
      if (nextTrack && nextTrack !== prevTrack) {
        orderDiffParts.push(`เลขพัสดุ: ${prevTrack || "-"} → ${nextTrack}`);
      }
    }
    recordAdminActivity("อัปเดตออเดอร์", targetOrderId, orderDiffParts.join(" · ") || "อัปเดตข้อมูลคำสั่งซื้อ");

    // Sync product inventory after order status confirmation so stock errors never block UI
    if (shouldDeduct) {
      adjustOrderStockOnce(existingOrder, "deduct").catch((stockErr) => {
        console.error("Stock deduction notice:", stockErr);
      });
    } else if (shouldRestore) {
      adjustOrderStockOnce(existingOrder, "restore").catch((stockErr) => {
        console.error("Stock restore notice:", stockErr);
      });
    }
  } catch (err) {
    console.error(err?.code || "unknown", err?.message || err, {
      targetDocId,
      targetOrderId,
      firestoreUpdates
    });
    const errMsg = err?.message || err?.code || String(err || "Unknown Firestore error");
    showToast(`อัปเดตสถานะใน Firestore ไม่สำเร็จ: ${errMsg}`);
    if (typeof window.alert === "function") {
      window.alert(`อัปเดตออเดอร์ ${targetOrderId} บน Firestore ไม่สำเร็จ\nสาเหตุ: ${errMsg}`);
    }
  } finally {
    if (btn && btn.isConnected) {
      btn.disabled = false;
      btn.textContent = origBtnText;
    }
  }
}

async function deleteOrderRecord(orderId, opts = {}) {
  if (!isAdminAuthenticated()) {
    const authErr = "กรุณาเข้าสู่ระบบบัญชีผู้ดูแลร้าน (propolovexyz@gmail.com) ก่อนดำเนินการ";
    console.error("Admin auth guard blocked deleteOrderRecord:", authErr);
    showToast(authErr);
    return;
  }

  const existingOrder = findStoredOrder(opts.docId, orderId);
  const targetDocId = String(opts.docId || existingOrder?.docId || existingOrder?.id || existingOrder?.orderId || orderId || "").trim();
  const targetOrderId = String(existingOrder?.orderId || orderId || targetDocId || "").trim();

  if (!targetDocId && !targetOrderId) {
    console.error("Missing order identifiers in deleteOrderRecord:", { orderId, opts });
    showToast("ไม่พบรหัสออเดอร์สำหรับลบ");
    return;
  }

  const confirmed = window.confirm(`ต้องการลบออเดอร์ ${targetOrderId} ออกจากระบบถาวรหรือไม่?`);
  if (!confirmed) return;

  const btn = opts.triggerBtn || null;
  const origBtnText = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "กำลังลบ...";
  }

  try {
    if (window.fridayFirebaseDb?.deleteOrder) {
      await Promise.race([
        window.fridayFirebaseDb.deleteOrder(targetDocId, { orderId: targetOrderId }),
        new Promise((_, rej) =>
          setTimeout(() => rej(new Error("การเชื่อมต่อ Firestore ใช้เวลานานเกินกำหนด (Timeout 12s)")), 12000)
        )
      ]);
    }

    const matchesOrder = (o) =>
      (targetDocId && (String(o.docId || "") === targetDocId || String(o.id || "") === targetDocId)) ||
      (targetOrderId && String(o.orderId || "") === targetOrderId);

    cloudOrders = cloudOrders.filter((o) => !matchesOrder(o));
    hasCloudOrdersSnapshot = true;
    removeOrderFromCache(targetDocId, targetOrderId);

    try {
      const localList = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
      const nextLocal = localList.filter((o) => !matchesOrder(o));
      localStorage.setItem("friday_label_orders", JSON.stringify(nextLocal));
    } catch {}

    renderDashboard();
    renderCustomerOrderHistory();
    showToast(`ลบออเดอร์ ${targetOrderId} ออกจากระบบถาวรเรียบร้อยแล้ว`);
    recordAdminActivity(
      "ลบออเดอร์",
      targetOrderId,
      `ลูกค้า ${existingOrder?.customerName || "-"} · ยอดเดิม ${formatBaht(existingOrder?.totalAmount || 0)} · สถานะเดิม ${existingOrder?.status || "-"}`
    );
  } catch (err) {
    console.error(err?.code || "unknown", err?.message || err, { targetDocId, targetOrderId });
    const errMsg = err?.message || err?.code || String(err || "Unknown Firestore error");
    showToast(`ลบออเดอร์ใน Firestore ไม่สำเร็จ: ${errMsg}`);
    if (typeof window.alert === "function") {
      window.alert(`ลบออเดอร์ ${targetOrderId} บน Firestore ไม่สำเร็จ\nสาเหตุ: ${errMsg}`);
    }
  } finally {
    if (btn && btn.isConnected) {
      btn.disabled = false;
      btn.textContent = origBtnText;
    }
  }
}

function buildA6ShippingLabelHtml(order) {
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict || "-"} เขต/อำเภอ ${order.district || "-"} จ.${order.province || "-"} ${order.zipcode || ""}`
    : order.addressNote || "-";
  const itemLines = Array.isArray(order.itemDetails) && order.itemDetails.length > 0
    ? order.itemDetails
        .map((it) => `<div class="a6-item-row"><span>• ${escapeHtml(it.name)} (${escapeHtml(it.size)})</span><strong>x${Number(it.qty || 1)}</strong></div>`)
        .join("")
    : `<div class="a6-item-row"><span>${escapeHtml(order.items || "-")}</span></div>`;
  const totalQty = Array.isArray(order.itemDetails)
    ? order.itemDetails.reduce((sum, it) => sum + Number(it.qty || 1), 0)
    : 1;
  const dateStr = order.timestamp ? new Date(order.timestamp).toLocaleDateString("th-TH") : "-";

  return `
    <div class="a6-label-sheet">
      <div class="a6-label-top">
        <div class="a6-brand">
          <img src="./assets/friday-label-logo.png" alt="Friday Label" width="36" height="36" decoding="async" />
          <div>
            <strong>FRIDAY LABEL</strong>
            <span>KIDS FASHION · SIAM PARAGON</span>
          </div>
        </div>
        <div class="a6-courier-box">
          <strong>${escapeHtml(order.shippingCarrier || "Kerry / Flash")}</strong>
          <span>${escapeHtml(order.orderId)}</span>
        </div>
      </div>

      <div class="a6-block a6-sender">
        <div class="a6-block-tag">ผู้ส่ง (FROM)</div>
        <div><strong>ร้าน Friday Label</strong> · โทร. 02-610-8000</div>
        <div>Siam Paragon ชั้น 3 โซน Kids' Planet ถ.พระราม 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ 10330</div>
      </div>

      <div class="a6-block a6-receiver">
        <div class="a6-block-tag">ผู้รับ (TO)</div>
        <div class="a6-recv-name">${escapeHtml(order.customerName || "-")}</div>
        <div class="a6-recv-phone">โทร: ${escapeHtml(order.contact || "-")}</div>
        <div class="a6-recv-addr">${escapeHtml(fullAddr)}</div>
        ${order.storeNote ? `<div class="a6-recv-note">หมายเหตุถึงร้าน: ${escapeHtml(order.storeNote)}</div>` : ""}
      </div>

      ${
        order.trackingNumber
          ? `<div class="a6-tracking-box">TRACKING NO: <strong>${escapeHtml(order.trackingNumber)}</strong></div>`
          : `<div class="a6-tracking-box a6-tracking-pending">ORDER ID: <strong>${escapeHtml(order.orderId)}</strong> · ชำระเงินแล้ว</div>`
      }

      <div class="a6-items-box">
        <div class="a6-block-tag">รายการสินค้า (${totalQty} ชิ้น · วันที่ ${escapeHtml(dateStr)})</div>
        ${itemLines}
      </div>

      <div class="a6-label-foot">
        <span>ชำระเงินแล้ว (PromptPay QR)</span>
        <strong>ยอดรวม ${formatBaht(order.totalAmount)}</strong>
      </div>
    </div>
  `;
}

function triggerA6Print(orderId) {
  const order = findStoredOrder(null, orderId);
  if (!order) return;
  const printRoot = document.getElementById("a6-print-root");
  if (!printRoot) return;
  printRoot.innerHTML = buildA6ShippingLabelHtml(order);

  let pageStyle = document.getElementById("a6-page-size-style");
  if (!pageStyle) {
    pageStyle = document.createElement("style");
    pageStyle.id = "a6-page-size-style";
    pageStyle.textContent = "@media print { @page { size: A6 portrait; margin: 4mm; } }";
    document.head.appendChild(pageStyle);
  }
  document.body.classList.add("printing-a6-label");

  const cleanup = () => {
    document.body.classList.remove("printing-a6-label");
    document.getElementById("a6-page-size-style")?.remove();
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 1200);
  }, 60);
}

function openShippingLabelModal(orderId) {
  const order = findStoredOrder(null, orderId);
  if (!order) return;
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
      <h3>ใบปะหน้าพัสดุขนาด A6 · ${escapeHtml(order.orderId)}</h3>
      <button type="button" class="btn-outline-sm" id="a6-lb-close">ปิด</button>
    </div>
    <div class="a6-preview-frame">${buildA6ShippingLabelHtml(order)}</div>
    <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 14px; flex-wrap: wrap;">
      <button type="button" class="btn-outline-sm" id="a6-lb-cancel">ปิดหน้าต่าง</button>
      <button type="button" class="btn-primary" id="a6-lb-print-btn">สั่งพิมพ์ใบปะหน้า (A6)</button>
    </div>
  `);
  document.getElementById("a6-lb-close")?.addEventListener("click", closeModal);
  document.getElementById("a6-lb-cancel")?.addEventListener("click", closeModal);
  document.getElementById("a6-lb-print-btn")?.addEventListener("click", () => triggerA6Print(orderId));
}

function openSlipLightbox(orderId) {
  const order = findStoredOrder(null, orderId);
  if (!order) return;
  const meta = getOrderStatusMeta(order.status);
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict || "-"} เขต/อำเภอ ${order.district || "-"} จ.${order.province || "-"} ${order.zipcode || ""}`
    : order.addressNote || "-";
  const mapBtn = order.mapLink && /^https?:\/\//i.test(order.mapLink)
    ? `<a href="${escapeHtml(order.mapLink)}" target="_blank" rel="noopener noreferrer" class="btn-outline-sm" style="display:inline-flex;align-items:center;gap:4px;">เปิดหมุดนำทาง Google Maps</a>`
    : "";

  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap: 8px; flex-wrap: wrap;">
      <h3>สลิปและรายละเอียดออเดอร์ ${escapeHtml(order.orderId)}</h3>
      <button type="button" class="btn-outline-sm" id="slip-lb-close">ปิด</button>
    </div>
    <div style="text-align: center; margin-bottom: 14px;">
      ${
        order.slipDataUrl
          ? `<img src="${escapeHtml(order.slipDataUrl)}" alt="Slip ${escapeHtml(order.orderId)}" loading="lazy" decoding="async" style="max-width: 100%; max-height: 340px; border: 1px solid #EAE6E1;" />`
          : `<p style="color: var(--muted); padding: 24px; background: #FAF8F6; border: 1px solid #EAE6E1;">ไม่มีรูปสลิปแนบในออเดอร์นี้</p>`
      }
    </div>
    <div style="background: #FAF8F6; border: 1px solid #EAE6E1; padding: 14px; font-size: 0.86rem; line-height: 1.6;">
      <div style="margin-bottom: 6px;"><strong>สถานะ:</strong> <span class="order-status-pill ${meta.cls}">${meta.label}</span></div>
      <div><strong>เลขพัสดุ:</strong> ${order.trackingNumber ? `<code>${escapeHtml(order.trackingNumber)}</code>` : "-"}</div>
      <div><strong>วัน-เวลา:</strong> ${new Date(order.timestamp).toLocaleString("th-TH")}</div>
      <div><strong>บัญชี Google:</strong> ${escapeHtml(order.googleUserName || "-")} (${escapeHtml(order.googleEmail || "-")})</div>
      <div><strong>ผู้รับ / เบอร์โทร:</strong> ${escapeHtml(order.customerName)} (${escapeHtml(order.contact)})</div>
      <div><strong>ที่อยู่จัดส่ง:</strong> ${escapeHtml(fullAddr)}</div>
      <div><strong>ขนส่งที่เลือก:</strong> ${escapeHtml(order.deliveryMethod || order.shippingCarrier || "-")}</div>
      <div><strong>สินค้า:</strong> ${escapeHtml(order.items)}</div>
      <div><strong>หมายเหตุถึงร้าน:</strong> ${escapeHtml(order.storeNote || "-")}</div>
      <div><strong>ยอดโอนสุทธิ:</strong> <strong>${formatBaht(order.totalAmount)}</strong></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        ${mapBtn}
        <button type="button" class="btn-sm" id="slip-lb-print-a6">พิมพ์ใบปะหน้าพัสดุ (A6)</button>
      </div>
    </div>
  `);
  document.getElementById("slip-lb-close")?.addEventListener("click", closeModal);
  document.getElementById("slip-lb-print-a6")?.addEventListener("click", () => openShippingLabelModal(orderId));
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
  const orders = getStoredOrders().filter((o) => o.channel !== "pos");
  populateSlipDateFilters(orders);

  const fYear = document.getElementById("slip-filter-year")?.value || "all";
  const fMonth = document.getElementById("slip-filter-month")?.value || "all";
  const fDay = document.getElementById("slip-filter-day")?.value || "all";
  const fCarrier = document.getElementById("slip-filter-carrier")?.value || "all";
  const fStatus = document.getElementById("slip-filter-status")?.value || "all";

  const filtered = orders.filter((o) => {
    const dp = getOrderDateParts(o);
    if (fYear !== "all" && dp.year !== Number(fYear)) return false;
    if (fMonth !== "all" && dp.month !== Number(fMonth)) return false;
    if (fDay !== "all" && dp.day !== Number(fDay)) return false;
    const carrier = o.shippingCarrier || o.deliveryMethod || "";
    if (fCarrier !== "all" && !carrier.includes(fCarrier)) return false;
    if (fStatus !== "all" && normalizeOrderStatus(o.status) !== fStatus) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="font-size: 0.88rem; color: var(--muted); padding: 14px; background: var(--bg-ivory); border: 1px solid var(--border); border-radius: 0px;">ยังไม่มีสลิปหรือคำสั่งซื้อในเงื่อนไขวัน/เดือน/ปี/สถานะที่เลือกครับ</p>`;
    return;
  }

  const groups = {};
  filtered
    .slice()
    .sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")))
    .forEach((o) => {
      const dp = getOrderDateParts(o);
      if (!groups[dp.dateKey]) groups[dp.dateKey] = { dp, items: [] };
      groups[dp.dateKey].items.push(o);
    });

  const sortedKeys = Object.keys(groups).sort((a, b) => (a < b ? 1 : -1));
  container.innerHTML = sortedKeys
    .map((key) => {
      const grp = groups[key];
      const { day, month, year } = grp.dp;
      const dayTotal = grp.items.reduce(
        (s, x) => (normalizeOrderStatus(x.status) === "ยกเลิก / สลิปไม่ถูกต้อง" ? s : s + Number(x.totalAmount || 0)),
        0
      );
      const headingText = `วันที่ ${day} ${THAI_MONTHS[month] || month} ${year + 543} (${key})`;
      const cardsHtml = grp.items
        .map((o) => {
          const dt = o.timestamp ? new Date(o.timestamp) : null;
          const dateTimeStr = dt ? dt.toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" }) : "-";
          const curStatus = normalizeOrderStatus(o.status);
          const meta = getOrderStatusMeta(curStatus);
          const fullAddr = o.houseAddress
            ? `${o.houseAddress} แขวง/ตำบล ${o.subdistrict || "-"} เขต/อำเภอ ${o.district || "-"} จ.${o.province || "-"} ${o.zipcode || ""}`
            : o.addressNote || "-";
          const itemsDisplay =
            Array.isArray(o.itemDetails) && o.itemDetails.length > 0
              ? o.itemDetails
                  .map((it) => `${escapeHtml(it.name)} (ไซซ์ ${escapeHtml(it.size)} × ${Number(it.qty || 1)})`)
                  .join(", ")
              : escapeHtml(o.items || "-");

          const displayOrderId = o.orderId || o.docId || o.id || "";
          const firestoreDocId = o.docId || o.id || o.orderId || "";
          const thumb = o.slipDataUrl
            ? `<button type="button" class="slip-thumb-btn" data-view-slip="${escapeHtml(displayOrderId)}" title="คลิกดูสลิปขนาดเต็ม"><img src="${escapeHtml(o.slipDataUrl)}" alt="สลิป ${escapeHtml(displayOrderId)}" width="74" height="94" loading="lazy" decoding="async" /></button>`
            : `<button type="button" class="slip-thumb-btn" data-view-slip="${escapeHtml(displayOrderId)}" style="width:72px;height:92px;border:1px solid #EAE6E1;font-size:0.72rem;color:var(--muted);">ไม่มีสลิป</button>`;

          return `
            <div class="slip-admin-card" data-doc-id="${escapeHtml(firestoreDocId)}" data-order-id="${escapeHtml(displayOrderId)}">
              ${thumb}
              <div class="slip-card-meta">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <strong>${escapeHtml(displayOrderId)} · ${formatBaht(o.totalAmount)}</strong>
                  <span class="order-status-pill ${meta.cls}">${meta.label}</span>
                </div>
                <div style="font-size:0.76rem;color:var(--muted);">เวลา ${escapeHtml(dateTimeStr)} น. · ${escapeHtml(o.deliveryMethod || o.shippingCarrier || "-")}</div>

                <div class="slip-details-box">
                  <div><strong>ผู้รับ:</strong> ${escapeHtml(o.customerName)} · <strong>โทร:</strong> ${escapeHtml(o.contact)}</div>
                  <div><strong>ที่อยู่จัดส่ง:</strong> ${escapeHtml(fullAddr)}</div>
                  <div><strong>สินค้า:</strong> ${itemsDisplay}</div>
                  <div><strong>หมายเหตุ:</strong> ${escapeHtml(o.storeNote || "-")} ${Number(o.memberDiscountPct || 0) > 0 || Number(o.discount || 0) > 0 ? `· <strong>ส่วนลดสมาชิกสะสม${Number(o.memberDiscountPct || 0) > 0 ? ` (${Number(o.memberDiscountPct)}%)` : ""}:</strong> -${formatBaht(o.discount || 0)}` : ""}</div>
                  ${o.stockDeducted ? `<div style="color:#4A6B5D;font-weight:500;">ตัดสต็อกสินค้าแล้ว</div>` : ""}
                </div>

                <div class="slip-status-actions" role="group" aria-label="จัดการสถานะออเดอร์">
                  <button type="button" class="slip-status-btn btn-confirm-pack ${curStatus === "ยืนยันแล้ว (รอแพ็ก)" ? "active" : ""}" data-confirm-pack="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}">ยืนยันสลิป / รอแพ็ก</button>
                  <button type="button" class="slip-status-btn btn-shipping-slip ${curStatus === "กำลังจัดส่ง" ? "active" : ""}" data-shipping-order="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}">ส่งสินค้า / กำลังจัดส่ง</button>
                  <button type="button" class="slip-status-btn btn-cancel-slip ${curStatus === "ยกเลิก / สลิปไม่ถูกต้อง" ? "active" : ""}" data-cancel-order="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}">ยกเลิก / สลิปไม่ถูกต้อง</button>
                  <button type="button" class="slip-status-btn btn-delete-order" data-delete-order="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}">ลบออเดอร์</button>
                </div>

                <div class="slip-tracking-row">
                  <input type="text" class="slip-tracking-input" data-tracking-input="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}" value="${escapeHtml(o.trackingNumber || "")}" placeholder="เลขพัสดุ (Tracking Number)" aria-label="เลขพัสดุ ${escapeHtml(displayOrderId)}" />
                  <button type="button" class="btn-sm" data-ship-tracking="${escapeHtml(displayOrderId)}" data-doc-id="${escapeHtml(firestoreDocId)}" style="padding:5px 11px;font-size:0.74rem;white-space:nowrap;">บันทึกและแจ้งจัดส่งแล้ว</button>
                </div>

                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                  <button type="button" class="btn-outline-sm" data-view-slip="${escapeHtml(displayOrderId)}" style="padding:4px 9px;font-size:0.74rem;">ดูสลิปขนาดเต็ม</button>
                  <button type="button" class="btn-sm" data-print-label="${escapeHtml(displayOrderId)}" style="padding:4px 10px;font-size:0.74rem;">พิมพ์ใบปะหน้า (A6)</button>
                  ${
                    o.mapLink && /^https?:\/\//i.test(o.mapLink)
                      ? `<a href="${escapeHtml(o.mapLink)}" target="_blank" rel="noopener noreferrer" class="btn-outline-sm" style="padding:4px 10px;font-size:0.74rem;text-decoration:none;border-color:var(--blue-accent);color:var(--blue-accent);background:#FAF8F6;">เปิดหมุดนำทาง Google Maps</a>`
                      : ""
                  }
                </div>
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

["slip-filter-year", "slip-filter-month", "slip-filter-day", "slip-filter-carrier", "slip-filter-status"].forEach((id) => {
  document.getElementById(id)?.addEventListener("change", renderAdminSlips);
});
document.getElementById("slip-filter-reset")?.addEventListener("click", () => {
  ["slip-filter-year", "slip-filter-month", "slip-filter-day", "slip-filter-carrier", "slip-filter-status"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "all";
  });
  renderAdminSlips();
});
document.getElementById("admin-slips-container")?.addEventListener("click", async (e) => {
  try {
    const viewBtn = e.target.closest("[data-view-slip]");
    if (viewBtn) {
      openSlipLightbox(viewBtn.dataset.viewSlip);
      return;
    }
    const printBtn = e.target.closest("[data-print-label]");
    if (printBtn) {
      openShippingLabelModal(printBtn.dataset.printLabel);
      return;
    }
    const confirmBtn = e.target.closest("[data-confirm-pack]");
    if (confirmBtn) {
      const oid = confirmBtn.dataset.confirmPack;
      const docId = confirmBtn.dataset.docId || confirmBtn.closest(".slip-admin-card")?.dataset.docId || oid;
      await updateOrderRecord(
        oid,
        { status: "ยืนยันแล้ว (รอแพ็ก)" },
        { deductStock: true, docId, triggerBtn: confirmBtn }
      );
      return;
    }
    const shippingBtn = e.target.closest("[data-shipping-order]");
    if (shippingBtn) {
      const oid = shippingBtn.dataset.shippingOrder;
      const docId = shippingBtn.dataset.docId || shippingBtn.closest(".slip-admin-card")?.dataset.docId || oid;
      await updateOrderRecord(
        oid,
        { status: "กำลังจัดส่ง" },
        { docId, triggerBtn: shippingBtn }
      );
      return;
    }
    const cancelBtn = e.target.closest("[data-cancel-order]");
    if (cancelBtn) {
      const oid = cancelBtn.dataset.cancelOrder;
      const docId = cancelBtn.dataset.docId || cancelBtn.closest(".slip-admin-card")?.dataset.docId || oid;
      await updateOrderRecord(
        oid,
        { status: "ยกเลิก / สลิปไม่ถูกต้อง" },
        { restoreStock: true, docId, triggerBtn: cancelBtn }
      );
      return;
    }
    const deleteBtn = e.target.closest("[data-delete-order]");
    if (deleteBtn) {
      const oid = deleteBtn.dataset.deleteOrder;
      const docId = deleteBtn.dataset.docId || deleteBtn.closest(".slip-admin-card")?.dataset.docId || oid;
      await deleteOrderRecord(oid, { docId, triggerBtn: deleteBtn });
      return;
    }
    const shipBtn = e.target.closest("[data-ship-tracking]");
    if (shipBtn) {
      const oid = shipBtn.dataset.shipTracking;
      const docId = shipBtn.dataset.docId || shipBtn.closest(".slip-admin-card")?.dataset.docId || oid;
      const card = shipBtn.closest(".slip-admin-card");
      const inp = card?.querySelector(".slip-tracking-input") || document.querySelector(`[data-tracking-input="${CSS.escape(oid)}"]`);
      const trackingNumber = (inp?.value || "").trim();
      if (!trackingNumber) {
        showToast("กรุณากรอกเลขพัสดุ (Tracking Number) ก่อนกดแจ้งจัดส่งครับ");
        inp?.focus();
        return;
      }
      await updateOrderRecord(oid, { trackingNumber, status: "จัดส่งแล้ว" }, { deductStock: true, docId, triggerBtn: shipBtn });
    }
  } catch (clickErr) {
    console.error("Dashboard action button error:", clickErr);
    if (typeof window.alert === "function") {
      window.alert(`เกิดข้อผิดพลาดระหว่างกดปุ่ม: ${clickErr?.message || clickErr}`);
    }
  }
});
document.getElementById("admin-slips-container")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches("[data-tracking-input]")) {
    e.preventDefault();
    const oid = e.target.dataset.trackingInput;
    const docId = e.target.dataset.docId || e.target.closest(".slip-admin-card")?.dataset.docId || oid;
    const trackingNumber = e.target.value.trim();
    if (!trackingNumber) {
      showToast("กรุณากรอกเลขพัสดุก่อนกดบันทึกครับ");
      return;
    }
    updateOrderRecord(oid, { trackingNumber, status: "จัดส่งแล้ว" }, { deductStock: true, docId });
  }
});

function renderDashboard() {
  if (!isAdminAuthenticated()) return;
  const allOrders = getStoredOrders().filter((o) => o.channel !== "pos");
  const activeOrders = allOrders.filter(
    (o) => normalizeOrderStatus(o.status) !== "ยกเลิก / สลิปไม่ถูกต้อง"
  );
  const cancelledCount = allOrders.length - activeOrders.length;
  const totalOrders = activeOrders.length;
  const totalRevenue = activeOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const { visitors, pageviews } = getVisitorMetrics();

  let boysCount = 0;
  let girlsCount = 0;
  const sizeCounts = {};
  let memberDiscountOrdersCount = 0;
  let memberDiscountTotalSum = 0;

  activeOrders.forEach((o) => {
    const disc = Number(o.discount || 0);
    if (disc > 0) {
      memberDiscountOrdersCount += 1;
      memberDiscountTotalSum += disc;
    }

    if (Array.isArray(o.itemDetails)) {
      o.itemDetails.forEach((d) => {
        const qty = Number(d.qty || 1);
        if (d.category === "boys") boysCount += qty;
        if (d.category === "girls") girlsCount += qty;
        if (d.size) {
          sizeCounts[d.size] = (sizeCounts[d.size] || 0) + qty;
        }
      });
    }
  });

  let cloudBadgeText = "Firebase Cloud Connected";
  let cloudBadgeColor = "#4A6B5D";
  if (cloudConnectionState === "connecting") {
    cloudBadgeText = "กำลังเชื่อมต่อ Firebase...";
    cloudBadgeColor = "#525258";
  } else if (cloudConnectionState === "permission-denied") {
    cloudBadgeText = "ตรวจสอบ Firestore Rules";
    cloudBadgeColor = "#991b1b";
  } else if (cloudConnectionState === "error") {
    cloudBadgeText = "เชื่อมต่อชั่วคราวขัดข้อง";
    cloudBadgeColor = "#92400e";
  }

  const rulesAlertEl = document.getElementById("firestore-rules-alert");
  if (rulesAlertEl) {
    if (cloudConnectionState === "permission-denied") {
      rulesAlertEl.style.display = "block";
      rulesAlertEl.textContent = `Firestore ปฏิเสธสิทธิ์ (${cloudLastErrorMsg || "permission-denied"}) — กรุณาตรวจสอบ Firestore Security Rules ใน Firebase Console โปรเจกต์ fridaylabel-3eb75`;
    } else {
      rulesAlertEl.style.display = "none";
    }
  }

  const kpiEl = document.getElementById("dashboard-kpis");
  kpiEl.innerHTML = `
    <div class="kpi-card">
      <span>ยอดขายรวมจากออเดอร์จริง</span>
      <strong><span class="kpi-currency">฿</span>${Number(totalRevenue || 0).toLocaleString("th-TH")}</strong>
    </div>
    <div class="kpi-card">
      <span>จำนวนออเดอร์ทั้งหมด</span>
      <strong>${totalOrders} รายการ${cancelledCount > 0 ? ` <small style="font-size:0.72rem;color:#b91c1c;">(ยกเลิก ${cancelledCount})</small>` : ""}</strong>
    </div>
    <div class="kpi-card">
      <span>ผู้เข้าชมเว็บไซต์ (Visitors / Views)</span>
      <strong>${visitors} คน · ${pageviews} ครั้ง</strong>
    </div>
    <div class="kpi-card">
      <span>สถานะเชื่อมต่อฐานข้อมูล Cloud</span>
      <strong style="font-size: 1rem; margin-top: 8px; color: ${cloudBadgeColor};">${cloudBadgeText}</strong>
    </div>
  `;

  // Low Stock Alert Banner (stock <= 2)
  const lowAlerts = getLowStockAlerts(2);
  const lowBadge = document.getElementById("dash-low-badge");
  if (lowBadge) {
    lowBadge.style.display = lowAlerts.length > 0 ? "inline-block" : "none";
    lowBadge.textContent = String(lowAlerts.length);
  }
  const lowCardEl = document.getElementById("dash-low-stock-card");
  if (lowCardEl) {
    if (lowAlerts.length === 0) {
      lowCardEl.innerHTML = `
        <div class="low-stock-banner is-ok">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="color:#4A6B5D;font-size:0.9rem;">สถานะสต็อกปกติ: ทุกไซส์ยังเหลือมากกว่า 2 ชิ้น</strong>
            <button type="button" class="btn-outline-sm" data-dash-jump="inventory" style="padding:4px 10px;font-size:0.76rem;">จัดการสินค้า &amp; สต็อก →</button>
          </div>
        </div>
      `;
    } else {
      const chips = lowAlerts
        .slice(0, 12)
        .map(
          (a) =>
            `<span class="low-stock-chip ${a.qty === 0 ? "is-zero" : ""}">${a.qty === 0 ? "หมด:" : "เหลือ " + a.qty + ":"} ${escapeHtml(a.name)} [${escapeHtml(a.size)}]</span>`
        )
        .join("");
      lowCardEl.innerHTML = `
        <div class="low-stock-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong style="color:#991b1b;font-size:0.94rem;">แจ้งเตือนสินค้าใกล้หมดสต็อก (${lowAlerts.length} รายการไซซ์เหลือ ≤ 2 ชิ้น)</strong>
            <button type="button" class="btn-outline-sm" data-dash-jump="inventory" style="padding:4px 11px;font-size:0.78rem;border-color:#fca5a5;color:#991b1b;">เติมสต็อกเลย →</button>
          </div>
          <div class="low-stock-list">${chips}${lowAlerts.length > 12 ? `<span class="low-stock-chip">และอีก ${lowAlerts.length - 12} รายการ...</span>` : ""}</div>
        </div>
      `;
    }
  }

  const totalCategoryQty = boysCount + girlsCount;
  const boysPct = totalCategoryQty > 0 ? Math.round((boysCount / totalCategoryQty) * 100) : 50;
  const girlsPct = totalCategoryQty > 0 ? 100 - boysPct : 50;

  // Top Selling Sizes ranking
  const sortedSizes = Object.entries(sizeCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxSizeQty = sortedSizes.length > 0 ? sortedSizes[0][1] : 1;
  const topSizesHtml =
    sortedSizes.length === 0
      ? `<p style="font-size:0.84rem;color:var(--muted);">ยังไม่มีข้อมูลยอดขายแยกไซซ์ — จะคำนวณอัตโนมัติทันทีที่มีออเดอร์</p>`
      : sortedSizes
          .map(([sz, qty], idx) => {
            const pct = Math.max(8, Math.round((qty / maxSizeQty) * 100));
            return `
              <div class="chart-bar-row">
                <span style="width: 116px; display: inline-flex; gap: 6px; align-items: center;"><span>#${idx + 1}</span><strong>${escapeHtml(sz)}</strong></span>
                <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%;background:var(--slate-blue);"></div></div>
                <strong>${qty} ชิ้น</strong>
              </div>
            `;
          })
          .join("");

  const chartsEl = document.getElementById("dashboard-charts");
  chartsEl.innerHTML = `
    <div class="studio-box">
      <h4 style="margin-bottom: 10px;">สัดส่วนสินค้า Boys vs Girls (${totalCategoryQty > 0 ? "จากออเดอร์จริง" : "ยังไม่มีออเดอร์ — รอรับรายการแรก"})</h4>
      <div class="chart-bar-row">
        <span style="width: 110px;">Boys (${boysCount})</span>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width: ${totalCategoryQty > 0 ? boysPct : 0}%; background: #6F8CA3;"></div></div>
        <strong>${totalCategoryQty > 0 ? boysPct : 0}%</strong>
      </div>
      <div class="chart-bar-row">
        <span style="width: 110px;">Girls (${girlsCount})</span>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width: ${totalCategoryQty > 0 ? girlsPct : 0}%; background: #D8B4BC;"></div></div>
        <strong>${totalCategoryQty > 0 ? girlsPct : 0}%</strong>
      </div>
    </div>

    <div class="studio-box">
      <h4 style="margin-bottom: 8px;">ออเดอร์ล่าสุดบนระบบ</h4>
      ${
        allOrders.length === 0
          ? `<p style="font-size: 0.86rem; color: var(--muted);">ยังไม่มีรายการสั่งซื้อ ลองเพิ่มสินค้าลงตะกร้าและกดยืนยันเพื่อดูข้อมูลอัปเดตทันที!</p>`
          : allOrders
              .slice()
              .sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")))
              .slice(0, 4)
              .map(
                (o) => `
              <div style="display: flex; justify-content: space-between; font-size: 0.84rem; padding: 6px 0; border-bottom: 1px solid #EAE6E1;">
                <span><strong>${escapeHtml(o.orderId)}</strong> · ${escapeHtml(o.customerName)} (${escapeHtml(o.shippingCarrier || "-")})</span>
                <strong>${formatBaht(o.totalAmount)}</strong>
              </div>
            `
              )
              .join("")
      }
    </div>

    <div class="studio-box" id="dash-top-sizes-box">
      <h4 style="margin-bottom: 10px;">Top Selling Sizes (ไซซ์ขายดีอันดับต้น)</h4>
      ${topSizesHtml}
    </div>

    <div class="studio-box" id="dash-promo-stats-box">
      <h4 style="margin-bottom: 6px;">สถิติส่วนลดสมาชิกสะสม (3% / 5% / 10%)</h4>
      <div class="promo-stat-grid">
        <div class="promo-stat-card">
          <code>LOYALTY ORDERS</code>
          <strong>${memberDiscountOrdersCount} ออเดอร์</strong>
          <span>ออเดอร์ที่ได้รับสิทธิ์ส่วนลดสมาชิก</span>
        </div>
        <div class="promo-stat-card">
          <code>TOTAL SAVED</code>
          <strong>${formatBaht(memberDiscountTotalSum)}</strong>
          <span>มูลค่าส่วนลดสมาชิกรวมทั้งหมด</span>
        </div>
      </div>
    </div>
  `;

  renderAdminSlips();
  renderAdminInventory();
  renderAdminManager();
  if (activeDashTab === "pos") {
    renderPosTab();
  }
  if (activeDashTab === "logs" && isSuperAdminAuthenticated()) {
    renderAdminLogs();
  }
}

let adminLogsState = { items: [], error: null };

function recordAdminActivity(action, targetName, details = "") {
  try {
    if (!isAdminAuthenticated() || !window.fridayFirebaseDb?.logAdminActivity) return;
    window.fridayFirebaseDb.logAdminActivity({ action, targetName, details }).catch(() => {});
  } catch {}
}

window.handleFirebaseAdminLogsUpdate = function handleFirebaseAdminLogsUpdate(list, meta = {}) {
  adminLogsState = {
    items: Array.isArray(list) ? list : [],
    error: meta?.error || null
  };
  if (isSuperAdminAuthenticated() && activeDashTab === "logs") {
    renderAdminLogs();
  }
};

function renderAdminLogs() {
  const container = document.getElementById("admin-logs-container");
  const statusEl = document.getElementById("admin-logs-status");
  if (!container) return;

  if (!isSuperAdminAuthenticated()) {
    container.innerHTML = "";
    if (statusEl) {
      statusEl.style.display = "none";
      statusEl.textContent = "";
    }
    return;
  }

  if (statusEl) {
    if (adminLogsState.error) {
      statusEl.style.display = "block";
      statusEl.textContent = `ไม่สามารถดึงประวัติการทำงานจาก Firestore ได้ (${adminLogsState.error})`;
    } else {
      statusEl.style.display = "none";
      statusEl.textContent = "";
    }
  }

  if (!adminLogsState.items.length) {
    container.innerHTML = `<p style="font-size:0.86rem;color:var(--muted);padding:16px;background:var(--bg-ivory);border:1px solid var(--border);">ยังไม่มีประวัติการทำงานในระบบ (ทุกการเพิ่ม/แก้ไขสินค้า สต็อก ราคา หมวดหมู่ หรือออเดอร์ของแอดมินจะถูกบันทึกอัตโนมัติ)</p>`;
    return;
  }

  const rowsHtml = adminLogsState.items
    .map((log) => {
      const dt = log.createdAtMs ? new Date(log.createdAtMs) : new Date();
      const timeStr = Number.isNaN(dt.getTime())
        ? "-"
        : dt.toLocaleString("th-TH", {
            day: "2-digit",
            month: "2-digit",
            year: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          });
      return `
        <tr>
          <td class="audit-col-time">${escapeHtml(timeStr)}</td>
          <td>
            <div style="font-weight:500;color:var(--ink-strong);">${escapeHtml(log.adminName || "-")}</div>
            <div style="font-size:0.75rem;color:var(--muted);">${escapeHtml(log.adminEmail || "-")}</div>
          </td>
          <td><span class="audit-action-badge">${escapeHtml(log.action || "-")}</span></td>
          <td style="font-weight:500;color:var(--ink);">${escapeHtml(log.targetName || "-")}</td>
          <td style="color:var(--muted);">${escapeHtml(log.details || "-")}</td>
        </tr>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="pos-history-table-wrap">
      <table class="pos-history-table audit-log-table" aria-label="ประวัติการทำงานผู้ดูแลระบบ">
        <thead>
          <tr>
            <th>วัน-เวลา</th>
            <th>ผู้ดำเนินการ</th>
            <th>การกระทำ</th>
            <th>รายการเป้าหมาย</th>
            <th>รายละเอียด</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

document.getElementById("admin-logs-refresh-btn")?.addEventListener("click", () => {
  if (!isSuperAdminAuthenticated()) return;
  window.fridayFirebaseDb?.refreshAdminLogs?.();
  renderAdminLogs();
  showToast("กำลังซิงค์ประวัติการทำงานล่าสุด...");
});

function renderAdminManager() {
  const sectionEl = document.getElementById("admin-management-section");
  const listEl = document.getElementById("admin-emails-list");
  if (!sectionEl || !listEl) return;

  if (!isSuperAdminAuthenticated()) {
    sectionEl.style.display = "none";
    listEl.innerHTML = "";
    return;
  }

  sectionEl.style.display = "";
  const sorted = [
    ADMIN_OWNER_EMAIL,
    ...adminEmailsList.filter((em) => em && em.toLowerCase() !== ADMIN_OWNER_EMAIL).sort()
  ];

  listEl.innerHTML = sorted
    .map((email) => {
      const isSuper = email.toLowerCase() === ADMIN_OWNER_EMAIL;
      return `
        <div class="admin-email-row">
          <div class="admin-email-info">
            <span class="admin-email-addr">${escapeHtml(email)}</span>
            <span class="admin-role-badge ${isSuper ? "is-super" : "is-admin"}">
              ${isSuper ? "Super Admin (หลัก)" : "Admin"}
            </span>
          </div>
          ${
            isSuper
              ? ""
              : `<button type="button" class="btn-outline-sm dash-btn-cancel admin-remove-btn" data-remove-admin-email="${escapeHtml(email)}">ลบสิทธิ์</button>`
          }
        </div>
      `;
    })
    .join("");
}

document.getElementById("add-admin-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isSuperAdminAuthenticated()) {
    showToast("สงวนสิทธิ์เฉพาะ Super Admin (propolovexyz@gmail.com) เท่านั้น");
    return;
  }
  const input = document.getElementById("admin-email-input");
  const btn = document.getElementById("add-admin-btn");
  const email = (input?.value || "").trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("กรุณากรอกอีเมล Gmail ให้ถูกต้อง");
    return;
  }
  if (!window.fridayFirebaseDb?.addAdminEmail) {
    showToast("ระบบ Firestore ยังไม่พร้อมใช้งาน");
    return;
  }
  if (btn) {
    btn.disabled = true;
    btn.textContent = "กำลังเพิ่มสิทธิ์...";
  }
  try {
    const updatedList = await window.fridayFirebaseDb.addAdminEmail(email);
    adminEmailsList = updatedList;
    saveAdminEmailsCache(adminEmailsList);
    if (input) input.value = "";
    renderAdminManager();
    showToast(`เพิ่มสิทธิ์ผู้ดูแลระบบให้ ${email} เรียบร้อยแล้ว`);
  } catch (err) {
    showToast(err?.message || "ไม่สามารถเพิ่มผู้ดูแลระบบได้");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "เพิ่มผู้ดูแลระบบ";
    }
  }
});

document.getElementById("admin-emails-list")?.addEventListener("click", async (e) => {
  const removeBtn = e.target.closest("[data-remove-admin-email]");
  if (!removeBtn) return;
  if (!isSuperAdminAuthenticated()) {
    showToast("สงวนสิทธิ์เฉพาะ Super Admin เท่านั้น");
    return;
  }
  const targetEmail = (removeBtn.dataset.removeAdminEmail || "").trim().toLowerCase();
  if (!targetEmail || targetEmail === ADMIN_OWNER_EMAIL) return;
  if (!confirm(`ต้องการลบสิทธิ์ผู้ดูแลระบบของ "${targetEmail}" ใช่หรือไม่?`)) return;
  if (!window.fridayFirebaseDb?.removeAdminEmail) return;

  removeBtn.disabled = true;
  removeBtn.textContent = "กำลังลบ...";
  try {
    const updatedList = await window.fridayFirebaseDb.removeAdminEmail(targetEmail);
    adminEmailsList = updatedList;
    saveAdminEmailsCache(adminEmailsList);
    renderAdminManager();
    showToast(`ลบสิทธิ์ผู้ดูแลระบบของ ${targetEmail} แล้ว`);
  } catch (err) {
    removeBtn.disabled = false;
    removeBtn.textContent = "ลบสิทธิ์";
    showToast(err?.message || "ไม่สามารถลบสิทธิ์ผู้ดูแลระบบได้");
  }
});

// ============================================================================
// DASHBOARD SUB-TABS & FIRESTORE PRODUCT/STOCK MANAGER
// ============================================================================
let activeDashTab = "overview";

function switchDashTab(tabName) {
  if (tabName === "inventory") activeDashTab = "inventory";
  else if (tabName === "pos") activeDashTab = "pos";
  else if (tabName === "logs" && isSuperAdminAuthenticated()) activeDashTab = "logs";
  else activeDashTab = "overview";

  document.querySelectorAll("[data-dash-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.dashTab === activeDashTab);
  });
  const ov = document.getElementById("dash-panel-overview");
  const inv = document.getElementById("dash-panel-inventory");
  const pos = document.getElementById("dash-panel-pos");
  const logs = document.getElementById("dash-panel-logs");
  if (ov) ov.style.display = activeDashTab === "overview" ? "block" : "none";
  if (inv) inv.style.display = activeDashTab === "inventory" ? "block" : "none";
  if (pos) pos.style.display = activeDashTab === "pos" ? "block" : "none";
  if (logs) logs.style.display = activeDashTab === "logs" && isSuperAdminAuthenticated() ? "block" : "none";

  if (activeDashTab !== "pos") {
    stopPosCameraScanner();
  }
  if (activeDashTab === "inventory") {
    renderAdminInventory();
  } else if (activeDashTab === "pos") {
    renderPosTab();
    if (window.innerWidth > 860) {
      setTimeout(() => document.getElementById("pos-barcode-input")?.focus(), 40);
    }
  } else if (activeDashTab === "logs" && isSuperAdminAuthenticated()) {
    window.fridayFirebaseDb?.refreshAdminLogs?.();
    renderAdminLogs();
  }
}

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-dash-tab]");
  if (tabBtn) {
    switchDashTab(tabBtn.dataset.dashTab);
    return;
  }
  const jumpBtn = e.target.closest("[data-dash-jump]");
  if (jumpBtn) {
    switchDashTab(jumpBtn.dataset.dashJump);
  }
});

async function persistProductRecord(prodRecord, toastMsg = "บันทึกข้อมูลสินค้าลง Firestore แล้ว", auditMeta = null) {
  const normalized = normalizeProductRecord(prodRecord);
  const idx = products.findIndex((p) => String(p.id) === String(normalized.id));
  if (idx >= 0) {
    products[idx] = normalized;
  } else {
    products.push(normalized);
  }
  updateStoreFilterBadges();
  renderProducts();
  renderDashboard();

  if (window.fridayFirebaseDb?.saveProduct) {
    try {
      await window.fridayFirebaseDb.saveProduct(normalized);
      if (auditMeta && auditMeta.action) {
        recordAdminActivity(auditMeta.action, auditMeta.targetName || normalized.name, auditMeta.details || "");
      }
      showToast(toastMsg);
    } catch (err) {
      console.warn("Firestore saveProduct error:", err?.code || err?.message);
      showToast(`อัปเดตหน้าเว็บแล้ว แต่ซิงค์ Firestore ไม่สำเร็จ (${err?.code || err?.message})`);
    }
  } else {
    showToast(toastMsg);
  }
}

function renderAdminInventory() {
  const listEl = document.getElementById("admin-inventory-list");
  if (!listEl || !isAdminAuthenticated()) return;

  const q = (document.getElementById("inv-search-input")?.value || "").trim().toLowerCase();
  const catFilter = document.getElementById("inv-filter-cat")?.value || "all";

  const filtered = products.filter((p) => {
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.kindLabel || "").toLowerCase().includes(q) ||
      (p.fabric || "").toLowerCase().includes(q);
    if (!matchQ) return false;
    if (catFilter === "low") {
      return p.isActive !== false && p.sizes.some((sz) => getSizeStock(p, sz) <= 2);
    }
    if (catFilter === "paused") {
      return p.isActive === false;
    }
    if (catFilter !== "all") {
      return p.category === catFilter;
    }
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.88rem;color:var(--muted);padding:14px;background:var(--bg-ivory);border:1px solid var(--border);border-radius:0px;">ไม่พบสินค้าในเงื่อนไขที่เลือก</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((p) => {
      const isActive = p.isActive !== false;
      const sizeBoxes = p.sizes
        .map((sz) => {
          const st = getSizeStock(p, sz);
          const boxCls = st === 0 ? "is-zero" : st <= 2 ? "is-low" : "";
          return `
            <div class="inv-size-box ${boxCls}">
              <label for="inv-st-${escapeHtml(String(p.id))}-${escapeHtml(sz)}">${escapeHtml(sz)}</label>
              <input type="number" min="0" max="999" id="inv-st-${escapeHtml(String(p.id))}-${escapeHtml(sz)}" data-inv-size-pid="${escapeHtml(String(p.id))}" data-inv-size="${escapeHtml(sz)}" value="${st}" />
            </div>
          `;
        })
        .join("");

      return `
        <div class="inv-item-card ${isActive ? "" : "is-paused"}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(getProductImageAlt(p))}" class="inv-item-thumb" width="76" height="98" loading="lazy" decoding="async" />
          <div>
            <div class="inv-item-head">
              <div>
                <strong style="font-size:0.96rem;color:var(--ink-strong);">${escapeHtml(p.name)}</strong>
                <div style="font-size:0.76rem;color:var(--muted);margin-top:2px;">
                  ${escapeHtml(p.label)} · ${escapeHtml(p.kindLabel || p.kind)} · รหัส #${escapeHtml(String(p.id))}
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <button type="button" class="inv-toggle-btn ${isActive ? "is-active" : "is-paused"}" data-inv-toggle="${escapeHtml(String(p.id))}">
                  ${isActive ? "เปิดขายอยู่" : "ปิดการขาย"}
                </button>
                <button type="button" class="btn-outline-sm" data-inv-barcode="${escapeHtml(String(p.id))}" style="padding:5px 11px;font-size:0.76rem;">บาร์โค้ด 13 หลัก</button>
                <button type="button" class="btn-outline-sm" data-inv-edit="${escapeHtml(String(p.id))}" style="padding:5px 11px;font-size:0.76rem;">แก้ไขข้อมูล</button>
              </div>
            </div>

            <div class="inv-stock-grid">${sizeBoxes}</div>

            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <label style="font-size:0.8rem;color:var(--muted);">
                ราคาขาย (฿):
                <input type="number" min="1" class="inv-price-input" data-inv-price="${escapeHtml(String(p.id))}" value="${Number(p.price)}" />
              </label>
              <button type="button" class="btn-sm" data-inv-save="${escapeHtml(String(p.id))}" style="padding:6px 14px;font-size:0.78rem;">บันทึกสต็อก &amp; ราคา</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function compressProductImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const maxHeight = 1000;
        let w = img.width || 800;
        let h = img.height || 800;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        if (h > maxHeight) {
          w = Math.round((w * maxHeight) / h);
          h = maxHeight;
        }
        const encodeAt = (tw, th, q) => {
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, tw);
          canvas.height = Math.max(1, th);
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL("image/jpeg", q);
        };
        let dataUrl = encodeAt(w, h, 0.78);
        if (dataUrl.length > 720000) {
          const scale = Math.min(0.78, 640 / Math.max(1, w));
          dataUrl = encodeAt(Math.round(w * scale), Math.round(h * scale), 0.65);
        }
        if (dataUrl.length > 720000) {
          dataUrl = encodeAt(Math.round(w * 0.55), Math.round(h * 0.55), 0.55);
        }
        resolve({ dataUrl, width: w, height: h });
      };
      img.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้"));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("ไม่สามารถเปิดไฟล์รูปภาพได้"));
    reader.readAsDataURL(file);
  });
}

function openProductEditorModal(productId = null) {
  const existing = productId !== null ? products.find((p) => String(p.id) === String(productId)) : null;
  const nextId = existing
    ? existing.id
    : products.reduce((mx, p) => Math.max(mx, Number(p.id) || 0), 18) + 1;
  const sizesStr = existing ? existing.sizes.join(", ") : "2-3Y, 4-5Y, 6-7Y, 8-9Y, 10-11Y";
  const initialImage = existing?.image || "./assets/prod-girl-dress.jpg";

  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <h3>${existing ? `แก้ไขสินค้า #${escapeHtml(String(existing.id))}` : "เพิ่มสินค้าใหม่ลง Firestore"}</h3>
      <button type="button" class="btn-outline-sm" id="pe-close-btn" aria-label="ปิดหน้าต่าง">&times;</button>
    </div>
    <form id="product-editor-form">
      <div class="form-group">
        <label for="pe-name">ชื่อสินค้า *</label>
        <input type="text" id="pe-name" value="${escapeHtml(existing?.name || "")}" placeholder="เช่น Pastel Silk Party Dress" required />
      </div>
      <div class="address-grid-2">
        <div class="form-group">
          <label for="pe-category">หมวดหมู่ *</label>
          <select id="pe-category">
            <option value="boys" ${existing?.category === "boys" ? "selected" : ""}>Boys (เด็กผู้ชาย)</option>
            <option value="girls" ${existing?.category === "girls" ? "selected" : ""}>Girls (เด็กผู้หญิง)</option>
            <option value="unisex" ${existing?.category === "unisex" ? "selected" : ""}>Unisex (ชาย/หญิง)</option>
          </select>
        </div>
        <div class="form-group">
          <div class="pe-label-action-row">
            <label for="pe-kind">ประเภท *</label>
            <button type="button" class="pe-inline-add-btn" id="pe-add-category-btn">+ เพิ่มหมวดหมู่</button>
          </div>
          <select id="pe-kind">
            ${renderProductKindSelectOptions(existing?.kind || "set")}
          </select>
          <div id="pe-new-cat-box" class="pe-new-cat-box" style="display: none;">
            <label for="pe-new-cat-label" style="font-size: 0.78rem; color: var(--ink); font-weight: 500;">สร้างหมวดหมู่สินค้าใหม่ลง Firestore</label>
            <input type="text" id="pe-new-cat-label" placeholder="ชื่อหมวดหมู่ เช่น ชุดว่ายน้ำ" />
            <input type="text" id="pe-new-cat-slug" placeholder="Slug / Key (ไม่บังคับ เช่น swimwear)" />
            <div id="pe-new-cat-status" class="pe-new-cat-status"></div>
            <div class="pe-new-cat-actions">
              <button type="button" class="btn-outline-sm" id="pe-cancel-cat-btn">ยกเลิก</button>
              <button type="button" class="btn-sm" id="pe-save-cat-btn">บันทึกหมวดหมู่</button>
            </div>
          </div>
        </div>
      </div>
      <div class="address-grid-2">
        <div class="form-group">
          <label for="pe-price">ราคา (บาท) *</label>
          <input type="number" id="pe-price" min="1" value="${Number(existing?.price || 1590)}" required />
        </div>
        <div class="form-group">
          <label for="pe-wedding">คอลเลกชันงานแต่ง</label>
          <select id="pe-wedding">
            <option value="false" ${!existing?.isWedding ? "selected" : ""}>แฟชั่นทั่วไป</option>
            <option value="true" ${existing?.isWedding ? "selected" : ""}>ชุดงานแต่ง (Wedding)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="pe-sizes">ไซส์ทั้งหมด (คั่นด้วยจุลภาค ,) *</label>
        <input type="text" id="pe-sizes" value="${escapeHtml(sizesStr)}" required />
      </div>
      <div class="form-group">
        <label for="pe-fabric">เนื้อผ้า / จุดเด่น</label>
        <input type="text" id="pe-fabric" value="${escapeHtml(existing?.fabric || "Organic Cotton Blend")}" />
      </div>
      <div class="form-group">
        <label for="pe-image">ลิงก์รูปภาพ หรือ path ใน assets *</label>
        <input type="text" id="pe-image" value="${escapeHtml(initialImage)}" placeholder="./assets/... หรือ https://... หรืออัปโหลดรูปด้านล่าง" required />
        <div class="pe-upload-box">
          <div class="pe-upload-controls">
            <input type="file" id="pe-image-file" accept="image/*" class="pe-file-input-hidden" />
            <label for="pe-image-file" class="pe-file-btn">อัปโหลดรูปภาพจากเครื่อง / มือถือ</label>
            <button type="button" class="btn-outline-sm" id="pe-reset-img-btn" style="display:none;">ใช้ลิงก์เดิม</button>
          </div>
          <div id="pe-upload-status" class="pe-upload-status">รองรับ JPG / PNG / WebP · ย่อขนาดอัตโนมัติไม่เกิน 800px เพื่อไม่เกินลิมิต 1 MB ของ Firestore</div>
          <div id="pe-preview-wrap" class="pe-preview-wrap">
            <img id="pe-image-preview" class="pe-image-preview" src="${escapeHtml(initialImage)}" alt="ตัวอย่างรูปภาพสินค้า" decoding="async" />
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="pe-desc">คำอธิบายสินค้า</label>
        <textarea id="pe-desc" rows="2">${escapeHtml(existing?.desc || "ปักโลโก้ Friday Label ประจำแบรนด์ ผ้านุ่มละมุนใส่สบาย")}</textarea>
      </div>
      <div class="pe-modal-footer ${existing && isAdminAuthenticated() ? "" : "is-create"}">
        ${
          existing && isAdminAuthenticated()
            ? `<button type="button" class="btn-danger-outline" id="pe-delete-btn">ลบสินค้า</button>`
            : ""
        }
        <div class="pe-modal-actions">
          <button type="button" class="btn-outline-sm" id="pe-cancel-btn">ยกเลิก</button>
          <button type="submit" class="btn-primary" id="pe-submit-btn">บันทึกขึ้น Firestore</button>
        </div>
      </div>
    </form>
  `,
    { disableBackdropClose: true }
  );

  const peImageInput = document.getElementById("pe-image");
  const peFileInput = document.getElementById("pe-image-file");
  const peResetBtn = document.getElementById("pe-reset-img-btn");
  const peStatusEl = document.getElementById("pe-upload-status");
  const pePreviewWrap = document.getElementById("pe-preview-wrap");
  const pePreviewImg = document.getElementById("pe-image-preview");
  const peSubmitBtn = document.getElementById("pe-submit-btn");

  const peKindSelectEl = document.getElementById("pe-kind");
  const peAddCatBtn = document.getElementById("pe-add-category-btn");
  const peNewCatBox = document.getElementById("pe-new-cat-box");
  const peNewCatLabelEl = document.getElementById("pe-new-cat-label");
  const peNewCatSlugEl = document.getElementById("pe-new-cat-slug");
  const peNewCatStatusEl = document.getElementById("pe-new-cat-status");
  const peSaveCatBtn = document.getElementById("pe-save-cat-btn");
  const peCancelCatBtn = document.getElementById("pe-cancel-cat-btn");

  const closeNewCatBox = () => {
    if (peNewCatBox) peNewCatBox.style.display = "none";
    if (peNewCatLabelEl) peNewCatLabelEl.value = "";
    if (peNewCatSlugEl) peNewCatSlugEl.value = "";
    if (peNewCatStatusEl) {
      peNewCatStatusEl.textContent = "";
      peNewCatStatusEl.classList.remove("is-error");
    }
  };

  peAddCatBtn?.addEventListener("click", () => {
    if (!peNewCatBox) return;
    const isHidden = peNewCatBox.style.display === "none";
    if (isHidden) {
      peNewCatBox.style.display = "flex";
      peNewCatLabelEl?.focus();
    } else {
      closeNewCatBox();
    }
  });

  peCancelCatBtn?.addEventListener("click", closeNewCatBox);

  const handleSaveNewCategory = async () => {
    const rawLabel = (peNewCatLabelEl?.value || "").trim();
    const rawSlug = (peNewCatSlugEl?.value || "").trim();
    if (!rawLabel) {
      if (peNewCatStatusEl) {
        peNewCatStatusEl.textContent = "กรุณากรอกชื่อหมวดหมู่ก่อนบันทึก";
        peNewCatStatusEl.classList.add("is-error");
      }
      peNewCatLabelEl?.focus();
      return;
    }

    if (peSaveCatBtn) {
      peSaveCatBtn.disabled = true;
      peSaveCatBtn.textContent = "กำลังบันทึก...";
    }
    if (peNewCatStatusEl) {
      peNewCatStatusEl.classList.remove("is-error");
      peNewCatStatusEl.textContent = "";
    }

    try {
      let savedEntry;
      if (window.fridayFirebaseDb?.saveCategory) {
        savedEntry = await window.fridayFirebaseDb.saveCategory({ label: rawLabel, slug: rawSlug });
      } else {
        const cleanSlug = generateCategorySlug(rawSlug, rawLabel, productCategories.map((c) => c.slug));
        savedEntry = { id: cleanSlug, slug: cleanSlug, label: rawLabel, kindLabel: rawLabel, builtin: false };
      }
      productCategories = mergeProductCategories([...productCategories, savedEntry]);
      saveProductCategoriesCache(productCategories);
      if (peKindSelectEl) {
        peKindSelectEl.innerHTML = renderProductKindSelectOptions(savedEntry.slug);
        peKindSelectEl.value = savedEntry.slug;
      }
      updateStoreFilterBadges();
      closeNewCatBox();
      showToast(`เพิ่มหมวดหมู่ "${savedEntry.label}" ลง Firestore แล้ว`);
      recordAdminActivity("เพิ่มหมวดหมู่", savedEntry.label, `slug: ${savedEntry.slug}`);
    } catch (err) {
      console.error("Save category error:", err?.code || err?.message, err);
      if (peNewCatStatusEl) {
        peNewCatStatusEl.textContent = err?.message || "ไม่สามารถบันทึกหมวดหมู่ได้";
        peNewCatStatusEl.classList.add("is-error");
      }
      showToast(err?.message || "เพิ่มหมวดหมู่ไม่สำเร็จ");
    } finally {
      if (peSaveCatBtn) {
        peSaveCatBtn.disabled = false;
        peSaveCatBtn.textContent = "บันทึกหมวดหมู่";
      }
    }
  };

  peSaveCatBtn?.addEventListener("click", handleSaveNewCategory);
  [peNewCatLabelEl, peNewCatSlugEl].forEach((inp) => {
    inp?.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        handleSaveNewCategory();
      }
    });
  });

  const updatePreviewImage = (srcVal) => {
    if (!pePreviewImg || !pePreviewWrap) return;
    const trimmed = String(srcVal || "").trim();
    if (!trimmed) {
      pePreviewWrap.style.display = "none";
      pePreviewImg.removeAttribute("src");
      return;
    }
    pePreviewWrap.style.display = "flex";
    pePreviewImg.src = trimmed;
  };

  pePreviewImg?.addEventListener("error", () => {
    if (peStatusEl) {
      peStatusEl.textContent = "ไม่สามารถโหลดภาพตัวอย่างจากลิงก์นี้ได้ กรุณาตรวจสอบ path หรืออัปโหลดไฟล์ใหม่";
      peStatusEl.classList.add("is-error");
    }
  });
  pePreviewImg?.addEventListener("load", () => {
    if (peStatusEl) peStatusEl.classList.remove("is-error");
  });

  peImageInput?.addEventListener("input", (ev) => {
    updatePreviewImage(ev.target.value);
    if (peResetBtn) {
      peResetBtn.style.display = ev.target.value.trim() !== initialImage ? "inline-flex" : "none";
    }
  });

  peResetBtn?.addEventListener("click", () => {
    if (peImageInput) peImageInput.value = initialImage;
    if (peFileInput) peFileInput.value = "";
    updatePreviewImage(initialImage);
    peResetBtn.style.display = "none";
    if (peStatusEl) {
      peStatusEl.classList.remove("is-error");
      peStatusEl.textContent = "คืนค่าลิงก์รูปภาพเดิมเรียบร้อยแล้ว";
    }
  });

  peFileInput?.addEventListener("change", async (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (peSubmitBtn) peSubmitBtn.disabled = true;
    if (peStatusEl) {
      peStatusEl.classList.remove("is-error");
      peStatusEl.textContent = "กำลังย่อขนาดและบีบอัดรูปภาพ...";
    }
    try {
      const { dataUrl, width, height } = await compressProductImage(file);
      if (dataUrl.length > 900000) {
        throw new Error("ขนาดไฟล์รูปหลังบีบอัดยังใหญ่เกินลิมิต Firestore กรุณาเลือกรูปอื่น");
      }
      if (peImageInput) peImageInput.value = dataUrl;
      updatePreviewImage(dataUrl);
      if (peResetBtn) peResetBtn.style.display = "inline-flex";
      const approxKb = Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024));
      if (peStatusEl) {
        peStatusEl.textContent = `พร้อมบันทึก: ${width}×${height}px · ขนาดประมาณ ${approxKb} KB (Base64 JPG)`;
      }
    } catch (err) {
      if (peStatusEl) {
        peStatusEl.textContent = err?.message || "เกิดข้อผิดพลาดในการบีบอัดรูปภาพ";
        peStatusEl.classList.add("is-error");
      }
      showToast(err?.message || "ไม่สามารถประมวลผลรูปภาพได้");
    } finally {
      if (peSubmitBtn) peSubmitBtn.disabled = false;
    }
  });

  const editorFieldIds = [
    "pe-name",
    "pe-category",
    "pe-kind",
    "pe-price",
    "pe-wedding",
    "pe-sizes",
    "pe-fabric",
    "pe-image",
    "pe-desc"
  ];
  const getEditorSnapshot = () =>
    editorFieldIds.map((fid) => String(document.getElementById(fid)?.value ?? ""));
  const initialEditorSnapshot = getEditorSnapshot();
  const hasUnsavedEditorChanges = () => {
    const cur = getEditorSnapshot();
    return cur.some((val, idx) => val !== initialEditorSnapshot[idx]);
  };
  const handleEditorCloseRequest = () => {
    if (hasUnsavedEditorChanges()) {
      if (!confirm("มีการกรอกหรือแก้ไขข้อมูลสินค้าที่ยังไม่ได้บันทึก ต้องการปิดหน้าต่างนี้หรือไม่?")) {
        return;
      }
    }
    closeModal();
  };

  document.getElementById("pe-close-btn")?.addEventListener("click", handleEditorCloseRequest);
  document.getElementById("pe-cancel-btn")?.addEventListener("click", handleEditorCloseRequest);
  document.getElementById("pe-delete-btn")?.addEventListener("click", async () => {
    if (!existing) return;
    if (!isAdminAuthenticated()) {
      showToast("สิทธิ์ไม่เพียงพอ: เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถลบสินค้าได้");
      return;
    }
    const targetName = existing.name || `#${existing.id}`;
    if (!confirm(`คุณแน่ใจหรือไม่ที่จะลบสินค้า "${targetName}" ออกจากระบบ? การกระทำนี้ไม่สามารถย้อนกลับได้`)) {
      return;
    }
    if (!window.fridayFirebaseDb?.deleteProduct) {
      showToast("ระบบ Firestore ยังไม่พร้อมใช้งาน");
      return;
    }

    const delBtn = document.getElementById("pe-delete-btn");
    const cancelBtn = document.getElementById("pe-cancel-btn");
    if (delBtn) {
      delBtn.disabled = true;
      delBtn.textContent = "กำลังลบสินค้า...";
    }
    if (peSubmitBtn) peSubmitBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;

    try {
      await window.fridayFirebaseDb.deleteProduct(existing.id);
      const delIdStr = String(existing.id);
      deletedCatalogIds.add(delIdStr);
      products = products.filter((item) => String(item.id) !== delIdStr);
      updateStoreFilterBadges();
      renderProducts();
      renderDashboard();
      closeModal();
      showToast(`ลบสินค้า "${targetName}" ออกจากระบบแล้ว`);
      recordAdminActivity("ลบสินค้า", targetName, `รหัส #${existing.id} · ราคาเดิม ${formatBaht(existing.price)}`);
    } catch (err) {
      console.error("Delete product error:", err?.code || err?.message, err);
      if (delBtn) {
        delBtn.disabled = false;
        delBtn.textContent = "ลบสินค้า";
      }
      if (peSubmitBtn) peSubmitBtn.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      showToast(`ลบสินค้าไม่สำเร็จ: ${err?.message || err?.code || "Unknown error"}`);
    }
  });
  document.getElementById("product-editor-form")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const cat = document.getElementById("pe-category").value;
    const kind = document.getElementById("pe-kind").value;
    const labelMap = { boys: "เด็กผู้ชาย · Boys", girls: "เด็กผู้หญิง · Girls", unisex: "Unisex · ชาย/หญิง" };
    const parsedSizes = document
      .getElementById("pe-sizes")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const updated = {
      ...(existing || {}),
      id: nextId,
      name: document.getElementById("pe-name").value.trim(),
      category: cat,
      kind,
      isWedding: document.getElementById("pe-wedding").value === "true",
      label: labelMap[cat] || "Unisex",
      kindLabel: getProductKindDisplayLabel(kind),
      price: Number(document.getElementById("pe-price").value || 0),
      sizes: parsedSizes.length > 0 ? parsedSizes : ["Free Size"],
      fabric: document.getElementById("pe-fabric").value.trim(),
      image: document.getElementById("pe-image").value.trim(),
      desc: document.getElementById("pe-desc").value.trim(),
      stockNote: existing?.stockNote || "Friday Label · พร้อมส่ง",
      sizeStock: createDefaultSizeStock(parsedSizes.length > 0 ? parsedSizes : ["Free Size"], existing?.sizeStock || {}),
      sizeBarcodes: buildSizeBarcodes(nextId, parsedSizes.length > 0 ? parsedSizes : ["Free Size"], existing?.sizeBarcodes || {}),
      isActive: existing ? existing.isActive !== false : true
    };
    closeModal();
    let prodAuditMeta;
    if (!existing) {
      prodAuditMeta = {
        action: "เพิ่มสินค้า",
        targetName: updated.name,
        details: `หมวด ${updated.kindLabel || updated.kind} · ราคา ${formatBaht(updated.price)} · รหัส #${updated.id}`
      };
    } else {
      const diffs = [];
      if (Number(existing.price) !== Number(updated.price)) {
        diffs.push(`ราคา ${formatBaht(existing.price)} → ${formatBaht(updated.price)}`);
      }
      if (existing.name !== updated.name) {
        diffs.push(`ชื่อ ${existing.name} → ${updated.name}`);
      }
      if (existing.kind !== updated.kind) {
        diffs.push(`หมวด ${existing.kindLabel || existing.kind} → ${updated.kindLabel || updated.kind}`);
      }
      if (existing.category !== updated.category) {
        diffs.push(`กลุ่ม ${existing.category} → ${updated.category}`);
      }
      if ((existing.sizes || []).join(",") !== (updated.sizes || []).join(",")) {
        diffs.push(`ปรับรายการไซซ์ (${updated.sizes.join(", ")})`);
      }
      if ((existing.fabric || "") !== (updated.fabric || "")) {
        diffs.push("แก้รายละเอียดเนื้อผ้า");
      }
      const onlyPriceChanged = diffs.length === 1 && Number(existing.price) !== Number(updated.price);
      prodAuditMeta = {
        action: onlyPriceChanged ? "แก้ราคา" : "แก้ไขข้อมูลสินค้า",
        targetName: updated.name,
        details: diffs.length > 0 ? diffs.join(" · ") : `บันทึกข้อมูลสินค้า #${updated.id}`
      };
    }
    await persistProductRecord(
      updated,
      existing ? `อัปเดตสินค้า "${updated.name}" ลง Firestore แล้ว` : `เพิ่มสินค้าใหม่ "${updated.name}" ลง Firestore แล้ว`,
      prodAuditMeta
    );
  });
}

document.getElementById("inv-search-input")?.addEventListener("input", renderAdminInventory);
document.getElementById("inv-filter-cat")?.addEventListener("change", renderAdminInventory);
document.getElementById("inv-add-product-btn")?.addEventListener("click", () => openProductEditorModal(null));
document.getElementById("inv-seed-cloud-btn")?.addEventListener("click", async () => {
  if (!window.fridayFirebaseDb?.seedProducts) return;
  try {
    await window.fridayFirebaseDb.seedProducts(products);
    showToast(`ซิงค์สินค้าทั้งหมด ${products.length} รายการขึ้น Firestore เรียบร้อยแล้ว`);
  } catch (err) {
    showToast(`ซิงค์ไม่สำเร็จ: ${err?.code || err?.message}`);
  }
});

document.getElementById("admin-inventory-list")?.addEventListener("click", async (e) => {
  const toggleBtn = e.target.closest("[data-inv-toggle]");
  if (toggleBtn) {
    const pid = toggleBtn.dataset.invToggle;
    const prod = products.find((p) => String(p.id) === String(pid));
    if (!prod) return;
    const nextActive = prod.isActive === false;
    await persistProductRecord(
      { ...prod, isActive: nextActive },
      nextActive ? `เปิดการขาย "${prod.name}" แล้ว` : `ปิดการขาย "${prod.name}" ชั่วคราวแล้ว`,
      {
        action: "เปิด/ปิดการขาย",
        targetName: prod.name,
        details: `${prod.isActive === false ? "ปิดการขาย" : "เปิดขายอยู่"} → ${nextActive ? "เปิดขายอยู่" : "ปิดการขาย"}`
      }
    );
    return;
  }

  const editBtn = e.target.closest("[data-inv-edit]");
  if (editBtn) {
    openProductEditorModal(editBtn.dataset.invEdit);
    return;
  }

  const barcodeBtn = e.target.closest("[data-inv-barcode]");
  if (barcodeBtn) {
    openProductBarcodeModal(barcodeBtn.dataset.invBarcode);
    return;
  }

  const saveBtn = e.target.closest("[data-inv-save]");
  if (saveBtn) {
    const pid = saveBtn.dataset.invSave;
    const prod = products.find((p) => String(p.id) === String(pid));
    if (!prod) return;
    const priceInput = document.querySelector(`[data-inv-price="${CSS.escape(String(pid))}"]`);
    const nextPrice = Math.max(1, Number(priceInput?.value || prod.price));
    const nextStock = { ...(prod.sizeStock || {}) };
    document.querySelectorAll(`[data-inv-size-pid="${CSS.escape(String(pid))}"]`).forEach((inp) => {
      nextStock[inp.dataset.invSize] = Math.max(0, Number(inp.value || 0));
    });
    const stockDiffs = [];
    Object.keys(nextStock).forEach((sz) => {
      const beforeQty = getSizeStock(prod, sz);
      const afterQty = Number(nextStock[sz] ?? 0);
      if (beforeQty !== afterQty) {
        stockDiffs.push(`${sz}: ${beforeQty} → ${afterQty}`);
      }
    });
    const priceChanged = Number(prod.price) !== nextPrice;
    const invAction =
      priceChanged && stockDiffs.length > 0
        ? "แก้สต็อก & ราคา"
        : priceChanged
        ? "แก้ราคา"
        : stockDiffs.length > 0
        ? "แก้สต็อก"
        : "อัปเดตสต็อก & ราคา";
    const invDetailsParts = [];
    if (priceChanged) {
      invDetailsParts.push(`ราคา ${formatBaht(prod.price)} → ${formatBaht(nextPrice)}`);
    }
    if (stockDiffs.length > 0) {
      invDetailsParts.push(`สต็อก ${stockDiffs.join(", ")}`);
    }
    await persistProductRecord(
      { ...prod, price: nextPrice, sizeStock: nextStock },
      `บันทึกสต็อกและราคา "${prod.name}" ลง Firestore แล้ว`,
      {
        action: invAction,
        targetName: prod.name,
        details: invDetailsParts.join(" · ") || "บันทึกค่าเดิม"
      }
    );
  }
});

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

  const confirmBtn = document.getElementById("confirm-order-btn");
  const defaultBtnText = "ยืนยันคำสั่งซื้อสินค้า";
  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = "กำลังบันทึกออเดอร์ลง Firebase Cloud...";
  }

  try {
    const { subtotal, discount, discountPct, memberTier, shipping, total, carrier } = calculateTotals();
    const itemDetails = cart.map((c) => {
      const prod = products.find((p) => String(p.id) === String(c.id));
      const pricing = prod || typeof c.unitPrice === "number"
        ? getCartItemPricing(c, prod)
        : { isOnSale: false, discountPct: 0, originalPrice: 0, finalPrice: 0 };
      return {
        id: c.id,
        name: prod ? prod.name : `สินค้า #${c.id}`,
        category: prod ? prod.category : "unisex",
        label: prod ? prod.label : "",
        size: c.size,
        qty: c.qty,
        price: pricing.finalPrice,
        originalPrice: pricing.originalPrice,
        dailySaleDiscountPct: pricing.discountPct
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
      uid: googleUser.uid || "",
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
      memberDiscountPct: discountPct,
      memberTierLabel: memberTier.tierLabel,
      shipping,
      totalAmount: total,
      trackingNumber: "",
      stockDeducted: false,
      status: "รอตรวจสลิป"
    };

    let savedToFirestore = false;
    if (window.fridayFirebaseDb?.saveOrder) {
      try {
        await Promise.race([
          window.fridayFirebaseDb.saveOrder(payload),
          new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15000))
        ]);
        savedToFirestore = true;
      } catch (err) {
        console.warn("Firestore saveOrder error:", err?.code || err?.message);
      }
    }

    try {
      const localOrders = JSON.parse(localStorage.getItem("friday_label_orders") || "[]");
      localOrders.push(payload);
      localStorage.setItem("friday_label_orders", JSON.stringify(localOrders));
    } catch {}

    let webhookUrl = getWebhookUrl();
    if (window.fridayFirebaseDb?.getSheetsWebhookUrl) {
      try {
        webhookUrl = (await window.fridayFirebaseDb.getSheetsWebhookUrl()) || webhookUrl;
      } catch (urlErr) {
        console.error("Firestore getSheetsWebhookUrl error:", urlErr);
      }
    }
    if (webhookUrl) {
      try {
        const sheetPayload = { ...payload, slipDataUrl: `[Attached Slip: ${payload.slipFileName}]` };
        await Promise.race([
          fetch(webhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(sheetPayload)
          }),
          new Promise((res) => setTimeout(res, 6000))
        ]);
      } catch (sheetErr) {
        console.error("Google Sheets webhook fetch error:", sheetErr);
      }
    }

    cart = [];
    pendingSlipDataUrl = "";
    pendingSlipFileName = "";
    const slipBox = document.getElementById("slip-preview-box");
    if (slipBox) slipBox.style.display = "none";
    saveCart();
    e.target.reset();
    document.getElementById("ship-opt-kerry")?.classList.add("selected");
    document.getElementById("ship-opt-flash")?.classList.remove("selected");
    syncMapPinPreview("");
    latestCreatedOrderId = orderId;
    syncGoogleAuthUI();
    renderCart();
    renderDashboard();

    // Redirect directly to Checkout -> Order History & Receipts sub-tab
    navigateTo("checkout", null, true);
    switchCheckoutTab("history");
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(
      savedToFirestore
        ? "สั่งซื้อสำเร็จ รอแอดมินตรวจสอบสลิป"
        : "สั่งซื้อสำเร็จ (บันทึกสำรองในเครื่อง) รอแอดมินตรวจสอบสลิป"
    );
  } catch (fatalErr) {
    console.error("Order submit error:", fatalErr);
    showToast(`เกิดข้อผิดพลาดระหว่างส่งคำสั่งซื้อ: ${fatalErr?.message || "กรุณาลองใหม่อีกครั้ง"}`);
  } finally {
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.textContent = defaultBtnText;
    }
  }
});

// Order Tracker (Firestore + Local Fallback)
document.getElementById("track-order-btn").addEventListener("click", async () => {
  const rawQ = document.getElementById("track-order-input").value.trim();
  const q = rawQ.toLowerCase();
  const resEl = document.getElementById("track-order-result");
  if (!q) {
    resEl.textContent = "กรุณากรอก Order ID (เช่น FL-...) หรือเบอร์โทรครับ";
    return;
  }
  resEl.textContent = "กำลังค้นหาข้อมูลออเดอร์จาก Firebase Cloud...";

  let found = null;
  if (window.fridayFirebaseDb?.findOrder) {
    found = await window.fridayFirebaseDb.findOrder(rawQ);
  }
  if (!found) {
    const orders = getStoredOrders().filter((o) => isAdminAuthenticated() || o.channel !== "pos");
    found = orders.slice().reverse().find(
      (o) =>
        (o.orderId && o.orderId.toLowerCase().includes(q)) ||
        (o.contact && o.contact.toLowerCase().includes(q))
    );
  }

  if (!found) {
    resEl.innerHTML = `<span style="color: #be123c;">ไม่พบออเดอร์ที่ตรงกับ "${escapeHtml(rawQ)}" ในระบบครับ</span>`;
    return;
  }
  const meta = getOrderStatusMeta(found.status);
  const trackText = found.trackingNumber
    ? `<div><strong>เลขพัสดุ (${escapeHtml(found.shippingCarrier || "-")}):</strong> <code>${escapeHtml(found.trackingNumber)}</code></div>`
    : `<div><strong>เลขพัสดุ:</strong> รอร้านจัดส่งและอัปเดตเลขพัสดุ</div>`;
  resEl.innerHTML = `
    <div style="background: #f2f6f3; border: 1px solid #b8cebe; padding: 12px 14px; border-radius: 0px; color: #2c5e3f;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
        <strong>รหัส: ${escapeHtml(found.orderId)}</strong>
        <span class="order-status-pill ${meta.cls}">${meta.label}</span>
      </div>
      ${trackText}
      ผู้สั่ง: ${escapeHtml(found.customerName)} (${escapeHtml(found.contact)})<br/>
      รายการ: ${escapeHtml(found.items)}<br/>
      ยอดสุทธิ: <strong>${formatBaht(found.totalAmount)}</strong>
    </div>
  `;
});

// Modal helpers
const modalBackdrop = document.getElementById("app-modal");
const modalContent = document.getElementById("app-modal-content");
let modalBackdropClosable = true;

function openModal(html, opts = {}) {
  modalBackdropClosable = opts?.disableBackdropClose !== true;
  if (modalBackdrop) {
    modalBackdrop.dataset.staticBackdrop = opts?.disableBackdropClose ? "true" : "false";
  }
  modalContent.innerHTML = html;
  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdropClosable = true;
  if (modalBackdrop) {
    delete modalBackdrop.dataset.staticBackdrop;
  }
  modalBackdrop.classList.remove("open");
}

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop && modalBackdropClosable) closeModal();
});

function openProductModal(productId) {
  const p = products.find((x) => String(x.id) === String(productId));
  if (!p) return;
  let chosenSize = selectedSizes[p.id] || p.sizes[1] || p.sizes[0];

  const renderQuickViewContent = () => {
    const curStock = getSizeStock(p, chosenSize);
    let statusBadgeHtml = `<span class="qv-badge qv-badge-ok">IN STOCK</span>`;
    let stockSummaryText = `ไซซ์ ${escapeHtml(chosenSize)} · พร้อมจัดส่ง (${curStock} ชิ้นในสต็อก)`;
    let stockColor = "var(--muted)";

    if (curStock <= 0) {
      statusBadgeHtml = `<span class="qv-badge qv-badge-soldout">SOLD OUT</span>`;
      stockSummaryText = `ไซซ์ ${escapeHtml(chosenSize)} · สินค้าหมดชั่วคราว (0 ชิ้น)`;
      stockColor = "var(--muted)";
    } else if (curStock < 2) {
      statusBadgeHtml = `<span class="qv-badge qv-badge-low">LOW STOCK</span>`;
      stockSummaryText = `ไซซ์ ${escapeHtml(chosenSize)} · เหลือน้อยกว่า 2 ชิ้น (เหลือเพียง ${curStock} ชิ้น)`;
      stockColor = "var(--dusty-rose-text)";
    }

    const qvDims = getProductImageDimensions(p);
    const qvPricing = getProductSalePricing(p);
    const qvBadgeHtml = qvPricing.isOnSale
      ? `<span class="sale-badge-top-left" aria-label="ลดราคา ${qvPricing.discountPct}%">-${qvPricing.discountPct}%</span>`
      : "";
    const qvPriceHtml = qvPricing.isOnSale
      ? `<s class="price-orig-strike">${formatBaht(qvPricing.originalPrice)}</s><strong class="price-sale-now">${formatBaht(qvPricing.finalPrice)}</strong><span class="qv-sale-pill">Daily Featured -${qvPricing.discountPct}%</span>`
      : `${formatBaht(qvPricing.originalPrice)}`;
    const qvTimerHtml = qvPricing.isOnSale
      ? `<div class="qv-sale-timer" data-daily-sale-timer>${escapeHtml(getRemainingDailySaleText())}</div>`
      : "";
    openModal(`
      <div class="qv-shell">
        <div class="qv-topbar">
          <span class="cat-tag ${p.category}">${escapeHtml(p.label)}</span>
          <button type="button" class="btn-outline-sm" id="modal-close-btn">ปิด</button>
        </div>
        <div class="qv-grid">
          <div class="qv-media">
            ${qvBadgeHtml}
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(getProductImageAlt(p))}" width="${qvDims.width}" height="${qvDims.height}" decoding="async" />
          </div>
          <div class="qv-body">
            <h3 class="qv-title">${escapeHtml(p.name)}</h3>
            <div class="qv-price">${qvPriceHtml}</div>
            ${qvTimerHtml}
            <p class="qv-desc">${escapeHtml(p.desc)}</p>
            <div class="qv-fabric">
              <div><strong>Fabric &amp; Care · เนื้อผ้าและการดูแลรักษา:</strong> ${escapeHtml(p.fabric)}</div>
              <div class="qv-fabric-care">ซักมือหรือซักโหมดถนอมผ้าในน้ำเย็น หลีกเลี่ยงการอบความร้อนและสารฟอกขาว เพื่อรักษาเนื้อผ้าและโลโก้ปัก Friday Label</div>
            </div>
            <div style="margin-bottom: 14px;">
              <label>เลือกไซซ์ (2–11 ปี · สต็อกจริงจากระบบ):</label>
              <div class="size-picker" id="modal-size-picker">
                ${p.sizes
                  .map((sz) => {
                    const st = getSizeStock(p, sz);
                    let chipTag = "";
                    if (st <= 0) {
                      chipTag = `<span class="qv-chip-tag is-soldout">SOLD OUT</span>`;
                    } else if (st < 2) {
                      chipTag = `<span class="qv-chip-tag is-low">LOW STOCK</span>`;
                    }
                    return `<button type="button" class="size-chip ${sz === chosenSize ? "selected" : ""} ${st <= 0 ? "out-of-stock" : ""}" data-msize="${escapeHtml(sz)}">${escapeHtml(sz)}${chipTag}</button>`;
                  })
                  .join("")}
              </div>
              <div id="qv-stock-status" class="qv-stock-row" style="color: ${stockColor};">
                ${statusBadgeHtml}
                <span>${stockSummaryText}</span>
              </div>
            </div>
            <button type="button" class="btn-primary" id="modal-add-btn" style="width: 100%;" ${curStock <= 0 ? "disabled" : ""}>
              ${curStock <= 0 ? "SOLD OUT · สินค้าหมดชั่วคราว" : "เพิ่มลงตะกร้า"}
            </button>
          </div>
        </div>
      </div>
    `);

    document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
    document.getElementById("modal-size-picker")?.addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-msize]");
      if (!b) return;
      chosenSize = b.dataset.msize;
      selectedSizes[p.id] = chosenSize;
      renderQuickViewContent();
    });
    document.getElementById("modal-add-btn")?.addEventListener("click", () => {
      addToCart(p.id, chosenSize);
      closeModal();
    });
  };

  renderQuickViewContent();
}

document.getElementById("open-size-guide-btn").addEventListener("click", () => {
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
      <h3>ตารางเทียบไซซ์มาตรฐาน Friday Label</h3>
      <button type="button" class="btn-outline-sm" id="sg-close-btn">ปิด</button>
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

function buildEReceiptHtml(order) {
  const isPos = order?.channel === "pos";
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict || "-"} เขต/อำเภอ ${order.district || "-"} จ.${order.province || "-"} ${order.zipcode || ""}`
    : order.addressNote || "-";
  const dateLabel = order.timestamp ? new Date(order.timestamp).toLocaleString("th-TH") : "-";
  const discPct = Number(order.memberDiscountPct || 0);
  const discAmt = Number(order.discount || 0);

  const posItemsArr = Array.isArray(order.items) ? order.items : [];
  const lineItems = isPos && posItemsArr.length > 0
    ? posItemsArr.map((it) => ({
        name: it.name,
        size: it.size,
        qty: Number(it.qty || 1),
        price: Number(it.unitPrice ?? it.price ?? 0)
      }))
    : Array.isArray(order.itemDetails) && order.itemDetails.length > 0
    ? order.itemDetails.map((it) => ({
        name: it.name,
        size: it.size,
        qty: Number(it.qty || 1),
        price: Number(it.price || 0)
      }))
    : [];

  const rowsHtml =
    lineItems.length > 0
      ? lineItems
          .map((it) => {
            return `
              <tr>
                <td>${escapeHtml(it.name)}</td>
                <td>${escapeHtml(it.size || "-")}</td>
                <td>${it.qty}</td>
                <td>${formatBaht(it.price)}</td>
                <td>${formatBaht(it.price * it.qty)}</td>
              </tr>
            `;
          })
          .join("")
      : `<tr><td colspan="4">${escapeHtml(typeof order.items === "string" ? order.items : "-")}</td><td>${formatBaht(order.subtotal || order.totalAmount)}</td></tr>`;

  const displayReceiptId = order.receiptNo || order.orderId || "-";
  const posStatusLabel = order.status === "cancelled" ? "ยกเลิกแล้ว" : "ชำระแล้ว (POS หน้าร้าน)";
  const metaGridHtml = isPos
    ? `
      <div class="e-receipt-meta-grid">
        <div>
          <div><strong>วันที่ขาย (POS):</strong> ${escapeHtml(dateLabel)}</div>
          <div><strong>ช่องทางการขาย:</strong> POS หน้าร้าน (Siam Paragon ชั้น 3)</div>
          <div><strong>ผู้ทำรายการ:</strong> ${escapeHtml(order.createdBy || "-")}</div>
        </div>
        <div>
          <div><strong>สถานะบิล:</strong> ${escapeHtml(posStatusLabel)}</div>
          <div><strong>วิธีชำระเงิน:</strong> ${escapeHtml(order.paymentMethod || "-")}</div>
          ${order.cancelledBy ? `<div><strong>ยกเลิกโดย:</strong> ${escapeHtml(order.cancelledBy)}</div>` : ""}
        </div>
      </div>
    `
    : `
      <div class="e-receipt-meta-grid">
        <div>
          <div><strong>วันที่สั่งซื้อ:</strong> ${escapeHtml(dateLabel)}</div>
          <div><strong>ผู้รับสินค้า:</strong> ${escapeHtml(order.customerName || "-")} (${escapeHtml(order.contact || "-")})</div>
          <div><strong>ที่อยู่จัดส่ง:</strong> ${escapeHtml(fullAddr)}</div>
        </div>
        <div>
          <div><strong>สถานะ:</strong> ${escapeHtml(normalizeOrderStatus(order.status))}</div>
          <div><strong>ขนส่ง:</strong> ${escapeHtml(order.deliveryMethod || order.shippingCarrier || "-")}</div>
          <div><strong>เลขพัสดุ (Tracking):</strong> ${escapeHtml(order.trackingNumber || "รอร้านจัดส่ง")}</div>
        </div>
      </div>
    `;

  const totalsHtml = isPos
    ? `
      <div class="e-receipt-totals">
        <div class="e-rec-row">
          <span>วิธีชำระเงิน</span>
          <span>${escapeHtml(order.paymentMethod || "-")}</span>
        </div>
        <div class="e-rec-row e-rec-net">
          <span>ยอดชำระสุทธิ (POS)</span>
          <span>${formatBaht(order.totalAmount)}</span>
        </div>
      </div>
    `
    : `
      <div class="e-receipt-totals">
        <div class="e-rec-row">
          <span>รวมราคาสินค้า</span>
          <span>${formatBaht(order.subtotal ?? order.totalAmount)}</span>
        </div>
        <div class="e-rec-row">
          <span>ส่วนลดสมาชิกสะสม${discPct > 0 ? ` (${discPct}%)` : ""}</span>
          <span>-${formatBaht(discAmt)}</span>
        </div>
        <div class="e-rec-row">
          <span>ค่าจัดส่ง (${escapeHtml(order.shippingCarrier || "-")})</span>
          <span>${Number(order.shipping || 0) === 0 ? "ฟรี" : formatBaht(order.shipping)}</span>
        </div>
        <div class="e-rec-row e-rec-net">
          <span>ยอดชำระสุทธิ</span>
          <span>${formatBaht(order.totalAmount)}</span>
        </div>
      </div>
    `;

  return `
    <div class="e-receipt-sheet">
      <div class="e-receipt-head">
        <div style="display: flex; align-items: center; gap: 12px;">
          <img src="./assets/friday-label-logo.png" alt="Friday Label" width="46" height="46" decoding="async" style="width: auto; height: 46px; max-height: 52px; object-fit: contain; border: none; background: transparent; box-shadow: none; outline: none; padding: 0; display: block;" />
          <div>
            <strong style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 1.3rem; letter-spacing: 0.08em; display: block;">FRIDAY LABEL — MAISON ENFANT</strong>
            <span style="font-size: 0.74rem; color: var(--muted);">Siam Paragon · Kids' Planet Zone, 3rd Floor · Bangkok 10330</span>
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);">${isPos ? "IN-STORE POS RECEIPT" : "OFFICIAL E-RECEIPT"}</div>
          <strong style="font-size: 1rem;">${escapeHtml(displayReceiptId)}</strong>
        </div>
      </div>

      ${metaGridHtml}

      <table class="e-receipt-table">
        <thead>
          <tr>
            <th>รายการสินค้า</th>
            <th>ไซซ์</th>
            <th>จำนวน</th>
            <th>ราคา/หน่วย</th>
            <th>รวม</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      ${totalsHtml}
    </div>
  `;
}

function triggerReceiptPrint(order) {
  if (!order) return;
  const printRoot = document.getElementById("receipt-print-root");
  if (!printRoot) {
    window.print();
    return;
  }
  printRoot.innerHTML = buildEReceiptHtml(order);
  document.body.classList.add("printing-receipt");

  const cleanup = () => {
    document.body.classList.remove("printing-receipt");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  setTimeout(() => {
    window.print();
    setTimeout(cleanup, 1200);
  }, 60);
}

function openReceiptModal(order, noteText = "") {
  const fullAddr = order.houseAddress
    ? `${order.houseAddress} แขวง/ตำบล ${order.subdistrict || "-"} เขต/อำเภอ ${order.district || "-"} จ.${order.province || "-"} ${order.zipcode || ""}`
    : order.addressNote || "-";

  const lineSummary =
    `คำสั่งซื้อ Friday Label\n` +
    `รหัสออเดอร์: ${order.orderId}\n` +
    `ผู้รับ: ${order.customerName} (${order.contact})\n` +
    `ที่อยู่: ${fullAddr}\n` +
    `ขนส่ง: ${order.deliveryMethod || order.shippingCarrier || "-"}\n` +
    `เลขพัสดุ: ${order.trackingNumber || "รอจัดส่ง"}\n` +
    `สินค้า: ${order.items}\n` +
    `ยอดสุทธิ: ${formatBaht(order.totalAmount)}`;

  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
      <div>
        <h3 style="color: var(--ink-strong); margin-bottom: 2px;">ใบเสร็จรับเงิน (E-Receipt) · ${escapeHtml(order.orderId)}</h3>
        ${noteText ? `<p style="font-size: 0.8rem; color: var(--muted);">${escapeHtml(noteText)}</p>` : ""}
      </div>
      <button type="button" class="btn-outline-sm" id="rc-top-close-btn">ปิด</button>
    </div>

    ${buildEReceiptHtml(order)}

    <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; margin-top: 14px;">
      <button type="button" class="btn-outline-sm" id="rc-copy-btn">คัดลอกสรุปออเดอร์</button>
      <button type="button" class="btn-primary" id="rc-print-btn">พิมพ์ใบเสร็จ / บันทึก PDF</button>
      <button type="button" class="btn-outline-sm" id="rc-close-btn">เสร็จสิ้น</button>
    </div>
  `);

  document.getElementById("rc-copy-btn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(lineSummary).then(() => showToast("คัดลอกสรุปออเดอร์เรียบร้อยแล้ว"));
  });
  document.getElementById("rc-print-btn")?.addEventListener("click", () => triggerReceiptPrint(order));
  document.getElementById("rc-close-btn")?.addEventListener("click", closeModal);
  document.getElementById("rc-top-close-btn")?.addEventListener("click", closeModal);
}

function openCloudConfigModal() {
  const currentUrl = getWebhookUrl();
  openModal(`
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <h3>ตั้งค่าระบบรับออเดอร์ Google Sheets (Firestore)</h3>
      <button type="button" class="btn-outline-sm" id="cc-close-btn">ปิด</button>
    </div>
    <p style="font-size: 0.88rem; color: var(--muted); margin-bottom: 12px;">
      URL นี้จัดเก็บใน Firestore (<code>settings/sheets</code>) เพื่อให้ทั้งมือถือและคอมพิวเตอร์ของลูกค้าทุกเครื่องยิงเข้า Google Sheets อัตโนมัติตรงกัน
    </p>
    <div class="form-group">
      <label for="cc-url-input">Google Apps Script Web App URL</label>
      <input type="url" id="cc-url-input" value="${escapeHtml(currentUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
    </div>
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <button type="button" class="btn-primary" id="cc-save-btn">บันทึกขึ้น Firestore</button>
      <button type="button" class="btn-outline-sm" id="cc-clear-btn">คืนค่า Default</button>
    </div>
  `);

  document.getElementById("cc-close-btn").addEventListener("click", closeModal);
  document.getElementById("cc-save-btn").addEventListener("click", async () => {
    const val = document.getElementById("cc-url-input").value.trim();
    const saveBtn = document.getElementById("cc-save-btn");
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = "กำลังบันทึก...";
    }
    try {
      if (window.fridayFirebaseDb?.saveSheetsWebhookUrl) {
        const saved = await window.fridayFirebaseDb.saveSheetsWebhookUrl(val || DEFAULT_WEBHOOK_URL);
        cloudWebhookUrl = saved;
      } else {
        cloudWebhookUrl = val || DEFAULT_WEBHOOK_URL;
      }
      renderDashboard();
      showToast("บันทึก Google Sheets Webhook URL ลง Firestore เรียบร้อยแล้ว!");
      closeModal();
    } catch (err) {
      console.error("saveSheetsWebhookUrl error:", err);
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = "บันทึกขึ้น Firestore";
      }
      showToast(`บันทึกไม่สำเร็จ: ${err?.message || err?.code || "Unknown error"}`);
    }
  });
  document.getElementById("cc-clear-btn").addEventListener("click", async () => {
    const clearBtn = document.getElementById("cc-clear-btn");
    if (clearBtn) clearBtn.disabled = true;
    try {
      if (window.fridayFirebaseDb?.saveSheetsWebhookUrl) {
        await window.fridayFirebaseDb.saveSheetsWebhookUrl(DEFAULT_WEBHOOK_URL);
      }
      cloudWebhookUrl = DEFAULT_WEBHOOK_URL;
      renderDashboard();
      showToast("คืนค่า Webhook URL เป็นค่าเริ่มต้นบน Firestore แล้ว");
      closeModal();
    } catch (err) {
      console.error("resetSheetsWebhookUrl error:", err);
      if (clearBtn) clearBtn.disabled = false;
      showToast(`คืนค่าไม่สำเร็จ: ${err?.message || err?.code || "Unknown error"}`);
    }
  });
}

document.getElementById("open-cloud-config-btn")?.addEventListener("click", openCloudConfigModal);

// ============================================================================
// 6. BOTTOM-RIGHT GROUNDED AI CHATBOT (STRICTLY WEBSITE KNOWLEDGE ONLY)
// ============================================================================
const aiWindow = document.getElementById("ai-chat-window");
const aiMessages = document.getElementById("ai-messages");
const aiInput = document.getElementById("ai-chat-input");
let savedChatScrollY = 0;

function syncAiChatViewport() {
  if (!aiWindow) return;
  if (window.innerWidth > 768 || !aiWindow.classList.contains("open")) {
    aiWindow.style.height = "";
    aiWindow.style.top = "";
    aiWindow.style.bottom = "";
    return;
  }
  const vv = window.visualViewport;
  if (vv) {
    aiWindow.style.top = `${Math.max(0, Math.round(vv.offsetTop))}px`;
    aiWindow.style.height = `${Math.round(vv.height)}px`;
    aiWindow.style.bottom = "auto";
  } else {
    aiWindow.style.top = "0px";
    aiWindow.style.height = "";
    aiWindow.style.bottom = "0px";
  }
  if (aiMessages) {
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }
}

function openAiChat() {
  if (window.innerWidth <= 768 && !document.body.classList.contains("chat-modal-open")) {
    savedChatScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${savedChatScrollY}px`;
  }
  aiWindow.classList.add("open");
  document.documentElement.classList.add("chat-modal-open");
  document.body.classList.add("chat-modal-open");
  document.getElementById("mobile-nav-chat")?.classList.add("active");
  syncAiChatViewport();
  if (window.innerWidth > 768) {
    aiInput.focus();
  }
}

function closeAiChat(opts = {}) {
  const restoreScroll = opts.restoreScroll !== false;
  aiWindow.classList.remove("open");
  aiWindow.style.height = "";
  aiWindow.style.top = "";
  aiWindow.style.bottom = "";
  document.documentElement.classList.remove("chat-modal-open");
  document.body.classList.remove("chat-modal-open");
  document.body.style.top = "";
  document.getElementById("mobile-nav-chat")?.classList.remove("active");
  if (restoreScroll && savedChatScrollY > 0) {
    window.scrollTo(0, savedChatScrollY);
  }
  savedChatScrollY = 0;
}

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", syncAiChatViewport);
  window.visualViewport.addEventListener("scroll", syncAiChatViewport);
}
aiInput?.addEventListener("focus", () => {
  setTimeout(syncAiChatViewport, 80);
  setTimeout(syncAiChatViewport, 280);
});
aiInput?.addEventListener("blur", () => {
  setTimeout(syncAiChatViewport, 120);
});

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
            "#location": "home"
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
        "สวัสดีครับ ยินดีต้อนรับสู่ช่องติดต่อสอบถามร้าน Friday Label\n" +
        "สอบถามข้อมูลชุดเด็กผู้ชาย-เด็กผู้หญิง โลโก้ประจำแบรนด์ ไซซ์ เนื้อผ้า ราคา โปรโมชัน หรือพิกัด Siam Paragon ได้เลยครับ",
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
        `คอลเลกชันงานแต่งและแอคเซสซอรี Friday Label:\n` +
        `• ชุดงานแต่งเด็กชาย (3 ชุด): ฿2,180 – ฿2,490\n` +
        `• ชุดงานแต่งเด็กหญิง (3 ชุด): ฿2,290 – ฿2,480\n` +
        `• ถุงเท้าชาย / หญิง (2 รุ่น): คู่ละ ฿300\n` +
        `• แว่นตากันแดดสีดำ UV400 พร้อมกล่องหนัง: ฿750\n` +
        `• หมวกแก๊ปปักตรา Friday Label: ฿890\n` +
        wed.map((p) => `  - ${p.name}: ${formatBaht(p.price)}`).join("\n") + "\n" +
        acc.map((p) => `  - ${p.name}: ${formatBaht(p.price)}`).join("\n"),
      actions: [
        { label: "ดูชุดงานแต่ง (6 ชุด)", type: "filter", filter: "wedding" },
        { label: "แว่นตา · หมวก · ถุงเท้า", type: "filter", filter: "accessory" }
      ]
    };
  }

  // 3b. Specific product inquiry or Boys / Girls catalog
  if (/ผู้ชาย|เด็กชาย|boy|ยีนส์|เชิ้ต|ลินิน|ฮู้ด|denim|linen|hoodie|tee/i.test(lower)) {
    const boys = products.filter((p) => p.category === "boys");
    return {
      text:
        `คอลเลกชันเด็กผู้ชาย (Boys) ที่มีจำหน่าย มี ${boys.length} รุ่นครับ:\n` +
        boys.map((p, i) => `${i + 1}. ${p.name} [${p.kindLabel}] — ${formatBaht(p.price)}`).join("\n") +
        "\nมีไซซ์ 2-3Y ถึง 10-11Y ครับ",
      actions: [
        { label: "ดูหมวด Boys", type: "filter", filter: "boys" },
        { label: "เพิ่มสูทงานแต่ง Ivory (฿2,490)", type: "addCart", productId: 9 },
        { label: "เพิ่มเชิ้ตตัวเดียว (฿1,190)", type: "addCart", productId: 7 }
      ]
    };
  }

  if (/ผู้หญิง|เด็กหญิง|girl|เดรส|กระโปรง|คาร์ดิแกน|dress|ribbed|cardigan|ruffle/i.test(lower)) {
    const girls = products.filter((p) => p.category === "girls");
    return {
      text:
        `คอลเลกชันเด็กผู้หญิง (Girls) ที่มีจำหน่าย มี ${girls.length} รุ่นครับ:\n` +
        girls.map((p, i) => `${i + 1}. ${p.name} [${p.kindLabel}] — ${formatBaht(p.price)}`).join("\n") +
        "\nมีไซซ์ 2-3Y ถึง 10-11Y ครับ",
      actions: [
        { label: "ดูหมวด Girls", type: "filter", filter: "girls" },
        { label: "เพิ่มเดรสงานแต่ง Satin (฿2,480)", type: "addCart", productId: 12 },
        { label: "เพิ่มเสื้อชมพูตัวเดียว (฿1,090)", type: "addCart", productId: 8 }
      ]
    };
  }

  if (/สินค้า|มีอะไรขาย|กี่แบบ|ราคา|ชุดเด็ก|ตัวเดียว|ชุดเซต|เซต|collection|catalog|แนะนำ/i.test(lower)) {
    return {
      text:
        `สินค้าทั้งหมดของ Friday Label มี ${products.length} รุ่น (แฟชั่น 8 รุ่น + ชุดงานแต่งชาย/หญิง 6 ชุด + ถุงเท้าชาย/หญิง ฿300 + แว่นตาดำ ฿750 + หมวกแก๊ป ฿890) ปักตราประจำแบรนด์ทุกชิ้นครับ`,
      actions: [
        { label: "ไปที่หน้าร้าน", type: "scroll", target: "#store" },
        { label: "ชุดงานแต่ง (6)", type: "filter", filter: "wedding" },
        { label: "แว่นตา · หมวก · ถุงเท้า", type: "filter", filter: "accessory" }
      ]
    };
  }

  // 4. Fabric & Sizes
  if (/ผ้า|เนื้อผ้า|ระบาย|นุ่ม|แพ้|ระคาย|ไซซ์|ขนาด|อายุ|ขวบ|ส่วนสูง|size|fabric|breathable/i.test(lower)) {
    return {
      text:
        "จุดเด่นเนื้อผ้าและไซซ์ของ Friday Label:\n" +
        "• เนื้อผ้า: นุ่มละมุน อ่อนโยนต่อผิวเด็ก ระบายอากาศดีเยี่ยม ไม่อับชื้น ไม่ระคายเคืองผิว\n" +
        "• ไซซ์ที่มีจำหน่าย: 2-3Y (90–100 ซม.), 4-5Y (101–115 ซม.), 6-7Y (116–125 ซม.), 8-9Y (126–135 ซม.), 10-11Y (136–145 ซม.)",
      actions: [
        { label: "เปิดตารางเทียบไซซ์", type: "sizeGuide" },
        { label: "เลือกซื้อสินค้า", type: "scroll", target: "#store" }
      ]
    };
  }

  // 5. Location & Opening Hours
  if (/ที่อยู่|ร้านอยู่|พิกัด|สาขา|สยาม|พารากอน|แผนที่|เปิด|กี่โมง|location|paragon|map|hour|floor|ชั้น/i.test(lower)) {
    return {
      text:
        "ที่ตั้งร้าน Friday Label:\n" +
        "Friday Label (Kids' Planet Zone, 3rd Floor)\n" +
        "Siam Paragon, 991/1 Rama 1 Road, Pathumwan, Bangkok 10330, Thailand\n" +
        "เวลาเปิดบริการ: ทุกวัน 10:00 – 22:00 น.\n" +
        "ลูกค้าสามารถมาลองเนื้อผ้าจริงหรือนัดรับสินค้าที่สาขาได้ครับ",
      actions: [{ label: "ดูแผนที่ Google Maps", type: "scroll", target: "#location" }]
    };
  }

  // 6. Ordering, Login, Shipping, Member Loyalty Tiers, QR Payment, Slips
  if (/สั่ง|ซื้อ|ค่าส่ง|ส่งฟรี|ส่วนลด|สมาชิก|สะสม|จ่าย|ชำระ|โอน|สลิป|qr|kerry|flash|login|google|ล็อกอิน|เข้าสู่ระบบ|โปร/i.test(lower)) {
    return {
      text:
        "ข้อมูลการสั่งซื้อและสิทธิ์ส่วนลดสมาชิกสะสม Friday Label:\n" +
        "• สมาชิกสะสมยอดซื้อ (คำนวณอัตโนมัติจากออเดอร์ที่ยืนยันแล้ว/จัดส่งแล้ว): สะสมครบ ฿3,000 ลด 3% · ครบ ฿5,000 ลด 5% · ครบ ฿10,000 ลด 10%\n" +
        "• ขนส่ง: Kerry Express (1–3 วัน) และ Flash Express (1–2 วัน) ค่าส่ง ฿35 (ส่งฟรีเมื่อซื้อครบ ฿3,000)\n" +
        "• ชำระเงิน: สแกน QR Code จากหน้าสั่งซื้อ แล้วแนบสลิปโอนเงินจริงก่อนยืนยันคำสั่งซื้อ",
      actions: [{ label: "ไปหน้าสั่งซื้อ & แนบสลิป", type: "scroll", target: "#checkout" }]
    };
  }

  // 7. Cart status
  if (/ตะกร้า|ยอดรวม|cart/i.test(lower)) {
    if (cart.length === 0) {
      return {
        text: "ตอนนี้ยังไม่มีสินค้าในตะกร้าครับ สามารถเลือกสินค้าที่หน้าคอลเลกชันแล้วกด 'เพิ่มลงตะกร้า' ได้เลยครับ",
        actions: [{ label: "ไปเลือกสินค้า", type: "scroll", target: "#store" }]
      };
    }
    const { total } = calculateTotals();
    const lines = cart.map((c) => {
      const p = products.find((x) => String(x.id) === String(c.id));
      return `• ${p ? p.name : c.id} (ไซซ์ ${c.size}) x${c.qty}`;
    });
    return {
      text: `สินค้าในตะกร้าของคุณตอนนี้:\n${lines.join("\n")}\nยอดสุทธิปัจจุบัน: ${formatBaht(total)}`,
      actions: [{ label: "ไปหน้าชำระเงิน", type: "scroll", target: "#checkout" }]
    };
  }

  // 8. Admin Dashboard inquiry (Role-guarded strictly to owner email)
  if (/dashboard|แดชบอร์ด|ยอดขาย|ผู้เข้าชม|admin|รหัสผ่าน/i.test(lower)) {
    return {
      text:
        "หน้า Dashboard สำหรับวัดผลยอดขาย ออเดอร์จริง สลิปโอนเงิน และสถิติผู้เข้าชมบน Firebase Cloud เป็นพื้นที่เฉพาะบัญชีเจ้าของร้าน (Admin) เท่านั้นครับ",
      actions: isAdminAuthenticated() ? [{ label: "ไปหน้า Dashboard", type: "scroll", target: "#dashboard" }] : []
    };
  }

  // 8b. Video Showcase & Brand Logo on Clothes
  if (/วิดีโอ|ตัวอย่าง|นายแบบ|นางแบบ|ผมทอง|ใส่แว่น|โลโก้|logo|video|lookbook|แฟชั่น|โพส/i.test(lower)) {
    return {
      text:
        "ข้อมูลวิดีโอโชว์สินค้าและโลโก้แบรนด์:\n" +
        "• วิดีโอโชว์สินค้าหน้าแรก: แสดงคลิปวิดีโอจริงความละเอียด HD (16:9) ของน้องๆ สวมใส่ชุด Friday Label ที่ด้านบนของหน้าแรก\n" +
        "• โลโก้ร้าน: เสื้อผ้าและแอคเซสซอรีบนเว็บไซต์มีการปักเย็บ/พิมพ์โลโก้แบรนด์ Friday Label ชัดเจนครับ",
      actions: [
        { label: "ดูวิดีโอหน้าแรก", type: "scroll", target: "#home" },
        { label: "ดูสินค้าทั้งหมด", type: "scroll", target: "#store" }
      ]
    };
  }

  // 9. Strict Grounding Guardrail
  const isEnglish = /^[a-z0-9\s?.,!'"]+$/i.test(q);
  if (isEnglish) {
    return {
      text:
        "Sorry, I can only answer questions based on information available on the Friday Label website.\n" +
        "You can ask about our Boys & Girls collection, prices, sizes (2-3Y to 10-11Y), fabric details, cumulative member discounts (3% / 5% / 10%), or our Siam Paragon boutique.",
      actions: [
        { label: "View Collection", type: "scroll", target: "#store" },
        { label: "Siam Paragon Map", type: "scroll", target: "#location" }
      ]
    };
  }

  return {
    text:
      "ขออภัยครับ ข้อมูลส่วนนี้ไม่ได้ระบุไว้บนเว็บไซต์ของ Friday Label\n\n" +
      "คุณสามารถสอบถามข้อมูลที่มีบนเว็บไซต์ได้ เช่น:\n" +
      "• สินค้าเด็กผู้ชาย-เด็กผู้หญิง และชุดงานแต่ง\n" +
      "• ไซซ์ (2-3Y ถึง 10-11Y) และเนื้อผ้า\n" +
      "• ส่วนลดสมาชิกสะสม (3% / 5% / 10%) ค่าจัดส่ง และวิธีสั่งซื้อ\n" +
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
// GOOGLE LOGIN MODAL BINDINGS & INITIALIZATION (FIREBASE AUTHENTICATION)
// ============================================================================
document.getElementById("checkout-google-login-btn")?.addEventListener("click", triggerFirebaseGoogleLogin);
document.getElementById("firebase-google-login-btn")?.addEventListener("click", triggerFirebaseGoogleLogin);
document.getElementById("google-modal-close")?.addEventListener("click", closeGoogleLoginModal);
document.getElementById("google-browse-guest-btn")?.addEventListener("click", closeGoogleLoginModal);
document.getElementById("google-login-modal")?.addEventListener("click", (e) => {
  if (e.target === e.currentTarget) closeGoogleLoginModal();
});

// ============================================================================
// IN-STORE POS SYSTEM, EAN-13 BARCODES & ATOMIC TRANSACTIONS (ADMIN ONLY)
// ============================================================================
let posCart = [];
let posScannerInstance = null;
let posCameraRunning = false;
let posLastScanAt = 0;
let posCheckoutBusy = false;

function playPosBeep(ok = true) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(ok ? 980 : 320, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (ok ? 0.14 : 0.24));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (ok ? 0.15 : 0.25));
  } catch {}
}

function setPosScanStatus(msg, tone = "info") {
  const el = document.getElementById("pos-scan-status");
  if (!el) return;
  el.classList.remove("is-ok", "is-error");
  if (tone === "ok") el.classList.add("is-ok");
  else if (tone === "error") el.classList.add("is-error");
  el.textContent = msg;
}

function findProductSizeByBarcode(rawCode) {
  const clean = String(rawCode || "").replace(/\D/g, "").trim();
  if (!clean) return null;
  for (const prod of products) {
    const barcodes = prod.sizeBarcodes || buildSizeBarcodes(prod.id, prod.sizes);
    for (const sz of prod.sizes || []) {
      if (String(barcodes[sz] || "") === clean) {
        return { prod, size: sz, code: clean, paused: prod.isActive === false };
      }
    }
  }
  return null;
}

function generatePosReceiptNo() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `POS-${y}${m}${day}-${rand}`;
}

function openProductBarcodeModal(productId) {
  if (!isAdminAuthenticated()) return;
  const prod = products.find((p) => String(p.id) === String(productId));
  if (!prod) return;
  const barcodes = prod.sizeBarcodes || buildSizeBarcodes(prod.id, prod.sizes);
  const cardsHtml = (prod.sizes || [])
    .map((sz) => {
      const code = barcodes[sz] || "";
      const st = getSizeStock(prod, sz);
      return `
        <div class="barcode-label-card">
          <div class="barcode-label-title">${escapeHtml(prod.name)}</div>
          <div class="barcode-label-sub">ไซซ์ ${escapeHtml(sz)} · ${formatBaht(prod.price)} · คงเหลือ ${st}</div>
          <div class="barcode-svg-wrap">${renderEan13Svg(code)}</div>
          <div style="margin-top:6px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn-outline-sm" data-copy-ean="${escapeHtml(code)}" style="padding:3px 10px;font-size:0.72rem;">คัดลอก ${escapeHtml(code)}</button>
          </div>
        </div>
      `;
    })
    .join("");

  openModal(`
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
      <div>
        <span class="section-kicker" style="margin-bottom:4px;">Internal EAN-13 · Admin &amp; POS Only</span>
        <h3>บาร์โค้ด 13 หลัก · ${escapeHtml(prod.name)}</h3>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-sm" id="barcode-print-btn">พิมพ์ป้ายบาร์โค้ดทั้งหมด</button>
        <button type="button" class="btn-outline-sm" id="barcode-modal-close">ปิด</button>
      </div>
    </div>
    <p style="font-size:0.8rem;color:var(--muted);margin-bottom:6px;">
      ใช้สแกนผ่านกล้องในแท็บ &quot;POS หน้าร้าน&quot; หรือคัดลอกเลข 13 หลักเพื่อทดสอบกด Enter ในช่องรับบาร์โค้ดได้ทันที
    </p>
    <div class="barcode-modal-grid" id="barcode-modal-grid">${cardsHtml}</div>
  `);

  document.getElementById("barcode-modal-close")?.addEventListener("click", closeModal);
  document.getElementById("barcode-print-btn")?.addEventListener("click", () => {
    const printRoot = document.getElementById("barcode-print-root");
    if (!printRoot) {
      window.print();
      return;
    }
    const printCards = (prod.sizes || [])
      .map((sz) => {
        const code = barcodes[sz] || "";
        return `
          <div class="barcode-label-card">
            <div class="barcode-label-title">FRIDAY LABEL · ${escapeHtml(prod.name)}</div>
            <div class="barcode-label-sub">Size: ${escapeHtml(sz)} · ${formatBaht(prod.price)}</div>
            <div class="barcode-svg-wrap">${renderEan13Svg(code, { moduleWidth: 1.65, barHeight: 46 })}</div>
          </div>
        `;
      })
      .join("");
    printRoot.innerHTML = `<div class="barcode-print-grid">${printCards}</div>`;
    document.body.classList.add("printing-barcode");
    const cleanup = () => {
      document.body.classList.remove("printing-barcode");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1200);
    }, 60);
  });
  document.getElementById("barcode-modal-grid")?.addEventListener("click", async (ev) => {
    const copyBtn = ev.target.closest("[data-copy-ean]");
    if (!copyBtn) return;
    const code = copyBtn.dataset.copyEan;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`คัดลอกบาร์โค้ด ${code} แล้ว`);
    } catch {
      showToast(`บาร์โค้ด: ${code}`);
    }
  });
}

function addPosCartItem(productId, size) {
  if (!isAdminAuthenticated()) return false;
  const prod = products.find((p) => String(p.id) === String(productId));
  if (!prod || prod.isActive === false) {
    showToast("สินค้านี้ปิดการขายหรือไม่พบในระบบ");
    playPosBeep(false);
    return false;
  }
  const avail = getSizeStock(prod, size);
  if (avail <= 0) {
    const msg = `"${prod.name}" (ไซซ์ ${size}) สินค้าหมดสต็อก (0 ชิ้น)`;
    setPosScanStatus(msg, "error");
    showToast(msg);
    playPosBeep(false);
    return false;
  }
  const existing = posCart.find((it) => String(it.productId) === String(prod.id) && it.size === size);
  const nextQty = (existing ? existing.qty : 0) + 1;
  if (nextQty > avail) {
    const msg = `"${prod.name}" (ไซซ์ ${size}) คงเหลือเพียง ${avail} ชิ้น ไม่สามารถเพิ่มเกินสต็อกได้`;
    setPosScanStatus(msg, "error");
    showToast(msg);
    playPosBeep(false);
    return false;
  }
  if (existing) {
    existing.qty = nextQty;
    existing.unitPrice = Number(prod.price || 0);
  } else {
    posCart.push({
      productId: prod.id,
      name: prod.name,
      size,
      unitPrice: Number(prod.price || 0),
      qty: 1
    });
  }
  const okMsg = `เพิ่ม "${prod.name}" (ไซซ์ ${size}) ลงบิลแล้ว · จำนวน ${nextQty}/${avail} ชิ้น`;
  setPosScanStatus(okMsg, "ok");
  playPosBeep(true);
  renderPosCart();
  return true;
}

function changePosCartQty(productId, size, delta) {
  const idx = posCart.findIndex((it) => String(it.productId) === String(productId) && it.size === size);
  if (idx === -1) return;
  const prod = products.find((p) => String(p.id) === String(productId));
  const maxAvail = prod ? getSizeStock(prod, size) : posCart[idx].qty;
  const next = posCart[idx].qty + delta;
  if (next <= 0) {
    posCart.splice(idx, 1);
  } else if (next > maxAvail) {
    showToast(`สต็อกไซซ์ ${size} คงเหลือเพียง ${maxAvail} ชิ้นครับ`);
    return;
  } else {
    posCart[idx].qty = next;
  }
  renderPosCart();
}

function removePosCartItem(productId, size) {
  posCart = posCart.filter((it) => !(String(it.productId) === String(productId) && it.size === size));
  renderPosCart();
}

function handlePosBarcodeScan(rawCode, source = "input") {
  const match = findProductSizeByBarcode(rawCode);
  if (!match) {
    const clean = String(rawCode || "").trim();
    const msg = `ไม่พบรหัสบาร์โค้ด "${clean}" ในระบบสินค้า Friday Label`;
    setPosScanStatus(msg, "error");
    showToast(msg);
    playPosBeep(false);
    return false;
  }
  if (match.paused) {
    const msg = `"${match.prod.name}" กำลังปิดการขายอยู่`;
    setPosScanStatus(msg, "error");
    showToast(msg);
    playPosBeep(false);
    return false;
  }
  const added = addPosCartItem(match.prod.id, match.size);
  if (added && source === "camera") {
    showToast(`สแกนสำเร็จ: ${match.prod.name} (${match.size})`);
  }
  return added;
}

async function stopPosCameraScanner() {
  const wrap = document.getElementById("pos-qr-reader-wrap");
  const toggleBtn = document.getElementById("pos-camera-toggle-btn");
  if (posScannerInstance && posCameraRunning) {
    try {
      await posScannerInstance.stop();
    } catch {}
    try {
      posScannerInstance.clear();
    } catch {}
  }
  posCameraRunning = false;
  if (wrap) wrap.style.display = "none";
  if (toggleBtn) toggleBtn.textContent = "เปิดกล้องสแกน";
}

async function startPosCameraScanner() {
  if (!isAdminAuthenticated()) return;
  if (posCameraRunning) {
    await stopPosCameraScanner();
    return;
  }
  if (typeof window.Html5Qrcode !== "function") {
    const msg = "กำลังโหลดไลบรารีกล้อง (html5-qrcode) หรือไม่พบการเชื่อมต่ออินเทอร์เน็ต";
    setPosScanStatus(msg, "error");
    showToast(msg);
    return;
  }

  const wrap = document.getElementById("pos-qr-reader-wrap");
  const toggleBtn = document.getElementById("pos-camera-toggle-btn");
  if (wrap) wrap.style.display = "block";
  if (toggleBtn) {
    toggleBtn.disabled = true;
    toggleBtn.textContent = "กำลังเปิดกล้อง...";
  }

  try {
    if (!posScannerInstance) {
      posScannerInstance = new window.Html5Qrcode("pos-qr-reader");
    }
    const config = {
      fps: 10,
      qrbox: { width: 250, height: 130 },
      aspectRatio: 1.6
    };
    const onDecoded = (decodedText) => {
      const now = Date.now();
      // Cooldown 1.8s after each scan to prevent duplicate burst scans
      if (now - posLastScanAt < 1800) return;
      posLastScanAt = now;
      handlePosBarcodeScan(decodedText, "camera");
    };
    await posScannerInstance.start({ facingMode: "environment" }, config, onDecoded, () => {});
    posCameraRunning = true;
    setPosScanStatus("กล้องพร้อมสแกนแล้ว — หันกล้องไปที่บาร์โค้ด 13 หลัก", "ok");
    if (toggleBtn) toggleBtn.textContent = "ปิดกล้องสแกน";
  } catch (err) {
    console.error("POS camera error:", err);
    posCameraRunning = false;
    if (wrap) wrap.style.display = "none";
    const errMsg = `ไม่สามารถเปิดกล้องได้: ${err?.message || "กรุณาอนุญาตสิทธิ์กล้องบนเบราว์เซอร์ หรือใช้เครื่องสแกน USB แทน"}`;
    setPosScanStatus(errMsg, "error");
    showToast(errMsg);
    if (toggleBtn) toggleBtn.textContent = "เปิดกล้องสแกน";
  } finally {
    if (toggleBtn) toggleBtn.disabled = false;
  }
}

function renderPosQuickPicker() {
  const pickerEl = document.getElementById("pos-product-picker");
  if (!pickerEl) return;
  const q = (document.getElementById("pos-quick-search")?.value || "").trim().toLowerCase();
  const activeProds = products.filter((p) => {
    if (p.isActive === false) return false;
    if (!q) return true;
    const barcodes = p.sizeBarcodes || {};
    const matchCode = Object.values(barcodes).some((c) => String(c).includes(q));
    return p.name.toLowerCase().includes(q) || (p.label || "").toLowerCase().includes(q) || matchCode;
  });

  if (activeProds.length === 0) {
    pickerEl.innerHTML = `<p style="font-size:0.82rem;color:var(--muted);padding:10px;">ไม่พบสินค้าที่เปิดขายในคำค้นนี้</p>`;
    return;
  }

  pickerEl.innerHTML = activeProds
    .map((p) => {
      const pills = (p.sizes || [])
        .map((sz) => {
          const st = getSizeStock(p, sz);
          return `<button type="button" class="pos-size-pill" data-pos-add-pid="${escapeHtml(String(p.id))}" data-pos-add-size="${escapeHtml(sz)}" ${st <= 0 ? "disabled" : ""}>${escapeHtml(sz)} (${st})</button>`;
        })
        .join("");
      return `
        <div class="pos-quick-item">
          <div class="pos-quick-item-top">
            <strong>${escapeHtml(p.name)}</strong>
            <span>${formatBaht(p.price)}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div class="pos-size-pills">${pills}</div>
            <button type="button" class="btn-outline-sm" data-inv-barcode="${escapeHtml(String(p.id))}" style="padding:3px 8px;font-size:0.7rem;">บาร์โค้ด</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderPosCart() {
  const listEl = document.getElementById("pos-cart-items");
  const totalEl = document.getElementById("pos-cart-total");
  const countEl = document.getElementById("pos-cart-count");
  const checkoutBtn = document.getElementById("pos-checkout-btn");
  if (!listEl || !totalEl || !countEl || !checkoutBtn) return;

  const totalQty = posCart.reduce((s, it) => s + Number(it.qty || 0), 0);
  const totalAmount = posCart.reduce((s, it) => s + Number(it.unitPrice || 0) * Number(it.qty || 0), 0);

  countEl.textContent = String(totalQty);
  totalEl.textContent = formatBaht(totalAmount);
  checkoutBtn.disabled = posCheckoutBusy || posCart.length === 0;

  if (posCart.length === 0) {
    listEl.innerHTML = `<p style="font-size:0.84rem;color:var(--muted);padding:18px;text-align:center;background:var(--bg-white);border:1px dashed var(--border-strong);">ยังไม่มีรายการในบิล — สแกนบาร์โค้ด 13 หลัก หรือแตะเลือกไซซ์สินค้าด้านซ้ายได้เลย</p>`;
    return;
  }

  listEl.innerHTML = posCart
    .map((it) => {
      const prod = products.find((p) => String(p.id) === String(it.productId));
      const stockNow = prod ? getSizeStock(prod, it.size) : it.qty;
      return `
        <div class="pos-cart-row">
          <div class="pos-cart-info">
            <strong>${escapeHtml(it.name)}</strong>
            <small>ไซซ์ ${escapeHtml(it.size)} · ${formatBaht(it.unitPrice)}/ชิ้น · สต็อกคงเหลือ ${stockNow}</small>
          </div>
          <div class="pos-qty-box">
            <button type="button" class="qty-btn" data-pos-qty-pid="${escapeHtml(String(it.productId))}" data-pos-qty-size="${escapeHtml(it.size)}" data-pos-delta="-1">-</button>
            <strong style="min-width:22px;text-align:center;">${it.qty}</strong>
            <button type="button" class="qty-btn" data-pos-qty-pid="${escapeHtml(String(it.productId))}" data-pos-qty-size="${escapeHtml(it.size)}" data-pos-delta="1" ${it.qty >= stockNow ? "disabled" : ""}>+</button>
            <button type="button" class="pos-remove-btn" data-pos-remove-pid="${escapeHtml(String(it.productId))}" data-pos-remove-size="${escapeHtml(it.size)}">ลบ</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderPosSummaryAndHistory() {
  const kpiEl = document.getElementById("pos-kpi-summary");
  const histEl = document.getElementById("pos-history-container");
  if (!kpiEl || !histEl) return;

  const posOrders = getStoredOrders().filter((o) => o.channel === "pos");
  const paidBills = posOrders.filter((o) => o.status === "paid");
  const cancelledBills = posOrders.filter((o) => o.status === "cancelled");

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const posTotalRevenue = paidBills.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const posTodayRevenue = paidBills
    .filter((o) => (o.dateKey || getOrderDateParts(o).dateKey) === todayKey)
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  kpiEl.innerHTML = `
    <div class="kpi-card">
      <span>ยอดขายหน้าร้านรวม (เฉพาะ POS ที่ชำระแล้ว)</span>
      <strong>${formatBaht(posTotalRevenue)}</strong>
    </div>
    <div class="kpi-card">
      <span>ยอดขายหน้าร้านวันนี้</span>
      <strong>${formatBaht(posTodayRevenue)}</strong>
    </div>
    <div class="kpi-card">
      <span>บิลหน้าร้านทั้งหมด (POS)</span>
      <strong>${paidBills.length} บิล${cancelledBills.length > 0 ? ` <small style="font-size:0.74rem;color:var(--dusty-rose-text);">(ยกเลิก ${cancelledBills.length})</small>` : ""}</strong>
    </div>
  `;

  const searchQ = (document.getElementById("pos-history-search")?.value || "").trim().toLowerCase();
  const filtered = posOrders
    .filter((o) => {
      if (!searchQ) return true;
      const rNo = String(o.receiptNo || o.orderId || "").toLowerCase();
      const itemsText = Array.isArray(o.items)
        ? o.items.map((x) => `${x.name} ${x.size}`).join(" ").toLowerCase()
        : String(o.items || "").toLowerCase();
      return rNo.includes(searchQ) || itemsText.includes(searchQ) || String(o.createdBy || "").toLowerCase().includes(searchQ);
    })
    .sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")));

  if (filtered.length === 0) {
    histEl.innerHTML = `<p style="font-size:0.86rem;color:var(--muted);padding:16px;background:var(--bg-ivory);border:1px solid var(--border);">ยังไม่มีประวัติบิลหน้าร้าน (POS) ในระบบ</p>`;
    return;
  }

  const rowsHtml = filtered
    .map((o) => {
      const rNo = o.receiptNo || o.orderId || "-";
      const isCancelled = o.status === "cancelled";
      const dateStr = o.timestamp ? new Date(o.timestamp).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" }) : "-";
      const itemsText = Array.isArray(o.items)
        ? o.items.map((it) => `${escapeHtml(it.name)} (${escapeHtml(it.size)}) × ${Number(it.qty || 1)}`).join("<br/>")
        : escapeHtml(String(o.items || "-"));

      return `
        <tr>
          <td>
            <strong>${escapeHtml(rNo)}</strong>
            <div style="font-size:0.74rem;color:var(--muted);margin-top:2px;">${escapeHtml(dateStr)}</div>
          </td>
          <td>${itemsText}</td>
          <td>${escapeHtml(o.paymentMethod || "-")}</td>
          <td><strong>${formatBaht(o.totalAmount)}</strong></td>
          <td style="font-size:0.76rem;color:var(--muted);word-break:break-all;">${escapeHtml(o.createdBy || "-")}</td>
          <td>
            <span class="pos-status-pill ${isCancelled ? "is-cancelled" : "is-paid"}">
              ${isCancelled ? "ยกเลิกแล้ว" : "ชำระแล้ว"}
            </span>
          </td>
          <td>
            <div class="pos-bill-actions">
              <button type="button" class="btn-outline-sm" data-pos-receipt="${escapeHtml(rNo)}" style="padding:4px 10px;font-size:0.74rem;">ดูใบเสร็จ</button>
              ${
                isCancelled
                  ? ""
                  : `<button type="button" class="btn-danger-outline" data-pos-cancel="${escapeHtml(rNo)}" style="padding:4px 10px;font-size:0.74rem;">ยกเลิกบิล</button>`
              }
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  histEl.innerHTML = `
    <div class="pos-history-table-wrap">
      <table class="pos-history-table">
        <thead>
          <tr>
            <th>เลขที่บิล / เวลา</th>
            <th>รายการสินค้า</th>
            <th>ชำระโดย</th>
            <th>ยอดรวม</th>
            <th>ผู้ขาย (Admin)</th>
            <th>สถานะ</th>
            <th>จัดการบิล</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

function renderPosTab() {
  if (!isAdminAuthenticated()) return;
  renderPosQuickPicker();
  renderPosCart();
  renderPosSummaryAndHistory();
}

document.getElementById("pos-camera-toggle-btn")?.addEventListener("click", startPosCameraScanner);

document.getElementById("pos-barcode-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.getElementById("pos-barcode-input");
  const code = (inp?.value || "").trim();
  if (!code) return;
  handlePosBarcodeScan(code, "input");
  if (inp) {
    inp.value = "";
    inp.focus();
  }
});

document.getElementById("pos-quick-search")?.addEventListener("input", renderPosQuickPicker);
document.getElementById("pos-history-search")?.addEventListener("input", renderPosSummaryAndHistory);

document.getElementById("pos-product-picker")?.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-pos-add-pid]");
  if (addBtn) {
    addPosCartItem(addBtn.dataset.posAddPid, addBtn.dataset.posAddSize);
    return;
  }
  const barcodeBtn = e.target.closest("[data-inv-barcode]");
  if (barcodeBtn) {
    openProductBarcodeModal(barcodeBtn.dataset.invBarcode);
  }
});

document.getElementById("pos-cart-items")?.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-pos-qty-pid]");
  if (qtyBtn) {
    changePosCartQty(qtyBtn.dataset.posQtyPid, qtyBtn.dataset.posQtySize, Number(qtyBtn.dataset.posDelta));
    return;
  }
  const remBtn = e.target.closest("[data-pos-remove-pid]");
  if (remBtn) {
    removePosCartItem(remBtn.dataset.posRemovePid, remBtn.dataset.posRemoveSize);
  }
});

document.getElementById("pos-clear-cart-btn")?.addEventListener("click", () => {
  posCart = [];
  setPosScanStatus("ล้างรายการในบิลปัจจุบันแล้ว", "info");
  renderPosCart();
});

document.getElementById("pos-checkout-btn")?.addEventListener("click", async () => {
  if (!isAdminAuthenticated()) {
    showToast("สิทธิ์ไม่เพียงพอ: กรุณาล็อกอินบัญชี Admin");
    return;
  }
  if (posCart.length === 0 || posCheckoutBusy) return;
  if (!window.fridayFirebaseDb?.createPosOrder) {
    showToast("ระบบ Firestore Transaction ยังไม่พร้อมใช้งาน");
    return;
  }

  const checkoutBtn = document.getElementById("pos-checkout-btn");
  posCheckoutBusy = true;
  if (checkoutBtn) {
    checkoutBtn.disabled = true;
    checkoutBtn.textContent = "กำลังบันทึกและตัดสต็อก...";
  }

  try {
    const receiptNo = generatePosReceiptNo();
    const totalAmount = posCart.reduce((s, it) => s + Number(it.unitPrice || 0) * Number(it.qty || 0), 0);
    const paymentMethod = document.getElementById("pos-payment-method")?.value || "เงินสด";

    const fallbackProducts = {};
    posCart.forEach((it) => {
      const pidStr = String(it.productId);
      const foundProd = products.find((p) => String(p.id) === pidStr);
      if (foundProd && !fallbackProducts[pidStr]) {
        fallbackProducts[pidStr] = { ...foundProd, sizeStock: { ...(foundProd.sizeStock || {}) } };
      }
    });

    const itemsPayload = posCart.map((it) => ({
      productId: it.productId,
      name: it.name,
      size: it.size,
      unitPrice: Number(it.unitPrice || 0),
      qty: Number(it.qty || 1)
    }));

    const nowIso = new Date().toISOString();
    await window.fridayFirebaseDb.createPosOrder({
      receiptNo,
      items: itemsPayload,
      totalAmount,
      paymentMethod,
      timestamp: nowIso,
      fallbackProducts
    });

    // Reflect stock deduction immediately in local state (Firestore onSnapshot will also confirm)
    itemsPayload.forEach((it) => {
      const prod = products.find((p) => String(p.id) === String(it.productId));
      if (prod?.sizeStock) {
        prod.sizeStock[it.size] = Math.max(0, Number(prod.sizeStock[it.size] ?? 0) - it.qty);
      }
    });

    posCart = [];
    playPosBeep(true);
    setPosScanStatus(`ขายสำเร็จ! บันทึกบิล ${receiptNo} และตัดสต็อกเรียบร้อย`, "ok");
    showToast(`บันทึกบิลหน้าร้าน ${receiptNo} (${formatBaht(totalAmount)}) แล้ว`);
    renderProducts();
    renderDashboard();
    renderPosTab();
  } catch (err) {
    console.error("POS checkout transaction error:", err);
    playPosBeep(false);
    const msg = err?.message || err?.code || "ไม่สามารถบันทึกการขายได้";
    setPosScanStatus(msg, "error");
    showToast(msg);
  } finally {
    posCheckoutBusy = false;
    if (checkoutBtn) {
      checkoutBtn.textContent = "ยืนยันการขาย";
      checkoutBtn.disabled = posCart.length === 0;
    }
  }
});

document.getElementById("pos-history-container")?.addEventListener("click", async (e) => {
  const receiptBtn = e.target.closest("[data-pos-receipt]");
  if (receiptBtn) {
    const rNo = receiptBtn.dataset.posReceipt;
    const ord = findStoredOrder(rNo, rNo);
    if (ord) {
      openReceiptModal(ord, "ใบเสร็จรับเงินหน้าร้าน (POS)");
    } else {
      showToast("ไม่พบข้อมูลใบเสร็จนี้");
    }
    return;
  }

  const cancelBtn = e.target.closest("[data-pos-cancel]");
  if (cancelBtn) {
    if (!isAdminAuthenticated()) {
      showToast("สิทธิ์ไม่เพียงพอ: เฉพาะผู้ดูแลระบบเท่านั้น");
      return;
    }
    const rNo = cancelBtn.dataset.posCancel;
    if (!confirm(`คุณแน่ใจหรือไม่ที่จะยกเลิกบิลหน้าร้าน "${rNo}" และคืนสต็อกสินค้ากลับเข้าคลัง?`)) {
      return;
    }
    if (!window.fridayFirebaseDb?.cancelPosOrder) {
      showToast("ระบบ Firestore Transaction ยังไม่พร้อมใช้งาน");
      return;
    }

    cancelBtn.disabled = true;
    const prevLabel = cancelBtn.textContent;
    cancelBtn.textContent = "กำลังยกเลิก...";
    try {
      await window.fridayFirebaseDb.cancelPosOrder(rNo);
      const localOrd = findStoredOrder(rNo, rNo);
      if (localOrd) {
        localOrd.status = "cancelled";
        if (Array.isArray(localOrd.items)) {
          localOrd.items.forEach((it) => {
            const prod = products.find((p) => String(p.id) === String(it.productId));
            if (prod?.sizeStock && prod.sizeStock[it.size] !== undefined) {
              prod.sizeStock[it.size] = Number(prod.sizeStock[it.size]) + Number(it.qty || 0);
            }
          });
        }
        saveOrdersCache(cloudOrders);
      }
      renderProducts();
      renderDashboard();
      renderPosTab();
      showToast(`ยกเลิกบิล ${rNo} และคืนสต็อกเข้าคลังเรียบร้อยแล้ว`);
    } catch (err) {
      console.error("POS cancel transaction error:", err);
      cancelBtn.disabled = false;
      cancelBtn.textContent = prevLabel;
      showToast(`ยกเลิกบิลไม่สำเร็จ: ${err?.message || err?.code || "Unknown error"}`);
    }
  }
});

// ============================================================================
// INITIALIZE PAGE
// ============================================================================
trackWebsiteVisit();
syncAdminNavVisibility();
syncGoogleAuthUI();
const initialHash = window.location.hash.replace("#", "").trim();
if (validPages.includes(initialHash)) {
  navigateTo(initialHash, null, false);
} else {
  navigateTo("home", null, false);
}
lockLegacyCartItemPrices();
renderProducts();
renderCart();
startDailySaleCountdown();
syncAdminGateUI();

appendChatMessage(
  "bot",
  "สวัสดีครับ ยินดีต้อนรับสู่ช่องติดต่อสอบถามร้าน Friday Label\nสอบถามสินค้า Boys & Girls ไซซ์ เนื้อผ้า พิกัด Siam Paragon หรือการสั่งซื้อได้เลยครับ",
  [
    { label: "ชุดเด็กผู้ชาย", type: "filter", filter: "boys" },
    { label: "ชุดเด็กผู้หญิง", type: "filter", filter: "girls" },
    { label: "พิกัด Siam Paragon", type: "scroll", target: "#location" }
  ]
);
