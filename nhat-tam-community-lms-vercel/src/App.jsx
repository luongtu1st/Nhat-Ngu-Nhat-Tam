import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, Video, BookOpen, Shield, Sparkles, Bell, Globe, MessageSquare,
  Send, Heart, Plus, CheckCircle2, Clock, Lock, Eye, AlertTriangle,
  Smartphone, ExternalLink, Search, BookmarkPlus, Trash2, Check, X,
  ShieldAlert, GraduationCap, Award, Copy, Share2, Info, ChevronRight
} from 'lucide-react';

const TRANSLATIONS = {
  vi: {
    appName: 'Nhật Ngữ Nhất Tâm',
    subtitle: 'Cộng đồng & Học tập Thiện nguyện',
    tabs: {
      feed: 'Cộng đồng',
      classes: 'Lớp Teams',
      vocab: 'Từ vựng',
      ai: 'Gia sư AI',
      lessons: 'Giáo án',
      admin: 'Quản trị'
    },
    installBtn: 'Cài lên ĐT',
    fbBanner: 'Bạn đang mở từ trình duyệt Facebook. Hãy bấm dấu 3 chấm (⋯) và chọn "Mở bằng trình duyệt" (Chrome/Safari) để cài app ra màn hình chính!',
    roles: {
      admin: 'Admin (Quản trị)',
      teacher_approved: 'Giáo viên (Đã duyệt)',
      teacher_pending: 'Giáo viên (Chờ duyệt)',
      student: 'Học viên (Lớp N3)'
    },
    newPostPlaceholder: 'Chia sẻ kinh nghiệm học tiếng Nhật, thắc mắc bài tập với cộng đồng Nhất Tâm...',
    postBtn: 'Đăng bài',
    joinTeams: 'Vào phòng Microsoft Teams',
    teamsRuleTitle: 'Xác nhận nội quy lớp học trước khi vào phòng',
    teamsRuleDesc: 'Vui lòng tắt micro ngay khi vào lớp, đổi tên hiển thị đúng cú pháp [Mã lớp - Họ tên] và không chia sẻ link phòng học ra ngoài nhóm.',
    confirmJoin: 'Tôi đã hiểu & Mở Microsoft Teams',
    aiPlaceholder: 'Nhập câu tiếng Nhật cần sửa, chủ đề luyện Kaiwa hoặc cấu trúc ngữ pháp...',
    saveVocab: 'Lưu từ vựng',
    lessonLockedTitle: 'Kho Giáo Án Nội Bộ Được Bảo Vệ',
    lessonLockedDesc: 'Tài liệu giảng dạy thuộc bản quyền nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Chỉ Giáo viên đã được Admin phê duyệt mới có quyền truy cập.',
    watermarkNotice: 'Tài liệu được gắn định danh chống sao chép & chụp màn hình trái phép.'
  },
  jp: {
    appName: '一心日本語ボランティア会',
    subtitle: 'コミュニティ＆学習管理システム',
    tabs: {
      feed: 'コミュニティ',
      classes: 'Teams授業',
      vocab: '単語帳',
      ai: 'AIチューター',
      lessons: '指導案',
      admin: '管理画面'
    },
    installBtn: 'アプリ追加',
    fbBanner: 'Facebook内ブラウザで開いています。右上のメニュー（⋯）から「外部ブラウザで開く」を選択するとホーム画面に追加できます。',
    roles: {
      admin: '管理者 (Admin)',
      teacher_approved: '講師 (承認済み)',
      teacher_pending: '講師 (承認待ち)',
      student: '学習者 (N3クラス)'
    },
    newPostPlaceholder: '日本語学習のコツや質問をコミュニティに共有しましょう...',
    postBtn: '投稿する',
    joinTeams: 'Microsoft Teamsに参加',
    teamsRuleTitle: '入室前のクラスルール確認',
    teamsRuleDesc: '入室後はマイクをミュートにし、表示名を「クラス名 - 氏名」に設定してください。リンクの外部共有は禁止です。',
    confirmJoin: '同意してTeamsを開く',
    aiPlaceholder: '添削したい日本語や会話練習のテーマを入力してください...',
    saveVocab: '単語帳に保存',
    lessonLockedTitle: '著作権保護された指導案アーカイブ',
    lessonLockedDesc: '本資料は一心日本語ボランティア会の著作物です。管理者に承認された講師のみ閲覧可能です。',
    watermarkNotice: '不正コピー防止のため、閲覧者情報の透かしが表示されています。'
  },
  en: {
    appName: 'Nhat Tam Japanese',
    subtitle: 'Volunteer Community & LMS',
    tabs: {
      feed: 'Community',
      classes: 'Teams Live',
      vocab: 'Vocabulary',
      ai: 'AI Tutor',
      lessons: 'Lessons',
      admin: 'Admin'
    },
    installBtn: 'Install App',
    fbBanner: 'Opened inside Facebook Browser. Tap (⋯) and choose "Open in Browser" (Chrome/Safari) to install on your Home Screen.',
    roles: {
      admin: 'Admin',
      teacher_approved: 'Teacher (Approved)',
      teacher_pending: 'Teacher (Pending)',
      student: 'Student (N3 Class)'
    },
    newPostPlaceholder: 'Share Japanese study tips or questions with Nhat Tam community...',
    postBtn: 'Post',
    joinTeams: 'Join Microsoft Teams',
    teamsRuleTitle: 'Confirm Classroom Rules Before Joining',
    teamsRuleDesc: 'Please mute your microphone upon joining, set your display name to [Class - Full Name], and do not share meeting links externally.',
    confirmJoin: 'I Agree & Open Teams',
    aiPlaceholder: 'Enter Japanese sentences to check, Kaiwa topics, or grammar points...',
    saveVocab: 'Save Vocab',
    lessonLockedTitle: 'Protected Teaching Materials',
    lessonLockedDesc: 'These lesson plans are copyrighted by Nhat Tam Volunteer Japanese Group. Only Admin-approved teachers can access this section.',
    watermarkNotice: 'Dynamic identity watermark active to prevent unauthorized distribution.'
  },
  zh: {
    appName: '一心日语志愿社',
    subtitle: '公益学习与社区平台',
    tabs: {
      feed: '学习社区',
      classes: 'Teams课堂',
      vocab: '生词本',
      ai: 'AI导师',
      lessons: '教案库',
      admin: '后台管理'
    },
    installBtn: '安装应用',
    fbBanner: '您正在使用Facebook内置浏览器。请点击右上角（⋯）选择“在浏览器中打开”以添加到主屏幕。',
    roles: {
      admin: '管理员 (Admin)',
      teacher_approved: '志愿教师 (已认证)',
      teacher_pending: '志愿教师 (待审核)',
      student: '学员 (N3班)'
    },
    newPostPlaceholder: '与一心社区分享您的日语学习心得或疑问...',
    postBtn: '发布',
    joinTeams: '进入 Microsoft Teams 教室',
    teamsRuleTitle: '进入教室前请确认课堂守则',
    teamsRuleDesc: '进入课堂后请立即关闭麦克风，将显示名称改为【班级-姓名】，严禁向外转发会议链接。',
    confirmJoin: '我已了解并打开 Teams',
    aiPlaceholder: '输入需要修改的日语句子、会话主题或语法问题...',
    saveVocab: '收藏生词',
    lessonLockedTitle: '受版权保护的内部教案库',
    lessonLockedDesc: '本教案版权归一心日语志愿社所有，仅限管理员审核通过的教师查阅。',
    watermarkNotice: '已启用动态身份水印以防止未经授权的复制与传播。'
  }
};

const INITIAL_USERS = [
  { id: 'u1', name: 'Lương Tú (Admin)', email: 'admin@nhattam.edu.vn', role: 'admin', classLevel: 'ALL', status: 'approved' },
  { id: 'u2', name: 'Cô Minh Anh', email: 'minhanh.sensei@nhattam.edu.vn', role: 'teacher', classLevel: 'N3', status: 'approved' },
  { id: 'u3', name: 'Thầy Hoàng Nam', email: 'hoangnam.sensei@nhattam.edu.vn', role: 'teacher', classLevel: 'N2', status: 'pending' },
  { id: 'u4', name: 'Nguyễn Thu Hà', email: 'thuha.n3@student.nhattam.vn', role: 'student', classLevel: 'N3', status: 'approved' }
];

const INITIAL_POSTS = [
  {
    id: 'p1',
    author: 'Lương Tú (Admin)',
    roleBadge: 'Admin',
    time: '15 phút trước',
    tag: 'Thông báo N3',
    content: 'Chào cả nhà! Lịch ôn tập tổng hợp N3A tuần này vẫn diễn ra vào tối Thứ 2 - 4 - 6 lúc 20:00 (giờ VN) / 22:00 (giờ Nhật) trên Microsoft Teams. Các bạn nhớ ôn kỹ phần kính ngữ trước giờ vào lớp nhé!',
    likes: 24,
    liked: false,
    comments: [
      { id: 'c1', author: 'Nguyễn Thu Hà', text: 'Dạ em đã xem trước giáo trình rồi ạ, cảm ơn thầy!' }
    ]
  },
  {
    id: 'p2',
    author: 'Cô Minh Anh',
    roleBadge: 'Giáo viên',
    time: '2 giờ trước',
    tag: 'Mẹo JLPT',
    content: 'Phân biệt nhanh 〜に違いない (chắc chắn là - chủ quan người nói) và 〜に相違ない (không sai vào đâu được - văn viết trang trọng). Các bạn thử đặt 1 câu ví dụ bên dưới nhé!',
    likes: 18,
    liked: true,
    comments: []
  }
];

const INITIAL_CLASSES = [
  {
    id: 'cl1',
    code: 'N3A - Khóa 20',
    title: 'Lớp Ôn Thi N3 Tổng Hợp (Ngữ pháp & Đọc hiểu)',
    teacher: 'Cô Minh Anh',
    schedule: 'Thứ 2, 4, 6 • 20:00 - 21:30 (GMT+7)',
    status: 'live',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Tắt mic ngay khi vào phòng. Chuẩn bị sẵn bài tập Tuần 8.'
  },
  {
    id: 'cl2',
    code: 'N2B - Khóa 18',
    title: 'Lớp Luyện Nghe & Kaiwa Thực Chiến N2',
    teacher: 'Lương Tú & Đội ngũ Trợ giảng',
    schedule: 'Thứ 3, 5, 7 • 20:30 - 22:00 (GMT+7)',
    status: 'upcoming',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Bài kiểm tra cuối khóa (最終テスト) sẽ mở link vào cuối buổi thứ 7.'
  },
  {
    id: 'cl3',
    code: 'N4C - Khóa 21',
    title: 'Lớp Nền Tảng Sơ Trung Cấp N4',
    teacher: 'Thầy Hoàng Nam',
    schedule: 'Thứ 3, 5, 7 • 19:30 - 21:00 (GMT+7)',
    status: 'upcoming',
    teamsUrl: 'https://teams.microsoft.com/',
    note: 'Ôn tập thể bị động và sai khiến.'
  }
];

const INITIAL_LESSONS = [
  {
    id: 'ls1',
    level: 'N3',
    title: 'Giáo án N3 - Bài 12: Kính ngữ trong môi trường công sở Nhật Bản',
    updatedAt: 'Cập nhật bởi Lương Tú',
    duration: '90 phút',
    objectives: 'Giúp học viên phân biệt chính xác 尊敬語 (Tôn kính ngữ), 謙譲語 (Khiêm nhường ngữ) và 丁寧語 (Lịch sự ngữ) trong giao tiếp qua điện thoại và tiếp khách.',
    slides: [
      '1. Khởi động (10 phút): Tình huống nghe hội thoại lễ tân công ty Nhật và nhận diện lỗi dùng kính ngữ.',
      '2. Trọng tâm ngữ pháp (30 phút): Quy tắc biến đổi お＋Vます＋になる và ご＋Danh từ＋する.',
      '3. Thực hành đóng vai (35 phút): Chia nhóm 2 người trên Teams Breakout Rooms luyện tập gọi điện hẹn lịch.',
      '4. Tổng kết & Bài tập về nhà (15 phút): Giao phiếu luyện tập và giải đáp thắc mắc.'
    ]
  },
  {
    id: 'ls2',
    level: 'N2',
    title: 'Giáo án N2 - Chuyên đề Đọc hiểu Trung văn & Chủ trương tác giả',
    updatedAt: 'Cập nhật bởi Cô Minh Anh',
    duration: '90 phút',
    objectives: 'Nắm vững kỹ thuật tìm từ khóa nối câu (指示語・接続詞) và xác định câu chủ đề ở đoạn mở đầu/kết thúc.',
    slides: [
      '1. Phân tích cấu trúc đoạn văn nghị luận tiếng Nhật (起承転結).',
      '2. Nhận diện bẫy diễn đạt tương đương (言い換え) trong đề thi JLPT N2.',
      '3. Luyện giải trực tiếp 2 bài đọc trung văn có bấm giờ.'
    ]
  }
];

const INITIAL_VOCAB = [
  { id: 'v1', word: '思いやり', reading: 'おもいやり', meaning: 'Sự quan tâm, thấu hiểu, lòng trắc ẩn', level: 'N3', example: 'お年寄りに対する思いやりが大切です。' },
  { id: 'v2', word: 'ボランティア', reading: 'ぼらんてぃあ', meaning: 'Tình nguyện viên, hoạt động thiện nguyện', level: 'N4', example: '週末に日本語ボランティアに参加しています。' },
  { id: 'v3', word: '把握する', reading: 'はあくする', meaning: 'Nắm bắt, hiểu rõ tình hình', level: 'N2', example: '学習者の進捗状況を正確に把握する。' }
];

export default function App() {
  const [lang, setLang] = useState('vi');
  const t = TRANSLATIONS[lang];

  // State đồng bộ qua localStorage
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('nt_users_v1');
      return saved ? JSON.parse(saved) : INITIAL_USERS;
    } catch { return INITIAL_USERS; }
  });

  const [activeRoleKey, setActiveRoleKey] = useState('admin');
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('nt_posts_v1');
      return saved ? JSON.parse(saved) : INITIAL_POSTS;
    } catch { return INITIAL_POSTS; }
  });

  const [vocabList, setVocabList] = useState(() => {
    try {
      const saved = localStorage.getItem('nt_vocab_v1');
      return saved ? JSON.parse(saved) : INITIAL_VOCAB;
    } catch { return INITIAL_VOCAB; }
  });

  const [activeTab, setActiveTab] = useState('feed');
  const [newPostText, setNewPostText] = useState('');
  const [newPostTag, setNewPostTag] = useState('Hỏi đáp');
  const [commentInputs, setCommentInputs] = useState({});

  // Modal & Banners
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [teamsModalClass, setTeamsModalClass] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // AI Tutor State
  const [aiMode, setAiMode] = useState('kaiwa');
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'こんにちは！Mình là Gia sư AI 24/7 của Nhật Ngữ Nhất Tâm. Bạn muốn luyện hội thoại (Kaiwa), sửa câu tiếng Nhật hay ôn ngữ pháp JLPT hôm nay?',
      vocabSuggestion: { word: '継続は力なり', reading: 'けいぞくはちからなり', meaning: 'Kiên trì là sức mạnh', level: 'N3', example: '毎日少しずつ勉強しましょう。継続は力なりです。' }
    }
  ]);

  // Nhận diện trình duyệt trong Facebook/Zalo
  const isInAppBrowser = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /FBAN|FBAV|Instagram|Zalo|Line/i.test(ua);
  }, []);

  useEffect(() => {
    try { localStorage.setItem('nt_users_v1', JSON.stringify(users)); } catch {}
  }, [users]);

  useEffect(() => {
    try { localStorage.setItem('nt_posts_v1', JSON.stringify(posts)); } catch {}
  }, [posts]);

  useEffect(() => {
    try { localStorage.setItem('nt_vocab_v1', JSON.stringify(vocabList)); } catch {}
  }, [vocabList]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Xác định thông tin người dùng hiện tại từ bộ chọn vai trò QA
  const currentUser = useMemo(() => {
    if (activeRoleKey === 'admin') return users.find(u => u.id === 'u1') || INITIAL_USERS[0];
    if (activeRoleKey === 'teacher_approved') return users.find(u => u.id === 'u2') || INITIAL_USERS[1];
    if (activeRoleKey === 'teacher_pending') return users.find(u => u.id === 'u3') || INITIAL_USERS[2];
    return users.find(u => u.id === 'u4') || INITIAL_USERS[3];
  }, [activeRoleKey, users]);

  const canAccessLessons =
    currentUser.role === 'admin' ||
    (currentUser.role === 'teacher' && currentUser.status === 'approved');

  // Đăng bài cộng đồng
  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    const post = {
      id: 'p_' + Date.now(),
      author: currentUser.name,
      roleBadge: currentUser.role === 'admin' ? 'Admin' : currentUser.role === 'teacher' ? 'Giáo viên' : 'Học viên',
      time: 'Vừa xong',
      tag: newPostTag,
      content: newPostText.trim(),
      likes: 0,
      liked: false,
      comments: []
    };
    setPosts([post, ...posts]);
    setNewPostText('');
    showToast('Đã đăng bài lên bảng tin cộng đồng!');
  };

  const toggleLike = (postId) => {
    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
        : p
    ));
  };

  const handleAddComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, comments: [...p.comments, { id: 'c_' + Date.now(), author: currentUser.name, text }] }
        : p
    ));
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  // Gửi câu hỏi cho Gia sư AI (gọi /api/ai-tutor trên Vercel, tự fallback thông minh nếu chạy offline)
  const handleSendAi = async (e) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;
    const prompt = aiInput.trim();
    const userMsg = { id: 'u_' + Date.now(), sender: 'user', text: prompt };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, mode: aiMode, userLevel: currentUser.classLevel })
      });
      const data = await res.json();
      if (data.reply) {
        setAiMessages(prev => [...prev, { id: 'ai_' + Date.now(), sender: 'ai', text: data.reply }]);
        setAiLoading(false);
        return;
      }
    } catch {
      // Fallback sang bộ phản hồi cục bộ khi chạy preview hoặc chưa gắn key
    }

    setTimeout(() => {
      let replyText = '';
      let vocabSuggestion = null;

      if (aiMode === 'grammar') {
        replyText = `Phân tích ngữ pháp cho câu "${prompt}":
• Cấu trúc gợi ý: 〜おかげで (nhờ có...) dùng cho kết quả tích cực, trái ngược với 〜せいで (tại vì...).
• Ví dụ chuẩn N3: 先生(せんせい)のおかげで、日本語(にほんご)が上手(じょうず)になりました。(Nhờ có thầy cô mà tiếng Nhật của em đã giỏi lên.)`;
        vocabSuggestion = { word: 'おかげで', reading: 'おかげで', meaning: 'Nhờ có (kết quả tốt)', level: 'N4/N3', example: '皆さんのおかげで合格できました。' };
      } else if (aiMode === 'jlpt') {
        replyText = `Câu hỏi luyện tập nhanh JLPT N3:
問題：会議(かいぎ)の資料(しりょう)を（　　）おいてください。
1. コピーして　2. コピーした　3. コピーする　4. コピーし

👉 Đáp án đúng: 1 (〜ておく: làm sẵn việc gì đó để chuẩn bị trước).`;
        vocabSuggestion = { word: '準備しておく', reading: 'じゅんびしておく', meaning: 'Chuẩn bị sẵn sàng trước', level: 'N3', example: '授業の前に予習しておきます。' };
      } else {
        replyText = `いい質問(しつもん)ですね！(Câu hỏi hay lắm!)
Trong giao tiếp tự nhiên với người Nhật, bạn có thể diễn đạt ý "${prompt}" như sau:
「すみません、もう少(すこ)しゆっくり話(はな)していただけませんか。」
(Xin lỗi, anh/chị có thể nói chậm hơn một chút giúp tôi được không ạ?)`;
        vocabSuggestion = { word: 'ゆっくり話す', reading: 'ゆっくりはなす', meaning: 'Nói chậm rãi', level: 'N4', example: '分かりやすいようにゆっくり話します。' };
      }

      setAiMessages(prev => [...prev, { id: 'ai_' + Date.now(), sender: 'ai', text: replyText, vocabSuggestion }]);
      setAiLoading(false);
    }, 500);
  };

  const handleSaveVocab = (item) => {
    if (vocabList.some(v => v.word === item.word)) {
      showToast('Từ vựng này đã có trong sổ tay của bạn!');
      return;
    }
    setVocabList([{ id: 'v_' + Date.now(), ...item }, ...vocabList]);
    showToast(`Đã lưu "${item.word}" vào Kho từ vựng!`);
  };

  // Duyệt / Hủy duyệt giáo viên (Admin)
  const toggleTeacherApproval = (userId) => {
    setUsers(users.map(u => {
      if (u.id !== userId) return u;
      const nextStatus = u.status === 'approved' ? 'pending' : 'approved';
      showToast(nextStatus === 'approved' ? `Đã phê duyệt ${u.name} truy cập Kho Giáo Án!` : `Đã thu hồi quyền của ${u.name}`);
      return { ...u, status: nextStatus };
    }));
  };

  const navItems = [
    { id: 'feed', label: t.tabs.feed, icon: Users },
    { id: 'classes', label: t.tabs.classes, icon: Video },
    { id: 'ai', label: t.tabs.ai, icon: Sparkles },
    { id: 'vocab', label: t.tabs.vocab, icon: BookOpen },
    { id: 'lessons', label: t.tabs.lessons, icon: Lock },
    ...(currentUser.role === 'admin' ? [{ id: 'admin', label: t.tabs.admin, icon: Shield }] : [])
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-10">
      {/* Banner cảnh báo trình duyệt Facebook */}
      {isInAppBrowser && (
        <div className="bg-amber-500 text-white px-4 py-2.5 text-xs font-medium flex items-start gap-2 shadow-sm">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.fbBanner}</span>
        </div>
      )}

      {/* Toast thông báo */}
      {toastMsg && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-600 to-rose-700 text-white font-bold flex items-center justify-center shadow-sm shrink-0 text-sm">
              一心
            </div>
            <div className="truncate">
              <h1 className="font-bold text-slate-900 text-sm sm:text-base truncate">{t.appName}</h1>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Nút cài đặt PWA */}
            <button
              onClick={() => setShowInstallModal(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">{t.installBtn}</span>
            </button>

            {/* Chọn ngôn ngữ */}
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              aria-label="Language"
              className="text-xs font-medium bg-slate-100 border-0 rounded-lg px-2 py-1.5 text-slate-700 focus:ring-2 focus:ring-rose-500"
            >
              <option value="vi">VI</option>
              <option value="jp">JP</option>
              <option value="en">EN</option>
              <option value="zh">ZH</option>
            </select>

            {/* Bộ chuyển vai trò QA */}
            <select
              value={activeRoleKey}
              onChange={(e) => {
                setActiveRoleKey(e.target.value);
                if (e.target.value !== 'admin' && activeTab === 'admin') {
                  setActiveTab('feed');
                }
              }}
              aria-label="Role Switcher"
              className="text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-lg px-2 py-1.5 max-w-[135px] sm:max-w-none truncate"
            >
              <option value="admin">{t.roles.admin}</option>
              <option value="teacher_approved">{t.roles.teacher_approved}</option>
              <option value="teacher_pending">{t.roles.teacher_pending}</option>
              <option value="student">{t.roles.student}</option>
            </select>
          </div>
        </div>

        {/* Desktop Tab Bar */}
        <div className="hidden md:block border-t border-slate-100 bg-slate-50/70">
          <div className="max-w-5xl mx-auto px-6 flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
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
        {/* TAB 1: CỘNG ĐỒNG */}
        {activeTab === 'feed' && (
          <div className="max-w-2xl mx-auto space-y-4">
            <form onSubmit={handleAddPost} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-700">
                  Đăng với tư cách: <span className="text-rose-600">{currentUser.name}</span>
                </span>
                <select
                  value={newPostTag}
                  onChange={(e) => setNewPostTag(e.target.value)}
                  className="text-xs bg-slate-100 rounded-lg px-2 py-1 text-slate-700"
                >
                  <option value="Hỏi đáp">Hỏi đáp</option>
                  <option value="Thông báo">Thông báo</option>
                  <option value="Tài liệu hay">Tài liệu hay</option>
                  <option value="Chia sẻ JLPT">Chia sẻ JLPT</option>
                </select>
              </div>
              <textarea
                rows={3}
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder={t.newPostPlaceholder}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              <div className="mt-2.5 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.postBtn}</span>
                </button>
              </div>
            </form>

            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-sm text-slate-900">{post.author}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">
                        {post.roleBadge}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        #{post.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{post.time}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">{post.content}</p>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-4">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs font-semibold transition ${
                      post.liked ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.liked ? 'fill-rose-600' : ''}`} />
                    <span>{post.likes} Thích</span>
                  </button>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments.length} Bình luận</span>
                  </span>
                </div>

                {/* Danh sách bình luận */}
                <div className="space-y-2 pt-1">
                  {post.comments.map((c) => (
                    <div key={c.id} className="bg-slate-50 rounded-xl px-3 py-2 text-xs">
                      <span className="font-bold text-slate-800 mr-1.5">{c.author}:</span>
                      <span className="text-slate-700">{c.text}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={commentInputs[post.id] || ''}
                      onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                      placeholder="Viết bình luận..."
                      className="flex-1 bg-slate-100 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="p-1.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 2: LỚP HỌC MICROSOFT TEAMS */}
        {activeTab === 'classes' && (
          <div className="space-y-4">
            <div className="bg-indigo-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
                  <Video className="w-5 h-5 text-indigo-300" />
                  <span>Lịch Học Trực Tuyến Qua Microsoft Teams</span>
                </h2>
                <p className="text-xs text-indigo-200 mt-1">
                  Giữ nguyên thói quen học tập trên Microsoft Teams. Link lớp học được bảo vệ nội bộ.
                </p>
              </div>
              <span className="text-xs bg-indigo-800 px-3 py-1.5 rounded-xl font-medium self-start">
                Lớp của bạn: {currentUser.classLevel}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_CLASSES.map((cls) => (
                <div key={cls.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                        {cls.code}
                      </span>
                      {cls.status === 'live' ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                          Đang mở phòng
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          Sắp diễn ra
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{cls.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">Phụ trách: {cls.teacher}</p>
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-rose-600" />
                      <span>{cls.schedule}</span>
                    </div>
                    <div className="mt-2.5 bg-amber-50 border border-amber-100 rounded-xl p-2.5 text-xs text-amber-900">
                      <strong>Lưu ý:</strong> {cls.note}
                    </div>
                  </div>

                  <button
                    onClick={() => setTeamsModalClass(cls)}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <Video className="w-4 h-4" />
                    <span>{t.joinTeams}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GIA SƯ AI 24/7 */}
        {activeTab === 'ai' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[72vh] sm:h-[68vh]">
            <div className="p-3.5 bg-gradient-to-r from-rose-600 to-indigo-700 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <div>
                  <h2 className="font-bold text-sm">Gia Sư AI Nhật Ngữ 24/7</h2>
                  <p className="text-[11px] text-rose-100">Hỗ trợ luyện Kaiwa, sửa câu & đề thi JLPT</p>
                </div>
              </div>
              <div className="flex gap-1 bg-white/15 p-1 rounded-xl text-[11px]">
                {[
                  { id: 'kaiwa', label: 'Kaiwa' },
                  { id: 'grammar', label: 'Ngữ pháp' },
                  { id: 'jlpt', label: 'Đề JLPT' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setAiMode(m.id)}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                      aiMode === m.id ? 'bg-white text-rose-700' : 'text-white/90 hover:bg-white/10'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {aiMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-rose-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.vocabSuggestion && (
                    <div className="mt-1.5 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 max-w-[88%] flex items-center justify-between gap-3">
                      <div className="text-xs">
                        <span className="font-bold text-emerald-900">{msg.vocabSuggestion.word}</span>
                        <span className="text-emerald-700 ml-1">({msg.vocabSuggestion.reading})</span>
                        <p className="text-emerald-800 text-[11px]">{msg.vocabSuggestion.meaning}</p>
                      </div>
                      <button
                        onClick={() => handleSaveVocab(msg.vocabSuggestion)}
                        className="shrink-0 inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>{t.saveVocab}</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {aiLoading && (
                <div className="text-xs text-slate-500 italic">Gia sư AI đang phân tích câu tiếng Nhật...</div>
              )}
            </div>

            <form onSubmit={handleSendAi} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={t.aiPlaceholder}
                className="flex-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: KHO TỪ VỰNG */}
        {activeTab === 'vocab' && (
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                Kho Từ Vựng Cá Nhân ({vocabList.length} từ)
              </h2>
              <span className="text-xs text-slate-500">Tự động lưu trên thiết bị</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {vocabList.map((v) => (
                <div key={v.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm relative">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                        {v.level}
                      </span>
                      <h3 className="font-bold text-lg text-slate-900 mt-1">{v.word}</h3>
                      <p className="text-xs text-indigo-600 font-medium">{v.reading}</p>
                    </div>
                    <button
                      onClick={() => setVocabList(vocabList.filter(item => item.id !== v.id))}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Xóa từ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 mt-2">{v.meaning}</p>
                  {v.example && (
                    <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100 italic">
                      例: {v.example}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: KHO GIÁO ÁN BẢN QUYỀN (CHỐNG SAO CHÉP + WATERMARK) */}
        {activeTab === 'lessons' && (
          <div className="max-w-3xl mx-auto">
            {!canAccessLessons ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-rose-200 text-center space-y-3 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                  <Lock className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-slate-900 text-base sm:text-lg">{t.lessonLockedTitle}</h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {t.lessonLockedDesc}
                </p>
                <div className="inline-block text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl">
                  Trạng thái tài khoản hiện tại: <strong>{currentUser.name}</strong> ({currentUser.status})
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
                  <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>{t.watermarkNotice}</span>
                </div>

                {!selectedLesson ? (
                  <div className="grid grid-cols-1 gap-3">
                    {INITIAL_LESSONS.map((ls) => (
                      <div
                        key={ls.id}
                        className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                              Trình độ {ls.level}
                            </span>
                            <span className="text-xs text-slate-400">{ls.duration}</span>
                          </div>
                          <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-1">{ls.title}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">{ls.updatedAt}</p>
                        </div>
                        <button
                          onClick={() => setSelectedLesson(ls)}
                          className="shrink-0 inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Mở giáo án</span>
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    onContextMenu={(e) => {
                      e.preventDefault();
                      showToast('Tính năng sao chép bị vô hiệu hóa để bảo vệ bản quyền giáo án!');
                    }}
                    className="relative bg-white rounded-2xl p-5 sm:p-7 border border-slate-300 shadow-md overflow-hidden no-select no-print"
                  >
                    {/* Lớp Watermark động phủ chéo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-around gap-8 opacity-[0.09] -rotate-12 select-none overflow-hidden"
                    >
                      {Array.from({ length: 12 }).map((_, idx) => (
                        <span key={idx} className="text-xs font-black text-rose-900 whitespace-nowrap">
                          {currentUser.name} • {currentUser.email} • NHẤT TÂM LMS
                        </span>
                      ))}
                    </div>

                    <div className="relative z-10 space-y-4">
                      <button
                        onClick={() => setSelectedLesson(null)}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        ← Quay lại danh sách giáo án
                      </button>

                      <div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700">
                          Bản quyền Nhật Ngữ Nhất Tâm • {selectedLesson.level}
                        </span>
                        <h2 className="font-bold text-lg sm:text-xl text-slate-900 mt-2">
                          {selectedLesson.title}
                        </h2>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-1">
                          Mục tiêu bài giảng
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                          {selectedLesson.objectives}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                          Tiến trình lên lớp chi tiết
                        </h4>
                        {selectedLesson.slides.map((step, i) => (
                          <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white/80 text-xs sm:text-sm text-slate-800">
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: QUẢN TRỊ PHÂN QUYỀN (CHỈ ADMIN) */}
        {activeTab === 'admin' && currentUser.role === 'admin' && (
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm">
              <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-rose-600" />
                <span>Quản Lý Phân Quyền Giáo Viên & Học Viên</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Phê duyệt tài khoản giáo viên tình nguyện để mở khóa quyền xem Kho Giáo Án Bản Quyền.
              </p>

              <div className="mt-4 divide-y divide-slate-100">
                {users.map((u) => (
                  <div key={u.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{u.name}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {u.email} • Vai trò: <strong className="uppercase">{u.role}</strong>
                      </p>
                    </div>

                    {u.role === 'teacher' ? (
                      <button
                        onClick={() => toggleTeacherApproval(u.id)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                          u.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-amber-500 text-white hover:bg-amber-600'
                        }`}
                      >
                        {u.status === 'approved' ? '✓ Đã duyệt (Thu hồi)' : 'Duyệt Giáo viên'}
                      </button>
                    ) : (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">
                        {u.role === 'admin' ? 'Toàn quyền' : `Lớp ${u.classLevel}`}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation cho Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 flex items-center justify-around py-1.5 px-1 shadow-lg">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl min-w-[54px] transition ${
                active ? 'text-rose-600 font-bold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5 truncate max-w-[60px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modal Hướng Dẫn Cài App Lên Màn Hình Chính Điện Thoại */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>Cài Đặt Ứng Dụng Lên Điện Thoại (PWA)</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">1. Trên iPhone / iPad (Trình duyệt Safari):</p>
                <p>• Mở link ứng dụng bằng <strong>Safari</strong>.</p>
                <p>• Bấm biểu tượng <strong>Chia sẻ (Share - ô vuông có mũi tên lên)</strong> ở thanh dưới cùng.</p>
                <p>• Chọn <strong>"Thêm vào MH chính" (Add to Home Screen)</strong> → Bấm <strong>Thêm</strong>.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">2. Trên điện thoại Android (Trình duyệt Chrome):</p>
                <p>• Mở link ứng dụng bằng <strong>Google Chrome</strong>.</p>
                <p>• Bấm dấu <strong>3 chấm dọc (⋮)</strong> ở góc trên bên phải.</p>
                <p>• Chọn <strong>"Cài đặt ứng dụng" (Install App)</strong> hoặc <strong>"Thêm vào màn hình chính"</strong>.</p>
              </div>
            </div>

            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}

      {/* Modal Xác Nhận Nội Quy Trước Khi Mở Microsoft Teams */}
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
