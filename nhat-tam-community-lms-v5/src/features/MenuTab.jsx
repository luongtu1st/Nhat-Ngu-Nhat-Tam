import React from 'react';
import {
  User, Flag, LogOut, GraduationCap, HeartHandshake, BookOpen,
  ShieldCheck, ChevronRight, Smartphone, Sparkles
} from 'lucide-react';
import {
  AUTH_PROVIDER_LABELS, MEMBER_TYPE_LABELS, ROLE_META, LATEST_POLICY_VERSION
} from '../lib/constants';

export function MenuTab({
  currentUser,
  onOpenProfile,
  onOpenReport,
  onOpenPolicy,
  onOpenInstall,
  onNavigatePractice,
  onRequestLogout
}) {
  const roleMeta = ROLE_META[currentUser.systemRole] || ROLE_META.normal_user;

  const practiceLinks = [
    {
      id: 'jlpt',
      title: 'Luyện đề JLPT',
      subtitle: 'Ngữ pháp, kính ngữ & đọc hiểu N4–N1',
      icon: BookOpen,
      accent: 'bg-indigo-50 text-indigo-600'
    },
    {
      id: 'kaigo_fukushishi',
      title: 'Luyện đề 介護福祉士',
      subtitle: 'Kiến thức nền tảng & trắc nghiệm chăm sóc phúc lợi',
      icon: HeartHandshake,
      accent: 'bg-emerald-50 text-emerald-600'
    },
    {
      id: 'shakai_fukushishi',
      title: 'Luyện đề 社会福祉士',
      subtitle: 'Ôn tập 19 môn, đề 1–2 đáp án & 事例問題',
      icon: GraduationCap,
      accent: 'bg-rose-50 text-rose-600'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* 1. Tài khoản người dùng */}
      <section className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 font-bold text-lg flex items-center justify-center shrink-0">
              {currentUser.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="font-bold text-slate-900 text-base truncate">{currentUser.name}</h2>
              <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${roleMeta.badgeClass}`}>
                  {roleMeta.label}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {MEMBER_TYPE_LABELS[currentUser.memberType] || 'Thành viên'}
                </span>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-slate-500">
                  {AUTH_PROVIDER_LABELS[currentUser.authProvider] || 'Email'}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProfile(currentUser)}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
          >
            <User className="w-3.5 h-3.5" />
            <span>Hồ sơ & Bio</span>
          </button>
        </div>

        {currentUser.bio && (
          <p className="text-xs text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-100 leading-relaxed">
            {currentUser.bio}
          </p>
        )}
      </section>

      {/* 2. Lối tắt Luyện đề (liên kết trực tiếp sang tab Phúc lợi) */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>Khu vực Luyện đề & Ôn tập</span>
          </h3>
          <span className="text-[11px] text-slate-400">Liên kết mục Phúc lợi</span>
        </div>

        <div className="divide-y divide-slate-100">
          {practiceLinks.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePractice(item.id)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/90 transition text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-slate-900 truncate">{item.title}</p>
                    <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Hỗ trợ, Báo lỗi, Chính sách & Tải app */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden divide-y divide-slate-100">
        <button
          type="button"
          onClick={() =>
            onOpenReport({
              targetType: 'general',
              targetId: 'menu',
              targetLabel: 'Báo lỗi / Báo cáo vi phạm / Góp ý cải tiến app',
              defaultCategory: 'app_bug'
            })
          }
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <Flag className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900">Báo lỗi & Phản hồi vi phạm</p>
              <p className="text-xs text-slate-500">Báo lỗi, báo cáo vi phạm / lừa đảo hoặc góp ý cải tiến app</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onOpenPolicy}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900">Chính sách sử dụng & Quyền riêng tư</p>
              <p className="text-xs text-slate-500">Phiên bản hiện hành v{LATEST_POLICY_VERSION}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onOpenInstall}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900">Hướng dẫn Tải app ra màn hình chính</p>
              <p className="text-xs text-slate-500">Cài đặt nhanh trên Safari (iPhone) và Chrome (Android)</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
        </button>
      </section>

      {/* 4. Nút Đăng xuất (mở màn hình xác nhận trước khi đăng xuất) */}
      <button
        type="button"
        onClick={onRequestLogout}
        className="w-full py-3.5 px-5 rounded-2xl bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition"
      >
        <LogOut className="w-4 h-4" />
        <span>Đăng xuất</span>
      </button>
    </div>
  );
}
