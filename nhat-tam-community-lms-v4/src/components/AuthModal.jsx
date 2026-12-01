import React, { useState } from 'react';
import {
  LogIn, UserPlus, X, KeyRound, User, ArrowLeft,
  ShieldAlert, HeartHandshake
} from 'lucide-react';
import { APP_SLOGAN, SYSTEM_ROLES } from '../lib/constants';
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
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Google / Gmail login state
  const [gmailAddress, setGmailAddress] = useState('');
  const [gmailName, setGmailName] = useState('');

  // Registration state
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [memberType, setMemberType] = useState('student');
  const [bio, setBio] = useState('');
  const [studyGoal, setStudyGoal] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedInput = identifier.trim().toLowerCase();
    const found = users.find(
      (u) =>
        (u.username && u.username.toLowerCase() === normalizedInput) ||
        u.email.toLowerCase() === normalizedInput
    );

    if (!found) {
      setError('Không tìm thấy tài khoản với ID hoặc Email này.');
      return;
    }

    const hashed = await hashPassword(password);
    const matchPrimary = found.passwordHash === hashed;
    const matchFallback = found.fallbackPlainB64 && found.fallbackPlainB64 === hashed;
    const isDemoUser = found.passwordHash.startsWith('demo_') && password === '123456';

    if (!matchPrimary && !matchFallback && !isDemoUser) {
      setError('Mật khẩu chưa chính xác. Vui lòng kiểm tra lại.');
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
      username: normalized.split('@')[0],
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
    const normalizedEmail = regEmail.trim().toLowerCase();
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
      username: normalizedEmail.split('@')[0],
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
    : 'min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50/60 flex items-center justify-center p-3 sm:p-6';

  return (
    <div className={wrapperClass}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[95vh] overflow-y-auto shadow-2xl border border-rose-100">
        {/* Header Logo & Slogan */}
        <div className="p-5 bg-gradient-to-br from-rose-600 via-rose-700 to-red-700 text-white relative">
          {allowClose && onClose && (
            <button
              onClick={onClose}
              className="absolute right-3 top-3 p-1 hover:bg-white/15 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="flex flex-col items-center text-center space-y-2.5">
            <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-lg ring-4 ring-white/25">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <div>
              <h1 className="font-extrabold text-lg sm:text-xl leading-tight tracking-tight">
                <span className="block">Nhật Ngữ Nhất Tâm</span>
                <span className="block text-sm font-semibold text-rose-100 mt-0.5">Cộng đồng</span>
              </h1>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-amber-200 shadow-xs">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{APP_SLOGAN}</span>
            </div>
          </div>
        </div>

        {/* Cảnh báo hoàn toàn miễn phí & phòng chống lừa đảo */}
        <div className="mx-4 mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <p>
            Các hoạt động dạy học và học tập trên Nhất Tâm đều{' '}
            <strong className="text-rose-700 uppercase">hoàn toàn miễn phí</strong>. Người dùng cần cảnh giác với các chiêu trò lừa đảo, thu phí. Nếu phát hiện, hãy{' '}
            <strong>báo cáo ngay cho Admin</strong>.
          </p>
        </div>

        {/* Tab chuyển đổi Đăng nhập / Tạo tài khoản */}
        {mode !== 'google' && (
          <div className="flex border-b border-slate-200 text-xs font-bold mt-3">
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

          {/* MÀN HÌNH ĐĂNG NHẬP */}
          {mode === 'login' && (
            <>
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
                  hoặc đăng nhập bằng ID / Email
                </span>
                <div className="border-t border-slate-200 w-full" />
              </div>

              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    ID hoặc Email / Gmail
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Nhập ID hoặc địa chỉ Email / Gmail"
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
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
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
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition shadow-sm"
                >
                  Đăng nhập
                </button>
              </form>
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
                  <p className="text-[11px] text-slate-500">Nhập tài khoản Gmail của bạn để vào app trực tiếp</p>
                </div>
              </div>

              <form onSubmit={handleGoogleGmailSubmit} className="space-y-3">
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
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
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
                  placeholder="VD: Đỗ N2, Ôn tập & Luyện thi 介護・社会福祉士..."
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
