import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, Video, BookOpen, Shield, Sparkles, Lock, GraduationCap,
  AlertTriangle, Smartphone, ExternalLink, CheckCircle2, X, Flag,
  LogOut, User, ShieldCheck
} from 'lucide-react';

import { TRANSLATIONS } from './lib/i18n';
import { APP_SLOGAN, LATEST_POLICY_VERSION, ROLE_META, SYSTEM_ROLES } from './lib/constants';
import {
  clearAuthSession, loadAuthSession, loadLocalState,
  saveAuthSession, saveLocalState
} from './lib/storage';
import {
  INITIAL_CLASSES, INITIAL_LESSONS, INITIAL_POSTS,
  INITIAL_REPORTS, INITIAL_USERS, INITIAL_VOCAB
} from './data/initialData';
import { KAIGO_QUESTIONS, SHAKAI_QUESTIONS } from './data/welfareData';

import { AppUpdateManager } from './components/AppUpdateManager';
import { AuthModal } from './components/AuthModal';
import { LanguageFlagSwitcher } from './components/LanguageFlagSwitcher';
import { PolicyConsentModal } from './components/PolicyConsentModal';
import { ReportModal } from './components/ReportModal';
import { UserProfileModal } from './components/UserProfileModal';

import { FeedTab } from './features/FeedTab';
import { ClassesTab } from './features/ClassesTab';
import { WelfareTab } from './features/WelfareTab';
import { AiTutorTab } from './features/AiTutorTab';
import { VocabTab } from './features/VocabTab';
import { LessonsTab } from './features/LessonsTab';
import { AdminTab } from './features/AdminTab';

export default function App() {
  const [lang, setLang] = useState('vi');
  const t = TRANSLATIONS[lang];

  // Dữ liệu ứng dụng (v4 schema — đồng bộ sẵn tài khoản Super Admin luongtu1st)
  const [users, setUsers] = useState(() => loadLocalState('nt_users_v4', INITIAL_USERS));
  const [currentUserId, setCurrentUserId] = useState(() => loadAuthSession());
  const [classes, setClasses] = useState(() => loadLocalState('nt_classes_v4', INITIAL_CLASSES));
  const [posts, setPosts] = useState(() => loadLocalState('nt_posts_v4', INITIAL_POSTS));
  const [vocabList, setVocabList] = useState(() => loadLocalState('nt_vocab_v4', INITIAL_VOCAB));
  const [reports, setReports] = useState(() => loadLocalState('nt_reports_v4', INITIAL_REPORTS));
  const [welfareQuestions, setWelfareQuestions] = useState(() =>
    loadLocalState('nt_welfare_q_v4', [...SHAKAI_QUESTIONS, ...KAIGO_QUESTIONS])
  );

  const [activeTab, setActiveTab] = useState('feed');
  const [toastMsg, setToastMsg] = useState('');

  // Modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showPolicyReadOnly, setShowPolicyReadOnly] = useState(false);
  const [teamsModalClass, setTeamsModalClass] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [reportContext, setReportContext] = useState(null);

  // AI Tutor state
  const [aiMode, setAiMode] = useState('kaiwa');
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'こんにちは！Mình là Gia sư AI 24/7 của Nhật Ngữ Nhất Tâm. Bạn muốn luyện Kaiwa, sửa ngữ pháp JLPT hay giải thích bài tập Ôn tập & Luyện Thi 介護・社会福祉士 hôm nay?',
      vocabSuggestion: {
        word: '継続は力なり',
        reading: 'けいぞくはちからなり',
        meaning: 'Kiên trì là sức mạnh',
        level: 'N3',
        example: '毎日少しずつ勉強しましょう。継続は力なりです。'
      }
    }
  ]);

  // Lưu trạng thái dữ liệu
  useEffect(() => saveLocalState('nt_users_v4', users), [users]);
  useEffect(() => saveLocalState('nt_classes_v4', classes), [classes]);
  useEffect(() => saveLocalState('nt_posts_v4', posts), [posts]);
  useEffect(() => saveLocalState('nt_vocab_v4', vocabList), [vocabList]);
  useEffect(() => saveLocalState('nt_reports_v4', reports), [reports]);
  useEffect(() => saveLocalState('nt_welfare_q_v4', welfareQuestions), [welfareQuestions]);

  // Kiểm tra hạn phiên định kỳ khi người dùng quay lại tab
  useEffect(() => {
    const verifySession = () => {
      const validUid = loadAuthSession();
      if (!validUid) {
        setCurrentUserId(null);
      }
    };
    window.addEventListener('focus', verifySession);
    return () => window.removeEventListener('focus', verifySession);
  }, []);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  const needsPolicyConsent =
    !!currentUser && currentUser.acceptedPolicyVersion !== LATEST_POLICY_VERSION;

  const isInAppBrowser = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return /FBAN|FBAV|Instagram|Zalo|Line/i.test(navigator.userAgent || '');
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  // --- AUTH & PROFILE HANDLERS ---
  const handleLoginUser = (uid, rememberMe = false) => {
    saveAuthSession(uid, rememberMe);
    setCurrentUserId(uid);
    setShowAuthModal(false);
    const target = users.find((u) => u.id === uid);
    if (target && target.systemRole === SYSTEM_ROLES.NORMAL_USER && activeTab === 'admin') {
      setActiveTab('feed');
    }
    if (target) showToast(`Đã đăng nhập: ${target.name}`);
  };

  const handleRegisterUser = (newUser, rememberMe = false) => {
    setUsers((prev) => [...prev, newUser]);
    saveAuthSession(newUser.id, rememberMe);
    setCurrentUserId(newUser.id);
    setShowAuthModal(false);
    setActiveTab('feed');
    showToast('Tạo tài khoản thành công (Nhóm Người dùng bình thường). Vui lòng xác nhận Chính sách!');
  };

  const handleLogout = () => {
    clearAuthSession();
    setCurrentUserId(null);
    setShowAuthModal(false);
    setActiveTab('feed');
  };

  const handleAcceptPolicy = () => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, acceptedPolicyVersion: LATEST_POLICY_VERSION, acceptedPolicyAt: now }
          : u
      )
    );
    showToast(`Đã ghi nhận đồng ý Chính sách & Quyền riêng tư v${LATEST_POLICY_VERSION}!`);
  };

  const handleUpdateProfile = (uid, patch) => {
    setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, ...patch } : u)));
    setProfileUser((prev) => (prev && prev.id === uid ? { ...prev, ...patch } : prev));
    showToast('Đã cập nhật Hồ sơ & Giới thiệu bản thân!');
  };

  // --- FEED HANDLERS ---
  const handleAddPost = (content, tag) => {
    if (!currentUser) return;
    const roleBadge =
      currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN
        ? 'Admin'
        : ROLE_META[currentUser.systemRole]?.shortLabel || 'Thành viên';

    const post = {
      id: 'p_' + Date.now(),
      authorId: currentUser.id,
      author: currentUser.name,
      roleBadge,
      time: 'Vừa xong',
      tag,
      content,
      likes: 0,
      liked: false,
      comments: []
    };
    setPosts((prev) => [post, ...prev]);
    showToast('Đã đăng bài lên bảng tin cộng đồng!');
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleAddComment = (postId, text) => {
    if (!currentUser) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: 'c_' + Date.now(), authorId: currentUser.id, author: currentUser.name, text }
              ]
            }
          : p
      )
    );
  };

  // --- VOCAB HANDLERS ---
  const handleSaveVocab = (item) => {
    if (vocabList.some((v) => v.word === item.word)) {
      showToast('Từ vựng này đã có trong sổ tay của bạn!');
      return;
    }
    setVocabList((prev) => [{ id: 'v_' + Date.now(), ...item }, ...prev]);
    showToast(`Đã lưu "${item.word}" vào Kho từ vựng!`);
  };

  const handleDeleteVocab = (vid) => {
    setVocabList((prev) => prev.filter((item) => item.id !== vid));
  };

  // --- AI TUTOR HANDLERS ---
  const sendPromptToAi = async (promptText, forcedMode) => {
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt || aiLoading) return;
    const modeToUse = forcedMode || aiMode;

    setAiMessages((prev) => [...prev, { id: 'u_' + Date.now(), sender: 'user', text: cleanPrompt }]);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: cleanPrompt,
          mode: modeToUse,
          userLevel: currentUser?.studyGoal || 'N3'
        })
      });
      const data = await res.json();
      if (data.reply) {
        setAiMessages((prev) => [...prev, { id: 'ai_' + Date.now(), sender: 'ai', text: data.reply }]);
        setAiLoading(false);
        return;
      }
    } catch {
      // Fallback nội bộ
    }

    setTimeout(() => {
      let replyText = '';
      let vocabSuggestion = null;

      if (modeToUse === 'welfare_exam') {
        replyText = `Phân tích Ôn tập & Luyện Thi 介護・社会福祉士 (Chế độ cục bộ — gắn GEMINI_API_KEY trên Vercel để phân tích toàn diện):
• Khi đọc đề 介護・社会福祉士, hãy gạch chân chủ thể thực hiện (実施主体: 国・都道府県・市町村・社協) và cụm từ phủ định tuyệt đối như「すべて」「必ず」「〜のみ」.
• Bạn có thể bấm nút "Dịch sang ngôn ngữ khác" ngay dưới mỗi câu hỏi để đối chiếu thuật ngữ.`;
        vocabSuggestion = {
          word: '実施主体',
          reading: 'じっししゅたい',
          meaning: 'Chủ thể thực hiện chế độ phúc lợi',
          level: '福祉',
          example: '日常生活自立支援事業の実施主体は都道府県社会福祉協議会です。'
        };
      } else if (modeToUse === 'grammar') {
        replyText = `Phân tích ngữ pháp cho "${cleanPrompt}":
• Gợi ý mẫu N3: 〜おかげで (nhờ có... kết quả tốt) vs 〜せいで (tại vì... kết quả xấu).
• Ví dụ: 先生(せんせい)のおかげで、日本語(にほんご)が上手(じょうず)になりました。`;
        vocabSuggestion = {
          word: 'おかげで',
          reading: 'おかげで',
          meaning: 'Nhờ có (kết quả tích cực)',
          level: 'N4/N3',
          example: '皆さんのおかげで合格できました。'
        };
      } else if (modeToUse === 'jlpt') {
        replyText = `Câu luyện nhanh JLPT N3:
問題：会議(かいぎ)の資料(しりょう)を（　　）おいてください。
1. コピーして　2. コピーした　3. コピーする　4. コピーし
👉 Đáp án: 1 (〜ておく: làm sẵn để chuẩn bị trước).`;
      } else {
        replyText = `いい質問(しつもん)ですね！
Cách diễn đạt tự nhiên gợi ý cho "${cleanPrompt}":
「すみません、もう少(すこ)しゆっくり話(はな)していただけませんか。」
(Xin lỗi, anh/chị có thể nói chậm hơn một chút giúp tôi được không ạ?)`;
      }

      setAiMessages((prev) => [
        ...prev,
        { id: 'ai_' + Date.now(), sender: 'ai', text: replyText, vocabSuggestion }
      ]);
      setAiLoading(false);
    }, 450);
  };

  const handleSendAi = (e) => {
    e.preventDefault();
    sendPromptToAi(aiInput);
  };

  const handleAskAiExplain = (promptText) => {
    setAiMode('welfare_exam');
    setActiveTab('ai');
    sendPromptToAi(promptText, 'welfare_exam');
  };

  // --- ADMIN HANDLERS ---
  const handleCreateClass = (newClass) => {
    setClasses((prev) => [newClass, ...prev]);
    showToast(`Đã tạo lớp ${newClass.code}!`);
  };

  const handleToggleClassMember = (classId, userId, roleInClass) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const field = roleInClass === 'teacher' ? 'teacherIds' : 'studentIds';
        const exists = cls[field].includes(userId);
        const updatedList = exists
          ? cls[field].filter((id) => id !== userId)
          : [...cls[field], userId];
        return { ...cls, [field]: updatedList };
      })
    );
    showToast('Đã cập nhật danh sách lớp học!');
  };

  const handleUpdateSystemRole = (targetUid, nextRole) => {
    if (!currentUser || currentUser.systemRole !== SYSTEM_ROLES.SUPER_ADMIN) {
      showToast('Chỉ Admin quản trị trang web (Super Admin) mới có quyền thay đổi vai trò Admin!');
      return;
    }
    const superCount = users.filter((u) => u.systemRole === SYSTEM_ROLES.SUPER_ADMIN).length;
    const target = users.find((u) => u.id === targetUid);
    if (
      target?.systemRole === SYSTEM_ROLES.SUPER_ADMIN &&
      nextRole !== SYSTEM_ROLES.SUPER_ADMIN &&
      superCount <= 1
    ) {
      showToast('Không thể xóa quyền Super Admin duy nhất của hệ thống!');
      return;
    }

    setUsers((prev) =>
      prev.map((u) => (u.id === targetUid ? { ...u, systemRole: nextRole } : u))
    );
    showToast(`Đã đổi vai trò của ${target?.name} sang "${ROLE_META[nextRole]?.label}"!`);
  };

  // --- REPORT HANDLERS ---
  const handleSubmitReport = (payload) => {
    if (!currentUser) return;
    const newReport = {
      id: 'rep_' + Date.now(),
      reporterId: currentUser.id,
      reporterName: currentUser.name,
      ...payload,
      status: 'pending',
      adminNote: '',
      createdAt: new Date().toISOString()
    };
    setReports((prev) => [newReport, ...prev]);
    showToast('Đã gửi phản hồi thành công! Cảm ơn bạn đã đóng góp cho cộng đồng.');
  };

  const handleUpdateReportStatus = (reportId, status, adminNote) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status, adminNote } : r))
    );
    showToast('Đã cập nhật trạng thái báo cáo!');
  };

  const handleAddWelfareQuestion = (q) => {
    setWelfareQuestions((prev) => [q, ...prev]);
    showToast('Đã thêm câu hỏi mới vào ngân hàng Ôn tập & Luyện thi!');
  };

  const isAnyAdmin =
    currentUser && currentUser.systemRole !== SYSTEM_ROLES.NORMAL_USER;

  const navItems = [
    { id: 'feed', label: t.tabs.feed, icon: Users },
    { id: 'classes', label: t.tabs.classes, icon: Video },
    { id: 'welfare', label: t.tabs.welfare, icon: GraduationCap },
    { id: 'ai', label: t.tabs.ai, icon: Sparkles },
    { id: 'vocab', label: t.tabs.vocab, icon: BookOpen },
    { id: 'lessons', label: t.tabs.lessons, icon: Lock },
    ...(isAnyAdmin ? [{ id: 'admin', label: t.tabs.admin, icon: Shield }] : [])
  ];

  // TRANG ĐẦU TIÊN KHI KHỞI ĐỘNG APP: ĐĂNG NHẬP
  if (!currentUser) {
    return (
      <>
        <AppUpdateManager />
        <AuthModal
          users={users}
          onLoginUser={handleLoginUser}
          onRegisterUser={handleRegisterUser}
          allowClose={false}
        />
      </>
    );
  }

  const myReports = reports.filter((r) => r.reporterId === currentUser.id);

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-12">
      {/* Tự động cập nhật phiên bản mới ngay trong ứng dụng */}
      <AppUpdateManager />

      {/* Banner cảnh báo trình duyệt trong Facebook/Zalo */}
      {isInAppBrowser && (
        <div className="bg-amber-500 text-white px-4 py-2.5 text-xs font-medium flex items-start gap-2 shadow-sm">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.fbBanner}</span>
        </div>
      )}

      {/* Toast thông báo */}
      {toastMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white p-0.5 border border-rose-100 shadow-xs shrink-0 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-900 leading-tight">
                <span className="block text-sm sm:text-base truncate">{t.appName}</span>
                <span className="block text-[11px] sm:text-xs font-semibold text-rose-600 truncate">
                  {t.appSubName}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Báo lỗi / Vi phạm nhanh */}
            <button
              type="button"
              onClick={() =>
                setReportContext({
                  targetType: 'general',
                  targetId: 'general',
                  targetLabel: 'Phản hồi trên ứng dụng',
                  defaultCategory: 'app_bug'
                })
              }
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-semibold transition"
              title="Báo lỗi & Phản hồi vi phạm"
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t.reportBtn}</span>
            </button>

            {/* Nút Tải app */}
            <button
              type="button"
              onClick={() => setShowInstallModal(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition"
              title={t.installBtn}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.installBtn}</span>
            </button>

            {/* Chọn ngôn ngữ bằng lá cờ các nước */}
            <LanguageFlagSwitcher lang={lang} onChange={setLang} />

            {/* Hồ sơ cá nhân & Bio */}
            <button
              type="button"
              onClick={() => setProfileUser(currentUser)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100 text-xs font-semibold max-w-[120px] truncate"
              title="Xem & sửa Hồ sơ + Giới thiệu bản thân"
            >
              <User className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{currentUser.name}</span>
            </button>

            {/* Đăng xuất */}
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-rose-600 hover:bg-rose-50"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Tab Bar */}
        <div className="hidden md:block border-t border-slate-100 bg-slate-50/70">
          <div className="max-w-5xl mx-auto px-6 flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    active
                      ? 'border-rose-600 text-rose-700 bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
        {activeTab === 'feed' && (
          <FeedTab
            t={t}
            posts={posts}
            users={users}
            currentUser={currentUser}
            onAddPost={handleAddPost}
            onToggleLike={handleToggleLike}
            onAddComment={handleAddComment}
            onViewProfile={setProfileUser}
            onOpenReport={setReportContext}
          />
        )}

        {activeTab === 'classes' && (
          <ClassesTab
            t={t}
            classes={classes}
            users={users}
            currentUser={currentUser}
            onSelectTeamsClass={setTeamsModalClass}
            onViewProfile={setProfileUser}
          />
        )}

        {activeTab === 'welfare' && (
          <WelfareTab
            t={t}
            questions={welfareQuestions}
            onAddQuestion={handleAddWelfareQuestion}
            onAskAiExplain={handleAskAiExplain}
            onOpenReport={setReportContext}
            showToast={showToast}
          />
        )}

        {activeTab === 'ai' && (
          <AiTutorTab
            t={t}
            aiMode={aiMode}
            setAiMode={setAiMode}
            aiInput={aiInput}
            setAiInput={setAiInput}
            aiLoading={aiLoading}
            aiMessages={aiMessages}
            onSendAi={handleSendAi}
            onSaveVocab={handleSaveVocab}
          />
        )}

        {activeTab === 'vocab' && (
          <VocabTab
            t={t}
            vocabList={vocabList}
            onAddVocab={handleSaveVocab}
            onDeleteVocab={handleDeleteVocab}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsTab
            t={t}
            lessons={INITIAL_LESSONS}
            classes={classes}
            currentUser={currentUser}
            onOpenReport={setReportContext}
            showToast={showToast}
          />
        )}

        {activeTab === 'admin' && isAnyAdmin && (
          <AdminTab
            currentUser={currentUser}
            users={users}
            classes={classes}
            reports={reports}
            onCreateClass={handleCreateClass}
            onToggleClassMember={handleToggleClassMember}
            onUpdateSystemRole={handleUpdateSystemRole}
            onUpdateReportStatus={handleUpdateReportStatus}
            onViewProfile={setProfileUser}
          />
        )}

        {/* Footer Chính sách & Phản hồi */}
        <footer className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">© 2026 Nhật Ngữ Nhất Tâm - Cộng đồng</span>
            <span className="mx-1.5">•</span>
            <span className="text-rose-600 font-medium">{APP_SLOGAN}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPolicyReadOnly(true)}
              className="inline-flex items-center gap-1 hover:text-rose-600 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Chính sách & Quyền riêng tư (v{LATEST_POLICY_VERSION})</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setReportContext({
                  targetType: 'general',
                  targetId: 'footer',
                  targetLabel: 'Phản hồi lỗi / Vi phạm / Góp ý cải tiến app',
                  defaultCategory: 'app_bug'
                })
              }
              className="inline-flex items-center gap-1 hover:text-rose-600 font-medium"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Báo lỗi & Phản hồi</span>
            </button>
          </div>
        </footer>
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 flex items-center justify-around py-1.5 px-1 shadow-lg overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-1.5 rounded-xl min-w-[48px] transition ${
                active ? 'text-rose-600 font-bold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] mt-0.5 truncate max-w-[54px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* CỔNG BẮT BUỘC XÁC NHẬN CHÍNH SÁCH & QUYỀN RIÊNG TƯ */}
      {needsPolicyConsent && (
        <PolicyConsentModal
          mandatory
          userName={currentUser.name}
          onAccept={handleAcceptPolicy}
          onLogout={handleLogout}
        />
      )}

      {/* Xem lại chính sách bất kỳ lúc nào */}
      {showPolicyReadOnly && !needsPolicyConsent && (
        <PolicyConsentModal
          mandatory={false}
          userName={currentUser.name}
          onClose={() => setShowPolicyReadOnly(false)}
        />
      )}

      {/* Modal Đổi / Tạo tài khoản */}
      {showAuthModal && (
        <AuthModal
          users={users}
          onLoginUser={handleLoginUser}
          onRegisterUser={handleRegisterUser}
          onClose={() => setShowAuthModal(false)}
          allowClose
        />
      )}

      {/* Modal Hồ sơ & Giới thiệu bản thân */}
      {profileUser && (
        <UserProfileModal
          targetUser={profileUser}
          currentUser={currentUser}
          classes={classes}
          onUpdateProfile={handleUpdateProfile}
          onReportUser={(ctx) => setReportContext(ctx)}
          onOpenPolicy={() => {
            setProfileUser(null);
            setShowPolicyReadOnly(true);
          }}
          onClose={() => setProfileUser(null)}
        />
      )}

      {/* Modal Báo cáo lỗi & Phản hồi vi phạm */}
      {reportContext && (
        <ReportModal
          context={reportContext}
          myReports={myReports}
          onSubmitReport={handleSubmitReport}
          onClose={() => setReportContext(null)}
        />
      )}

      {/* Modal Hướng Dẫn Tải App PWA */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>Tải App Lên Điện Thoại (PWA)</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">1. Trên iPhone / iPad (Safari):</p>
                <p>• Mở link bằng <strong>Safari</strong> → bấm <strong>Chia sẻ (Share)</strong> → <strong>Thêm vào MH chính</strong>.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">2. Trên Android (Chrome):</p>
                <p>• Mở link bằng <strong>Chrome</strong> → bấm dấu <strong>3 chấm dọc (⋮)</strong> → <strong>Tải / Cài đặt ứng dụng</strong>.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInstallModal(false)}
              className="w-full py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}

      {/* Modal Xác Nhận Nội Quy Trước Khi Vào Phòng Học */}
      {teamsModalClass && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                {teamsModalClass.code}
              </span>
              <button onClick={() => setTeamsModalClass(null)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.teamsRuleTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.teamsRuleDesc}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                Đóng
              </button>
              <a
                href={teamsModalClass.teamsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>{t.confirmJoin}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
