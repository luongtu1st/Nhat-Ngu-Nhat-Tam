# Nhật Ngữ Nhất Tâm — Cộng đồng (`v2.3 / v5`)

**Chia sẻ yêu thương - Nâng tầm tri thức**

## Các nâng cấp hoàn thiện trong phiên bản v5 (`v2.3.0`)
1. **Khôi phục & nâng cấp thông báo mở bằng trình duyệt ngoài (Safari / Chrome):**
   - `src/components/InAppBrowserBanner.jsx` hiển thị ngay cả ở **màn hình Đăng nhập** lẫn bên trong ứng dụng khi người dùng mở link từ Facebook (`l.facebook.com`, `FBAN`, `FBAV`, `FBIOS`), Messenger, Zalo, Instagram, Line.
   - Kèm nút **"Sao chép link mở Safari / Chrome"** (tự động lọc bỏ tham số `fbclid`).
2. **Tối ưu màn hình Đăng nhập & 3 phương thức Tạo tài khoản mới (`AuthModal.jsx`):**
   - Chuyển tùy chọn Google ra khỏi tab Đăng nhập sang tab **Tạo tài khoản mới** với 3 lựa chọn rõ ràng:
     - **Tạo tài khoản bằng Email**
     - **Tạo tài khoản bằng tài khoản Google**
     - **Tạo tài khoản bằng Facebook**
3. **Lưu toàn bộ thông tin tài khoản & Phân quyền 4 cấp (`AdminTab.jsx`, `supabase/schema.sql`):**
   - **Super Admin (`luongtu1st`):** Quản lý tất cả tài khoản, cấp quyền **Phó Super Admin**, **Admin**, **hạ bậc quyền Admin**, và **xóa/khôi phục quyền truy cập** của mọi tài khoản.
   - **Phó Super Admin:** Có toàn bộ quyền của Super Admin, **không thể thay đổi hoặc xóa quyền của Super Admin**.
   - **Admin:** Có quyền **thêm/xóa Học viên và Giáo viên** trong các lớp học; **không có quyền thay đổi hoặc xóa Super Admin, Phó Super Admin**.
   - **Người dùng bình thường:** Mặc định cho mọi tài khoản mới.
4. **Gộp vào tab `Menu` (`MenuTab.jsx`) + Xác nhận Đăng xuất (`LogoutConfirmModal.jsx`):**
   - Gộp **Tài khoản người dùng**, **Báo lỗi & Phản hồi vi phạm**, **Đăng xuất** vào cùng tab **Menu**, đồng thời thêm 3 lối tắt **Luyện đề JLPT**, **Luyện đề 介護福祉士**, **Luyện đề 社会福祉士** liên kết trực tiếp với mục Phúc lợi.
   - Thay `"Thoát"` thành **`"Đăng xuất"`**, hiển thị màn hình xác nhận trước khi đăng xuất.
5. **Nâng cấp tab `Phúc lợi` (`WelfareTab.jsx`) theo phong cách tối giản, tập trung học:**
   - Bổ sung bộ kiến thức & câu hỏi **Luyện đề JLPT** song song với **Luyện đề 介護福祉士** và **Luyện đề 社会福祉士**, liên kết đồng bộ với tab **Menu**.
   - Giao diện trắng tối giản, ít nhiễu, tích hợp **Chế độ tập trung (1 câu / màn hình)** kèm thanh tiến độ.
6. **Đổi tên `Gia sư AI 24/7` → `Gia sư Ngọc Lâm`** trên toàn bộ giao diện, lời chào, nút giải đề và API `api/ai-tutor.js`.
