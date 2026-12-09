# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.28`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật trong phiên bản `Ver.sw01.28`
1. **Khắc phục triệt để lỗi không thể đăng ký tài khoản mới & nâng sức chứa lên hạn mức tối đa của gói miễn phí (~50.000+ tài khoản trên Firebase Spark 1 GiB):**
   - Chuyển hoàn toàn xác thực đăng nhập & kiểm tra trùng ID sang truy vấn trực tiếp **1 lượt đọc Firestore** (`findUserByUsernameInFirestore` + `usernameLower`) thay vì tải toàn bộ bảng `users` vào trình duyệt; gỡ bỏ giới hạn trần 2.000 tài khoản.
   - Nâng cấp `registerUserAccountInFirestore` tự động chuẩn hóa độ dài hợp lệ theo `firestore.rules`, tự thử lại khi mạng di động yếu, hiển thị lỗi rõ ràng trong `AuthModal.jsx` và giữ tài liệu user siêu gọn (~0,7 KB/tài khoản).
2. **Tối ưu chịu tải 100+ User đăng nhập, đăng bài & tương tác đồng thời không giật lag (giảm >85% lượt đọc/ghi Firestore):**
   - **0 lượt đọc Firestore trên màn hình Đăng nhập/Đăng ký** (chỉ mở kết nối thời gian thực sau khi đăng nhập).
   - Loại bỏ `onSnapshot` toàn bảng `users` / `avatars` / `profiles` gây bão fan-out $N^2$; thay bằng lắng nghe riêng tài liệu của chính user + chỉ user đang `isOnline == true` kèm **debounce 450ms** và **ghi gộp 1 giao dịch IndexedDB duy nhất** (`saveAvatarsBatchToCache`, `saveProfilesBatchToCache`).
   - Cô lập luồng `chats`, `friendRequests`, `notifications`, `reports`, `supportRequests` theo đúng `userId` và kích hoạt **Lazy Tab Listeners** (chỉ tải dữ liệu Lớp học / Nhóm / Kho tài liệu / Phúc lợi khi user mở đúng tab đó).
   - Gộp sự kiện ẩn/hiện ứng dụng 15 giây & làm mát ghi trạng thái Online 3 phút để triệt tiêu bão ghi Firestore trên điện thoại.
