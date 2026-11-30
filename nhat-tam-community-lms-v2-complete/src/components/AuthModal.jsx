import React, { useState } from 'react';
import { LogIn, UserPlus, Shield, X, KeyRound, Mail, User } from 'lucide-react';
import { ROLE_META, SYSTEM_ROLES } from '../lib/constants';
import { hashPassword } from '../lib/storage';

export function AuthModal({
  users,
  onLoginUser,
  onRegisterUser,
  onClose,
  allowClose = false
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [memberType, setMemberType] = useState('student');
  const [bio, setBio] = useState('');
  const [studyGoal, setStudyGoal] = useState('');
  const [error, setError] = useState('');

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
    // Hỗ trợ đăng nhập demo hoặc mật khẩu đã hash
    const isDemo = found.passwordHash.startsWith('demo_') && password === '123456';
    if (!isDemo && found.passwordHash !== hashed) {
      setError('Mật khẩu chưa chính xác. (Tài khoản mẫu dùng mật khẩu: 123456 hoặc bấm chọn nhanh bên dưới)');
      return;
    }
    onLoginUser(found.id);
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
      // BẮT BUỘC: Mọi tài khoản mới tạo đều thuộc nhóm "Người dùng bình thường"
      systemRole: SYSTEM_ROLES.NORMAL_USER,
      memberType,
      bio: bio.trim(),
      studyGoal: studyGoal.trim() || (memberType === 'teacher' ? 'Giảng dạy thiện nguyện' : 'Học tiếng Nhật'),
      acceptedPolicyVersion: null, // Sẽ bật cổng xác nhận Chính sách bắt buộc ngay sau khi tạo
      acceptedPolicyAt: null,
      createdAt: new Date().toISOString()
    };

    onRegisterUser(newUser);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="p-4 bg-gradient-to-r from-rose-600 to-rose-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 font-bold flex items-center justify-center text-sm">
              一心
            </div>
            <div>
              <h2 className="font-bold text-sm">Tài Khoản Nhật Ngữ Nhất Tâm</h2>
              <p className="text-[11px] text-rose-100">Phân quyền 3 cấp • Bảo mật cộng đồng</p>
            </div>
          </div>
          {allowClose && onClose && (
            <button onClick={onClose} className="p-1 hover:bg-white/15 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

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

        <div className="p-4 sm:p-5 space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <>
              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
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
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
                >
                  Đăng nhập
                </button>
              </form>

              {/* Khu vực chọn nhanh tài khoản kiểm thử 3 cấp quyền */}
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Đăng nhập nhanh (Kiểm thử phân quyền 3 nhóm)</span>
                </p>
                <div className="space-y-1.5">
                  {users.slice(0, 4).map((u) => {
                    const meta = ROLE_META[u.systemRole];
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => onLoginUser(u.id)}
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
          ) : (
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
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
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
