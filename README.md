# Thiện Nguyện Nhật Ngữ Nhất Tâm - Cộng đồng (`v2.1 / v3`)

Gói nâng cấp hoàn chỉnh sẵn sàng đẩy lên GitHub và triển khai tự động trên Vercel.

## Các nâng cấp mới bổ sung trong bản này
1. **Trang khởi động là màn hình Đăng nhập + Google/Gmail + Ghi nhớ mật khẩu:**
   - Khi mở app lần đầu (hoặc khi chưa đăng nhập), hiển thị trực tiếp màn hình **Đăng nhập** với tùy chọn **Đăng nhập bằng tài khoản Google / Gmail** và Email/Mật khẩu.
   - Tích hợp tùy chọn **Ghi nhớ mật khẩu** tự động duy trì phiên đăng nhập trong 7 ngày ngầm dưới hệ thống (không hiển thị câu nhắc thời hạn trên giao diện).
2. **Tiêu đề ứng dụng mới:** `Thiện Nguyện Nhật Ngữ Nhất Tâm - Cộng đồng` (đồng bộ ở `index.html`, `manifest.webmanifest`, Header và màn hình Đăng nhập).
3. **Đổi nhãn nút cài đặt PWA:** Thay `"Cài app"` thành `"Tải app"`.
4. **Bộ chọn ngôn ngữ bằng lá cờ SVG:** Thay thế hoàn toàn các ký tự `"VI"`, `"JP"`, `"EN"`, `"ZH"` bằng lá cờ Việt Nam, Nhật Bản, Anh và Trung Quốc hiển thị sắc nét trên mọi hệ điều hành.
5. **Chuẩn hóa nhãn hiển thị trong tab Cộng đồng:** Mọi bài viết và khung đăng bài của `Super Admin` trong tab **Cộng đồng** đều hiển thị là **`Admin`**.
6. **Cập nhật tab Lớp học & Lịch mở phòng theo giờ Nhật Bản (JST):**
   - Đổi tên tab `"Lớp Teams"` → **`"Lớp học"`**, đổi nút `"Vào phòng Microsoft Teams"` → **`"Vào phòng học"`**.
   - Tự động tính thời gian thực theo múi giờ **`Asia/Tokyo` (JST)** và chỉ hiển thị thông báo **`"Đang mở phòng"`** đúng trong khung giờ **`21:00 ~ 22:30` giờ Nhật Bản**.
   - Tách riêng 2 thông báo trạng thái cho 2 lịch: **Thứ 2 - Thứ 4 - Thứ 6** và **Thứ 3 - Thứ 5 - Thứ 7**. **Chủ Nhật** không hiển thị `"Đang mở phòng"`.

## Cách triển khai lên Vercel
1. Giải nén `nhat-tam-community-lms-v3.zip` và ghi đè vào kho GitHub của bạn (`luongtu1st/Nhat-Ngu-Nhat-Tam`).
2. Chạy `git add . && git commit -m "Upgrade v3: Login, Flags, JST Schedule" && git push`.
3. Vercel tự động build bản mới. Đảm bảo biến môi trường `GEMINI_API_KEY` đã có trên Vercel để dùng Gia sư AI và Dịch thuật tại chỗ.
