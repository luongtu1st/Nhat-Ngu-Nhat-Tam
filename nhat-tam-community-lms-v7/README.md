# Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.5 / v7`)

**Chia sẻ yêu thương - Nâng tầm tri thức**

## Các nâng cấp & tối ưu hiệu suất trong phiên bản v7 (`v2.5.0`)
1. **Tối ưu hiệu suất (`React.lazy`, `Suspense`, `manualChunks`, `Cache-First /assets/`):**
   - Tách bundle theo từng tab và tách chunk `react-vendor` / `icons-vendor` trong `vite.config.js` giúp giảm dung lượng tải ban đầu và tăng tốc độ chuyển màn hình trên điện thoại.
2. **Menu thả xuống ngay dưới lá cờ (`HeaderMenuDropdown.jsx`):**
   - Đặt nút **Menu** ngay bên dưới bộ chọn lá cờ ở góc phải Header.
   - Bấm **Menu** sẽ mở menu thả xuống trực tiếp trên giao diện hiện tại (không chuyển trang), tích hợp: **Hồ sơ tài khoản**, **Giới thiệu Nhất Tâm**, **Luyện đề JLPT / 介護福祉士 / 社会福祉士**, **Cập nhật phiên bản mới**, **Báo lỗi & Phản hồi vi phạm**, **Chính sách**, **Tải app** và **Đăng xuất**.
3. **Cập nhật tự động thông minh trong 1 app duy nhất (`AppUpdateManager.jsx` + `public/sw.js`):**
   - Khi có bản mới trên Vercel, app hiện hộp thoại cho người dùng chọn **"Có"** (cập nhật ngay) hoặc **"Không"** (để sau).
   - Nếu chọn **"Không"**, hệ thống ghi nhận trạng thái chờ và **tự động cập nhật lên phiên bản mới nhất ngay khi người dùng kết thúc phiên đăng nhập**.
   - Hỗ trợ nút **"Cập nhật phiên bản mới"** chủ động trong Menu.
4. **Luồng Tạo tài khoản mới chuẩn 3 hình thức (`AuthModal.jsx` + `api/send-verification-code.js` + `api/verify-email-code.js`):**
   - Bỏ hình thức Facebook và xóa dòng nhắc *"Tất cả tài khoản mới tạo đều..."*.
   - **Tạo tài khoản ngay** (trực tiếp trên app): Họ và tên, Mật khẩu (≥ 6 ký tự), Xác nhận mật khẩu.
   - **Tạo tài khoản bằng Email**: Gửi mã OTP 6 chữ số vào Email → Xác thực mã → Điền Họ và tên, Mật khẩu, Xác nhận mật khẩu.
   - **Tạo tài khoản bằng Google**: Đăng nhập / xác thực tài khoản Google (hỗ trợ Google OAuth khi cấu hình `VITE_GOOGLE_CLIENT_ID` hoặc xác thực Gmail OTP) → Kết nối thành công → Điền Họ và tên, Mật khẩu, Xác nhận mật khẩu.
5. **Hoàn tất hồ sơ sau khi đăng nhập thành công (`OnboardingProfileModal.jsx`):**
   - Chuyển **Vai trò học tập** (bắt buộc chọn *Học viên* hoặc *Giáo viên tình nguyện*), **Giới thiệu bản thân** (tối đa 500 ký tự) và **Mục tiêu học tập** sang màn hình tiếp theo ngay sau khi đăng nhập thành công.

## Cấu hình biến môi trường trên Vercel (tùy chọn nâng cao)
- `GEMINI_API_KEY`: Kích hoạt **Gia sư Ngọc Lâm** và **Dịch thuật tại chỗ**.
- `RESEND_API_KEY` + `OTP_SECRET`: Bật gửi email chứa mã xác thực OTP 6 số trực tiếp tới hộp thư người dùng (miễn phí 3.000 email/tháng tại resend.com; nếu chưa cấu hình, hệ thống tự dùng chế độ mã xác thực dự phòng để bạn kiểm thử ngay).
- `VITE_GOOGLE_CLIENT_ID`: Bật cửa sổ đăng nhập Google OAuth chính thức trong mục **Tạo tài khoản bằng Google**.
