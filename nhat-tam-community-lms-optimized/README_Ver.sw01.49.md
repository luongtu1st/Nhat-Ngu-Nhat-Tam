# Nhật Ngữ Nhất Tâm — Bản nâng cấp `Ver.sw01.49`

## 5 Hạng mục mới & chỉnh sửa trong `Ver.sw01.49`
1. **Sổ tay ôn tập câu làm sai trong Trung tâm Luyện đề (`src/lib/mistakeReviewStore.js`, `ExamRunner.jsx`, `WelfareTab.jsx`):**
   - Tự động lưu các câu thí sinh trả lời sai từ **JLPT (N5–N1)**, **介護福祉士** và **社会福祉士**.
   - Bổ sung mục **📕 Sổ tay ôn tập câu làm sai** ngay trong *Trung tâm Luyện đề* (`/phucloi/luyen-de/so-tay-cau-sai`) cho phép lọc theo từng kỳ thi và ôn lại ngẫu nhiên; khi làm đúng lại, câu tự động được gỡ khỏi sổ tay.
2. **Công cụ nén & lưu trữ dữ liệu định kỳ trên Firestore (`src/lib/firestoreCleanupService.js`, `AdminTab.jsx`):**
   - Bổ sung mục **🗄️ Lưu trữ 90 ngày** trong tab *Quản trị* dành cho **Phó Super Admin** & **Super Admin** để quét thông báo & tin nhắn cũ quá 90 ngày, tải bản lưu trữ `.json` và dọn dẹp an toàn có xác nhận.
3. **Xác nhận khi nhấn xóa bài đăng trên Cộng đồng (`src/components/PostDeleteConfirmGuard.jsx`, `src/main.jsx`):**
   - Hiển thị hộp thoại xác nhận kèm xem trước nội dung bài đăng mỗi khi người dùng bấm nút xóa bài trên trang *Cộng đồng*.
4. **Bỏ chức năng “Dịch sang ngôn ngữ khác” trên toàn hệ thống (`src/components/TranslatableText.jsx`, `LessonsTab.jsx`):**
   - Gỡ bỏ hoàn toàn thanh chọn ngôn ngữ & nút *Dịch sang ngôn ngữ khác* trên toàn bộ ứng dụng.
5. **Icon “⭐” 3D nổi bật & rung lắc cực nhẹ nhàng liên tục (`src/components/ContactAdminDock.jsx`, `src/index.css`):**
   - Nâng cấp biểu tượng trung tâm `⭐` sang thiết kế 3D nổi khối có ánh bóng, đổi màu theo 4 cấp Huy hiệu `⭐` và chuyển động rung lắc cực nhẹ tại chỗ liên tục (GPU-only, mượt mà không gây lag).
