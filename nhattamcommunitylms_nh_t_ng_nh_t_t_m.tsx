import React, { useState, useEffect, useRef, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  collection,
  onSnapshot
} from 'firebase/firestore';
import {
  BookOpen,
  Users,
  Video,
  Sparkles,
  BookMarked,
  Shield,
  Bell,
  MessageCircle,
  Globe,
  Smartphone,
  X,
  Plus,
  Heart,
  Send,
  Search,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  AlertTriangle,
  ExternalLink,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Check,
  FileText,
  Calendar,
  GraduationCap,
  UserCheck,
  UserX,
  Megaphone,
  Image as ImageIcon,
  Share2,
  Copy,
  LogIn,
  User,
  Eye,
  ShieldAlert,
  RefreshCw,
  Award,
  BookmarkPlus,
  Info,
  ChevronDown
} from 'lucide-react';

// ============================================================================
// 1. FIREBASE INITIALIZATION (OUTSIDE COMPONENT - MANDATORY PATTERN)
// ============================================================================
const firebaseConfig =
  typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'nhat-tam-lms';

// Helper for strict Rule 1 public collection path
const getPublicCol = (colName) =>
  collection(db, 'artifacts', appId, 'public', 'data', colName);
const getPublicDoc = (colName, docId) =>
  doc(db, 'artifacts', appId, 'public', 'data', colName, docId);

// ============================================================================
// 2. INTERNATIONALIZATION (4 LANGUAGES: VI, JP, EN, ZH)
// ============================================================================
const TRANSLATIONS = {
  vi: {
    appName: 'Nhật Ngữ Nhất Tâm',
    appSubtitle: '一心日本語ボランティア会',
    navCommunity: 'Cộng đồng',
    navClasses: 'Lớp Teams',
    navAI: 'Gia sư AI',
    navVocab: 'Từ vựng',
    navLessons: 'Giáo án',
    navAdmin: 'Quản trị',
    installPhone: 'Cài lên ĐT',
    qaMode: 'Kiểm thử QA',
    qaSwitcherTitle: 'Chế độ kiểm thử phân quyền (QA)',
    qaSwitcherDesc: 'Chuyển nhanh giữa 4 vai trò để kiểm tra giao diện & phân quyền ngay trên điện thoại.',
    loginRegister: 'Đăng nhập / Đăng ký mới',
    roleAdmin: 'Quản trị viên (Admin)',
    roleTeacherApproved: 'Giáo viên (Đã duyệt)',
    roleTeacherPending: 'Giáo viên (Chờ duyệt)',
    roleStudent: 'Học viên',
    pendingBannerTitle: 'Tài khoản Giáo viên đang chờ Admin phê duyệt',
    pendingBannerDesc: 'Bạn có thể tham gia Cộng đồng, học Từ vựng và dùng Gia sư AI. Quyền xem Kho giáo án bản quyền và tạo lớp Microsoft Teams sẽ mở ngay sau khi Admin phê duyệt.',
    fbBannerTitle: 'Bạn đang mở từ trình duyệt trong Facebook',
    fbBannerDesc: 'Nhấn dấu ⋯ ở góc trên phải → chọn "Mở bằng trình duyệt Chrome / Safari" để cài ứng dụng lên màn hình chính điện thoại mượt mà nhất.',
    notifications: 'Thông báo',
    markAllRead: 'Đánh dấu đã đọc',
    noNotifications: 'Chưa có thông báo mới.',
    messages: 'Tin nhắn nội bộ',
    createPost: 'Đăng bài viết mới',
    postPlaceholder: 'Chia sẻ kinh nghiệm học tiếng Nhật, hỏi bài JLPT hoặc đăng thông báo tới nhóm...',
    postButton: 'Đăng bài',
    catAll: 'Tất cả',
    catAnnouncement: 'Thông báo',
    catExperience: 'Chia sẻ kinh nghiệm',
    catJlptQa: 'Hỏi bài JLPT',
    like: 'Thích',
    comment: 'Bình luận',
    writeComment: 'Viết bình luận...',
    addPhoto: 'Thêm ảnh',
    classesTitle: 'Lớp học trực tuyến Microsoft Teams',
    classesSubtitle: 'Lịch học thiện nguyện cố định & phòng họp một chạm',
    joinTeams: 'Vào lớp Microsoft Teams',
    createClass: 'Tạo lớp mới',
    assignmentsTitle: 'Bài kiểm tra & Bài tập cuối khóa',
    etiquetteTitle: 'Nội quy trước khi vào lớp Teams',
    etiquetteCheck1: 'Tắt micro khi giáo viên giảng bài & nhớ bấm nút Rời cuộc gọi (đỏ) khi kết thúc buổi học.',
    etiquetteCheck2: 'Đổi tên hiển thị theo cú pháp chuẩn: [Khóa - Tên của bạn] (VD: N3A - Minh Anh).',
    etiquetteCheck3: 'Chuẩn bị sẵn giáo trình, vở ghi chép và giữ không gian yên tĩnh.',
    proceedTeams: 'Tôi đã hiểu — Mở Microsoft Teams',
    aiTitle: 'Gia sư AI Nhật Ngữ 24/7',
    aiSubtitle: 'Hỗ trợ luyện Kaiwa, giải thích ngữ pháp, sửa câu & tạo đề JLPT tức thì',
    aiModeKaiwa: 'Luyện hội thoại',
    aiModeGrammar: 'Giải thích ngữ pháp',
    aiModeJlpt: 'Tạo bài tập JLPT',
    aiModeFix: 'Sửa câu tiếng Nhật',
    aiPlaceholder: 'Nhập câu tiếng Nhật hoặc câu hỏi của bạn...',
    saveToVocab: 'Lưu vào kho từ vựng',
    vocabTitle: 'Kho từ vựng cộng đồng',
    vocabSubtitle: 'Ôn tập theo cấp độ JLPT & thẻ ghi nhớ Flashcard',
    listView: 'Danh sách',
    flashcardView: 'Chế độ Flashcard',
    addVocab: 'Thêm từ mới',
    searchVocab: 'Tìm Kanji, Kana hoặc nghĩa tiếng Việt...',
    tapToFlip: 'Chạm vào thẻ để lật xem nghĩa & ví dụ',
    lessonsTitle: 'Kho giáo án bản quyền Nhất Tâm',
    lessonsSubtitle: 'Tài liệu biên soạn nội bộ • Bảo vệ chống sao chép & đóng dấu bản quyền',
    uploadLesson: 'Thêm giáo án',
    openLesson: 'Mở giáo án bảo mật',
    lessonLockedTitle: 'Quyền truy cập giáo án bị hạn chế',
    lessonLockedPending: 'Tài khoản Giáo viên của bạn đang ở trạng thái Chờ duyệt. Vui lòng liên hệ Ban Điều Hành (Admin) để được cấp quyền xem giáo án bản quyền.',
    lessonStudentNotice: 'Học viên chỉ có thể xem giáo án đúng cấp độ lớp đang theo học',
    copyrightWarning: 'Tài liệu thuộc bản quyền Thiện Nguyện Nhật Ngữ Nhất Tâm. Nghiêm cấm sao chép, in ấn hoặc phát tán ra ngoài.',
    adminTitle: 'Quản trị & Phân quyền hệ thống',
    adminSubtitle: 'Duyệt giáo viên thiện nguyện, phân lớp học viên & phát thông báo thời gian thực',
    broadcastTitle: 'Gửi thông báo toàn hệ thống (Real-time)',
    broadcastSend: 'Phát thông báo ngay',
    memberManagement: 'Danh sách thành viên & Phân quyền',
    approveTeacher: 'Duyệt Giáo viên',
    revokeTeacher: 'Đưa về Chờ duyệt',
    resetQaData: 'Khôi phục trạng thái mẫu QA',
    installModalTitle: 'Cài đặt Nhật Ngữ Nhất Tâm lên điện thoại',
    installModalSubtitle: 'Dùng như ứng dụng gốc (PWA), không cần tải qua App Store hay CH Play',
    close: 'Đóng',
    cancel: 'Hủy',
    save: 'Lưu lại',
    level: 'Trình độ'
  },
  jp: {
    appName: '一心日本語会',
    appSubtitle: '一心日本語ボランティア会 LMS',
    navCommunity: 'コミュニティ',
    navClasses: 'Teams授業',
    navAI: 'AI先生',
    navVocab: '単語帳',
    navLessons: '教材庫',
    navAdmin: '管理',
    installPhone: 'スマホ導入',
    qaMode: 'QAテスト',
    qaSwitcherTitle: '権限テスト切替 (QAモード)',
    qaSwitcherDesc: '4つの役割をワンタップで切替えて動作・権限を確認できます。',
    loginRegister: 'ログイン / 新規登録',
    roleAdmin: '管理者 (Admin)',
    roleTeacherApproved: '講師 (承認済)',
    roleTeacherPending: '講師 (承認待ち)',
    roleStudent: '学習者',
    pendingBannerTitle: '講師アカウントは管理者の承認待ちです',
    pendingBannerDesc: 'コミュニティ・単語帳・AI先生は利用可能です。著作権保護教材とTeamsクラス作成は承認後に解放されます。',
    fbBannerTitle: 'Facebookアプリ内ブラウザで開いています',
    fbBannerDesc: '右上の ⋯ から「Chrome / Safariで開く」を選ぶとホーム画面に追加できます。',
    notifications: 'お知らせ',
    markAllRead: 'すべて既読',
    noNotifications: '新しいお知らせはありません。',
    messages: '内部メッセージ',
    createPost: '新規投稿を作成',
    postPlaceholder: '学習のコツ、JLPTの質問、お知らせなどを投稿しましょう...',
    postButton: '投稿する',
    catAll: 'すべて',
    catAnnouncement: 'お知らせ',
    catExperience: '学習体験',
    catJlptQa: 'JLPT質問',
    like: 'いいね',
    comment: 'コメント',
    writeComment: 'コメントを書く...',
    addPhoto: '写真を追加',
    classesTitle: 'Microsoft Teams オンライン授業',
    classesSubtitle: 'ボランティア定例スケジュール＆ワンタップ参加',
    joinTeams: 'Teams授業に参加',
    createClass: 'クラス作成',
    assignmentsTitle: '試験・課題一覧',
    etiquetteTitle: 'Teams授業参加前のルール確認',
    etiquetteCheck1: '講義中はマイクをミュートにし、授業終了後は必ず退出ボタンを押してください。',
    etiquetteCheck2: '表示名を [クラス - 名前] に変更してください（例：N3A - Minh Anh）。',
    etiquetteCheck3: '教材とノートを準備し、静かな環境で受講しましょう。',
    proceedTeams: '確認しました — Teamsを開く',
    aiTitle: '24時間 AI日本語チューター',
    aiSubtitle: '会話練習・文法解説・添削・JLPT問題作成をいつでもサポート',
    aiModeKaiwa: '会話練習',
    aiModeGrammar: '文法解説',
    aiModeJlpt: 'JLPT問題作成',
    aiModeFix: '日本語添削',
    aiPlaceholder: '日本語の文や質問を入力してください...',
    saveToVocab: '単語帳に保存',
    vocabTitle: 'コミュニティ単語帳',
    vocabSubtitle: 'JLPTレベル別フィルタ＆フラッシュカード復習',
    listView: '一覧表示',
    flashcardView: 'フラッシュカード',
    addVocab: '単語を追加',
    searchVocab: '漢字・かな・ベトナム語の意味で検索...',
    tapToFlip: 'カードをタップして意味と例文を表示',
    lessonsTitle: '著作権保護 教材ライブラリ',
    lessonsSubtitle: '内部限定教材 • コピー防止＆電子透かし保護',
    uploadLesson: '教材を追加',
    openLesson: '保護教材を開く',
    lessonLockedTitle: '教材へのアクセスが制限されています',
    lessonLockedPending: '講師アカウントが承認待ちのため閲覧できません。管理者の承認をお待ちください。',
    lessonStudentNotice: '学習者は受講中レベルの教材のみ閲覧可能です',
    copyrightWarning: '本教材は一心日本語会の著作物です。無断コピー・印刷・転載を禁じます。',
    adminTitle: 'システム管理・権限設定',
    adminSubtitle: 'ボランティア講師の承認、クラス配属、全体お知らせ配信',
    broadcastTitle: '全体リアルタイムお知らせ配信',
    broadcastSend: '今すぐ配信',
    memberManagement: 'メンバー一覧・権限管理',
    approveTeacher: '講師を承認',
    revokeTeacher: '承認待ちに戻す',
    resetQaData: 'QAテスト状態を初期化',
    installModalTitle: 'スマホのホーム画面に追加',
    installModalSubtitle: 'アプリストア不要でPWAアプリとして快適に使えます',
    close: '閉じる',
    cancel: 'キャンセル',
    save: '保存',
    level: 'レベル'
  },
  en: {
    appName: 'Nhat Tam Japanese',
    appSubtitle: 'Volunteer Japanese Community LMS',
    navCommunity: 'Community',
    navClasses: 'Teams',
    navAI: 'AI Tutor',
    navVocab: 'Vocab',
    navLessons: 'Lessons',
    navAdmin: 'Admin',
    installPhone: 'Install App',
    qaMode: 'QA Mode',
    qaSwitcherTitle: 'QA Role Preview Switcher',
    qaSwitcherDesc: 'Tap to instantly switch across 4 personas and verify mobile permissions.',
    loginRegister: 'Sign In / Register',
    roleAdmin: 'Administrator',
    roleTeacherApproved: 'Teacher (Approved)',
    roleTeacherPending: 'Teacher (Pending)',
    roleStudent: 'Student',
    pendingBannerTitle: 'Teacher account pending Admin approval',
    pendingBannerDesc: 'You can browse Community, Vocab, and AI Tutor. Copyrighted lessons and Teams class creation unlock once approved.',
    fbBannerTitle: 'Opened inside Facebook In-App Browser',
    fbBannerDesc: 'Tap ⋯ at top right → choose "Open in Chrome / Safari" to install the app to your Home Screen.',
    notifications: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'No notifications yet.',
    messages: 'Internal Messages',
    createPost: 'Create New Post',
    postPlaceholder: 'Share study tips, ask a JLPT question, or post an announcement...',
    postButton: 'Publish',
    catAll: 'All',
    catAnnouncement: 'Announcement',
    catExperience: 'Study Tips',
    catJlptQa: 'JLPT Q&A',
    like: 'Like',
    comment: 'Comment',
    writeComment: 'Write a comment...',
    addPhoto: 'Add Photo',
    classesTitle: 'Microsoft Teams Live Classes',
    classesSubtitle: 'Volunteer schedules & one-tap meeting access',
    joinTeams: 'Join Microsoft Teams',
    createClass: 'New Class',
    assignmentsTitle: 'Exams & Assignments',
    etiquetteTitle: 'Pre-Join Classroom Checklist',
    etiquetteCheck1: 'Mute your mic during lessons & always hang up when class ends.',
    etiquetteCheck2: 'Rename display name to [Course - Your Name] (e.g., N3A - Minh Anh).',
    etiquetteCheck3: 'Keep your textbook and notebook ready in a quiet space.',
    proceedTeams: 'I Agree — Launch Teams',
    aiTitle: '24/7 Japanese AI Tutor',
    aiSubtitle: 'Practice Kaiwa, grammar explanations, JLPT drills & sentence review',
    aiModeKaiwa: 'Conversation',
    aiModeGrammar: 'Grammar Guide',
    aiModeJlpt: 'JLPT Practice',
    aiModeFix: 'Fix My Japanese',
    aiPlaceholder: 'Type your Japanese sentence or question...',
    saveToVocab: 'Save to Vocabulary',
    vocabTitle: 'Vocabulary Repository',
    vocabSubtitle: 'Filter by JLPT level & practice with interactive Flashcards',
    listView: 'List View',
    flashcardView: 'Flashcards',
    addVocab: 'Add Word',
    searchVocab: 'Search Kanji, Kana or meaning...',
    tapToFlip: 'Tap card to reveal meaning & example',
    lessonsTitle: 'Copyrighted Lesson Library',
    lessonsSubtitle: 'Protected internal materials • Anti-copy & dynamic watermark',
    uploadLesson: 'Add Lesson',
    openLesson: 'Open Protected Lesson',
    lessonLockedTitle: 'Lesson Access Restricted',
    lessonLockedPending: 'Your Teacher account is awaiting Admin approval before accessing copyrighted materials.',
    lessonStudentNotice: 'Students can only view lessons for their enrolled class level',
    copyrightWarning: 'Copyrighted by Nhat Tam Japanese Community. Copying, printing, or redistribution is strictly prohibited.',
    adminTitle: 'Admin & Permissions Panel',
    adminSubtitle: 'Approve volunteer teachers, manage class levels & broadcast alerts',
    broadcastTitle: 'Real-time Global Broadcast',
    broadcastSend: 'Send Broadcast',
    memberManagement: 'Member Roles & Approvals',
    approveTeacher: 'Approve Teacher',
    revokeTeacher: 'Set Pending',
    resetQaData: 'Reset QA Personas',
    installModalTitle: 'Install Nhat Tam App on Phone',
    installModalSubtitle: 'Add to Home Screen (PWA) — no App Store or Google Play required',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    level: 'Level'
  },
  zh: {
    appName: '一心日语公益会',
    appSubtitle: '一心日本語ボランティア会 LMS',
    navCommunity: '社区',
    navClasses: 'Teams课堂',
    navAI: 'AI导师',
    navVocab: '词汇库',
    navLessons: '教案库',
    navAdmin: '管理',
    installPhone: '安装到手机',
    qaMode: 'QA测试',
    qaSwitcherTitle: 'QA 权限测试切换器',
    qaSwitcherDesc: '一键切换 4 种身份角色，在手机上快速验证权限与界面。',
    loginRegister: '登录 / 注册账号',
    roleAdmin: '管理员 (Admin)',
    roleTeacherApproved: '教师 (已审核)',
    roleTeacherPending: '教师 (待审核)',
    roleStudent: '学员',
    pendingBannerTitle: '教师账号正等待管理员审核',
    pendingBannerDesc: '您目前可使用社区、词汇库和AI导师。版权教案与创建Teams课程将在审核通过后解锁。',
    fbBannerTitle: '当前在 Facebook 内置浏览器中打开',
    fbBannerDesc: '请点击右上角 ⋯ → 选择「在 Chrome / Safari 中打开」，即可添加到手机主屏幕。',
    notifications: '系统通知',
    markAllRead: '全部标为已读',
    noNotifications: '暂无新通知。',
    messages: '内部消息',
    createPost: '发布新动态',
    postPlaceholder: '分享日语学习心得、提问JLPT难题或发布通知...',
    postButton: '发布',
    catAll: '全部',
    catAnnouncement: '公告通知',
    catExperience: '学习经验',
    catJlptQa: 'JLPT答疑',
    like: '赞',
    comment: '评论',
    writeComment: '写下评论...',
    addPhoto: '添加图片',
    classesTitle: 'Microsoft Teams 直播课堂',
    classesSubtitle: '固定公益课表与一键入会',
    joinTeams: '进入 Teams 课堂',
    createClass: '新建课程',
    assignmentsTitle: '期末测试与作业',
    etiquetteTitle: '进入 Teams 课堂前须知',
    etiquetteCheck1: '听课时请关闭麦克风，下课后务必点击红色挂断按钮退出。',
    etiquetteCheck2: '请按格式修改昵称：[班级 - 姓名]（如：N3A - Minh Anh）。',
    etiquetteCheck3: '请提前准备好教材和笔记本，保持环境安静。',
    proceedTeams: '我已知晓 — 打开 Teams',
    aiTitle: '24/7 日语 AI 导师',
    aiSubtitle: '随时练习会话、语法解析、JLPT刷题与句子纠错',
    aiModeKaiwa: '口语会话',
    aiModeGrammar: '语法讲解',
    aiModeJlpt: 'JLPT练习题',
    aiModeFix: '日语改错',
    aiPlaceholder: '输入日语句子或学习问题...',
    saveToVocab: '保存到词汇库',
    vocabTitle: '社区共享词汇库',
    vocabSubtitle: '按JLPT等级筛选 & 闪卡记忆模式',
    listView: '列表模式',
    flashcardView: '闪卡模式',
    addVocab: '添加词汇',
    searchVocab: '搜索汉字、假名或释义...',
    tapToFlip: '点击卡片翻转查看释义与例句',
    lessonsTitle: '版权教案资料库',
    lessonsSubtitle: '内部公益教案 • 防复制与动态水印保护',
    uploadLesson: '上传教案',
    openLesson: '阅读加密教案',
    lessonLockedTitle: '教案访问受限',
    lessonLockedPending: '您的教师账号尚在审核中，通过管理员审核后即可查阅版权教案。',
    lessonStudentNotice: '学员仅可查看所在班级的对应等级教案',
    copyrightWarning: '本资料归属一心日语公益会版权所有，严禁复制、打印或外传。',
    adminTitle: '系统管理与权限控制',
    adminSubtitle: '审核公益教师、分配学员等级与全员实时广播',
    broadcastTitle: '发送全员实时通知',
    broadcastSend: '立即发送',
    memberManagement: '成员列表与权限管理',
    approveTeacher: '批准为教师',
    revokeTeacher: '设为待审核',
    resetQaData: '重置QA测试角色',
    installModalTitle: '安装应用到手机桌面',
    installModalSubtitle: '无需应用商店，添加到主屏幕即可像原生App一样使用',
    close: '关闭',
    cancel: '取消',
    save: '保存',
    level: '等级'
  }
};

// ============================================================================
// 3. SEED DATA FOR IMMEDIATE REALISTIC QA TESTING
// ============================================================================
const SEED_PROFILES = [
  {
    id: 'qa_admin',
    name: 'Ban Điều Hành Nhất Tâm',
    email: 'admin@nhattam.org',
    role: 'admin',
    level: 'N2',
    avatarColor: 'bg-indigo-700',
    isQaPersona: true,
    joinedAt: Date.now() - 86400000 * 60
  },
  {
    id: 'qa_teacher_approved',
    name: 'Sensei Minh Anh',
    email: 'minhanh.sensei@nhattam.org',
    role: 'teacher_approved',
    level: 'N2',
    avatarColor: 'bg-emerald-600',
    isQaPersona: true,
    joinedAt: Date.now() - 86400000 * 45
  },
  {
    id: 'qa_teacher_pending',
    name: 'Sensei Tuấn Khải (Mới)',
    email: 'tuankhai.volunteer@nhattam.org',
    role: 'teacher_pending',
    level: 'N3',
    avatarColor: 'bg-amber-600',
    isQaPersona: true,
    joinedAt: Date.now() - 86400000 * 2
  },
  {
    id: 'qa_student',
    name: 'Nguyễn Thu Hà (Lớp N3A)',
    email: 'thuha.n3a@nhattam.org',
    role: 'student',
    level: 'N3',
    avatarColor: 'bg-rose-600',
    isQaPersona: true,
    joinedAt: Date.now() - 86400000 * 20
  }
];

const SEED_POSTS = [
  {
    id: 'seed_post_1',
    authorId: 'qa_admin',
    authorName: 'Ban Điều Hành Nhất Tâm',
    authorRole: 'admin',
    category: 'announcement',
    content:
      '【THÔNG BÁO KHAI GIẢNG & LỊCH KIỂM TRA】\nChào đại gia đình Thiện Nguyện Nhật Ngữ Nhất Tâm! 🌸\n\nTuần này các lớp N3A (Thứ 2-4-6) và N2 (Thứ 3-5-7) vẫn học bình thường trên Microsoft Teams. Các bạn học viên lớp N3A lưu ý hoàn thành bài kiểm tra cuối khóa「N3A - 最終テスト」trong mục Lớp Teams trước 22:00 Chủ nhật nhé!\n\nMọi người nhớ cài đặt ứng dụng lên màn hình chính điện thoại để nhận thông báo nhanh nhất nha.',
    imageUrl: '',
    likes: ['qa_teacher_approved', 'qa_student'],
    comments: [
      {
        id: 'c_1',
        authorName: 'Nguyễn Thu Hà (Lớp N3A)',
        authorRole: 'student',
        text: 'Dạ em đã nhận thông tin ạ! Cảm ơn các Sensei và Ban điều hành nhiều lắm ạ 🙇‍♀️',
        createdAt: Date.now() - 3600000 * 3
      }
    ],
    createdAt: Date.now() - 3600000 * 5
  },
  {
    id: 'seed_post_2',
    authorId: 'qa_teacher_approved',
    authorName: 'Sensei Minh Anh',
    authorRole: 'teacher_approved',
    category: 'experience',
    content:
      'Mẹo phân biệt nhanh「〜わけだ」và「〜わけではない」cho các bạn đang ôn N3/N2:\n\n1️⃣ 〜わけだ: Thảo nào / Đương nhiên là... (kết luận hợp lý từ dữ kiện đã biết).\nVD: 日本に10年住んでいるから、日本語が上手なわけだ。\n2️⃣ 〜わけではない: Không hẳn là / Không phải là... (phủ định một phần).\nVD: 甘いものが嫌いなわけではないが、今は食べたくない。\n\nBạn nào cần luyện thêm có thể bấm sang tab Gia sư AI để tạo 5 câu trắc nghiệm làm thử ngay nhé!',
    imageUrl: '',
    likes: ['qa_admin', 'qa_student', 'qa_teacher_pending'],
    comments: [
      {
        id: 'c_2',
        authorName: 'Sensei Tuấn Khải (Mới)',
        authorRole: 'teacher_pending',
        text: 'Ví dụ rất dễ hiểu ạ Sensei! Rất mong sớm được duyệt vào đội ngũ cùng soạn bài với mọi người.',
        createdAt: Date.now() - 3600000 * 1
      }
    ],
    createdAt: Date.now() - 3600000 * 10
  },
  {
    id: 'seed_post_3',
    authorId: 'qa_student',
    authorName: 'Nguyễn Thu Hà (Lớp N3A)',
    authorRole: 'student',
    category: 'jlpt_qa',
    content:
      'Mọi người ơi cho em hỏi trong câu「雨が降っているにもかかわらず、試合は行われた。」thì「にもかかわらず」có thể thay bằng「のに」được không ạ? Sắc thái khác nhau thế nào ạ?',
    imageUrl: '',
    likes: ['qa_teacher_approved'],
    comments: [],
    createdAt: Date.now() - 3600000 * 18
  }
];

const SEED_CLASSES = [
  {
    id: 'seed_class_n3a',
    title: 'Lớp JLPT N3A — Ngữ pháp & Đọc hiểu chuyên sâu',
    level: 'N3',
    schedule: 'Thứ 2 - Thứ 4 - Thứ 6 • 20:00 (VN) / 22:00 (JP)',
    teacherName: 'Sensei Minh Anh',
    teamsUrl: 'https://teams.microsoft.com/',
    status: 'live',
    description:
      'Chương trình Shinkanzen Master N3 kết hợp luyện hội thoại thực tế nơi công sở Nhật Bản.',
    assignments: [
      {
        id: 'as_1',
        title: 'N3A - 最終テスト (Bài kiểm tra tổng hợp cuối khóa)',
        dueDate: 'Chủ nhật • 22:00',
        url: 'https://forms.office.com/',
        status: 'open'
      },
      {
        id: 'as_2',
        title: 'Bài tập Đọc hiểu Tuần 9 (Trung văn)',
        dueDate: 'Thứ 6 • 19:30',
        url: 'https://forms.office.com/',
        status: 'open'
      }
    ],
    createdAt: Date.now() - 86400000 * 10
  },
  {
    id: 'seed_class_n2',
    title: 'Lớp JLPT N2 — Luyện đề & Nghe hiểu thực chiến',
    level: 'N2',
    schedule: 'Thứ 3 - Thứ 5 - Thứ 7 • 20:30 (VN) / 22:30 (JP)',
    teacherName: 'Sensei Hoàng Nam',
    teamsUrl: 'https://teams.microsoft.com/',
    status: 'upcoming',
    description:
      'Tập trung giải đề Mondai đọc hiểu dài, ngữ pháp tương đồng và kỹ thuật bắt từ khóa Choukai.',
    assignments: [
      {
        id: 'as_3',
        title: 'N2 - Mock Test Đề số 04 (Đọc hiểu + Từ vựng)',
        dueDate: 'Thứ 7 • 20:00',
        url: 'https://forms.office.com/',
        status: 'open'
      }
    ],
    createdAt: Date.now() - 86400000 * 8
  },
  {
    id: 'seed_class_n4',
    title: 'Lớp Giao tiếp Sơ cấp N4 — Minna no Nihongo II',
    level: 'N4',
    schedule: 'Thứ 3 - Thứ 5 • 19:30 (VN) / 21:30 (JP)',
    teacherName: 'Sensei Lan Phương',
    teamsUrl: 'https://teams.microsoft.com/',
    status: 'open',
    description:
      'Luyện phản xạ thể thông thường (Futsukei), kính ngữ cơ bản và giao tiếp sinh hoạt hàng ngày tại Nhật.',
    assignments: [
      {
        id: 'as_4',
        title: 'Kiểm tra Kanji & Thể bị động (Bài 37)',
        dueDate: 'Thứ 5 • 19:00',
        url: 'https://forms.office.com/',
        status: 'open'
      }
    ],
    createdAt: Date.now() - 86400000 * 5
  }
];

const SEED_VOCAB = [
  {
    id: 'seed_v_1',
    kanji: '一心',
    kana: 'いっしん',
    meaning: 'Nhất tâm, toàn tâm toàn ý, một lòng hướng về mục tiêu',
    exampleJp: '一心に日本語を勉強して、N2に合格しました。',
    exampleVi: 'Toàn tâm toàn ý học tiếng Nhật và tôi đã đỗ N2.',
    level: 'N2',
    addedBy: 'Ban Điều Hành Nhất Tâm',
    createdAt: Date.now() - 86400000 * 5
  },
  {
    id: 'seed_v_2',
    kanji: '相談',
    kana: 'そうだん',
    meaning: 'Thảo luận, trao đổi, xin tư vấn',
    exampleJp: '困ったことがあったら、いつでも先生に相談してください。',
    exampleVi: 'Nếu có điều gì khó khăn, hãy trao đổi với giáo viên bất cứ lúc nào nhé.',
    level: 'N4',
    addedBy: 'Sensei Minh Anh',
    createdAt: Date.now() - 86400000 * 4
  },
  {
    id: 'seed_v_3',
    kanji: '継続',
    kana: 'けいぞく',
    meaning: 'Kiên trì tiếp tục, duy trì liên tục',
    exampleJp: '語学の勉強は、毎日少しずつ継続することが大切です。',
    exampleVi: 'Học ngoại ngữ thì việc kiên trì duy trì mỗi ngày một chút là rất quan trọng.',
    level: 'N3',
    addedBy: 'Sensei Minh Anh',
    createdAt: Date.now() - 86400000 * 3
  },
  {
    id: 'seed_v_4',
    kanji: '感謝',
    kana: 'かんしゃ',
    meaning: 'Lòng biết ơn, cảm tạ',
    exampleJp: 'ボランティアの先生方に心から感謝しています。',
    exampleVi: 'Tôi biết ơn từ tận đáy lòng các thầy cô giáo thiện nguyện.',
    level: 'N3',
    addedBy: 'Nguyễn Thu Hà (Lớp N3A)',
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: 'seed_v_5',
    kanji: '準備',
    kana: 'じゅんび',
    meaning: 'Chuẩn bị',
    exampleJp: '授業の前に、ノートとテキストの準備をしておきましょう。',
    exampleVi: 'Trước giờ học, hãy chuẩn bị sẵn vở và giáo trình nhé.',
    level: 'N5',
    addedBy: 'Sensei Lan Phương',
    createdAt: Date.now() - 86400000 * 1
  },
  {
    id: 'seed_v_6',
    kanji: '把握',
    kana: 'はあく',
    meaning: 'Nắm bắt, hiểu rõ tình hình',
    exampleJp: 'クラスの進捗状況をしっかり把握しています。',
    exampleVi: 'Tôi đang nắm bắt rất rõ tình hình tiến độ của lớp học.',
    level: 'N2',
    addedBy: 'Sensei Hoàng Nam',
    createdAt: Date.now() - 3600000 * 12
  }
];

const SEED_LESSONS = [
  {
    id: 'seed_l_n3_1',
    title: 'Giáo án N3A — Bài 12: Các mẫu câu Diễn tả Nguyên nhân & Kết quả',
    level: 'N3',
    module: 'Tuần 6 • Ngữ pháp N3',
    authorName: 'Sensei Minh Anh',
    copyrightCode: 'NT-N3-2026-012',
    updatedAt: Date.now() - 86400000 * 3,
    summary:
      'Phân biệt chi tiết 〜おかげで, 〜せいで, 〜ため(に), 〜によって kèm bài tập tình huống thực tế và ghi chú sư phạm.',
    content: `I. MỤC TIÊU BÀI HỌC (学習目標)
- Học viên phân biệt chính xác sắc thái tích cực (〜おかげで) và tiêu cực (〜せいで).
- Vận dụng linh hoạt 〜ため trong văn viết báo cáo và hội thoại lịch sự.

II. NỘI DUNG TRỌNG TÂM (文型解説)
1. [Thể thông thường / Nの / Naな] + おかげで
   • Ý nghĩa: Nhờ có... mà (kết quả tốt đẹp, hàm ý biết ơn).
   • Ví dụ: 先生のおかげで、日本語が話せるようになりました。
   • Lưu ý sư phạm: Nhắc học viên KHÔNG dùng khi kết quả xấu (trừ trường hợp nói mỉa mai trong văn nói thân mật).

2. [Thể thông thường / Nの / Naな] + せいで
   • Ý nghĩa: Tại vì... nên (kết quả xấu, mang ý đổ lỗi/hối tiếc).
   • Ví dụ: 昨夜遅くまで起きていたせいで、今朝寝坊してしまった。

3. [Thể thông thường / Nの / Naな] + ために
   • Ý nghĩa: Vì nguyên nhân... (trung tính, hơi trang trọng, thường dùng trong bản tin, thông báo).
   • Ví dụ: 台風のため、電車が止まっています。

III. HOẠT ĐỘNG LUYỆN TẬP TRÊN TEAMS (15 PHÚT)
- Chia nhóm 2 học viên đặt câu hội thoại: Hỏi lý do đi trễ hoặc lý do thi đỗ kỳ thi JLPT.
- Giáo viên sửa ngữ điệu nhấn nhá cuối câu và nhắc lỗi chia danh từ (Nのせいで / Nのおかげで).`
  },
  {
    id: 'seed_l_n2_1',
    title: 'Giáo án N2 — Chiến thuật Đọc hiểu Trung văn & Biểu hiện Tương phản',
    level: 'N2',
    module: 'Tuần 8 • Đọc hiểu & Ngữ pháp N2',
    authorName: 'Sensei Hoàng Nam',
    copyrightCode: 'NT-N2-2026-008',
    updatedAt: Date.now() - 86400000 * 2,
    summary:
      'Kỹ thuật gạch chân từ nối chuyển ý (ところが, 一方で, にもかかわらず) và phân tích cấu trúc lập luận của tác giả.',
    content: `I. KỸ THUẬT ĐỌC NHANH CÂU HỎI TÁC GIẢ MUỐN NÓI GÌ (筆者の主張)
1. Xác định câu chủ đề thường nằm sau các liên từ chuyển ý: しかし, だが, ところが, むしろ.
2. Chú ý các đuôi câu khẳng định quan điểm: 〜ではないだろうか, 〜に違いない, 〜べきだ, 〜ざるを得ない.

II. NGỮ PHÁP TRỌNG ĐIỂM
- 〜にもかかわらず (Mặc dù... vậy mà vẫn...): Dùng trong văn viết trang trọng, diễn tả kết quả trái ngược hoàn toàn với dự đoán.
- 〜一方で (Mặt khác / Trong khi... thì...): Dùng so sánh 2 mặt đối lập của cùng một vấn đề hoặc 2 chủ thể.

III. ĐOẠN VĂN MẪU PHÂN TÍCH TRÊN LỚP
「AI技術が急速に発展している一方で、人と人との温かいコミュニケーションの価値はますます高まっているのではないだろうか。」
→ Yêu cầu học viên xác định 2 vế đối lập và dịch sát sắc thái đuôi câu「〜のではないだろうか」.`
  },
  {
    id: 'seed_l_n4_1',
    title: 'Giáo án N4 — Bài 37: Thể Bị động (受身形) trong giao tiếp đời sống',
    level: 'N4',
    module: 'Tuần 4 • Sơ cấp N4',
    authorName: 'Sensei Lan Phương',
    copyrightCode: 'NT-N4-2026-037',
    updatedAt: Date.now() - 86400000 * 6,
    summary:
      'Quy tắc chia động từ nhóm I, II, III sang thể bị động và cấu trúc bị động gây phiền toái (迷惑の受身).',
    content: `I. QUY TẮC CHIA THỂ BỊ ĐỘNG (受身形)
- Nhóm I: Đổi cột い → cột あ + れます (VD: ほめます → ほめられます? Chú ý ほめます là nhóm II! VD Nhóm I: しかります → しかられます, ふみます → ふまれます).
- Nhóm II: Bỏ ます + られます (VD: ほめます → ほめられます).
- Nhóm III: します → されます | 来ます(きます) → 来られます(こられます).

II. CẤU TRÚC CÂU CƠ BẢN
1. A は B に V(bị động): A được/bị B làm gì.
   • 私は先生にほめられました。(Tôi đã được thầy khen.)
2. Bị động gây phiền toái:
   • 満員電車で隣の人に足を踏まれました。(Trên tàu đông người, tôi bị người bên cạnh giẫm lên chân.)`
  }
];

const SEED_NOTIFICATIONS = [
  {
    id: 'seed_notif_1',
    title: 'Chào mừng đến với NhatTamCommunityLMS!',
    body: 'Bạn có thể dùng nút "Kiểm thử QA" trên thanh công cụ để chuyển nhanh giữa 4 vai trò (Admin, GV đã duyệt, GV chờ duyệt, Học viên) ngay trên điện thoại.',
    type: 'system',
    senderName: 'Hệ thống Nhất Tâm',
    createdAt: Date.now() - 3600000 * 2,
    readBy: []
  },
  {
    id: 'seed_notif_2',
    title: 'Nhắc lịch lớp N3A tối nay trên Teams',
    body: 'Lớp N3A bắt đầu lúc 20:00 (giờ VN) / 22:00 (giờ Nhật). Học viên vui lòng vào trước 5 phút và kiểm tra micro.',
    type: 'class',
    senderName: 'Sensei Minh Anh',
    createdAt: Date.now() - 3600000 * 6,
    readBy: []
  }
];

const SEED_MESSAGES = [
  {
    id: 'seed_msg_1',
    channel: 'general',
    senderId: 'qa_admin',
    senderName: 'Ban Điều Hành Nhất Tâm',
    senderRole: 'admin',
    text: 'Chào mừng các thầy cô và học viên đến kênh trao đổi nội bộ của Nhật Ngữ Nhất Tâm! Ai gặp khó khăn khi vào lớp Teams cứ nhắn ở đây nhé.',
    createdAt: Date.now() - 3600000 * 4
  },
  {
    id: 'seed_msg_2',
    channel: 'general',
    senderId: 'qa_teacher_approved',
    senderName: 'Sensei Minh Anh',
    senderRole: 'teacher_approved',
    text: 'Tối nay lớp N3A mình sẽ ôn kỹ phần phân biệt わけだ và おかげで nhé các bạn!',
    createdAt: Date.now() - 3600000 * 2
  },
  {
    id: 'seed_msg_3',
    channel: 'support',
    senderId: 'qa_student',
    senderName: 'Nguyễn Thu Hà (Lớp N3A)',
    senderRole: 'student',
    text: 'Dạ em cảm ơn Sensei ạ! Em đã xem trước giáo án N3A trong app rồi ạ.',
    createdAt: Date.now() - 3600000 * 1
  }
];

// ============================================================================
// 4. GEMINI API HELPER (WITH EXPONENTIAL BACKOFF)
// ============================================================================
async function callGeminiTutor({ prompt, mode, level, history, lang }) {
  const apiKey = ''; // Automatically injected by environment runtime
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const langLabel =
    lang === 'jp'
      ? 'tiếng Nhật dễ hiểu'
      : lang === 'en'
      ? 'English'
      : lang === 'zh'
      ? '中文'
      : 'Tiếng Việt';

  const modeInstructions = {
    kaiwa: `Bạn là Gia sư tiếng Nhật thiện nguyện thân thiện của cộng đồng Nhật Ngữ Nhất Tâm. Chế độ: Luyện hội thoại (Kaiwa) trình độ ${level}. Hãy trả lời tự nhiên bằng tiếng Nhật (kèm cách đọc Hiragana trong ngoặc cho Kanji khó), sau đó dịch ngắn gọn bằng ${langLabel}, góp ý nhẹ nhàng nếu người học dùng sai, và kết thúc bằng 1 câu hỏi ngắn để tiếp tục trò chuyện.`,
    grammar: `Bạn là Giáo viên tiếng Nhật của cộng đồng Nhật Ngữ Nhất Tâm. Chế độ: Giải thích ngữ pháp trình độ ${level} bằng ${langLabel}. Trình bày rõ ràng gồm: (1) Cấu trúc kết hợp, (2) Ý nghĩa & sắc thái, (3) 2-3 câu ví dụ có cách đọc và dịch nghĩa, (4) Lưu ý lỗi hay gặp.`,
    jlpt: `Bạn là Giáo viên luyện thi JLPT của Nhật Ngữ Nhất Tâm. Chế độ: Tạo bài tập JLPT trình độ ${level}. Hãy tạo 2 câu hỏi trắc nghiệm (A, B, C, D) về từ vựng hoặc ngữ pháp theo yêu cầu, sau đó cung cấp phần Đáp án & Giải thích rõ ràng bằng ${langLabel}.`,
    fix: `Bạn là Giáo viên sửa bài tiếng Nhật của Nhật Ngữ Nhất Tâm. Chế độ: Sửa câu tiếng Nhật (mục tiêu ${level}). Hãy nhận xét câu của học viên, đưa ra phiên bản tự nhiên hơn (thể lịch sự và thể thông thường nếu phù hợp), và giải thích lý do sửa bằng ${langLabel}.`
  };

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    })),
    { role: 'user', parts: [{ text: prompt }] }
  ];

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: modeInstructions[mode] || modeInstructions.kaiwa }]
    }
  };

  const retryDelays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`HTTP_${response.status}`);
      }
      const result = await response.json();
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('EMPTY_AI_RESPONSE');
    } catch (err) {
      lastError = err;
      if (attempt < retryDelays.length) {
        await new Promise((res) => setTimeout(res, retryDelays[attempt]));
      }
    }
  }
  throw lastError || new Error('GEMINI_CALL_FAILED');
}

// Helper: compress uploaded image so it stays well below Firestore 1MB limit
function compressImageToBase64(file, maxDim = 640, quality = 0.65) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Helper: format relative time
function formatTimeAgo(ts) {
  if (!ts) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Vừa xong';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} giờ trước`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} ngày trước`;
}

// Role styling badge helper
function getRoleBadgeMeta(role, t) {
  switch (role) {
    case 'admin':
      return {
        label: t.roleAdmin,
        short: 'Admin',
        classes: 'bg-indigo-100 text-indigo-800 border-indigo-200'
      };
    case 'teacher_approved':
      return {
        label: t.roleTeacherApproved,
        short: 'GV Duyệt',
        classes: 'bg-emerald-100 text-emerald-800 border-emerald-200'
      };
    case 'teacher_pending':
      return {
        label: t.roleTeacherPending,
        short: 'GV Chờ duyệt',
        classes: 'bg-amber-100 text-amber-800 border-amber-200'
      };
    default:
      return {
        label: t.roleStudent,
        short: 'Học viên',
        classes: 'bg-rose-100 text-rose-800 border-rose-200'
      };
  }
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Firebase Auth User
  const [fbUser, setFbUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // App UI & i18n
  const [lang, setLang] = useState('vi');
  const [activeTab, setActiveTab] = useState('community');
  const [toast, setToast] = useState(null);

  // Facebook In-App Browser Detection
  const [isFbBrowser, setIsFbBrowser] = useState(false);
  const [fbBannerDismissed, setFbBannerDismissed] = useState(false);

  // Real-time Firestore Collections
  const [profiles, setProfiles] = useState(SEED_PROFILES);
  const [posts, setPosts] = useState([]);
  const [classesList, setClassesList] = useState([]);
  const [vocabList, setVocabList] = useState([]);
  const [lessonsList, setLessonsList] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);

  // Active Persona / Profile ID (QA Switcher defaults to Admin or Student — let's default to Admin or Student? Admin allows exploring all 6 tabs immediately and switching in 1 tap!)
  const [activeProfileId, setActiveProfileId] = useState('qa_admin');

  // Header Dropdowns & Global Modals
  const [showQaMenu, setShowQaMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showMessagesDrawer, setShowMessagesDrawer] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Modals for specific features
  const [joiningClass, setJoiningClass] = useState(null);
  const [viewingLesson, setViewingLesson] = useState(null);
  const [prefillVocabModal, setPrefillVocabModal] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;

  // Resolve current user profile from Firestore profiles list
  const currentUser = useMemo(() => {
    return (
      profiles.find((p) => p.id === activeProfileId) ||
      SEED_PROFILES.find((p) => p.id === activeProfileId) ||
      SEED_PROFILES[0]
    );
  }, [profiles, activeProfileId]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Detect Facebook / Instagram / Line In-App Browser
  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      const ua = navigator.userAgent || '';
      if (/FBAN|FBAV|FB_IAB|Instagram/i.test(ua)) {
        setIsFbBrowser(true);
      }
    }
  }, []);

  // Redirect away from Admin tab if user switches to non-admin persona
  useEffect(() => {
    if (activeTab === 'admin' && currentUser.role !== 'admin') {
      setActiveTab('community');
    }
  }, [currentUser.role, activeTab]);

  // --------------------------------------------------------------------------
  // FIREBASE AUTH FIRST (RULE 3)
  // --------------------------------------------------------------------------
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Firebase auth init error:', err);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFbUser(user);
      if (user) {
        setIsInitializing(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // --------------------------------------------------------------------------
  // FIRESTORE SEEDING & REAL-TIME LISTENERS (RULES 1, 2, 3)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!fbUser) return;

    // Seed initial realistic data once if meta/init_v1 does not exist
    const seedIfNeeded = async () => {
      try {
        const metaRef = getPublicDoc('meta', 'init_v1');
        const metaSnap = await getDoc(metaRef);
        if (!metaSnap.exists()) {
          await setDoc(metaRef, { seededAt: Date.now(), version: 1 });
          await Promise.all([
            ...SEED_PROFILES.map((p) => setDoc(getPublicDoc('profiles', p.id), p)),
            ...SEED_POSTS.map((p) => setDoc(getPublicDoc('posts', p.id), p)),
            ...SEED_CLASSES.map((c) => setDoc(getPublicDoc('classes', c.id), c)),
            ...SEED_VOCAB.map((v) => setDoc(getPublicDoc('vocab', v.id), v)),
            ...SEED_LESSONS.map((l) => setDoc(getPublicDoc('lessons', l.id), l)),
            ...SEED_NOTIFICATIONS.map((n) => setDoc(getPublicDoc('notifications', n.id), n)),
            ...SEED_MESSAGES.map((m) => setDoc(getPublicDoc('messages', m.id), m))
          ]);
        }
      } catch (err) {
        console.error('Seed check error:', err);
      }
    };
    seedIfNeeded();

    const unsubscribers = [];

    // 1. Profiles
    unsubscribers.push(
      onSnapshot(
        getPublicCol('profiles'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          if (items.length > 0) {
            items.sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
            setProfiles(items);
          }
        },
        (err) => console.error('Profiles listener error:', err)
      )
    );

    // 2. Posts
    unsubscribers.push(
      onSnapshot(
        getPublicCol('posts'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setPosts(items);
        },
        (err) => console.error('Posts listener error:', err)
      )
    );

    // 3. Classes
    unsubscribers.push(
      onSnapshot(
        getPublicCol('classes'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setClassesList(items);
        },
        (err) => console.error('Classes listener error:', err)
      )
    );

    // 4. Vocabulary
    unsubscribers.push(
      onSnapshot(
        getPublicCol('vocab'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setVocabList(items);
        },
        (err) => console.error('Vocab listener error:', err)
      )
    );

    // 5. Lessons
    unsubscribers.push(
      onSnapshot(
        getPublicCol('lessons'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          setLessonsList(items);
        },
        (err) => console.error('Lessons listener error:', err)
      )
    );

    // 6. Notifications
    unsubscribers.push(
      onSnapshot(
        getPublicCol('notifications'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          setNotifications(items);
        },
        (err) => console.error('Notifications listener error:', err)
      )
    );

    // 7. Messages
    unsubscribers.push(
      onSnapshot(
        getPublicCol('messages'),
        (snap) => {
          const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          items.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          setMessages(items);
        },
        (err) => console.error('Messages listener error:', err)
      )
    );

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [fbUser]);

  // Unread notifications count for current persona
  const unreadNotifCount = useMemo(() => {
    return notifications.filter(
      (n) => !(Array.isArray(n.readBy) && n.readBy.includes(currentUser.id))
    ).length;
  }, [notifications, currentUser.id]);

  const handleMarkAllNotificationsRead = async () => {
    if (!fbUser) return;
    try {
      const unread = notifications.filter(
        (n) => !(Array.isArray(n.readBy) && n.readBy.includes(currentUser.id))
      );
      await Promise.all(
        unread.map((n) =>
          updateDoc(getPublicDoc('notifications', n.id), {
            readBy: [...(n.readBy || []), currentUser.id]
          })
        )
      );
    } catch (err) {
      console.error('Mark read error:', err);
    }
  };

  // Navigation Items
  const navItems = useMemo(() => {
    const base = [
      { id: 'community', label: t.navCommunity, icon: Users },
      { id: 'classes', label: t.navClasses, icon: Video },
      { id: 'ai', label: t.navAI, icon: Sparkles },
      { id: 'vocab', label: t.navVocab, icon: BookMarked },
      { id: 'lessons', label: t.navLessons, icon: BookOpen }
    ];
    if (currentUser.role === 'admin') {
      base.push({ id: 'admin', label: t.navAdmin, icon: Shield });
    }
    return base;
  }, [t, currentUser.role]);

  const roleMeta = getRoleBadgeMeta(currentUser.role, t);

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-700 to-rose-600 flex items-center justify-center shadow-lg mb-4 animate-pulse">
          <span className="text-white font-bold text-2xl">一心</span>
        </div>
        <h1 className="text-xl font-bold text-slate-800">Thiện Nguyện Nhật Ngữ Nhất Tâm</h1>
        <p className="text-sm text-slate-500 mt-1">Đang kết nối dữ liệu thời gian thực...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ====================================================================
          FACEBOOK IN-APP BROWSER WARNING BANNER
          ==================================================================== */}
      {isFbBrowser && !fbBannerDismissed && (
        <div className="bg-amber-50 border-b border-amber-200 px-3 py-2.5 text-amber-900 relative z-50">
          <div className="max-w-6xl mx-auto flex items-start gap-2.5 pr-7">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm leading-snug">
              <p className="font-bold">{t.fbBannerTitle}</p>
              <p className="text-amber-800 mt-0.5">{t.fbBannerDesc}</p>
            </div>
            <button
              onClick={() => setFbBannerDismissed(true)}
              className="absolute right-2 top-2 p-1.5 rounded-lg hover:bg-amber-100 text-amber-700"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          STICKY TOP APP BAR
          ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-15 py-2 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveTab('community')}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-rose-600 flex items-center justify-center shadow-sm text-white font-bold text-sm sm:text-base tracking-tighter">
              一心
            </div>
            <div className="leading-tight">
              <h1 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
                {t.appName}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium hidden xs:block sm:block">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* QA Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowQaMenu((v) => !v);
                  setShowLangMenu(false);
                  setShowNotifDropdown(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-semibold transition shadow-xs ${roleMeta.classes}`}
                title={t.qaSwitcherTitle}
              >
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                <span className="max-w-[82px] sm:max-w-[140px] truncate">
                  {roleMeta.short}
                  {currentUser.role === 'student' ? ` ${currentUser.level}` : ''}
                </span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              </button>

              {showQaMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowQaMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                    <div className="p-3.5 bg-gradient-to-r from-indigo-50 to-rose-50 border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5" /> {t.qaSwitcherTitle}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        {t.qaSwitcherDesc}
                      </p>
                    </div>

                    <div className="p-2 max-h-72 overflow-y-auto space-y-1">
                      {profiles.map((p) => {
                        const meta = getRoleBadgeMeta(p.role, t);
                        const isSelected = p.id === currentUser.id;
                        return (
                          <button
                            key={p.id}
                            onClick={() => {
                              setActiveProfileId(p.id);
                              setShowQaMenu(false);
                              showToast(
                                `Đã chuyển sang: ${p.name} (${meta.label})`,
                                'success'
                              );
                            }}
                            className={`w-full text-left p-2.5 rounded-xl flex items-center gap-2.5 transition ${
                              isSelected
                                ? 'bg-indigo-50 ring-1 ring-indigo-300'
                                : 'hover:bg-slate-50'
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-full ${
                                p.avatarColor || 'bg-indigo-600'
                              } text-white flex items-center justify-center text-xs font-bold shrink-0`}
                            >
                              {p.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <p className="text-xs font-bold text-slate-800 truncate">
                                  {p.name}
                                </p>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded-md border font-medium ${meta.classes}`}
                                >
                                  {meta.label}
                                </span>
                                <span className="text-[10px] font-semibold text-slate-500">
                                  {p.level}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="p-2.5 border-t border-slate-100 bg-slate-50 flex flex-col gap-1.5">
                      <button
                        onClick={() => {
                          setShowQaMenu(false);
                          setShowAuthModal(true);
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition"
                      >
                        <LogIn className="w-3.5 h-3.5 text-indigo-600" />
                        {t.loginRegister}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Install on Phone Button */}
            <button
              onClick={() => setShowInstallModal(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition"
              title={t.installPhone}
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline">{t.installPhone}</span>
            </button>

            {/* Language Selector (4 Languages) */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowLangMenu((v) => !v);
                  setShowQaMenu(false);
                  setShowNotifDropdown(false);
                }}
                className="flex items-center gap-1 px-2 py-1.5 rounded-xl hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition"
                aria-label="Language"
              >
                <Globe className="w-3.5 h-3.5 text-indigo-600" />
                <span>{lang.toUpperCase()}</span>
              </button>

              {showLangMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowLangMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-50">
                    {[
                      { code: 'vi', label: '🇻🇳 Tiếng Việt' },
                      { code: 'jp', label: '🇯🇵 日本語' },
                      { code: 'en', label: '🇬🇧 English' },
                      { code: 'zh', label: '🇨🇳 中文' }
                    ].map((item) => (
                      <button
                        key={item.code}
                        onClick={() => {
                          setLang(item.code);
                          setShowLangMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-indigo-50 ${
                          lang === item.code
                            ? 'text-indigo-700 bg-indigo-50/70 font-bold'
                            : 'text-slate-700'
                        }`}
                      >
                        <span>{item.label}</span>
                        {lang === item.code && <Check className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Internal Messages Button */}
            <button
              onClick={() => setShowMessagesDrawer(true)}
              className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition"
              title={t.messages}
            >
              <MessageCircle className="w-5 h-5" />
              {messages.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </button>

            {/* Real-time Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifDropdown((v) => !v);
                  setShowQaMenu(false);
                  setShowLangMenu(false);
                }}
                className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 transition"
                title={t.notifications}
              >
                <Bell className="w-5 h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                    {unreadNotifCount > 9 ? '9+' : unreadNotifCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifDropdown(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 max-w-[92vw] bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                    <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                      <h3 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                        <Bell className="w-4 h-4 text-indigo-600" /> {t.notifications}
                      </h3>
                      {unreadNotifCount > 0 && (
                        <button
                          onClick={handleMarkAllNotificationsRead}
                          className="text-xs font-semibold text-indigo-600 hover:underline"
                        >
                          {t.markAllRead}
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                      {notifications.length === 0 ? (
                        <p className="p-6 text-center text-xs text-slate-500">
                          {t.noNotifications}
                        </p>
                      ) : (
                        notifications.map((n) => {
                          const isRead =
                            Array.isArray(n.readBy) &&
                            n.readBy.includes(currentUser.id);
                          return (
                            <div
                              key={n.id}
                              className={`p-3.5 transition ${
                                isRead ? 'bg-white' : 'bg-indigo-50/50'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-xs font-bold text-slate-900">
                                  {n.type === 'broadcast' && '📢 '}
                                  {n.title}
                                </p>
                                {!isRead && (
                                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1" />
                                )}
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                {n.body}
                              </p>
                              <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                                <span>{n.senderName}</span>
                                <span>{formatTimeAgo(n.createdAt)}</span>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          PENDING TEACHER APPROVAL STATUS BANNER
          ==================================================================== */}
      {currentUser.role === 'teacher_pending' && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
          <div className="max-w-6xl mx-auto flex items-start gap-3">
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-amber-900">{t.pendingBannerTitle}</p>
              <p className="text-amber-800 mt-0.5">{t.pendingBannerDesc}</p>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MAIN BODY: DESKTOP SIDEBAR + FLUID CONTENT AREA
          ==================================================================== */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Desktop Left Navigation Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-slate-200 bg-white/70 p-4 sticky top-[57px] h-[calc(100vh-57px)] justify-between">
          <div className="space-y-1.5">
            {/* Active User Mini Card */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 mb-4">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-10 h-10 rounded-full ${
                    currentUser.avatarColor || 'bg-indigo-600'
                  } text-white flex items-center justify-center font-bold text-sm shrink-0`}
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {currentUser.email}
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-md border font-semibold ${roleMeta.classes}`}
                >
                  {roleMeta.label}
                </span>
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                  {currentUser.level}
                </span>
              </div>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition ${
                    active
                      ? 'bg-indigo-700 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-700 to-rose-600 text-white">
            <p className="text-xs font-bold flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> PWA Mobile Ready
            </p>
            <p className="text-[11px] text-indigo-100 mt-1 leading-relaxed">
              Cài ứng dụng lên màn hình chính iPhone / Android để kiểm thử vận hành thực tế.
            </p>
            <button
              onClick={() => setShowInstallModal(true)}
              className="mt-2.5 w-full py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold transition"
            >
              Xem hướng dẫn cài đặt
            </button>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 px-3 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-10">
          {activeTab === 'community' && (
            <CommunityTab
              t={t}
              posts={posts}
              currentUser={currentUser}
              fbUser={fbUser}
              showToast={showToast}
              onOpenMessages={() => setShowMessagesDrawer(true)}
            />
          )}

          {activeTab === 'classes' && (
            <TeamsClassesTab
              t={t}
              classesList={classesList}
              currentUser={currentUser}
              fbUser={fbUser}
              showToast={showToast}
              onRequestJoin={(cls) => setJoiningClass(cls)}
            />
          )}

          {activeTab === 'ai' && (
            <AiTutorTab
              t={t}
              lang={lang}
              currentUser={currentUser}
              showToast={showToast}
              onSaveVocabFromAi={(wordObj) => setPrefillVocabModal(wordObj)}
            />
          )}

          {activeTab === 'vocab' && (
            <VocabularyTab
              t={t}
              vocabList={vocabList}
              currentUser={currentUser}
              fbUser={fbUser}
              showToast={showToast}
              prefillVocab={prefillVocabModal}
              clearPrefillVocab={() => setPrefillVocabModal(null)}
            />
          )}

          {activeTab === 'lessons' && (
            <ProtectedLessonsTab
              t={t}
              lessonsList={lessonsList}
              currentUser={currentUser}
              fbUser={fbUser}
              showToast={showToast}
              onOpenLesson={(lesson) => setViewingLesson(lesson)}
            />
          )}

          {activeTab === 'admin' && currentUser.role === 'admin' && (
            <AdminDashboardTab
              t={t}
              profiles={profiles}
              classesList={classesList}
              lessonsList={lessonsList}
              currentUser={currentUser}
              fbUser={fbUser}
              showToast={showToast}
            />
          )}
        </main>
      </div>

      {/* ====================================================================
          MOBILE STICKY BOTTOM NAVIGATION BAR
          ==================================================================== */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <div
          className={`grid ${
            navItems.length === 6 ? 'grid-cols-6' : 'grid-cols-5'
          } gap-0.5 max-w-xl mx-auto`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition ${
                  active
                    ? 'text-indigo-700 bg-indigo-50/90 font-bold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : ''}`} />
                <span className="text-[10px] mt-0.5 truncate max-w-full leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ====================================================================
          GLOBAL MODALS & DRAWERS
          ==================================================================== */}
      {/* 1. Internal Messaging Slide-Over Drawer */}
      {showMessagesDrawer && (
        <InternalMessagesDrawer
          t={t}
          messages={messages}
          currentUser={currentUser}
          fbUser={fbUser}
          onClose={() => setShowMessagesDrawer(false)}
          showToast={showToast}
        />
      )}

      {/* 2. Teams Classroom Pre-Join Etiquette Modal */}
      {joiningClass && (
        <TeamsEtiquetteModal
          t={t}
          cls={joiningClass}
          onClose={() => setJoiningClass(null)}
        />
      )}

      {/* 3. Protected Lesson Viewer Modal (Anti-Copy + Dynamic Watermark) */}
      {viewingLesson && (
        <ProtectedLessonViewerModal
          t={t}
          lesson={viewingLesson}
          currentUser={currentUser}
          onClose={() => setViewingLesson(null)}
          showToast={showToast}
        />
      )}

      {/* 4. Quick Save Vocabulary Modal (triggered from AI Tutor) */}
      {prefillVocabModal && activeTab !== 'vocab' && (
        <QuickAddVocabModal
          t={t}
          initialData={prefillVocabModal}
          currentUser={currentUser}
          fbUser={fbUser}
          onClose={() => setPrefillVocabModal(null)}
          showToast={showToast}
        />
      )}

      {/* 5. Install on Phone (PWA Guide) Modal */}
      {showInstallModal && (
        <InstallGuideModal
          t={t}
          onClose={() => setShowInstallModal(false)}
          showToast={showToast}
        />
      )}

      {/* 6. Login / Register Custom Account Modal */}
      {showAuthModal && (
        <AuthProfileModal
          t={t}
          profiles={profiles}
          fbUser={fbUser}
          onSelectProfile={(id) => {
            setActiveProfileId(id);
            setShowAuthModal(false);
          }}
          onClose={() => setShowAuthModal(false)}
          showToast={showToast}
        />
      )}

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-md pointer-events-none">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 animate-bounce ${
              toast.type === 'error' || toast.type === 'warning'
                ? 'bg-rose-600 text-white border-rose-500'
                : toast.type === 'success'
                ? 'bg-emerald-700 text-white border-emerald-600'
                : 'bg-slate-900 text-white border-slate-800'
            }`}
          >
            {toast.type === 'warning' || toast.type === 'error' ? (
              <ShieldAlert className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 1: CỘNG ĐỒNG (COMMUNITY FEED)
// ============================================================================
function CommunityTab({ t, posts, currentUser, fbUser, showToast, onOpenMessages }) {
  const [filterCat, setFilterCat] = useState('all');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('experience');
  const [imagePreview, setImagePreview] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [openCommentsId, setOpenCommentsId] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const fileInputRef = useRef(null);

  const categories = [
    { id: 'all', label: t.catAll },
    { id: 'announcement', label: t.catAnnouncement },
    { id: 'experience', label: t.catExperience },
    { id: 'jlpt_qa', label: t.catJlptQa }
  ];

  const filteredPosts = useMemo(() => {
    if (filterCat === 'all') return posts;
    return posts.filter((p) => p.category === filterCat);
  }, [posts, filterCat]);

  const handleImagePick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToBase64(file);
      setImagePreview(compressed);
    } catch {
      showToast('Không thể đọc ảnh, vui lòng chọn ảnh khác.', 'error');
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!content.trim() || !fbUser) return;
    setIsPosting(true);
    try {
      await addDoc(getPublicCol('posts'), {
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.role,
        category,
        content: content.trim(),
        imageUrl: imagePreview || '',
        likes: [],
        comments: [],
        createdAt: Date.now()
      });
      setContent('');
      setImagePreview('');
      showToast('Đã đăng bài viết lên bảng tin cộng đồng!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Có lỗi khi đăng bài, vui lòng thử lại.', 'error');
    } finally {
      setIsPosting(false);
    }
  };

  const handleToggleLike = async (post) => {
    if (!fbUser) return;
    const likes = Array.isArray(post.likes) ? post.likes : [];
    const hasLiked = likes.includes(currentUser.id);
    const updated = hasLiked
      ? likes.filter((id) => id !== currentUser.id)
      : [...likes, currentUser.id];
    try {
      await updateDoc(getPublicDoc('posts', post.id), { likes: updated });
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (post) => {
    const text = (commentInputs[post.id] || '').trim();
    if (!text || !fbUser) return;
    const newComment = {
      id: `c_${Date.now()}`,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      text,
      createdAt: Date.now()
    };
    try {
      await updateDoc(getPublicDoc('posts', post.id), {
        comments: [...(post.comments || []), newComment]
      });
      setCommentInputs((prev) => ({ ...prev, [post.id]: '' }));
    } catch (err) {
      console.error(err);
      showToast('Không thể gửi bình luận.', 'error');
    }
  };

  const getCategoryTag = (cat) => {
    switch (cat) {
      case 'announcement':
        return { label: t.catAnnouncement, cls: 'bg-rose-50 text-rose-700 border-rose-200' };
      case 'jlpt_qa':
        return { label: t.catJlptQa, cls: 'bg-amber-50 text-amber-700 border-amber-200' };
      default:
        return { label: t.catExperience, cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 rounded-2xl p-4 sm:p-5 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
            🌸 Cộng đồng Nhật Ngữ Nhất Tâm
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100 mt-0.5">
            Kết nối học viên & giáo viên thiện nguyện — Chia sẻ miễn phí, cùng nhau tiến bộ
          </p>
        </div>
        <button
          onClick={onOpenMessages}
          className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs text-xs font-bold flex items-center gap-2 transition shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          {t.messages}
        </button>
      </div>

      {/* Post Composer Card */}
      <form
        onSubmit={handleCreatePost}
        className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3"
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-9 h-9 rounded-full ${
              currentUser.avatarColor || 'bg-indigo-600'
            } text-white flex items-center justify-center font-bold text-sm shrink-0`}
          >
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t.postPlaceholder}
            rows={3}
            className="w-full resize-none bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
          />
        </div>

        {imagePreview && (
          <div className="relative inline-block ml-12">
            <img
              src={imagePreview}
              alt="Preview"
              className="max-h-48 rounded-xl border border-slate-200 object-cover"
            />
            <button
              type="button"
              onClick={() => setImagePreview('')}
              className="absolute -top-2 -right-2 p-1 rounded-full bg-slate-900 text-white shadow"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-xs font-semibold bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="experience">{t.catExperience}</option>
              <option value="jlpt_qa">{t.catJlptQa}</option>
              {(currentUser.role === 'admin' ||
                currentUser.role === 'teacher_approved') && (
                <option value="announcement">{t.catAnnouncement}</option>
              )}
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
            >
              <ImageIcon className="w-4 h-4 text-indigo-600" />
              {t.addPhoto}
            </button>
          </div>

          <button
            type="submit"
            disabled={!content.trim() || isPosting}
            className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Send className="w-3.5 h-3.5" />
            {isPosting ? '...' : t.postButton}
          </button>
        </div>
      </form>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCat(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border ${
              filterCat === cat.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Feed Cards */}
      <div className="space-y-4">
        {filteredPosts.map((post) => {
          const catTag = getCategoryTag(post.category);
          const authorMeta = getRoleBadgeMeta(post.authorRole, t);
          const likes = Array.isArray(post.likes) ? post.likes : [];
          const comments = Array.isArray(post.comments) ? post.comments : [];
          const isLiked = likes.includes(currentUser.id);
          const isCommentsOpen = openCommentsId === post.id;

          return (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {(post.authorName || 'N').charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-sm font-bold text-slate-900 truncate">
                          {post.authorName}
                        </h3>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-md border font-semibold ${authorMeta.classes}`}
                        >
                          {authorMeta.short}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {formatTimeAgo(post.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold shrink-0 ${catTag.cls}`}
                  >
                    {catTag.label}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {post.content}
                </p>

                {post.imageUrl && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-slate-100 bg-slate-50">
                    <img
                      src={post.imageUrl}
                      alt="Post attachment"
                      className="w-full max-h-80 object-contain"
                    />
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-4">
                  <button
                    onClick={() => handleToggleLike(post)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition ${
                      isLiked
                        ? 'text-rose-600 bg-rose-50'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isLiked ? 'fill-rose-600' : ''}`}
                    />
                    <span>
                      {t.like} ({likes.length})
                    </span>
                  </button>

                  <button
                    onClick={() =>
                      setOpenCommentsId(isCommentsOpen ? null : post.id)
                    }
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 px-2.5 py-1.5 rounded-lg transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {t.comment} ({comments.length})
                    </span>
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              {(isCommentsOpen || comments.length > 0) && (
                <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 space-y-2.5">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white rounded-xl p-2.5 border border-slate-200/70 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-800">
                          {c.authorName}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {formatTimeAgo(c.createdAt)}
                        </span>
                      </div>
                      <p className="text-slate-700 mt-1 leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  ))}

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ''}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({
                          ...prev,
                          [post.id]: e.target.value
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddComment(post);
                      }}
                      placeholder={t.writeComment}
                      className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    <button
                      onClick={() => handleAddComment(post)}
                      className="p-2 rounded-xl bg-indigo-700 text-white hover:bg-indigo-800 transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// TAB 2: LỚP HỌC MICROSOFT TEAMS (TEAMS CLASSES & ASSIGNMENTS)
// ============================================================================
function TeamsClassesTab({
  t,
  classesList,
  currentUser,
  fbUser,
  showToast,
  onRequestJoin
}) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create class form state
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('N3');
  const [schedule, setSchedule] = useState('Thứ 2 - 4 - 6 • 20:00 (VN)');
  const [teamsUrl, setTeamsUrl] = useState('https://teams.microsoft.com/');
  const [description, setDescription] = useState('');
  const [assignmentTitle, setAssignmentTitle] = useState('');

  const canManageClasses =
    currentUser.role === 'admin' || currentUser.role === 'teacher_approved';

  const filteredClasses = useMemo(() => {
    if (levelFilter === 'ALL') return classesList;
    return classesList.filter((c) => c.level === levelFilter);
  }, [classesList, levelFilter]);

  const handleCreateClass = async (e) => {
    e.preventDefault();
    if (!title.trim() || !fbUser) return;
    try {
      await addDoc(getPublicCol('classes'), {
        title: title.trim(),
        level,
        schedule: schedule.trim(),
        teacherName: currentUser.name,
        teamsUrl: teamsUrl.trim() || 'https://teams.microsoft.com/',
        status: 'open',
        description: description.trim(),
        assignments: assignmentTitle.trim()
          ? [
              {
                id: `as_${Date.now()}`,
                title: assignmentTitle.trim(),
                dueDate: 'Cuối tuần • 22:00',
                url: 'https://forms.office.com/',
                status: 'open'
              }
            ]
          : [],
        createdAt: Date.now()
      });
      setShowCreateModal(false);
      setTitle('');
      setDescription('');
      setAssignmentTitle('');
      showToast('Đã tạo lớp Microsoft Teams mới!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Lỗi khi tạo lớp học.', 'error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Video className="w-6 h-6 text-indigo-600" />
            {t.classesTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t.classesSubtitle}
          </p>
        </div>

        {canManageClasses && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            {t.createClass}
          </button>
        )}
      </div>

      {/* Level Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['ALL', 'N5', 'N4', 'N3', 'N2'].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevelFilter(lvl)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
              levelFilter === lvl
                ? 'bg-indigo-700 text-white border-indigo-700'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {lvl === 'ALL' ? t.catAll : `JLPT ${lvl}`}
          </button>
        ))}
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredClasses.map((cls) => (
          <div
            key={cls.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between gap-4 hover:border-indigo-300 transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-extrabold text-xs border border-indigo-100">
                  JLPT {cls.level}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
                    cls.status === 'live'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cls.status === 'live' && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  )}
                  {cls.status === 'live' ? 'Đang mở phòng' : 'Sắp diễn ra'}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {cls.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {cls.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="font-semibold text-slate-800">
                    {cls.schedule}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Phụ trách: {cls.teacherName}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => onRequestJoin(cls)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition"
              >
                <Video className="w-4 h-4" />
                {t.joinTeams}
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </button>

              {/* Assignments inside Class */}
              {Array.isArray(cls.assignments) && cls.assignments.length > 0 && (
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-rose-600" />
                    {t.assignmentsTitle}
                  </p>
                  {cls.assignments.map((as) => (
                    <div
                      key={as.id}
                      className="flex items-center justify-between gap-2 bg-white p-2.5 rounded-lg border border-slate-200/70"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">
                          {as.title}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          Hạn nộp: {as.dueDate}
                        </p>
                      </div>
                      <a
                        href={as.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold shrink-0 transition"
                      >
                        Làm bài
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Create Class Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {t.createClass}
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateClass} className="space-y-3 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tên lớp học
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Lớp N3B — Luyện Nghe & Kanji"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Cấp độ JLPT
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="N5">N5</option>
                    <option value="N4">N4</option>
                    <option value="N3">N3</option>
                    <option value="N2">N2</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Lịch học cố định
                  </label>
                  <input
                    required
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Link phòng Microsoft Teams
                </label>
                <input
                  required
                  value={teamsUrl}
                  onChange={(e) => setTeamsUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mô tả ngắn
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Nội dung giáo trình, mục tiêu khóa học..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bài kiểm tra đính kèm (tùy chọn)
                </label>
                <input
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  placeholder="VD: N3B - Kiểm tra giữa khóa"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 3: GIA SƯ AI 24/7 (GEMINI API)
// ============================================================================
function AiTutorTab({ t, lang, currentUser, showToast, onSaveVocabFromAi }) {
  const [mode, setMode] = useState('kaiwa');
  const [targetLevel, setTargetLevel] = useState(currentUser.level || 'N3');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      id: 'welcome_ai',
      sender: 'ai',
      text: 'こんにちは！Mình là Gia sư AI 24/7 của Thiện Nguyện Nhật Ngữ Nhất Tâm 🌸\nBạn hãy chọn chế độ luyện tập bên trên hoặc bấm vào một câu gợi ý để bắt đầu ngay nhé!'
    }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  const modes = [
    { id: 'kaiwa', label: t.aiModeKaiwa, emoji: '🗣️' },
    { id: 'grammar', label: t.aiModeGrammar, emoji: '📘' },
    { id: 'jlpt', label: t.aiModeJlpt, emoji: '📝' },
    { id: 'fix', label: t.aiModeFix, emoji: '✍️' }
  ];

  const quickPrompts = {
    kaiwa: [
      'はじめまして！ベトナムから来ました。日本語を勉強しています。',
      'Đóng vai nhân viên siêu thị ở Nhật luyện hội thoại thanh toán với mình nhé!'
    ],
    grammar: [
      'Giải thích giúp mình cách phân biệt 〜おかげで và 〜せいで',
      'Cách dùng mẫu câu 〜わけではない trong đề thi JLPT'
    ],
    jlpt: [
      `Tạo cho mình 2 câu trắc nghiệm ngữ pháp JLPT ${targetLevel}`,
      `Tạo 2 câu hỏi đọc Kanji hay ra trong đề ${targetLevel}`
    ],
    fix: [
      'Sửa giúp mình câu: 昨日、友達と美味しいのラーメンを食べに行きました。',
      'Kiểm tra câu xin nghỉ phép: 明日、頭が痛いから会社を休みます。'
    ]
  };

  const handleSend = async (customText) => {
    const prompt = (customText || input).trim();
    if (!prompt || isLoading) return;

    const userMsg = { id: `u_${Date.now()}`, sender: 'user', text: prompt };
    setChatHistory((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await callGeminiTutor({
        prompt,
        mode,
        level: targetLevel,
        history: chatHistory,
        lang
      });
      setChatHistory((prev) => [
        ...prev,
        { id: `a_${Date.now()}`, sender: 'ai', text: reply }
      ]);
    } catch {
      showToast('Gia sư AI đang bận, bạn thử gửi lại sau vài giây nhé.', 'error');
      setChatHistory((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'ai',
          text: 'Xin lỗi, kết nối tới Gia sư AI bị gián đoạn. Bạn hãy bấm gửi lại nhé!'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-170px)] lg:h-[calc(100vh-110px)] bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Top Tutor Header & Mode Chips */}
      <div className="p-3.5 sm:p-4 bg-gradient-to-r from-indigo-50 via-white to-rose-50 border-b border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-rose-500 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
                {t.aiTitle}
              </h2>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {t.aiSubtitle}
              </p>
            </div>
          </div>

          <select
            value={targetLevel}
            onChange={(e) => setTargetLevel(e.target.value)}
            className="text-xs font-extrabold bg-white border border-indigo-200 text-indigo-700 rounded-xl px-2.5 py-1.5"
          >
            <option value="N5">JLPT N5</option>
            <option value="N4">JLPT N4</option>
            <option value="N3">JLPT N3</option>
            <option value="N2">JLPT N2</option>
          </select>
        </div>

        {/* Mode Selector Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition border ${
                mode === m.id
                  ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/60">
        {chatHistory.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-indigo-700 text-white rounded-br-sm'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>

            {msg.sender === 'ai' && msg.id !== 'welcome_ai' && (
              <button
                onClick={() =>
                  onSaveVocabFromAi({
                    kanji: '',
                    kana: '',
                    meaning: '',
                    exampleJp: msg.text.slice(0, 120),
                    level: targetLevel
                  })
                }
                className="mt-1.5 ml-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                {t.saveToVocab}
              </button>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-xl px-3.5 py-2.5 w-fit">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Gia sư AI đang soạn câu trả lời...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts + Input Bar */}
      <div className="p-3 bg-white border-t border-slate-200 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(quickPrompts[mode] || []).map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              disabled={isLoading}
              className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 whitespace-nowrap transition border border-slate-200/70"
            >
              ✨ {qp}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.aiPlaceholder}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2.5 px-4 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// TAB 4: KHO TỪ VỰNG (VOCABULARY & FLASHCARDS)
// ============================================================================
function VocabularyTab({
  t,
  vocabList,
  currentUser,
  fbUser,
  showToast,
  prefillVocab,
  clearPrefillVocab
}) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'flashcard'
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add vocab form
  const [kanji, setKanji] = useState('');
  const [kana, setKana] = useState('');
  const [meaning, setMeaning] = useState('');
  const [exampleJp, setExampleJp] = useState('');
  const [exampleVi, setExampleVi] = useState('');
  const [level, setLevel] = useState(currentUser.level || 'N3');

  useEffect(() => {
    if (prefillVocab) {
      setKanji(prefillVocab.kanji || '');
      setKana(prefillVocab.kana || '');
      setMeaning(prefillVocab.meaning || '');
      setExampleJp(prefillVocab.exampleJp || '');
      setLevel(prefillVocab.level || 'N3');
      setShowAddModal(true);
      clearPrefillVocab();
    }
  }, [prefillVocab, clearPrefillVocab]);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vocabList.filter((v) => {
      const matchLvl = levelFilter === 'ALL' || v.level === levelFilter;
      const matchSearch =
        !q ||
        (v.kanji || '').toLowerCase().includes(q) ||
        (v.kana || '').toLowerCase().includes(q) ||
        (v.meaning || '').toLowerCase().includes(q);
      return matchLvl && matchSearch;
    });
  }, [vocabList, levelFilter, search]);

  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
  }, [levelFilter, search]);

  const handleAddVocab = async (e) => {
    e.preventDefault();
    if (!kana.trim() || !meaning.trim() || !fbUser) return;
    try {
      await addDoc(getPublicCol('vocab'), {
        kanji: kanji.trim() || kana.trim(),
        kana: kana.trim(),
        meaning: meaning.trim(),
        exampleJp: exampleJp.trim(),
        exampleVi: exampleVi.trim(),
        level,
        addedBy: currentUser.name,
        createdAt: Date.now()
      });
      setShowAddModal(false);
      setKanji('');
      setKana('');
      setMeaning('');
      setExampleJp('');
      setExampleVi('');
      showToast('Đã lưu từ vựng mới vào kho chung!', 'success');
    } catch {
      showToast('Không thể lưu từ vựng.', 'error');
    }
  };

  const currentCard = filteredVocab[cardIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookMarked className="w-6 h-6 text-indigo-600" />
            {t.vocabTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t.vocabSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-slate-200/70 p-1 rounded-xl flex items-center">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'list'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              {t.listView}
            </button>
            <button
              onClick={() => {
                setViewMode('flashcard');
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                viewMode === 'flashcard'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600'
              }`}
            >
              {t.flashcardView}
            </button>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">{t.addVocab}</span>
          </button>
        </div>
      </div>

      {/* Search & Level Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchVocab}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {['ALL', 'N5', 'N4', 'N3', 'N2'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                levelFilter === lvl
                  ? 'bg-indigo-700 text-white border-indigo-700'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {lvl === 'ALL' ? t.catAll : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredVocab.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:border-indigo-300 transition space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xl font-extrabold text-slate-900">
                    {v.kanji}
                  </span>
                  <span className="ml-2 text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {v.kana}
                  </span>
                </div>
                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                  {v.level}
                </span>
              </div>
              <p className="text-sm font-semibold text-rose-700">{v.meaning}</p>
              {v.exampleJp && (
                <div className="bg-slate-50 rounded-xl p-2.5 text-xs border border-slate-100 space-y-0.5">
                  <p className="text-slate-800 font-medium">{v.exampleJp}</p>
                  {v.exampleVi && (
                    <p className="text-slate-500">{v.exampleVi}</p>
                  )}
                </div>
              )}
              <p className="text-[10px] text-slate-400">
                Đóng góp bởi: {v.addedBy}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* FLASHCARD VIEW */}
      {viewMode === 'flashcard' && (
        <div className="max-w-lg mx-auto space-y-4">
          {!currentCard ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              Không có từ vựng nào khớp bộ lọc.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  Thẻ {cardIndex + 1} / {filteredVocab.length}
                </span>
                <span className="text-emerald-600">
                  Đã thuộc: {masteredIds.length} từ
                </span>
              </div>

              {/* Interactive Card */}
              <div
                onClick={() => setIsFlipped((f) => !f)}
                className="cursor-pointer min-h-[260px] bg-white rounded-3xl border-2 border-indigo-100 shadow-md p-6 flex flex-col items-center justify-center text-center transition-all hover:border-indigo-300 relative select-none"
              >
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-extrabold">
                  {currentCard.level}
                </span>
                <span className="absolute top-4 right-4 text-slate-400 flex items-center gap-1 text-[11px] font-semibold">
                  <RotateCw className="w-3.5 h-3.5" /> Lật thẻ
                </span>

                {!isFlipped ? (
                  <div className="space-y-3 py-6">
                    <p className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-wide">
                      {currentCard.kanji}
                    </p>
                    <p className="text-lg font-semibold text-indigo-600">
                      {currentCard.kana}
                    </p>
                    <p className="text-xs text-slate-400 pt-4">{t.tapToFlip}</p>
                  </div>
                ) : (
                  <div className="space-y-3 py-4 w-full">
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-500">
                      {currentCard.kanji} ({currentCard.kana})
                    </p>
                    <p className="text-xl font-extrabold text-slate-900">
                      {currentCard.meaning}
                    </p>
                    {currentCard.exampleJp && (
                      <div className="bg-slate-50 rounded-2xl p-3.5 text-xs text-left border border-slate-200/70 space-y-1 mt-3">
                        <p className="font-semibold text-slate-800">
                          {currentCard.exampleJp}
                        </p>
                        {currentCard.exampleVi && (
                          <p className="text-slate-500">
                            {currentCard.exampleVi}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Flashcard Controls */}
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setCardIndex((i) =>
                      i === 0 ? filteredVocab.length - 1 : i - 1
                    );
                    setIsFlipped(false);
                  }}
                  className="p-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    if (!masteredIds.includes(currentCard.id)) {
                      setMasteredIds((prev) => [...prev, currentCard.id]);
                      showToast('Tuyệt vời! Đã đánh dấu thuộc từ này.', 'success');
                    }
                    setCardIndex((i) => (i + 1) % filteredVocab.length);
                    setIsFlipped(false);
                  }}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Đã thuộc từ này
                </button>

                <button
                  onClick={() => {
                    const rand = Math.floor(Math.random() * filteredVocab.length);
                    setCardIndex(rand);
                    setIsFlipped(false);
                  }}
                  className="p-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                  title="Trộn ngẫu nhiên"
                >
                  <Shuffle className="w-5 h-5" />
                </button>

                <button
                  onClick={() => {
                    setCardIndex((i) => (i + 1) % filteredVocab.length);
                    setIsFlipped(false);
                  }}
                  className="p-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Add Vocabulary Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">{t.addVocab}</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddVocab} className="space-y-3 mt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kanji (Hán tự)
                  </label>
                  <input
                    value={kanji}
                    onChange={(e) => setKanji(e.target.value)}
                    placeholder="VD: 努力"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kana / Cách đọc *
                  </label>
                  <input
                    required
                    value={kana}
                    onChange={(e) => setKana(e.target.value)}
                    placeholder="VD: どりょく"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nghĩa tiếng Việt *
                  </label>
                  <input
                    required
                    value={meaning}
                    onChange={(e) => setMeaning(e.target.value)}
                    placeholder="VD: Nỗ lực, cố gắng"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Cấp độ
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="N5">N5</option>
                    <option value="N4">N4</option>
                    <option value="N3">N3</option>
                    <option value="N2">N2</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Câu ví dụ (Tiếng Nhật)
                </label>
                <input
                  value={exampleJp}
                  onChange={(e) => setExampleJp(e.target.value)}
                  placeholder="毎日努力すれば、必ず合格できます。"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Dịch nghĩa ví dụ
                </label>
                <input
                  value={exampleVi}
                  onChange={(e) => setExampleVi(e.target.value)}
                  placeholder="Nếu nỗ lực mỗi ngày, chắc chắn sẽ đỗ."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 5: KHO GIÁO ÁN BẢN QUYỀN (PROTECTED LESSONS)
// ============================================================================
function ProtectedLessonsTab({
  t,
  lessonsList,
  currentUser,
  fbUser,
  showToast,
  onOpenLesson
}) {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('N3');
  const [moduleName, setModuleName] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');

  const isPendingTeacher = currentUser.role === 'teacher_pending';
  const isStudent = currentUser.role === 'student';
  const canUpload =
    currentUser.role === 'admin' || currentUser.role === 'teacher_approved';

  const handleUploadLesson = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !fbUser) return;
    try {
      await addDoc(getPublicCol('lessons'), {
        title: title.trim(),
        level,
        module: moduleName.trim() || `Giáo án ${level}`,
        authorName: currentUser.name,
        copyrightCode: `NT-${level}-${new Date().getFullYear()}-${Math.floor(
          100 + Math.random() * 900
        )}`,
        summary: summary.trim(),
        content: content.trim(),
        updatedAt: Date.now()
      });
      setShowUploadModal(false);
      setTitle('');
      setModuleName('');
      setSummary('');
      setContent('');
      showToast('Đã thêm giáo án bản quyền mới!', 'success');
    } catch {
      showToast('Lỗi khi lưu giáo án.', 'error');
    }
  };

  // Strict lock screen for Pending Teachers
  if (isPendingTeacher) {
    return (
      <div className="max-w-xl mx-auto mt-6 bg-white rounded-3xl border border-amber-200 p-8 text-center shadow-sm space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-extrabold text-slate-900">
          {t.lessonLockedTitle}
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          {t.lessonLockedPending}
        </p>
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 font-medium">
          💡 Mẹo kiểm thử QA: Bạn có thể chuyển sang vai trò <strong>Admin</strong> ở thanh trên cùng → vào tab <strong>Quản trị</strong> → bấm <strong>Duyệt Giáo viên</strong> cho tài khoản này, sau đó quay lại đây để thấy quyền được mở khóa theo thời gian thực!
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            {t.lessonsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t.lessonsSubtitle}
          </p>
        </div>

        {canUpload && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="self-start sm:self-center px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            {t.uploadLesson}
          </button>
        )}
      </div>

      {/* Student Level Access Notice */}
      {isStudent && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3.5 flex items-center gap-3 text-xs sm:text-sm text-indigo-900">
          <Shield className="w-5 h-5 text-indigo-600 shrink-0" />
          <span>
            {t.lessonStudentNotice}:{' '}
            <strong className="px-2 py-0.5 rounded bg-indigo-700 text-white ml-1">
              Lớp {currentUser.level}
            </strong>
          </span>
        </div>
      )}

      {/* Lessons List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lessonsList.map((lesson) => {
          const isAuthorized = !isStudent || lesson.level === currentUser.level;
          return (
            <div
              key={lesson.id}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between gap-4 transition ${
                isAuthorized
                  ? 'border-slate-200 shadow-xs hover:border-indigo-300'
                  : 'border-slate-200/60 bg-slate-50/70 opacity-75'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-extrabold border border-indigo-100">
                    JLPT {lesson.level}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {lesson.copyrightCode}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {lesson.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lesson.summary}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>{lesson.module}</span>
                  <span>Biên soạn: {lesson.authorName}</span>
                </div>
              </div>

              {isAuthorized ? (
                <button
                  onClick={() => onOpenLesson(lesson)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  <Eye className="w-4 h-4" />
                  {t.openLesson}
                </button>
              ) : (
                <div className="w-full py-2.5 px-4 rounded-xl bg-slate-200/80 text-slate-600 text-xs font-semibold flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" />
                  Dành riêng cho học viên lớp {lesson.level}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Upload Lesson Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {t.uploadLesson}
              </h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleUploadLesson} className="space-y-3 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tiêu đề giáo án *
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Giáo án N3 — Bài 15: Kính ngữ thực hành"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Cấp độ phân quyền
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="N5">N5</option>
                    <option value="N4">N4</option>
                    <option value="N3">N3</option>
                    <option value="N2">N2</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Học phần / Tuần
                  </label>
                  <input
                    value={moduleName}
                    onChange={(e) => setModuleName(e.target.value)}
                    placeholder="VD: Tuần 7 • Ngữ pháp"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tóm tắt ngắn
                </label>
                <input
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Mục tiêu và nội dung chính của buổi học..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nội dung giáo án (sẽ tự động gắn Watermark bản quyền) *
                </label>
                <textarea
                  required
                  rows={6}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Nhập chi tiết giáo án, ví dụ, lưu ý giảng dạy..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TAB 6: QUẢN TRỊ & PHÂN QUYỀN (ADMIN DASHBOARD)
// ============================================================================
function AdminDashboardTab({
  t,
  profiles,
  classesList,
  lessonsList,
  currentUser,
  fbUser,
  showToast
}) {
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [isSending, setIsSending] = useState(false);

  const pendingCount = profiles.filter((p) => p.role === 'teacher_pending').length;

  const handleUpdateProfile = async (profileId, updates, msg) => {
    if (!fbUser) return;
    try {
      await updateDoc(getPublicDoc('profiles', profileId), updates);
      showToast(msg || 'Đã cập nhật quyền thành viên!', 'success');
    } catch {
      showToast('Không thể cập nhật quyền.', 'error');
    }
  };

  const handleBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastBody.trim() || !fbUser) return;
    setIsSending(true);
    try {
      await addDoc(getPublicCol('notifications'), {
        title: broadcastTitle.trim(),
        body: broadcastBody.trim(),
        type: 'broadcast',
        senderName: currentUser.name,
        createdAt: Date.now(),
        readBy: []
      });
      setBroadcastTitle('');
      setBroadcastBody('');
      showToast('Đã phát thông báo thời gian thực tới tất cả thành viên!', 'success');
    } catch {
      showToast('Lỗi khi gửi thông báo.', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const handleResetQaPersonas = async () => {
    if (!fbUser) return;
    try {
      await Promise.all(
        SEED_PROFILES.map((p) => setDoc(getPublicDoc('profiles', p.id), p))
      );
      showToast('Đã khôi phục 4 tài khoản mẫu QA về trạng thái ban đầu!', 'success');
    } catch {
      showToast('Không thể khôi phục.', 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-600" />
            {t.adminTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t.adminSubtitle}
          </p>
        </div>
        <button
          onClick={handleResetQaPersonas}
          className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          {t.resetQaData}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Thành viên</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">
            {profiles.length}
          </p>
        </div>
        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4">
          <p className="text-xs text-amber-800 font-semibold">GV chờ duyệt</p>
          <p className="text-2xl font-extrabold text-amber-700 mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Lớp Teams</p>
          <p className="text-2xl font-extrabold text-indigo-700 mt-1">
            {classesList.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4">
          <p className="text-xs text-slate-500 font-semibold">Giáo án bản quyền</p>
          <p className="text-2xl font-extrabold text-rose-600 mt-1">
            {lessonsList.length}
          </p>
        </div>
      </div>

      {/* Real-time Broadcast Box */}
      <form
        onSubmit={handleBroadcast}
        className="bg-white rounded-2xl border border-indigo-200 shadow-xs p-4 sm:p-5 space-y-3"
      >
        <h3 className="text-sm font-extrabold text-indigo-900 flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-rose-600" />
          {t.broadcastTitle}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            required
            value={broadcastTitle}
            onChange={(e) => setBroadcastTitle(e.target.value)}
            placeholder="Tiêu đề thông báo (VD: Đổi giờ học lớp N3A)"
            className="sm:col-span-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            required
            value={broadcastBody}
            onChange={(e) => setBroadcastBody(e.target.value)}
            placeholder="Nội dung chi tiết gửi tới chuông thông báo toàn bộ thành viên..."
            className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSending}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Bell className="w-3.5 h-3.5" />
            {t.broadcastSend}
          </button>
        </div>
      </form>

      {/* Member Management & Teacher Approval List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-sm font-extrabold text-slate-800">
            {t.memberManagement}
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {profiles.map((p) => {
            const meta = getRoleBadgeMeta(p.role, t);
            return (
              <div
                key={p.id}
                className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full ${
                      p.avatarColor || 'bg-indigo-600'
                    } text-white flex items-center justify-center font-bold text-sm shrink-0`}
                  >
                    {p.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{p.email}</p>
                    <span
                      className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded-md border font-semibold ${meta.classes}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                </div>

                {/* Role & Level Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* One-click Approve / Revoke for Teachers */}
                  {p.role === 'teacher_pending' && (
                    <button
                      onClick={() =>
                        handleUpdateProfile(
                          p.id,
                          { role: 'teacher_approved' },
                          `Đã duyệt ${p.name} trở thành Giáo viên chính thức!`
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      {t.approveTeacher}
                    </button>
                  )}

                  {p.role === 'teacher_approved' && (
                    <button
                      onClick={() =>
                        handleUpdateProfile(
                          p.id,
                          { role: 'teacher_pending' },
                          `Đã chuyển ${p.name} về trạng thái Chờ duyệt.`
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      {t.revokeTeacher}
                    </button>
                  )}

                  {/* Change Role Dropdown */}
                  <select
                    value={p.role}
                    onChange={(e) =>
                      handleUpdateProfile(p.id, { role: e.target.value })
                    }
                    className="text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-700"
                  >
                    <option value="admin">Admin</option>
                    <option value="teacher_approved">GV Đã duyệt</option>
                    <option value="teacher_pending">GV Chờ duyệt</option>
                    <option value="student">Học viên</option>
                  </select>

                  {/* Assign Level Dropdown */}
                  <select
                    value={p.level}
                    onChange={(e) =>
                      handleUpdateProfile(
                        p.id,
                        { level: e.target.value },
                        `Đã cập nhật lớp ${e.target.value} cho ${p.name}`
                      )
                    }
                    className="text-xs font-extrabold bg-indigo-50 border border-indigo-200 rounded-xl px-2.5 py-1.5 text-indigo-700"
                  >
                    <option value="N5">Lớp N5</option>
                    <option value="N4">Lớp N4</option>
                    <option value="N3">Lớp N3</option>
                    <option value="N2">Lớp N2</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL 1: PROTECTED LESSON VIEWER (ANTI-COPY + DYNAMIC WATERMARK)
// ============================================================================
function ProtectedLessonViewerModal({
  t,
  lesson,
  currentUser,
  onClose,
  showToast
}) {
  const roleMeta = getRoleBadgeMeta(currentUser.role, t);
  const timestampStr = useMemo(() => {
    const d = new Date();
    return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} ${d.getHours()}:${String(
      d.getMinutes()
    ).padStart(2, '0')}`;
  }, []);

  // Block copy/print/save/screenshot keyboard shortcuts while viewer is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = (e.key || '').toLowerCase();
      if (
        ((e.ctrlKey || e.metaKey) && ['c', 'p', 's', 'u', 'a'].includes(key)) ||
        key === 'printscreen'
      ) {
        e.preventDefault();
        showToast(t.copyrightWarning, 'warning');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showToast, t.copyrightWarning]);

  const watermarkText = `${currentUser.name} • ${currentUser.email} • ${roleMeta.short} • ${timestampStr} • NHẬT NGỮ NHẤT TÂM`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 select-none"
      onContextMenu={(e) => {
        e.preventDefault();
        showToast(t.copyrightWarning, 'warning');
      }}
      onCopy={(e) => {
        e.preventDefault();
        showToast(t.copyrightWarning, 'warning');
      }}
      onCut={(e) => e.preventDefault()}
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200 relative">
        {/* Top Protected Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-3 z-20">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-rose-600 text-[10px] font-bold uppercase tracking-wider">
                BẢN QUYỀN • CHỐNG SAO CHÉP
              </span>
              <span className="text-xs font-mono text-slate-400">
                {lesson.copyrightCode}
              </span>
            </div>
            <h3 className="font-bold text-sm sm:text-base truncate mt-1">
              {lesson.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Content + Diagonal Repeating Watermark Overlay */}
        <div className="relative flex-1 overflow-y-auto p-5 sm:p-8 bg-white">
          {/* Repeating Dynamic Watermark Layer */}
          <div
            className="pointer-events-none fixed sm:absolute inset-0 z-10 overflow-hidden opacity-[0.11] flex flex-col justify-around gap-10 py-6"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <div
                key={row}
                className="whitespace-nowrap text-xs sm:text-sm font-extrabold tracking-widest text-rose-800 -rotate-18 text-center"
              >
                {watermarkText} &nbsp;&nbsp;&nbsp;&nbsp; {watermarkText}
              </div>
            ))}
          </div>

          <div className="relative z-0 space-y-4">
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{t.copyrightWarning}</span>
            </div>

            <div className="text-xs text-slate-500 flex flex-wrap gap-4 border-b border-slate-100 pb-3">
              <span>
                <strong>Học phần:</strong> {lesson.module}
              </span>
              <span>
                <strong>Cấp độ:</strong> JLPT {lesson.level}
              </span>
              <span>
                <strong>Biên soạn:</strong> {lesson.authorName}
              </span>
            </div>

            <div className="text-sm sm:text-base text-slate-800 whitespace-pre-line leading-relaxed font-medium">
              {lesson.content}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 z-20">
          <span className="truncate">
            Đang xem dưới tên: <strong>{currentUser.name}</strong> ({currentUser.email})
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 text-white font-bold shrink-0"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL 2: TEAMS PRE-JOIN ETIQUETTE CHECKLIST
// ============================================================================
function TeamsEtiquetteModal({ t, cls, onClose }) {
  const [checked1, setChecked1] = useState(true);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(true);

  const allChecked = checked1 && checked2 && checked3;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
              JLPT {cls.level} • MICROSOFT TEAMS
            </span>
            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mt-0.5">
              {t.etiquetteTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {[
            { val: checked1, set: setChecked1, text: t.etiquetteCheck1 },
            { val: checked2, set: setChecked2, text: t.etiquetteCheck2 },
            { val: checked3, set: setChecked3, text: t.etiquetteCheck3 }
          ].map((item, idx) => (
            <label
              key={idx}
              className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 cursor-pointer hover:bg-indigo-50/40 transition"
            >
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.set(e.target.checked)}
                className="mt-1 w-4 h-4 accent-indigo-700 rounded shrink-0"
              />
              <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                {item.text}
              </span>
            </label>
          ))}
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <a
            href={allChecked ? cls.teamsUrl : undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!allChecked) {
                e.preventDefault();
                return;
              }
              onClose();
            }}
            className={`w-full py-3 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2 transition ${
              allChecked
                ? 'bg-indigo-700 hover:bg-indigo-800 text-white shadow-sm'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Video className="w-4 h-4" />
            {t.proceedTeams}
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={onClose}
            className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
          >
            {t.cancel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// DRAWER 3: INTERNAL REAL-TIME MESSAGING
// ============================================================================
function InternalMessagesDrawer({
  t,
  messages,
  currentUser,
  fbUser,
  onClose,
  showToast
}) {
  const [channel, setChannel] = useState('general');
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const channelMessages = useMemo(
    () => messages.filter((m) => (m.channel || 'general') === channel),
    [messages, channel]
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [channelMessages.length, channel]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !fbUser) return;
    try {
      await addDoc(getPublicCol('messages'), {
        channel,
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderRole: currentUser.role,
        text: text.trim(),
        createdAt: Date.now()
      });
      setText('');
    } catch {
      showToast('Không thể gửi tin nhắn.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-indigo-600" />
              {t.messages}
            </h3>
            <p className="text-[11px] text-slate-500">
              Đồng bộ thời gian thực giữa học viên & giáo viên
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-200/70 text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Channel Switcher */}
        <div className="px-3 py-2 border-b border-slate-100 flex items-center gap-1.5 bg-white">
          {[
            { id: 'general', label: '💬 Chung toàn nhóm' },
            { id: 'support', label: '🙋 Hỏi đáp Giáo viên' }
          ].map((ch) => (
            <button
              key={ch.id}
              onClick={() => setChannel(ch.id)}
              className={`flex-1 py-1.5 px-2.5 rounded-xl text-xs font-bold transition ${
                channel === ch.id
                  ? 'bg-indigo-700 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {channelMessages.map((m) => {
            const isMine = m.senderId === currentUser.id;
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
              >
                <span className="text-[10px] font-bold text-slate-500 mb-1 px-1">
                  {m.senderName} • {formatTimeAgo(m.createdAt)}
                </span>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                    isMine
                      ? 'bg-indigo-700 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nhập tin nhắn gửi nhóm..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="p-2.5 px-4 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-50 text-white"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL 4: INSTALL ON PHONE GUIDE (iOS SAFARI & ANDROID CHROME)
// ============================================================================
function InstallGuideModal({ t, onClose, showToast }) {
  const [osTab, setOsTab] = useState('ios');

  const handleCopyUrl = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Đã sao chép đường dẫn ứng dụng!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900">
                {t.installModalTitle}
              </h3>
              <p className="text-xs text-slate-500">{t.installModalSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* OS Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setOsTab('ios')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              osTab === 'ios'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            🍎 iPhone (Safari)
          </button>
          <button
            onClick={() => setOsTab('android')}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              osTab === 'android'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600'
            }`}
          >
            🤖 Android (Chrome)
          </button>
        </div>

        {osTab === 'ios' ? (
          <ol className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-indigo-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                Mở link ứng dụng bằng trình duyệt <strong>Safari</strong> (nếu đang mở từ Facebook, bấm dấu <code>⋯</code> chọn <em>Mở bằng Safari</em>).
              </span>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-indigo-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                2
              </span>
              <span>
                Chạm vào biểu tượng <strong>Chia sẻ (Share ⬆️)</strong> ở thanh dưới cùng màn hình.
              </span>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-indigo-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                3
              </span>
              <span>
                Cuộn xuống chọn <strong>"Thêm vào MH chính" (Add to Home Screen)</strong> → bấm <strong>Thêm</strong> ở góc phải trên.
              </span>
            </li>
          </ol>
        ) : (
          <ol className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                Mở link ứng dụng bằng trình duyệt <strong>Google Chrome</strong> (thoát trình duyệt Facebook nếu bấm từ nhóm Facebook).
              </span>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                2
              </span>
              <span>
                Chạm vào biểu tượng <strong>ba chấm (⋮)</strong> ở góc trên cùng bên phải trình duyệt.
              </span>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                3
              </span>
              <span>
                Chọn <strong>"Cài đặt ứng dụng"</strong> hoặc <strong>"Thêm vào màn hình chính"</strong> → xác nhận <strong>Cài đặt</strong>.
              </span>
            </li>
          </ol>
        )}

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={handleCopyUrl}
            className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
          >
            <Copy className="w-4 h-4" />
            Sao chép link
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL 5: REGISTER / SIGN-IN CUSTOM ACCOUNT (SYNCED TO FIRESTORE)
// ============================================================================
function AuthProfileModal({
  t,
  profiles,
  fbUser,
  onSelectProfile,
  onClose,
  showToast
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [level, setLevel] = useState('N3');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !fbUser) return;

    const existing = profiles.find(
      (p) => p.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (existing) {
      onSelectProfile(existing.id);
      showToast(`Chào mừng quay lại, ${existing.name}!`, 'success');
      return;
    }

    const newId = `user_${Date.now()}`;
    const assignedRole = role === 'teacher' ? 'teacher_pending' : 'student';
    const colors = ['bg-indigo-600', 'bg-rose-600', 'bg-emerald-600', 'bg-violet-600'];
    const avatarColor = colors[Math.floor(Math.random() * colors.length)];

    try {
      await setDoc(getPublicDoc('profiles', newId), {
        id: newId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role: assignedRole,
        level,
        avatarColor,
        isQaPersona: false,
        joinedAt: Date.now()
      });
      onSelectProfile(newId);
      showToast(
        assignedRole === 'teacher_pending'
          ? 'Đã đăng ký Giáo viên (Chờ Admin phê duyệt)!'
          : `Đã tạo tài khoản Học viên lớp ${level}!`,
        'success'
      );
    } catch {
      showToast('Lỗi khi tạo tài khoản.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="font-extrabold text-base text-slate-900">
            {t.loginRegister}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-3.5 mt-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            Nhập thông tin để đăng nhập (nếu email đã tồn tại) hoặc tạo hồ sơ thành viên mới đồng bộ trực tiếp lên hệ thống.
          </p>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Họ và tên *
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Trần Minh Hoàng"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Email *
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Vai trò đăng ký
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              >
                <option value="student">Học viên</option>
                <option value="teacher">Giáo viên thiện nguyện</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Trình độ JLPT
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
              >
                <option value="N5">Lớp N5</option>
                <option value="N4">Lớp N4</option>
                <option value="N3">Lớp N3</option>
                <option value="N2">Lớp N2</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold"
            >
              Tiếp tục
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL 6: QUICK SAVE VOCAB FROM AI TUTOR
// ============================================================================
function QuickAddVocabModal({
  t,
  initialData,
  currentUser,
  fbUser,
  onClose,
  showToast
}) {
  const [kanji, setKanji] = useState(initialData?.kanji || '');
  const [kana, setKana] = useState(initialData?.kana || '');
  const [meaning, setMeaning] = useState(initialData?.meaning || '');
  const [exampleJp, setExampleJp] = useState(initialData?.exampleJp || '');
  const [level, setLevel] = useState(initialData?.level || 'N3');

  const handleSave = async (e) => {
    e.preventDefault();
    if (!kana.trim() || !meaning.trim() || !fbUser) return;
    try {
      await addDoc(getPublicCol('vocab'), {
        kanji: kanji.trim() || kana.trim(),
        kana: kana.trim(),
        meaning: meaning.trim(),
        exampleJp: exampleJp.trim(),
        exampleVi: '',
        level,
        addedBy: currentUser.name,
        createdAt: Date.now()
      });
      showToast('Đã lưu từ mới từ Gia sư AI vào Kho từ vựng!', 'success');
      onClose();
    } catch {
      showToast('Lỗi khi lưu từ vựng.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="font-bold text-base text-slate-900">
            {t.saveToVocab}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handleSave} className="space-y-3 mt-4">
          <div className="grid grid-cols-2 gap-3">
            <input
              value={kanji}
              onChange={(e) => setKanji(e.target.value)}
              placeholder="Kanji (VD: 感謝)"
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              required
              value={kana}
              onChange={(e) => setKana(e.target.value)}
              placeholder="Cách đọc (VD: かんしゃ) *"
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <input
              required
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="Nghĩa tiếng Việt *"
              className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="px-2 py-2 rounded-xl border border-slate-200 text-sm"
            >
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
              <option value="N2">N2</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={exampleJp}
            onChange={(e) => setExampleJp(e.target.value)}
            placeholder="Câu ví dụ trích từ Gia sư AI..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold"
            >
              {t.save}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}