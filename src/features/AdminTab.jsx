import React, { useState } from 'react';
import {
  Shield, Users, Flag, Plus, UserCheck, UserMinus,
  CheckCircle2, Lock, AlertTriangle
} from 'lucide-react';
import {
  MEMBER_TYPE_LABELS, REPORT_CATEGORIES, REPORT_STATUS_META,
  ROLE_META, SYSTEM_ROLES
} from '../lib/constants';

export function AdminTab({
  currentUser,
  users,
  classes,
  reports,
  onCreateClass,
  onToggleClassMember,
  onUpdateSystemRole,
  onUpdateReportStatus,
  onViewProfile
}) {
  const isSuperAdmin = currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
  const isAcademicAdmin = currentUser.systemRole === SYSTEM_ROLES.ACADEMIC_ADMIN;

  const [section, setSection] = useState('classes'); // 'classes' | 'roles' | 'reports'
  const [showNewClass, setShowNewClass] = useState(false);
  const [classForm, setClassForm] = useState({
    code: '',
    title: '',
    scheduleGroup: 'mon_wed_fri',
    teamsUrl: 'https://teams.microsoft.com/',
    note: ''
  });
  const [adminNotes, setAdminNotes] = useState({});

  if (!isSuperAdmin && !isAcademicAdmin) {
    return null;
  }

  // Admin Học vụ chỉ xem báo cáo kỹ thuật/học liệu; Super Admin xem toàn bộ
  const visibleReports = reports.filter((r) =>
    isSuperAdmin ? true : r.group === 'technical_content'
  );

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!classForm.code.trim() || !classForm.title.trim()) return;
    const scheduleLabel =
      classForm.scheduleGroup === 'tue_thu_sat'
        ? 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)'
        : 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)';
    onCreateClass({
      id: 'cl_' + Date.now(),
      code: classForm.code.trim(),
      title: classForm.title.trim(),
      scheduleGroup: classForm.scheduleGroup,
      schedule: scheduleLabel,
      teamsUrl: classForm.teamsUrl.trim() || 'https://teams.microsoft.com/',
      note: classForm.note.trim(),
      teacherIds: [],
      studentIds: []
    });
    setClassForm({ code: '', title: '', scheduleGroup: 'mon_wed_fri', teamsUrl: 'https://teams.microsoft.com/', note: '' });
    setShowNewClass(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Thanh tổng quan vai trò đang dùng */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-400" />
            <span>Bảng Điều Khiển Quản Trị</span>
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Đang đăng nhập với quyền: <strong>{ROLE_META[currentUser.systemRole].label}</strong>
            {' — '}{ROLE_META[currentUser.systemRole].description}
          </p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSection('classes')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'classes' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Kết nối Học viên & Giáo viên ({classes.length} lớp)</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('reports')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'reports' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Báo cáo & Phản hồi ({visibleReports.filter((r) => r.status === 'pending').length} mới)</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('roles')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'roles' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Phân quyền Admin (Super Admin)</span>
        </button>
      </div>

      {/* PHẦN 1: ADMIN PHỤ TRÁCH VIỆC HỌC (KẾT NỐI, THÊM/XÓA HV & GV TRONG LỚP) */}
      {section === 'classes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-600">
              Admin Học vụ & Super Admin có thể tạo lớp học và thêm/xóa Giáo viên, Học viên vào từng lớp.
            </p>
            <button
              type="button"
              onClick={() => setShowNewClass((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tạo lớp mới</span>
            </button>
          </div>

          {showNewClass && (
            <form onSubmit={handleAddClass} className="bg-white rounded-2xl p-4 border border-indigo-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={classForm.code}
                onChange={(e) => setClassForm({ ...classForm, code: e.target.value })}
                placeholder="Mã lớp (VD: N3B - Khóa 22) *"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <input
                type="text"
                required
                value={classForm.title}
                onChange={(e) => setClassForm({ ...classForm, title: e.target.value })}
                placeholder="Tên lớp học *"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <select
                value={classForm.scheduleGroup}
                onChange={(e) => setClassForm({ ...classForm, scheduleGroup: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="mon_wed_fri">Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật)</option>
                <option value="tue_thu_sat">Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật)</option>
              </select>
              <input
                type="url"
                value={classForm.teamsUrl}
                onChange={(e) => setClassForm({ ...classForm, teamsUrl: e.target.value })}
                placeholder="Link Microsoft Teams"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <input
                type="text"
                value={classForm.note}
                onChange={(e) => setClassForm({ ...classForm, note: e.target.value })}
                placeholder="Ghi chú nội quy lớp"
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <button
                type="submit"
                className="sm:col-span-2 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Tạo lớp học mới
              </button>
            </form>
          )}

          {classes.map((cls) => (
            <div key={cls.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 mr-2">
                    {cls.code}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{cls.title}</span>
                </div>
                <span className="text-xs text-slate-500">
                  {cls.teacherIds.length} GV • {cls.studentIds.length} HV
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Cột Giáo viên */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                    Giáo viên phụ trách lớp
                  </h4>
                  <div className="space-y-1.5">
                    {users.map((u) => {
                      const inClass = cls.teacherIds.includes(u.id);
                      return (
                        <div key={u.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <button
                            type="button"
                            onClick={() => onViewProfile(u)}
                            className="text-left min-w-0 hover:text-indigo-700"
                          >
                            <div className="font-semibold text-slate-900 truncate">{u.name}</div>
                            <div className="text-[10px] text-slate-500">{MEMBER_TYPE_LABELS[u.memberType]}</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleClassMember(cls.id, u.id, 'teacher')}
                            className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                              inClass
                                ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700'
                            }`}
                          >
                            {inClass ? <UserMinus className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                            <span>{inClass ? 'Xóa GV' : 'Thêm GV'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cột Học viên */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                    Học viên trong lớp
                  </h4>
                  <div className="space-y-1.5">
                    {users.map((u) => {
                      const inClass = cls.studentIds.includes(u.id);
                      return (
                        <div key={u.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                          <button
                            type="button"
                            onClick={() => onViewProfile(u)}
                            className="text-left min-w-0 hover:text-emerald-700"
                          >
                            <div className="font-semibold text-slate-900 truncate">{u.name}</div>
                            <div className="text-[10px] text-slate-500">{u.email}</div>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleClassMember(cls.id, u.id, 'student')}
                            className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                              inClass
                                ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700'
                            }`}
                          >
                            {inClass ? <UserMinus className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                            <span>{inClass ? 'Xóa HV' : 'Thêm HV'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PHẦN 2: QUẢN TRỊ VAI TRÒ ADMIN (CHỈ SUPER ADMIN) */}
      {section === 'roles' && (
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-4">
          {!isSuperAdmin ? (
            <div className="p-6 text-center space-y-2">
              <Lock className="w-8 h-8 text-rose-500 mx-auto" />
              <h3 className="font-bold text-slate-900 text-sm">
                Khu vực dành riêng cho Admin quản trị trang web (Super Admin)
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Tài khoản <strong>Admin phụ trách việc học</strong> chỉ có quyền thêm/xóa Học viên và Giáo viên trong lớp, không có quyền thêm hoặc xóa vai trò Admin.
              </p>
            </div>
          ) : (
            <>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Thêm / Xóa Vai Trò Admin Hệ Thống
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mọi tài khoản mới tạo mặc định là <strong>Người dùng bình thường</strong>. Chỉ Super Admin mới có thể nâng/thu hồi vai trò Admin Học vụ hoặc Super Admin.
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {users.map((u) => {
                  const meta = ROLE_META[u.systemRole];
                  const superAdminCount = users.filter((x) => x.systemRole === SYSTEM_ROLES.SUPER_ADMIN).length;
                  const isLastSuperAdmin = u.systemRole === SYSTEM_ROLES.SUPER_ADMIN && superAdminCount <= 1;

                  return (
                    <div key={u.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() => onViewProfile(u)}
                            className="font-bold text-sm text-slate-900 hover:text-rose-600 hover:underline"
                          >
                            {u.name}
                          </button>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
                            {meta.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {u.email} • {MEMBER_TYPE_LABELS[u.memberType]}
                          {u.acceptedPolicyVersion
                            ? ` • Đã đồng ý Chính sách v${u.acceptedPolicyVersion}`
                            : ' • Chưa xác nhận Chính sách'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={u.systemRole}
                          disabled={isLastSuperAdmin}
                          onChange={(e) => onUpdateSystemRole(u.id, e.target.value)}
                          className="text-xs font-semibold bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-800 disabled:opacity-60"
                        >
                          <option value={SYSTEM_ROLES.NORMAL_USER}>Người dùng bình thường</option>
                          <option value={SYSTEM_ROLES.ACADEMIC_ADMIN}>Admin phụ trách việc học</option>
                          <option value={SYSTEM_ROLES.SUPER_ADMIN}>Admin quản trị trang web</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* PHẦN 3: XỬ LÝ BÁO CÁO LỖI & VI PHẠM CHÍNH SÁCH / QUYỀN RIÊNG TƯ */}
      {section === 'reports' && (
        <div className="space-y-3">
          {!isSuperAdmin && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>
                Admin Học vụ phụ trách xử lý nhóm <strong>Lỗi phông chữ, đánh máy, chính tả, file PDF</strong>. Báo cáo vi phạm quyền riêng tư được bảo mật riêng cho Super Admin.
              </span>
            </div>
          )}

          {visibleReports.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center text-xs text-slate-500 border border-slate-200">
              Hiện chưa có báo cáo nào trong phạm vi quản lý của bạn.
            </div>
          ) : (
            visibleReports.map((rep) => {
              const cat = REPORT_CATEGORIES.find((c) => c.id === rep.category);
              const statusMeta = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.pending;
              const isPolicyGroup = rep.group === 'policy_privacy';

              return (
                <div
                  key={rep.id}
                  className={`bg-white rounded-2xl p-4 border shadow-sm space-y-2.5 text-xs ${
                    isPolicyGroup ? 'border-rose-300' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                          isPolicyGroup ? 'bg-rose-100 text-rose-800' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {isPolicyGroup ? 'Chính sách & Quyền riêng tư' : 'Lỗi kỹ thuật / Học liệu'}
                        </span>
                        <span className="font-bold text-slate-900">{cat?.label || rep.category}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Người gửi: <strong>{rep.reporterName}</strong> • Mục: <strong>{rep.targetLabel}</strong>
                      </p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${statusMeta.className}`}>
                      {statusMeta.label}
                    </span>
                  </div>

                  <p className="text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                    {rep.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      value={adminNotes[rep.id] ?? rep.adminNote ?? ''}
                      onChange={(e) => setAdminNotes({ ...adminNotes, [rep.id]: e.target.value })}
                      placeholder="Nhập ghi chú phản hồi cho người báo cáo..."
                      className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateReportStatus(rep.id, 'in_progress', adminNotes[rep.id] ?? rep.adminNote ?? '')
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-blue-100 text-blue-800 font-bold hover:bg-blue-200"
                      >
                        Đang kiểm tra
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateReportStatus(rep.id, 'resolved', adminNotes[rep.id] ?? rep.adminNote ?? '')
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã xử lý</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
