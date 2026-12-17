# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.58`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật & vá lỗi toàn hệ thống `Ver.sw01.58`
1. **Khắc phục triệt để lỗi “Không tìm thấy tài khoản với ID này” khi đăng nhập `luongtu1st` trên Bản Test (`realtimeSyncService.js`, `AuthModal.jsx`):**
   - Gắn cờ `localOnly: true` khi môi trường Test chưa kết nối Firebase đám mây để `AuthModal` dùng đúng danh sách tài khoản cục bộ.
   - Bổ sung kiểm tra trực tiếp `u_super_admin` và tự khởi tạo tài khoản Super Admin gốc nếu cơ sở dữ liệu Test mới tinh chưa có bản ghi.
2. **Tối ưu hộp thoại Tâm trạng 1 lần/ngày (`MoodCheckinModal.jsx`, `moodHealthService.js`, `App.jsx`):**
   - Đổi tiêu đề thành **“Hôm nay tâm trạng của bạn như thế nào?”**, đổi gợi ý ô nhập trạng thái, xóa nút **“Để sau”** và xóa dòng **“(không bắt buộc)”**.
   - Mỗi ngày user chỉ gửi tâm trạng 1 lần: sau khi gửi xong sẽ không hiển thị lại ở các lần đăng xuất/đăng nhập lại trong cùng ngày (theo ngày Nhật Bản JST).
3. **Cập nhật Giáo án bài giảng & Giao diện Đọc hiểu N3 (`lessonsArchive.js`, `LessonsTab.jsx`, `DokkaiN3Section.jsx`):**
   - Bỏ mục **“Tất cả”** trong *Giáo án bài giảng*.
   - Xóa các chữ số đầu mỗi đoạn văn trong *Bài đọc & Câu hỏi*, giữ nguyên bố cục bài đọc tiếng Nhật chuẩn và **gộp bản dịch tiếng Việt thành 1 đoạn văn chung** ngay bên dưới bài đọc.
4. **Tích hợp trọn bộ 112 bài Đọc hiểu N3 (`dokkaiN3Data.js`):**
   - **N3A:** Đầy đủ **55 bài đọc hiểu** chọn lọc từ *N3読解問題55+*.
   - **N3B:** Đầy đủ **39 bài đọc hiểu** từ bộ *Shinkanzen N3 Dokkai*.
   - **N3C:** Đầy đủ **18 bài đọc hiểu** thực chiến (*短文 & 中文*).
