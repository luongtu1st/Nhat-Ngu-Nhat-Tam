export const APP_VERSION = '2.2.0';
export const APP_SLOGAN = 'Chia sẻ yêu thương - Nâng tầm tri thức';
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
    description: 'Kết nối, thêm hoặc xóa Học viên và Giáo viên trong từng lớp học; xử lý báo lỗi & góp ý.'
  },
  super_admin: {
    label: 'Admin quản trị trang web',
    shortLabel: 'Super Admin',
    badgeClass: 'bg-rose-100 text-rose-800',
    description: 'Toàn quyền hệ thống, thêm hoặc xóa vai trò Admin, xử lý báo cáo vi phạm & lừa đảo.'
  }
};

export const MEMBER_TYPE_LABELS = {
  student: 'Học viên',
  teacher: 'Giáo viên'
};

export const REPORT_CATEGORIES = [
  {
    id: 'app_bug',
    group: 'technical_content',
    label: 'Báo lỗi'
  },
  {
    id: 'violation_report',
    group: 'policy_privacy',
    label: 'Báo cáo vi phạm'
  },
  {
    id: 'app_feedback',
    group: 'technical_content',
    label: 'Góp ý cải tiến app'
  }
];

export const REPORT_STATUS_META = {
  pending: { label: 'Chờ xử lý', className: 'bg-amber-100 text-amber-800' },
  in_progress: { label: 'Đang kiểm tra', className: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Đã khắc phục', className: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'Từ chối / Đóng', className: 'bg-slate-100 text-slate-600' }
};
