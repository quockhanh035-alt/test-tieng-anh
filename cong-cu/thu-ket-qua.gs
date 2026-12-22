/* Nhận kết quả ẩn danh từ bài test và ghi vào Google Sheet.
   Dán toàn bộ file này vào Tiện ích mở rộng > Apps Script của Google Sheet, rồi Triển khai > Tùy chọn triển khai mới > Ứng dụng web,
   "Thực thi dưới dạng: Tôi", "Người có quyền truy cập: Bất kỳ ai". Chép link ứng dụng web vào THU_KET_QUA trong nguon/cau-hinh.js.
   Chỉ có doPost (ghi). Không có doGet nên người ngoài không đọc được dữ liệu qua link này. */
const TOI_DA_MOI_PHUT = 60;   // chặn người phá gửi rác hàng loạt

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 3000) return ok_();
    const d = JSON.parse(raw);
    const so = (x, lo, hi) => typeof x === 'number' && isFinite(x) && x >= lo && x <= hi;
    if (!so(d.v, 1, 99) || !so(d.n, 1, 60) || !so(d.bd, 0, 5) || !so(d.ms, 0, 36e5) || !so(d.t, -20, 20) ||
        !so(d.lv, 0, 5) || !so(d.lan, 0, 999) || typeof d.id !== 'string' || !/^[a-z0-9]{1,12}$/.test(d.id) ||
        typeof d.a !== 'string' || !/^(\d{1,4}\.[0-5])(,\d{1,4}\.[0-5]){0,59}$/.test(d.a)) return ok_();
    const c = CacheService.getScriptCache(), k = 'dem' + Math.floor(Date.now() / 6e4), dem = +(c.get(k) || 0);
    if (dem >= TOI_DA_MOI_PHUT) return ok_();
    c.put(k, String(dem + 1), 120);
    const lock = LockService.getScriptLock(); lock.waitLock(5000);
    try {
      const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sh.getLastRow() === 0) sh.appendRow(['Lúc nhận', 'Thang', 'Mã bài', 'Số câu', 'Tự chọn mức', 'Giây', 'Điểm t', 'Bậc (0=A0..5=C1)', 'Lần làm trên máy', 'Đáp án (câu.lựa chọn)']);
      sh.appendRow([new Date(), d.v, d.id, d.n, d.bd, Math.round(d.ms / 1000), d.t, d.lv, d.lan, "'" + d.a]);
    } finally { lock.releaseLock(); }
  } catch (err) {}
  return ok_();
}
function ok_() { return ContentService.createTextOutput('ok'); }
