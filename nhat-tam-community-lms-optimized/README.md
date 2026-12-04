# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.6`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Tổng hợp 7 nâng cấp & sửa lỗi trong phiên bản `Ver.sw01.6`
1. **Khôi phục `"Xem hướng dẫn Tải app"` trên Android & ẩn thông minh khi dùng App đã cài:**
   - Nhận diện theo phiên chạy thực tế (`display-mode: standalone / fullscreen / minimal-ui`, `navigator.standalone`, `android-app://`, `start_url: "/?source=pwa"`).
   - Khi mở bằng **App đã cài** trên Android hoặc iOS/iPad, mục `"Xem hướng dẫn Tải app"` tự động ẩn; khi mở bằng **trình duyệt**, mục `"Xem hướng dẫn Tải app"` hiển thị đầy đủ.
2. **Ràng buộc tạo `ID` mới & chữ gợi ý cực mờ `"vd: ngoclam01"`:**
   - Yêu cầu `ID` tối thiểu 6 ký tự, bao gồm cả chữ và số, không chứa ký tự đặc biệt.
   - Hiển thị dòng gợi ý cực mờ `vd: ngoclam01` trực tiếp trong ô nhập `ID`.
3. **Đổi `"Tôi quên mật khẩu"` → `"Quên mật khẩu"` & hiện sau 1 lần nhập sai:**
   - Cập nhật đồng bộ 4 ngôn ngữ (VI / JP / EN / ZH) và hiển thị ngay sau **1 lần** nhập sai mật khẩu.
4. **Nâng cấp tab `"Quản trị"`:**
   - Thêm nút **`♻️`** đặt lại mật khẩu (chỉ **Super Admin** & **Phó Super Admin**, kèm hộp thoại xác nhận).
   - Đổi `"Phân quyền hệ thống"` → **`Vai trò`** với 4 cấp bậc chọn: **`Thành viên`**, **`Phó Admin`** *(hiển thị trên Cộng đồng là `Admin`)*, **`Admin`**, **`Phó Super Admin`** *(hiển thị trên Cộng đồng là `Admin`)*.
   - **Phó Admin** có quyền quản lý/xóa tất cả bài đăng trên Cộng đồng; **Admin** được kế thừa toàn bộ quyền của Phó Admin.
   - Đổi `"Loại tài khoản"` → **`Tài khoản`**.
   - Thêm nút **`🗑️`** màu đỏ đậm xóa tài khoản user khỏi hệ thống (chỉ **Phó Admin** & **Super Admin**, kèm hộp thoại xác nhận).
5. **Nút ghim bài đăng `"📌"` lên đầu trang Cộng đồng:**
   - Chỉ **Super Admin**, **Phó Super Admin** và **Admin** được sử dụng; bài được ghim luôn cố định trên đầu trang cho tới khi bỏ ghim.
6. **Cập nhật chủ đề Đăng bài & `+ (Tạo chủ đề mới)`:**
   - Đổi tên chủ đề: `Hỏi & đáp`, `JLPT`, `社会`, `介護`, bổ sung `+ (Tạo chủ đề mới)` và giới hạn hashtag `Thông báo` chỉ cho **Phó Admin trở lên**.
7. **Nút xem quảng cáo `"♥️"` phía trên `"🌐"` & giao diện video quảng cáo bên thứ ba:**
   - Nút tròn **`♥️`** kích cỡ bằng `🌐`, độ mờ 50%, nằm ngay phía trên `🌐`; mở thông báo xác nhận ủng hộ cộng đồng với 2 nút **`Đồng ý`** / **`Quay trở lại`** trước khi phát video quảng cáo của bên thứ ba.
