export const LATEST_POLICY_VERSION = '2026.2';

export const SYSTEM_ROLES = {
  NORMAL_USER: 'normal_user',
  ACADEMIC_ADMIN: 'academic_admin',
  SUPER_ADMIN: 'super_admin'
};

export const ROLE_META = {
  normal_user: {
    label: 'Người dùng bình thường',
    shortLabel: 'Thành viên',
    badgeClass: 'bg-slate-100 text-slate-700',
    description: 'Nhóm mặc định cho tài khoản mới (Học viên & Giáo viên tình nguyện).'
  },
  academic_admin: {
    label: 'Admin phụ trách việc học',
    shortLabel: 'Admin Học vụ',
    badgeClass: 'bg-indigo-100 text-indigo-800',
    description: 'Kết nối, thêm hoặc xóa Học viên và Giáo viên trong từng lớp học; xử lý lỗi học liệu.'
  },
  super_admin: {
    label: 'Admin quản trị trang web',
    shortLabel: 'Super Admin',
    badgeClass: 'bg-rose-100 text-rose-800',
    description: 'Toàn quyền hệ thống, thêm hoặc xóa vai trò Admin, xử lý vi phạm chính sách & quyền riêng tư.'
  }
};

export const MEMBER_TYPE_LABELS = {
  student: 'Học viên',
  teacher: 'Giáo viên'
};

export const REPORT_CATEGORIES = [
  {
    id: 'font_error',
    group: 'technical_content',
    label: 'Lỗi phông chữ / hiển thị Kanji - Furigana',
    hint: 'Chữ bị vỡ, sai font tiếng Nhật, lệch dòng trên điện thoại/máy tính'
  },
  {
    id: 'typo_spelling',
    group: 'technical_content',
    label: 'Lỗi đánh máy / sai chính tả / sai đáp án',
    hint: 'Sai chính tả tiếng Việt/Nhật, nhầm đáp án đề thi 社会福祉士 / 介護福祉士'
  },
  {
    id: 'pdf_file_error',
    group: 'technical_content',
    label: 'Lỗi file PDF / tài liệu giáo án',
    hint: 'Không mở được tài liệu, thiếu trang, hình ảnh mờ hoặc lỗi tải xuống'
  },
  {
    id: 'other_bug',
    group: 'technical_content',
    label: 'Lỗi chức năng / góp ý cải tiến khác',
    hint: 'Nút bấm không hoạt động, lỗi dịch thuật hoặc đề xuất tính năng mới'
  },
  {
    id: 'policy_violation',
    group: 'policy_privacy',
    label: 'Vi phạm chính sách sử dụng cộng đồng',
    hint: 'Chia sẻ link Teams/giáo án bản quyền ra ngoài, spam, ngôn từ thiếu chuẩn mực'
  },
  {
    id: 'privacy_violation',
    group: 'policy_privacy',
    label: 'Xâm phạm quyền riêng tư người dùng',
    hint: 'Đăng thông tin cá nhân, SĐT, hình ảnh của thành viên khác khi chưa được phép'
  }
];

export const REPORT_STATUS_META = {
  pending: { label: 'Chờ xử lý', className: 'bg-amber-100 text-amber-800' },
  in_progress: { label: 'Đang kiểm tra', className: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Đã khắc phục', className: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'Từ chối / Đóng', className: 'bg-slate-100 text-slate-600' }
};
