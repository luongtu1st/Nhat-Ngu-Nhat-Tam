# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.69`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Khắc phục triệt để lỗi nâng cấp phiên bản trong `Ver.sw01.69`
1. **Tự đồng bộ phiên bản lúc build (`vite.config.js`):** Plugin `syncAppVersionPlugin` đọc trực tiếp `APP_VERSION` từ `src/lib/constants.js` rồi tự đồng bộ `dist/version.json` và `dist/sw.js` trong cùng 1 lượt build trên Vercel — loại bỏ hoàn toàn tình trạng lệch phiên bản khi tải đè nhiều đợt lên GitHub Web UI.
2. **So sánh phiên bản tăng dần & chống lặp tuyệt đối (`src/components/AppUpdateManager.jsx`):** Dùng `isNewerAppVersion(remote, local)` (chỉ báo cập nhật khi bản server thực sự mới hơn), tự nhận diện lỗi kẹt cache sau khi reload để mở khóa cho người dùng vào hệ thống ngay, kèm nút dự phòng sau `2.5s`.
3. **Tắt cache HTML trên mọi route (`vercel.json`, `index.html`, `public/sw.js`):** Đảm bảo mọi lần reload sau khi nhấn **Cập nhật & Trải nghiệm ngay** đều nhận `index.html` và gói JS mới nhất.
