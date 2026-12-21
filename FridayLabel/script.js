/**
 * Friday Label — Google Apps Script Backend (Form -> Google Sheets -> Alert)
 * ---------------------------------------------------------------------------
 * วิธีติดตั้งใช้งานจริง (Cloud Order System):
 * 1. สร้าง Google Sheet ใหม่ แล้วเปิดเมนู Extensions > Apps Script
 * 2. วางโค้ดไฟล์นี้ทั้งหมดลงใน Code.gs แล้วกด Save
 * 3. (ไม่บังคับ) หากต้องการแจ้งเตือนเข้า LINE Messaging API / Email ให้ตั้งค่าด้านล่าง
 * 4. กด Deploy > New deployment > Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. คัดลอก Web App URL ไปวางในตัวแปร ORDER_WEBHOOK_URL ในไฟล์ index.html
 *    หรือวางในหน้า "ตั้งค่าระบบ Cloud" บนหน้าเว็บไซต์ได้ทันที
 */

const CONFIG = {
  SHEET_NAME: "Orders",
  NOTIFY_EMAIL: "", // ใส่อีเมลร้านหากต้องการรับแจ้งเตือนทางอีเมลอัตโนมัติ
  LINE_CHANNEL_ACCESS_TOKEN: "", // ใส่ LINE OA Channel Access Token หากต้องการ Push แจ้งเตือน
  LINE_ADMIN_USER_ID: "" // ใส่ LINE User ID / Group ID ของแอดมินร้าน
};

function getOrCreateOrdersSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Order ID",
      "Timestamp",
      "Date Key (Y-M-D)",
      "Google Account Name",
      "Google Email",
      "Recipient Name",
      "Phone",
      "Delivery Carrier",
      "Full Address",
      "Google Map Link",
      "Store Note",
      "Payment Method",
      "Slip Attached",
      "Items",
      "Subtotal (THB)",
      "Discount (THB)",
      "Shipping (THB)",
      "Total Amount (THB)",
      "Promo Code",
      "Status"
    ]);
    sheet.getRange(1, 1, 1, 20).setFontWeight("bold");
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);
    const sheet = getOrCreateOrdersSheet_();

    const orderId = data.orderId || ("FL-" + Utilities.formatDate(new Date(), "Asia/Bangkok", "yyyyMMdd-HHmmss"));
    const timestamp = data.timestamp || new Date().toISOString();
    const fullAddr = data.houseAddress
      ? (data.houseAddress + " " + (data.subdistrict || "") + " " + (data.district || "") + " " + (data.province || "") + " " + (data.zipcode || "")).trim()
      : (data.addressNote || "");

    sheet.appendRow([
      orderId,
      timestamp,
      data.dateKey || Utilities.formatDate(new Date(), "Asia/Bangkok", "yyyy-MM-dd"),
      data.googleUserName || "",
      data.googleEmail || "",
      data.customerName || "",
      data.contact || "",
      data.deliveryMethod || data.shippingCarrier || "",
      fullAddr,
      data.mapLink || "",
      data.storeNote || "",
      data.paymentMethod || "",
      data.slipFileName || data.slipDataUrl || "-",
      data.items || "",
      Number(data.subtotal || data.totalAmount || 0),
      Number(data.discount || 0),
      Number(data.shipping || 0),
      Number(data.totalAmount || 0),
      data.promoCode || "-",
      data.status || "รอดำเนินการ"
    ]);

    sendNotifications_(orderId, data);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok", orderId: orderId })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    const sheet = getOrCreateOrdersSheet_();
    const lastRow = sheet.getLastRow();
    const orders = [];
    if (lastRow > 1) {
      const startRow = Math.max(2, lastRow - 19);
      const values = sheet.getRange(startRow, 1, lastRow - startRow + 1, 14).getValues();
      for (let i = values.length - 1; i >= 0; i--) {
        const row = values[i];
        orders.push({
          orderId: row[0],
          timestamp: row[1],
          customerName: row[2],
          deliveryMethod: row[4],
          items: row[7],
          totalAmount: Number(row[11] || 0),
          status: row[13]
        });
      }
    }
    return ContentService.createTextOutput(
      JSON.stringify({ status: "ok", count: Math.max(0, lastRow - 1), orders: orders })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendNotifications_(orderId, data) {
  const summary =
    `[Friday Label] ออเดอร์ใหม่ ${orderId}\n` +
    `ลูกค้า: ${data.customerName || "-"} (${data.contact || "-"})\n` +
    `รายการ: ${data.items || "-"}\n` +
    `ยอดสุทธิ: ฿${Number(data.totalAmount || 0).toLocaleString("th-TH")}\n` +
    `รับสินค้า: ${data.deliveryMethod || "-"}\n` +
    `ชำระเงิน: ${data.paymentMethod || "-"}`;

  if (CONFIG.NOTIFY_EMAIL) {
    try {
      MailApp.sendEmail(CONFIG.NOTIFY_EMAIL, `New Order ${orderId} — Friday Label`, summary);
    } catch (_) {}
  }

  if (CONFIG.LINE_CHANNEL_ACCESS_TOKEN && CONFIG.LINE_ADMIN_USER_ID) {
    try {
      UrlFetchApp.fetch("https://api.line.me/v2/bot/message/push", {
        method: "post",
        contentType: "application/json",
        headers: { Authorization: "Bearer " + CONFIG.LINE_CHANNEL_ACCESS_TOKEN },
        payload: JSON.stringify({
          to: CONFIG.LINE_ADMIN_USER_ID,
          messages: [{ type: "text", text: summary }]
        })
      });
    } catch (_) {}
  }
}
