// Dán file này vào Google Sheet: Tiện ích mở rộng > Apps Script
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName("Đơn web");
    if (!sh) {
      sh = ss.insertSheet("Đơn web");
      sh.appendRow(["Thời gian", "Mã đơn", "Họ tên", "SĐT", "Địa chỉ", "Sản phẩm", "Tạm tính", "Ghi chú"]);
    }
    // Dấu ' giữ số 0 đầu của SĐT và chặn khách nhập công thức
    const text = v => "'" + String(v || "").slice(0, 1000);
    const seen = sh.getRange(1, 2, sh.getLastRow()).getValues().some(r => r[0] === d.id);
    if (!seen) {
      sh.appendRow([new Date(), text(d.id), text(d.name), text(d.phone), text(d.addr),
        text(d.items), Number(d.total) || 0, text(d.note)]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
