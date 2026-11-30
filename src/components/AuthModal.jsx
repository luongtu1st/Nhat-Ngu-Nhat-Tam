import React, { useState } from 'react';
import { LogIn, UserPlus, Shield, X, KeyRound, Mail, User, ArrowLeft } from 'lucide-react';
import { ROLE_META, SYSTEM_ROLES } from '../lib/constants';
import { hashPassword } from '../lib/storage';

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function AuthModal({
  users,
  onLoginUser,
  onRegisterUser,
  onClose,
  allowClose = false
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'google'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Google / Gmail login state
  const [gmailAddress, setGmailAddress] = useState('');
  const [gmailName, setGmailName] = useState('');

  // Registration state
  const [name, setName] = useState('');
  const [memberType, setMemberType] = useState('student');
  const [bio, setBio] = useState('');
  const [studyGoal, setStudyGoal] = useState('');
  const [error, setError] = useState('');

  const gmailUsers = users.filter((u) =>
    u.email.toLowerCase().endsWith('@gmail.com') || u.authProvider === 'google'
  );

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!found) {
      setError('Không tìm thấy tài khoản với email này.');
      return;
    }
    const hashed = await hashPassword(password);
    const isDemo = found.passwordHash.startsWith('demo_') && password === '123456';
    if (!isDemo && found.passwordHash !== hashed) {
      setError('Mật khẩu chưa chính xác. (Tài khoản mẫu dùng mật khẩu: 123456 hoặc chọn nhanh bên dưới)');
      return;
    }
    onLoginUser(found.id, rememberMe);
  };

  const handleGoogleButtonClick = () => {
    setError('');
    const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('your-project-id')) {
      const redirectTo = encodeURIComponent(window.location.origin);
      window.location.href = `${supabaseUrl}/auth/v1/authorize?provider=google&redirect_to=${redirectTo}`;
      return;
    }
    setMode('google');
  };

  const handleGoogleGmailSubmit = (e) => {
    e.preventDefault();
    setError('');
    const normalized = gmailAddress.trim().toLowerCase();
    if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError('Vui lòng nhập địa chỉ Gmail / Google hợp lệ.');
      return;
    }
    if (!normalized.endsWith('@gmail.com') && !normalized.endsWith('@googlemail.com')) {
      setError('Vui lòng sử dụng địa chỉ tài khoản Google (@gmail.com).');
      return;
    }

    const existing = users.find((u) => u.email.toLowerCase() === normalized);
    if (existing) {
      onLoginUser(existing.id, rememberMe);
      return;
    }

    const displayName = gmailName.trim() || normalized.split('@')[0];
    const newGoogleUser = {
      id: 'u_g_' + Date.now(),
      name: displayName,
      email: normalized,
      passwordHash: 'google_oauth_' + Date.now(),
      authProvider: 'google',
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      memberType: 'student',
      bio: '',
      studyGoal: 'Học tiếng Nhật cùng cộng đồng Nhất Tâm',
      acceptedPolicyVersion: null,
      acceptedPolicyAt: null,
      createdAt: new Date().toISOString()
    };

    onRegisterUser(newGoogleUser, rememberMe);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || password.length < 6) {
      setError('Vui lòng nhập đầy đủ Họ tên, Email hợp lệ và mật khẩu từ 6 ký tự trở lên.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      setError('Email này đã tồn tại trên hệ thống.');
      return;
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      id: 'u_' + Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      authProvider: normalizedEmail.endsWith('@gmail.com') ? 'google' : 'email',
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      memberType,
      bio: bio.trim(),
      studyGoal: studyGoal.trim() || (memberType === 'teacher' ? 'Giảng dạy thiện nguyện' : 'Học tiếng Nhật'),
      acceptedPolicyVersion: null,
      acceptedPolicyAt: null,
      createdAt: new Date().toISOString()
    };

    onRegisterUser(newUser, rememberMe);
  };

  const wrapperClass = allowClose
    ? 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3'
    : 'min-h-screen bg-gradient-to-br from-rose-50 via-slate-50 to-indigo-50 flex items-center justify-center p-3 sm:p-6';

  return (
    <div className={wrapperClass}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-rose-600 to-rose-700 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/20 font-bold flex items-center justify-center text-base shrink-0">
              一心
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-sm sm:text-base leading-snug">
                Thiện Nguyện Nhật Ngữ Nhất Tâm - Cộng đồng
              </h1>
              <p className="text-[11px] text-rose-100 mt-0.5">
                Đăng nhập để tham gia lớp học & cộng đồng
              </p>
            </div>
          </div>
          {allowClose && onClose && (
            <button onClick={onClose} className="p-1 hover:bg-white/15 rounded-lg shrink-0">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Tab chuyển đổi Đăng nhập / Tạo tài khoản */}
        {mode !== 'google' && (
          <div className="flex border-b border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
                mode === 'login' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Đăng nhập</span>
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition ${
                mode === 'register' ? 'border-rose-600 text-rose-700 bg-rose-50/40' : 'border-transparent text-slate-500'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Tạo tài khoản mới</span>
            </button>
          </div>
        )}

        <div className="p-4 sm:p-5 space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {/* MÀN HÌNH ĐĂNG NHẬP CHÍNH */}
          {mode === 'login' && (
            <>
              {/* Nút đăng nhập bằng Google / Gmail */}
              <button
                type="button"
                onClick={handleGoogleButtonClick}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-bold flex items-center justify-center gap-2.5 shadow-xs transition"
              >
                <GoogleLogo />
                <span>Đăng nhập bằng tài khoản Google / Gmail</span>
              </button>

              <div className="relative flex items-center justify-center">
                <div className="border-t border-slate-200 w-full" />
                <span className="bg-white px-2.5 text-[11px] text-slate-400 shrink-0">
                  hoặc đăng nhập bằng Email
                </span>
                <div className="border-t border-slate-200 w-full" />
              </div>

              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email / Gmail</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tenban@gmail.com"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mật khẩu</label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Ghi nhớ mật khẩu — KHÔNG hiển thị câu nhắc thời hạn */}
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                  />
                  <span className="text-xs font-medium text-slate-700">Ghi nhớ mật khẩu</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
                >
                  Đăng nhập
                </button>
              </form>

              {/* Chọn nhanh tài khoản mẫu để kiểm thử */}
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Chọn nhanh tài khoản (Kiểm thử phân quyền)</span>
                </p>
                <div className="space-y-1.5">
                  {users.slice(0, 4).map((u) => {
                    const meta = ROLE_META[u.systemRole];
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => onLoginUser(u.id, rememberMe)}
                        className="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50/40 transition flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-xs text-slate-900 truncate">{u.name}</div>
                          <div className="text-[11px] text-slate-500 truncate">{u.email}</div>
                        </div>
                        <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
                          {meta.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* MÀN HÌNH ĐĂNG NHẬP BẰNG GOOGLE / GMAIL */}
          {mode === 'google' && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => { setMode('login'); setError(''); }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-rose-600"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại đăng nhập</span>
              </button>

              <div className="flex items-center gap-2.5">
                <GoogleLogo />
                <div>
                  <h2 className="font-bold text-sm text-slate-900">Đăng nhập bằng Google / Gmail</h2>
                  <p className="text-[11px] text-slate-500">Chọn tài khoản Gmail đã lưu hoặc nhập Gmail mới</p>
                </div>
              </div>

              {gmailUsers.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Tài khoản Gmail có sẵn
                  </p>
                  {gmailUsers.map((gu) => (
                    <button
                      key={gu.id}
                      type="button"
                      onClick={() => onLoginUser(gu.id, rememberMe)}
                      className="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition flex items-center gap-2.5"
                    >
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {gu.name.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-xs text-slate-900 truncate">{gu.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">{gu.email}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleGoogleGmailSubmit} className="space-y-3 pt-2 border-t border-slate-200">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Địa chỉ Gmail *
                  </label>
                  <input
                    type="email"
                    required
                    value={gmailAddress}
                    onChange={(e) => setGmailAddress(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tên hiển thị (nếu đăng nhập lần đầu)
                  </label>
                  <input
                    type="text"
                    value={gmailName}
                    onChange={(e) => setGmailName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                  />
                  <span className="text-xs font-medium text-slate-700">Ghi nhớ mật khẩu</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition"
                >
                  <span>Tiếp tục với Gmail</span>
                </button>
              </form>
            </div>
          )}

          {/* MÀN HÌNH ĐĂNG KÝ TÀI KHOẢN MỚI */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3">
              <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-[11px] text-indigo-900">
                Mọi tài khoản mới tạo đều mặc định thuộc nhóm <strong>Người dùng bình thường</strong> (Học viên / Giáo viên). Quyền Admin chỉ do <strong>Admin quản trị trang web</strong> cấp.
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Họ và tên *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email / Gmail *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tenban@gmail.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mật khẩu (tối thiểu 6 ký tự) *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Vai trò học tập trong cộng đồng</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'student', label: 'Học viên' },
                    { id: 'teacher', label: 'Giáo viên tình nguyện' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMemberType(opt.id)}
                      className={`py-2 px-3 rounded-xl border text-xs font-semibold transition ${
                        memberType === opt.id
                          ? 'border-rose-500 bg-rose-50 text-rose-700'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Giới thiệu bản thân (tối đa 500 ký tự)
                </label>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Giới thiệu ngắn về trình độ tiếng Nhật, nghề nghiệp hoặc mục tiêu học tập của bạn..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mục tiêu học tập</label>
                <input
                  type="text"
                  value={studyGoal}
                  onChange={(e) => setStudyGoal(e.target.value)}
                  placeholder="VD: Đỗ N2, Luyện thi 社会福祉士, Ôn tập 介護福祉士..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                <span className="text-xs font-medium text-slate-700">Ghi nhớ mật khẩu</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Tạo tài khoản (Nhóm Người dùng bình thường)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
