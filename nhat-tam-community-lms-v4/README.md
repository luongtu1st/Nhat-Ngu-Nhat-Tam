# Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.2 / v4`)

**Chia sẻ yêu thương - Nâng tầm tri thức**

## Các nâng cấp hoàn thiện trong phiên bản v4
1. **Tự động cập nhật phiên bản mới ngay trong ứng dụng (`AppUpdateManager.jsx` + `public/version.json` + `public/sw.js`):**
   - Mỗi lần bạn đẩy bản mới lên Vercel (tăng số `version` trong `public/version.json`, `public/sw.js` và `src/lib/constants.js`), app tự động phát hiện, hiển thị hộp thoại **"Hệ thống đang cập nhật phiên bản mới"**, xóa cache cũ và nạp ngay phiên bản mới mà người dùng không cần xóa hay tải lại app.
2. **Nhấn mạnh Slogan & Cảnh báo hoàn toàn miễn phí:**
   - Hiển thị nổi bật logo trái tim **一心**, khẩu hiệu **"Chia sẻ yêu thương - Nâng tầm tri thức"**, khẳng định mọi hoạt động dạy & học đều **hoàn toàn miễn phí**, cảnh báo lừa đảo thu phí kèm nút báo cáo trực tiếp cho Admin.
3. **Bỏ bước đăng nhập Vercel trước khi vào app:**
   - Mã nguồn hoàn toàn không yêu cầu xác thực Vercel. Để người dùng vào thẳng trang Đăng nhập của app, hãy tắt **Vercel Authentication** trong *Vercel Dashboard → Project → Settings → Deployment Protection → Disabled* và luôn chia sẻ **Production Domain** (`.vercel.app` chính, không dùng link Preview có chuỗi `-git-`).
4. **Xóa chọn nhanh tài khoản kiểm thử & Cấu hình đăng nhập Super Admin:**
   - Gỡ bỏ hoàn toàn khối "Chọn nhanh tài khoản (kiểm thử phân quyền)".
   - Hỗ trợ đăng nhập bằng `ID` hoặc `Email / Gmail`. Super Admin đăng nhập trực tiếp bằng `ID: luongtu1st` (mật khẩu đã được lưu dạng băm SHA-256).
5. **Tiêu đề ứng dụng 2 dòng:** Dòng 1 **Nhật Ngữ Nhất Tâm**, dòng 2 **Cộng đồng**.
6. **Tối giản mục Báo lỗi & Phản hồi vi phạm (`ReportModal.jsx`):**
   - Tách riêng 3 mục rõ ràng: **Báo lỗi**, **Báo cáo vi phạm**, **Góp ý cải tiến app** — lược bỏ toàn bộ lựa chọn phụ, chỉ giữ lại ô **Mô tả chi tiết**.
7. **Chuẩn hóa tab Phúc lợi (`WelfareTab.jsx`):**
   - Đổi tên thành **Ôn tập & Luyện Thi 介護・社会福祉士**, gồm 2 phân hệ **Ôn tập & Luyện thi 社会福祉士** và **Ôn tập & Luyện thi 介護福祉士**, đồng bộ toàn bộ tiêu đề và nút chức năng bên trong.
8. **Bộ Icon trái tim 一心 mới:**
   - Đã tối ưu từ ảnh gốc thành `icon-512.png`, `icon-192.png`, `apple-touch-icon.png`, `favicon.png`, `logo.png` cho trình duyệt, iOS, Android và giao diện ứng dụng.
