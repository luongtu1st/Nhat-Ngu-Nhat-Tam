import React, { useState } from 'react';
import {
  LogIn, UserPlus, X, KeyRound, User, Mail,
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

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#1877F2"
        d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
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
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [registerMethod, setRegisterMethod] = useState('email'); // 'email' | 'google' | 'facebook'

  // Login fields
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Registration fields
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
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

    if (found.accessStatus === 'revoked') {
      setError('Tài khoản của bạn đã bị thu hồi quyền truy cập. Vui lòng liên hệ Quản trị viên.');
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

  const handleTriggerOAuth = (provider) => {
    const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL;
    if (supabaseUrl && !supabaseUrl.includes('your-project-id')) {
      const redirectTo = encodeURIComponent(window.location.origin);
      window.location.href = `${supabaseUrl}/auth/v1/authorize?provider=${provider}&redirect_to=${redirectTo}`;
      return true;
    }
    return false;
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = regEmail.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Vui lòng nhập đầy đủ Họ và tên và địa chỉ Email hợp lệ.');
      return;
    }

    if (registerMethod === 'google' && !normalizedEmail.endsWith('@gmail.com') && !normalizedEmail.endsWith('@googlemail.com')) {
      setError('Vui lòng nhập địa chỉ tài khoản Google (@gmail.com).');
      return;
    }

    if (regPassword.length < 6) {
      setError('Vui lòng đặt mật khẩu tối thiểu 6 ký tự để đăng nhập cho những lần sau.');
      return;
    }

    const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      if (existing.accessStatus === 'revoked') {
        setError('Tài khoản gắn với email này đã bị thu hồi quyền truy cập.');
        return;
      }
      setError('Email này đã có tài khoản trên hệ thống. Vui lòng chuyển sang tab Đăng nhập.');
      return;
    }

    const passwordHash = await hashPassword(regPassword);
    const now = new Date().toISOString();
    const newUser = {
      id: 'u_' + Date.now(),
      username: normalizedEmail.split('@')[0],
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      authProvider: registerMethod, // 'email' | 'google' | 'facebook'
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      accessStatus: 'active',
      memberType,
      bio: bio.trim(),
      studyGoal: studyGoal.trim() || (memberType === 'teacher' ? 'Giảng dạy thiện nguyện' : 'Học tiếng Nhật'),
      acceptedPolicyVersion: null,
      acceptedPolicyAt: null,
      createdAt: now,
      lastLoginAt: now
    };

    onRegisterUser(newUser, rememberMe);
  };

  const wrapperClass = allowClose
    ? 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3'
    : 'min-h-screen bg-slate-50 flex items-center justify-center p-3 sm:p-6';

  const registerOptions = [
    {
      id: 'email',
      label: 'Tạo tài khoản bằng Email',
      icon: Mail,
      activeStyle: 'border-rose-500 bg-rose-50 text-rose-800'
    },
    {
      id: 'google',
      label: 'Tạo tài khoản bằng tài khoản Google',
      icon: GoogleLogo,
      activeStyle: 'border-indigo-500 bg-indigo-50 text-indigo-800'
    },
    {
      id: 'facebook',
      label: 'Tạo tài khoản bằng Facebook',
      icon: FacebookLogo,
      activeStyle: 'border-blue-500 bg-blue-50 text-blue-800'
    }
  ];

  return (
    <div className={wrapperClass}>
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[94vh] overflow-y-auto shadow-xl border border-slate-200">
        {/* Header Logo & Slogan tối giản, trang nhã */}
        <div className="p-5 bg-gradient-to-br from-rose-600 to-rose-700 text-white relative">
          {allowClose && onClose && (
            <button
              onClick={onClose}
              className="absolute right-3 top-3 p-1 hover:bg-white/15 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="flex flex-col items-center text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-md ring-4 ring-white/20">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <h1 className="font-extrabold text-lg sm:text-xl leading-tight">
              <span className="block">Nhật Ngữ Nhất Tâm</span>
              <span className="block text-sm font-semibold text-rose-100 mt-0.5">Cộng đồng</span>
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-amber-200">
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{APP_SLOGAN}</span>
            </div>
          </div>
        </div>

        {/* Cảnh báo hoàn toàn miễn phí & chống lừa đảo */}
        <div className="mx-4 mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2 leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <p>
            Các hoạt động dạy học và học tập trên Nhất Tâm đều{' '}
            <strong className="text-rose-700 uppercase">hoàn toàn miễn phí</strong>. Người dùng cần cảnh giác với các chiêu trò lừa đảo, thu phí. Nếu phát hiện, hãy{' '}
            <strong>báo cáo ngay cho Admin</strong>.
          </p>
        </div>

        {/* Chuyển đổi Đăng nhập / Tạo tài khoản mới */}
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

        <div className="p-4 sm:p-5 space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {/* TAB 1: ĐĂNG NHẬP (Gọn gàng: ID / Email + Mật khẩu + Ghi nhớ mật khẩu) */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  ID hoặc Email
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Nhập ID hoặc địa chỉ Email"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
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
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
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

              <p className="text-center text-xs text-slate-500 pt-1">
                Chưa có tài khoản?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('register'); setError(''); }}
                  className="font-bold text-rose-600 hover:underline"
                >
                  Tạo tài khoản mới
                </button>
              </p>
            </form>
          )}

          {/* TAB 2: TẠO TÀI KHOẢN MỚI (Email / Tài khoản Google / Facebook) */}
          {mode === 'register' && (
            <div className="space-y-3.5">
              {/* 3 phương thức tạo tài khoản */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Chọn phương thức tạo tài khoản
                </p>
                <div className="space-y-1.5">
                  {registerOptions.map((opt) => {
                    const Icon = opt.icon;
                    const active = registerMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setError('');
                          if ((opt.id === 'google' || opt.id === 'facebook') && handleTriggerOAuth(opt.id)) {
                            return;
                          }
                          setRegisterMethod(opt.id);
                        }}
                        className={`w-full py-2.5 px-3.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition ${
                          active
                            ? opt.activeStyle
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                Tất cả tài khoản mới tạo đều thuộc nhóm <strong>Người dùng bình thường</strong> và được lưu trữ đầy đủ trên hệ thống.
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {registerMethod === 'facebook' ? 'Tên Facebook / Họ và tên *' : 'Họ và tên *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {registerMethod === 'google'
                      ? 'Địa chỉ Gmail (Tài khoản Google) *'
                      : registerMethod === 'facebook'
                        ? 'Email liên kết Facebook *'
                        : 'Địa chỉ Email *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder={registerMethod === 'google' ? 'tenban@gmail.com' : 'tenban@example.com'}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mật khẩu đăng nhập app (tối thiểu 6 ký tự) *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Vai trò học tập</label>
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
                    rows={2}
                    maxLength={500}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Giới thiệu ngắn về trình độ tiếng Nhật hoặc mục tiêu học tập..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mục tiêu học tập</label>
                  <input
                    type="text"
                    value={studyGoal}
                    onChange={(e) => setStudyGoal(e.target.value)}
                    placeholder="VD: Luyện đề JLPT N3, 介護福祉士, 社会福祉士..."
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
                  {registerMethod === 'google'
                    ? 'Tạo tài khoản bằng tài khoản Google'
                    : registerMethod === 'facebook'
                      ? 'Tạo tài khoản bằng Facebook'
                      : 'Tạo tài khoản bằng Email'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
