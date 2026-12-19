# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.68`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật phiên bản `Ver.sw01.68`
1. **Fix triệt để lỗi không thể cập nhật lên phiên bản mới để vào hệ thống (`AppUpdateManager.jsx`, `public/sw.js`, `src/main.jsx`, `src/App.jsx`):**
   - Gỡ đăng ký Service Worker cũ + xóa toàn bộ cache với giới hạn thời gian `1.8s` (tránh treo trên iOS Safari PWA / WebView).
   - Dùng tham số `_v=<timestamp>` duy nhất tránh trình duyệt phục vụ lại `index.html` cũ từ HTTP cache.
   - Thêm chốt chặn chống vòng lặp tải lại (`nt_update_attempt_v2`) và nút **“Tải lại ngay / Tiếp tục vào hệ thống”** dự phòng sau `3.5s` để người dùng không bao giờ bị kẹt ngoài màn hình cập nhật.
   - Đăng ký `/sw.js` với `{ updateViaCache: 'none' }`.
2. **Cập nhật trọn bộ 41 bài Kaiwa theo chủ đề từ giáo trình gốc `kaiwa (bản mới)` (`src/data/kaiwaLessonsData.js`, `src/features/KaiwaLessonsSection.jsx`, `src/features/LessonsTab.jsx`):**
   - Chia đầy đủ 6 tuần: **N3A (Tuần 1–2: 14 bài)**, **N3B (Tuần 3–4: 13 bài)**, **N3C (Tuần 5–6: 14 bài)**.
   - Biên tập sát thực tế Nhật Bản từ 2020 đến nay (My Number, thanh toán số/tự thanh toán, SmartEX, luật xe đạp mới 2024–2026, nghỉ phép năm 5 ngày, nghỉ thai sản cho bố 産後パパ育休, làm việc Hybrid, vật giá & ứng dụng siêu thị).
   - Giữ trọn tính năng **Ẩn / Hiện hội thoại mẫu**, icon **`✍️` chỉnh sửa (có xác nhận lại)**, **ふりがな (Ruby) Bật/Tắt** và **Dịch tiếng Việt Bật/Tắt**.
