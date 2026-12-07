# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.21`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.21`
1. **Phân tách hoàn toàn không gian dữ liệu bản Test và App chính thức (`src/lib/envNamespace.js`):**
   - Khi chạy trên môi trường thử nghiệm (`*.vercel.app`, `localhost`), toàn bộ collection Firestore (`test_users`, `test_classes`, `test_posts`, `test_profiles`, `test_avatars`, `test_chats`, `test_groups`, `test_notifications`, `test_quizProgress`, `test_supportRequests`, `test_reports`, `test_documentFolders`, `test_documentVault`), khóa `localStorage` và `IndexedDB` được gắn tiền tố `test_` độc lập hoàn toàn.
   - Khi chạy trên tên miền chính thức **`nhattam.congdong.org`**, hệ thống sử dụng không gian dữ liệu chính thức riêng biệt, tuyệt đối không bị ảnh hưởng bởi dữ liệu thử nghiệm.
2. **Sửa triệt để lỗi ghi đè dữ liệu lớp học & lệch hiển thị giữa các tài khoản:**
   - Gỡ bỏ cơ chế tự động đẩy ngược bộ nhớ đệm `localStorage` lớp học cũ lên Firestore mỗi khi user mở app; đồng bộ nhất quán danh sách và số lượng lớp học giữa tab **Quản trị** và tab **Lớp học** trên mọi tài khoản.
3. **Cô lập dữ liệu cá nhân theo từng tài khoản khi đăng nhập / đăng xuất:**
   - Phân tách điểm luyện thi (`examScores`), tùy chọn giao diện, kho từ vựng, lịch sử đọc tin nhắn theo từng `userId` và dọn sạch trạng thái phiên cũ khi chuyển tài khoản trên cùng thiết bị.
4. **Cập nhật `firestore.rules` hỗ trợ song song môi trường chính thức và `test_*`.**
