# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.33`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Cập nhật & Vá lỗi trong phiên bản `Ver.sw01.33`
1. **Nâng cấp Kho tài liệu (`DocumentVaultSection.jsx`, `WelfareTab.jsx`, `App.jsx`):**
   - Đổi nút **“Đã chia sẻ (Phúc lợi)”** thành **“Huỷ chia sẻ”** và bổ sung hộp thoại xác nhận khi huỷ chia sẻ khỏi mục `📒 Tài liệu học tập`.
   - Phân quyền chặt chẽ: chỉ **Phó Super Admin** và **Super Admin** nhìn thấy và sử dụng các nút **Chia sẻ**, **Huỷ chia sẻ** và **Sửa**; từ Admin trở xuống ẩn hoàn toàn.
   - Đổi chữ **“Mở / Tải về”** thành **“Mở”**.
   - Bổ sung chức năng **cập nhật ảnh đại diện cho Tệp** (tự nén gọn `240×240`) trong cả khung chia sẻ mới lẫn chỉnh sửa, hiển thị đồng bộ ở Kho tài liệu và tab Phúc lợi.
2. **Sửa triệt để lỗi chỉnh sửa không hiển thị ngay phải tải lại trang (`uiTranslator.js`, `documentVaultService.js`, `App.jsx`):**
   - Tối ưu `UiDomTranslator` không ghi đè văn bản React vừa cập nhật và tắt `MutationObserver` khi đang ở tiếng Việt, kết hợp `vaultFilesRef` và lọc trường `undefined` khi ghi Firestore.
3. **Đổi khung màu đen trong mục Giáo án sang xanh navy đậm dịu mắt (`LessonsTab.jsx`, `DocumentVaultSection.jsx`)** và đồng bộ cơ chế chặn copy im lặng.
4. **Thay mục “Cập nhật phiên bản mới” trong Menu bằng “Hướng dẫn sử dụng Nhật Ngữ Nhất Tâm” (`HeaderMenuDropdown.jsx`, `UserGuideModal.jsx`, `i18n.js`):**
   - Giao diện hướng dẫn trực quan kèm hình minh họa cho các tính năng học tập nổi bật (Cộng đồng + Hashtag, Lớp học + Liên hệ Admin xếp lớp, Tab Phúc lợi, Sổ từ vựng & Nhóm/Chat).
