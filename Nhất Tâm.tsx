import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  Languages,
  Users,
  Video,
  Bot,
  Sparkles,
  Plus,
  Search,
  Volume2,
  RotateCw,
  CheckCircle2,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  Maximize2,
  Minimize2,
  MessageSquare,
  Send,
  Calendar,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  X,
  FileText,
  Clock,
  Key,
  Wand2,
  MessageCircle,
  Edit3,
  Loader2,
  BookmarkPlus,
  RefreshCw,
  Smartphone,
  Share2,
  HeartHandshake,
  FolderOpen,
  RotateCcw,
  AlertTriangle,
  Compass
} from 'lucide-react';

// ============================================================================
// DỮ LIỆU KHỞI TẠO CHUYÊN BIỆT CHO NHÓM THIỆN NGUYỆN NHẬT NGỮ NHẤT TÂM
// ============================================================================
const INITIAL_POSTS = [
  {
    id: 'nt-post-1',
    title: 'Định hướng giảng dạy thiện nguyện tại Nhất Tâm: Lấy sự thấu cảm và tính ứng dụng làm gốc',
    category: 'Phương pháp giảng dạy (Dành cho GV)',
    author: 'Admin Nhất Tâm',
    date: '29/11/2026',
    readTime: '5 phút đọc',
    summary:
      'Gửi các thầy cô giáo viên thiện nguyện: Học viên của chúng ta phần lớn là người đi làm, thực tập sinh và nhân sự ngành phúc lợi. Cách truyền đạt gần gũi, gắn với bối cảnh thực tế quan trọng hơn lý thuyết hàn lâm.',
    content: `Chào mừng các thầy cô đến với đội ngũ giáo viên thiện nguyện của Nhóm Nhật Ngữ Nhất Tâm.\n\n1. Giảm tải thuật ngữ ngữ pháp khô khan:\nThay vì giải thích quá sâu về cấu trúc từ loại phức tạp, hãy cho học viên thấy ngay câu này dùng ở đâu, nói với ai và sắc thái lịch sự ra sao.\n\n2. Khuyến khích học viên mở mic trên Microsoft Teams:\nTrong mỗi buổi học 60–75 phút trên Teams, hãy dành ít nhất 40% thời lượng để học viên thực hành theo cặp hoặc trả lời tình huống ngắn. Đừng ngại khi học viên nói chậm hay sai trợ từ.\n\n3. Tận dụng kho giáo án chuẩn của Nhất Tâm:\nCác thầy cô có thể lấy link Slide/PDF trực tiếp trong Tab "Kho Giáo Án & Từ Vựng", đồng thời dùng Trợ lý AI Nhất Tâm để soạn nhanh các ví dụ bổ trợ phù hợp với trình độ từng lớp.`,
    comments: [
      {
        id: 'c-nt-1',
        author: 'GV Thiện nguyện Lan Phương',
        text: 'Cảm ơn Admin đã hệ thống lại định hướng rất rõ ràng để giáo viên mới dễ bắt nhịp cùng lớp ạ!',
        time: '1 ngày trước'
      }
    ]
  },
  {
    id: 'nt-post-2',
    title: 'Giao tiếp tiếng Nhật mềm mỏng trong môi trường Kaigo & Phúc lợi xã hội',
    category: 'Tiếng Nhật chuyên ngành Phúc lợi',
    author: 'Admin Nhất Tâm',
    date: '25/11/2026',
    readTime: '6 phút đọc',
    summary:
      'Trong công việc chăm sóc trực tiếp tại Nhật, cách dùng từ đệm và câu hỏi mở giúp người cao tuổi cảm thấy được tôn trọng quyền tự quyết thay vì bị ra lệnh.',
    content: `Khi làm việc tại các cơ sở phúc lợi ở Nhật Bản, ngôn ngữ chính là cầu nối tạo nên sự an tâm.\n\nVí dụ thực tế khi hỗ trợ sinh hoạt:\n- Tránh nói trực tiếp: "お風呂に入ってください" (Hãy đi tắm đi) -> Dễ gây cảm giác thúc ép.\n- Nên chuyển sang: "お風呂の準備ができましたが、そろそろいかがですか？" (Bồn tắm đã chuẩn bị xong rồi ạ, bác thấy mình tắm bây giờ được chưa ạ?)\n\nSự khác biệt nằm ở cách đặt câu hỏi gợi mở ("〜いかがですか？") để người sử dụng dịch vụ tự quyết định thời điểm của chính mình.`,
    comments: []
  },
  {
    id: 'nt-post-3',
    title: 'Kinh nghiệm giữ nhịp tự học 20 phút mỗi ngày cho người đi làm bận rộn',
    category: 'Tự học hiệu quả',
    author: 'Admin Nhất Tâm',
    date: '20/11/2026',
    readTime: '4 phút đọc',
    summary:
      'Không cần ngồi vào bàn học 2 tiếng liên tục sau ca làm mệt mỏi. Hãy chia nhỏ thời gian thành 3 chặng 5–10 phút ngay trên điện thoại.',
    content: `Nhiều bạn học viên của Nhất Tâm làm việc theo ca nên rất khó duy trì lịch học dài mỗi ngày. Bí quyết là biến điện thoại thành công cụ ôn tập vi mô:\n\n- 5 phút giờ nghỉ giải lao: Mở App Nhất Tâm, bấm nghe phát âm 5 mẫu câu trong phần Kho Từ Vựng.\n- 10 phút buổi tối: Nhắn tin luyện hội thoại tình huống với Trợ lý AI Nhất Tâm.\n- 2 buổi/tuần: Tham gia đúng giờ lớp học trên Microsoft Teams cùng giáo viên và các bạn.\n\nSự kiên trì đều đặn sẽ tạo nên bước tiến vững chắc sau 3–6 tháng.`,
    comments: []
  },
  {
    id: 'nt-post-4',
    title: 'Văn hóa "Báo cáo - Liên lạc - Thảo luận" (Ho-Ren-So) qua những mẫu câu ngắn gọn',
    category: 'Kinh nghiệm sống & làm việc tại Nhật',
    author: 'Admin Nhất Tâm',
    date: '14/11/2026',
    readTime: '5 phút đọc',
    summary:
      'Làm sao để báo cáo sự cố hoặc xin ý kiến cấp trên bằng tiếng Nhật ngắn gọn, đúng trọng tâm mà không bị lúng túng?',
    content: `Trong môi trường làm việc tại Nhật, nguyên tắc quan trọng nhất khi báo cáo là: Nói kết luận hoặc mục đích trước, giải thích lý do sau.\n\nCấu trúc 3 bước chuẩn mực:\n1. Xin phép mở lời: "今、よろしいでしょうか。" (Bây giờ anh/chị có tiện trao đổi một chút không ạ?)\n2. Nêu chủ đề chính: "〇〇の件でご相談があります。" (Em có việc muốn xin ý kiến về vấn đề...)\n3. Xác nhận lại chỉ thị: "承知いたしました。念のため確認させてください。" (Em đã rõ ạ. Để chắc chắn, xin phép cho em xác nhận lại...).`,
    comments: []
  }
];

const INITIAL_VOCAB = [
  {
    id: 'nt-v1',
    term: '状況を共有する',
    reading: 'じょうきょうをきょうゆうする',
    meaning: 'Chia sẻ tình hình / Cập nhật thông tin chung cho nhóm',
    track: 'Giao tiếp thực chiến',
    nuance: 'Dùng trong họp giao ban đầu ca hoặc khi bàn giao công việc để cả nhóm nắm rõ diễn biến.',
    example: 'チーム全員で現在の状況を共有しましょう。(Chúng ta hãy cùng chia sẻ tình hình hiện tại cho toàn nhóm nhé.)',
    materialUrl: 'https://drive.google.com'
  },
  {
    id: 'nt-v2',
    term: '無理をなさらないでください',
    reading: 'むりをなさらないでください',
    meaning: 'Xin đừng cố quá sức nhé',
    track: 'Tiếng Nhật Phúc lợi / Kaigo',
    nuance: 'Kính ngữ tôn trọng (なさらない), thể hiện sự quan tâm ấm áp dành cho người cao tuổi hoặc người đang mệt.',
    example: '体調が優れないときは、無理をなさらないでください。(Khi sức khỏe không tốt, xin đừng cố quá sức nhé.)',
    materialUrl: 'https://drive.google.com'
  },
  {
    id: 'nt-v3',
    term: 'ご確認いただけますでしょうか',
    reading: 'ごかくにんいただけますでしょうか',
    meaning: 'Anh/Chị vui lòng kiểm tra giúp tôi được không ạ?',
    track: 'Giao tiếp thực chiến',
    nuance: 'Kính ngữ chuẩn mực khi gửi tài liệu, tin nhắn công việc hoặc nhờ tiền bối rà soát thông tin.',
    example: 'こちらの資料をご確認いただけますでしょうか。(Anh/Chị vui lòng xác nhận tài liệu này giúp tôi được không ạ?)',
    materialUrl: ''
  },
  {
    id: 'nt-v4',
    term: 'ご気分はいかがですか',
    reading: 'ごきぶんはいかがですか',
    meaning: 'Bác/Anh/Chị cảm thấy trong người thế nào ạ?',
    track: 'Tiếng Nhật Phúc lợi / Kaigo',
    nuance: 'Câu hỏi thăm sức khỏe và tinh thần nhẹ nhàng, tạo cảm giác gần gũi và an tâm.',
    example: '今朝はよく眠れましたか。ご気分はいかがですか。(Sáng nay bác ngủ ngon không ạ? Trong người bác thấy thế nào ạ?)',
    materialUrl: ''
  },
  {
    id: 'nt-v5',
    term: 'お先に失礼いたします',
    reading: 'おさきにしつれいいたします',
    meaning: 'Tôi xin phép về trước ạ (chào khi tan ca)',
    track: 'N5-N4 Nền tảng',
    nuance: 'Câu chào văn hóa công sở bắt buộc khi kết thúc ca làm việc trước đồng nghiệp.',
    example: '本日の業務が終わりましたので、お先に失礼いたします。(Công việc hôm nay đã xong nên tôi xin phép về trước ạ.)',
    materialUrl: 'https://drive.google.com'
  },
  {
    id: 'nt-v6',
    term: '導入（どうにゅう）と練習（れんしゅう）のバランス',
    reading: 'どうにゅうとれんしゅうのバランス',
    meaning: 'Cân bằng giữa phần dẫn nhập kiến thức và phần thực hành',
    track: 'Giáo án Đào tạo Giáo viên',
    nuance: 'Thuật ngữ sư phạm dành cho giáo viên Nhất Tâm: Giữ phần giải thích ngắn gọn (15 phút) để tối đa hóa thời gian luyện nói của học viên.',
    example: '授業では文法の説明を短くし、会話練習の時間を増やしましょう。(Trong giờ học hãy rút ngắn phần giải thích ngữ pháp và tăng thời gian luyện hội thoại.)',
    materialUrl: 'https://drive.google.com'
  }
];

const INITIAL_CLASSES = [
  {
    id: 'nt-class-1',
    name: 'Lớp N5-N4 Nền Tảng & Giao Tiếp Đời Sống (K12)',
    level: 'N5 - N4 Nền tảng',
    teacher: 'GV Thiện nguyện Minh Anh',
    schedule: 'Thứ 3 & Thứ 5 • 19:30 - 20:45 (Giờ VN) / 21:30 - 22:45 (Giờ Nhật)',
    teamsUrl: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_NhatTam_K12_NenTang',
    materialUrl: 'https://drive.google.com',
    backupRoomSlug: 'NhatTamJapanese-K12-NenTang',
    description:
      'Xây dựng nền tảng phát âm chuẩn, mẫu câu giao tiếp sinh hoạt hằng ngày tại Nhật và phản xạ nghe nói cơ bản.',
    students: [
      { id: 'st-1', name: 'Nguyễn Minh Tuấn', fbNick: 'fb.com/minhtuan.jp', note: 'Chăm chỉ, phát âm rõ.' },
      { id: 'st-2', name: 'Trần Thị Lan Anh', fbNick: 'fb.com/lananh.tran', note: 'Đang ôn tập trợ từ và chia thể động từ.' },
      { id: 'st-3', name: 'Lê Hoàng Nam', fbNick: 'fb.com/hoangnam.le', note: 'Học viên mới tham gia từ Fanpage.' }
    ]
  },
  {
    id: 'nt-class-2',
    name: 'Tiếng Nhật Chuyên Ngành Kaigo & Phúc Lợi Thực Chiến',
    level: 'Tiếng Nhật Phúc lợi / Kaigo',
    teacher: 'Admin & Đội ngũ GV Chuyên môn',
    schedule: 'Thứ 7 • 19:00 - 20:30 (Giờ VN) / 21:00 - 22:30 (Giờ Nhật)',
    teamsUrl: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_NhatTam_Kaigo_ThucChien',
    materialUrl: 'https://drive.google.com',
    backupRoomSlug: 'NhatTamJapanese-Kaigo-Pro',
    description:
      'Luyện mẫu câu giao tiếp chăm sóc trực tiếp, báo cáo bàn giao ca, kính ngữ mềm mỏng và từ vựng chuyên ngành phúc lợi.',
    students: [
      { id: 'st-4', name: 'Phạm Quỳnh Chi', fbNick: 'fb.com/quynhchi.kaigo', note: 'Đang làm việc tại cơ sở dưỡng lão ở Hyogo.' },
      { id: 'st-5', name: 'Đỗ Văn Hùng', fbNick: 'fb.com/hungdo.jp', note: 'Chuẩn bị thi chứng chỉ chuyên ngành.' }
    ]
  },
  {
    id: 'nt-class-3',
    name: 'Nhóm Bồi Dưỡng Kỹ Năng Giảng Dạy Giáo Viên Thiện Nguyện',
    level: 'Đào tạo Giáo viên Nhất Tâm',
    teacher: 'Admin Phụ Trách Đào Tạo',
    schedule: 'Chủ Nhật • 19:30 - 21:00 (Giờ VN) / 21:30 - 23:00 (Giờ Nhật)',
    teamsUrl: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_NhatTam_DaoTaoGV',
    materialUrl: 'https://drive.google.com',
    backupRoomSlug: 'NhatTamJapanese-TeacherTraining',
    description:
      'Chia sẻ giáo án chuẩn của Nhất Tâm, kỹ thuật dẫn dắt lớp học trực tuyến trên Microsoft Teams và phương pháp sửa lỗi tinh tế cho học viên.',
    students: [
      { id: 'st-6', name: 'GV Thiện nguyện Thanh Thảo', fbNick: 'fb.com/thanhthao.sensei', note: 'Phụ trách lớp N5 tối Thứ 2-4.' },
      { id: 'st-7', name: 'GV Thiện nguyện Hoàng Bách', fbNick: 'fb.com/hoangbach.jp', note: 'Trợ giảng lớp Giao tiếp thực chiến.' }
    ]
  }
];

const ROLEPLAY_SCENARIOS = [
  {
    id: 'welfare',
    title: 'Chăm sóc & Phúc lợi xã hội (Kaigo)',
    persona: '利用者様・ご家族 (Người sử dụng dịch vụ / Gia đình)',
    openingJp:
      'こんにちは。最近少し足腰が弱くなった気がして、毎日の生活が少し不安なんです。相談に乗ってもらえますか？',
    openingVi:
      'Xin chào. Dạo gần đây tôi thấy chân tay hơi yếu đi nên sinh hoạt hằng ngày có chút lo lắng. Bạn có thể tư vấn giúp tôi được không?'
  },
  {
    id: 'office',
    title: 'Giao tiếp công sở & Bàn giao ca',
    persona: '先輩スタッフ (Tiền bối tại nơi làm việc Nhật Bản)',
    openingJp:
      'おはようございます！今日の業務を始める前に、昨日の引き継ぎ事項を確認しましょうか。何か気になることはありますか？',
    openingVi:
      'Chào buổi sáng! Trước khi bắt đầu công việc hôm nay, chúng ta cùng xác nhận nội dung bàn giao hôm qua nhé. Có điểm nào bạn đang bận tâm không?'
  },
  {
    id: 'daily',
    title: 'Đời sống hằng ngày & Thủ tục hành chính',
    persona: '市役所・お店のスタッフ (Nhân viên hành chính / Cửa hàng)',
    openingJp:
      'いらっしゃいませ！本日はどのようなご用件でしょうか。お気軽にお申し付けください。',
    openingVi:
      'Xin chào quý khách! Hôm nay quý khách cần hỗ trợ việc gì ạ? Xin cứ thoải mái cho biết nhé.'
  },
  {
    id: 'interview',
    title: 'Phỏng vấn việc làm tại Nhật',
    persona: '採用担当者 (Nhà tuyển dụng nhân sự)',
    openingJp:
      '本日はお越しいただきありがとうございます。まず、簡単に自己紹介と、これまでのご経験について教えていただけますか？',
    openingVi:
      'Cảm ơn bạn đã đến buổi phỏng vấn hôm nay. Trước tiên, bạn có thể giới thiệu ngắn gọn về bản thân và kinh nghiệm trước đây của mình được không?'
  }
];

// ============================================================================
// HÀM GỌI GEMINI API (CÓ EXPONENTIAL BACKOFF & CHẾ ĐỘ DEMO THÔNG MINH 0Đ)
// ============================================================================
async function callGeminiAPI({ apiKey, systemInstruction, userPrompt, useJson = false }) {
  const cleanKey = (apiKey || '').trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${cleanKey}`;

  const payload = {
    contents: [{ parts: [{ text: userPrompt }] }],
    systemInstruction: systemInstruction ? { parts: [{ text: systemInstruction }] } : undefined,
    generationConfig: useJson
      ? { responseMimeType: 'application/json', temperature: 0.7 }
      : { temperature: 0.7 }
  };

  let delay = 1000;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        if (res.status === 429 && attempt < 2) {
          await new Promise((r) => setTimeout(r, delay));
          delay *= 2;
          continue;
        }
        throw new Error(`HTTP_${res.status}`);
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return { ok: true, text };
      throw new Error('EMPTY_RESPONSE');
    } catch (err) {
      if (attempt === 2) return { ok: false, error: err.message };
      await new Promise((r) => setTimeout(r, delay));
      delay *= 2;
    }
  }
  return { ok: false, error: 'UNKNOWN' };
}

// ============================================================================
// COMPONENT CHÍNH: NHẬT NGỮ NHẤT TÂM
// ============================================================================
export default function App() {
  // --- Vai trò người dùng: 'student' (Học viên) | 'teacher' (Giáo viên / Admin) ---
  const [userRole, setUserRole] = useState('teacher');
  const [activeTab, setActiveTab] = useState('classes'); // 'blog' | 'vocab' | 'classes' | 'ai'

  // --- Dữ liệu lưu trữ trên trình duyệt (LocalStorage) ---
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('nhattam_posts_v2');
      return saved ? JSON.parse(saved) : INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  });

  const [vocabList, setVocabList] = useState(() => {
    try {
      const saved = localStorage.getItem('nhattam_vocab_v2');
      return saved ? JSON.parse(saved) : INITIAL_VOCAB;
    } catch {
      return INITIAL_VOCAB;
    }
  });

  const [classes, setClasses] = useState(() => {
    try {
      const saved = localStorage.getItem('nhattam_classes_v2');
      return saved ? JSON.parse(saved) : INITIAL_CLASSES;
    } catch {
      return INITIAL_CLASSES;
    }
  });

  const [geminiApiKey, setGeminiApiKey] = useState(() => {
    try {
      return localStorage.getItem('nhattam_gemini_key_v2') || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('nhattam_posts_v2', JSON.stringify(posts));
    } catch {}
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem('nhattam_vocab_v2', JSON.stringify(vocabList));
    } catch {}
  }, [vocabList]);

  useEffect(() => {
    try {
      localStorage.setItem('nhattam_classes_v2', JSON.stringify(classes));
    } catch {}
  }, [classes]);

  const handleSaveApiKey = (val) => {
    setGeminiApiKey(val);
    try {
      localStorage.setItem('nhattam_gemini_key_v2', val);
    } catch {}
  };

  // --- Modals chung ---
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // --- Toast thông báo ---
  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleResetDemoData = () => {
    setPosts(INITIAL_POSTS);
    setVocabList(INITIAL_VOCAB);
    setClasses(INITIAL_CLASSES);
    localStorage.removeItem('nhattam_posts_v2');
    localStorage.removeItem('nhattam_vocab_v2');
    localStorage.removeItem('nhattam_classes_v2');
    setShowResetConfirm(false);
    showToast('Đã khôi phục toàn bộ dữ liệu mẫu chuẩn của Nhật Ngữ Nhất Tâm!');
  };

  // --- Phát âm tiếng Nhật (ja-JP) ---
  const speakJapanese = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ phát âm tự động.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  // ==========================================================================
  // TAB 1: KINH NGHIỆM & GÓC NHÌN (BLOG & GHI CHÚ ĐÀO TẠO GIÁO VIÊN)
  // ==========================================================================
  const [blogCategory, setBlogCategory] = useState('Tất cả');
  const [blogSearch, setBlogSearch] = useState('');
  const [readingPostId, setReadingPostId] = useState(null);
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPostForm, setNewPostForm] = useState({
    title: '',
    category: 'Kinh nghiệm sống & làm việc tại Nhật',
    summary: '',
    content: ''
  });
  const [commentText, setCommentText] = useState('');

  const readingPost = useMemo(
    () => posts.find((p) => p.id === readingPostId) || null,
    [posts, readingPostId]
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCat = blogCategory === 'Tất cả' || post.category === blogCategory;
      const q = blogSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, blogCategory, blogSearch]);

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostForm.title.trim() || !newPostForm.content.trim()) return;
    const created = {
      id: `nt-post-${Date.now()}`,
      title: newPostForm.title.trim(),
      category: newPostForm.category,
      author: 'GV / Admin Nhất Tâm',
      date: new Date().toLocaleDateString('vi-VN'),
      readTime: `${Math.max(2, Math.ceil(newPostForm.content.split(' ').length / 180))} phút đọc`,
      summary:
        newPostForm.summary.trim() || newPostForm.content.trim().slice(0, 140) + '...',
      content: newPostForm.content.trim(),
      comments: []
    };
    setPosts((prev) => [created, ...prev]);
    setNewPostForm({
      title: '',
      category: 'Kinh nghiệm sống & làm việc tại Nhật',
      summary: '',
      content: ''
    });
    setShowNewPostModal(false);
    showToast('Đã xuất bản bài chia sẻ mới lên cổng Nhất Tâm!');
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !readingPost) return;
    const newCmt = {
      id: `cmt-${Date.now()}`,
      author: userRole === 'teacher' ? 'GV / Admin Nhất Tâm' : 'Học viên Nhất Tâm',
      text: commentText.trim(),
      time: 'Vừa xong'
    };
    setPosts((prev) =>
      prev.map((p) =>
        p.id === readingPost.id ? { ...p, comments: [...(p.comments || []), newCmt] } : p
      )
    );
    setCommentText('');
    showToast('Đã gửi bình luận thảo luận!');
  };

  // ==========================================================================
  // TAB 2: KHO GIÁO ÁN, TỪ VỰNG & LUYỆN TẬP
  // ==========================================================================
  const [vocabMode, setVocabMode] = useState('list'); // 'list' | 'flashcard' | 'quiz'
  const [vocabTrackFilter, setVocabTrackFilter] = useState('Tất cả');
  const [showAddVocabModal, setShowAddVocabModal] = useState(false);
  const [newVocabForm, setNewVocabForm] = useState({
    term: '',
    reading: '',
    meaning: '',
    track: 'N5-N4 Nền tảng',
    nuance: '',
    example: '',
    materialUrl: ''
  });

  // Flashcards + Đánh dấu đã thuộc
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredIds, setMasteredIds] = useState([]);

  // Quiz 5 câu tự chấm điểm
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filteredVocab = useMemo(() => {
    if (vocabTrackFilter === 'Tất cả') return vocabList;
    return vocabList.filter((v) => v.track === vocabTrackFilter);
  }, [vocabList, vocabTrackFilter]);

  const handleAddVocab = (e) => {
    e.preventDefault();
    if (!newVocabForm.term.trim() || !newVocabForm.meaning.trim()) return;
    const created = {
      id: `nt-v-${Date.now()}`,
      term: newVocabForm.term.trim(),
      reading: newVocabForm.reading.trim() || 'Đang cập nhật phiên âm',
      meaning: newVocabForm.meaning.trim(),
      track: newVocabForm.track,
      nuance: newVocabForm.nuance.trim() || 'Mẫu câu giao tiếp thực tế trong giáo trình Nhất Tâm.',
      example: newVocabForm.example.trim(),
      materialUrl: newVocabForm.materialUrl.trim()
    };
    setVocabList((prev) => [created, ...prev]);
    setNewVocabForm({
      term: '',
      reading: '',
      meaning: '',
      track: 'N5-N4 Nền tảng',
      nuance: '',
      example: '',
      materialUrl: ''
    });
    setShowAddVocabModal(false);
    showToast('Đã thêm từ vựng & link giáo án vào Kho Nhất Tâm!');
  };

  const toggleMastered = (id) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const quizQuestions = useMemo(() => {
    const sample = vocabList.slice(0, 5);
    return sample.map((item, idx) => {
      const distractors = vocabList
        .filter((v) => v.id !== item.id)
        .slice(0, 3)
        .map((v) => v.meaning);
      const options = [item.meaning, ...distractors].sort((a, b) => a.localeCompare(b));
      return {
        id: `q-${item.id}-${idx}`,
        term: item.term,
        reading: item.reading,
        correct: item.meaning,
        options
      };
    });
  }, [vocabList]);

  const quizScore = useMemo(() => {
    return quizQuestions.reduce((acc, q) => (quizAnswers[q.id] === q.correct ? acc + 1 : acc), 0);
  }, [quizQuestions, quizAnswers]);

  // ==========================================================================
  // TAB 3: LỚP HỌC & KẾT NỐI MICROSOFT TEAMS (+ PHÒNG DỰ PHÒNG JITSI)
  // ==========================================================================
  const [backupCallClassId, setBackupCallClassId] = useState(null);
  const [isBackupExpanded, setIsBackupExpanded] = useState(false);
  const [managingClassId, setManagingClassId] = useState(null);
  const [showNewClassModal, setShowNewClassModal] = useState(false);
  const [newClassForm, setNewClassForm] = useState({
    name: '',
    level: 'N5 - N4 Nền tảng',
    teacher: 'GV Thiện nguyện Nhất Tâm',
    schedule: '',
    teamsUrl: 'https://teams.microsoft.com/l/meetup-join/',
    materialUrl: 'https://drive.google.com',
    description: ''
  });
  const [newStudentForm, setNewStudentForm] = useState({ name: '', fbNick: '', note: '' });
  const [copiedClassId, setCopiedClassId] = useState(null);

  const backupCallClass = useMemo(
    () => classes.find((c) => c.id === backupCallClassId) || null,
    [classes, backupCallClassId]
  );

  const managingClass = useMemo(
    () => classes.find((c) => c.id === managingClassId) || null,
    [classes, managingClassId]
  );

  const handleCreateClass = (e) => {
    e.preventDefault();
    if (!newClassForm.name.trim()) return;
    const slugBase = newClassForm.name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 16);
    const created = {
      id: `nt-class-${Date.now()}`,
      name: newClassForm.name.trim(),
      level: newClassForm.level.trim() || 'Tổng hợp',
      teacher: newClassForm.teacher.trim() || 'GV Thiện nguyện Nhất Tâm',
      schedule: newClassForm.schedule.trim() || 'Linh hoạt theo tuần',
      teamsUrl: newClassForm.teamsUrl.trim() || 'https://teams.microsoft.com',
      materialUrl: newClassForm.materialUrl.trim(),
      backupRoomSlug: `NhatTam-${slugBase || 'LopHoc'}-${Math.floor(100 + Math.random() * 900)}`,
      description:
        newClassForm.description.trim() || 'Lớp học tiếng Nhật thiện nguyện trực tuyến qua Microsoft Teams.',
      students: []
    };
    setClasses((prev) => [created, ...prev]);
    setNewClassForm({
      name: '',
      level: 'N5 - N4 Nền tảng',
      teacher: 'GV Thiện nguyện Nhất Tâm',
      schedule: '',
      teamsUrl: 'https://teams.microsoft.com/l/meetup-join/',
      materialUrl: 'https://drive.google.com',
      description: ''
    });
    setShowNewClassModal(false);
    showToast(`Đã tạo lớp "${created.name}" gắn link Microsoft Teams!`);
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!managingClass || !newStudentForm.name.trim()) return;
    const st = {
      id: `st-${Date.now()}`,
      name: newStudentForm.name.trim(),
      fbNick: newStudentForm.fbNick.trim() || 'Thành viên Fanpage Nhất Tâm',
      note: newStudentForm.note.trim() || 'Học viên lớp thiện nguyện.'
    };
    setClasses((prev) =>
      prev.map((c) =>
        c.id === managingClass.id ? { ...c, students: [...(c.students || []), st] } : c
      )
    );
    setNewStudentForm({ name: '', fbNick: '', note: '' });
    showToast(`Đã thêm học viên ${st.name} vào lớp!`);
  };

  const handleRemoveStudent = (studentId) => {
    if (!managingClass) return;
    setClasses((prev) =>
      prev.map((c) =>
        c.id === managingClass.id
          ? { ...c, students: (c.students || []).filter((s) => s.id !== studentId) }
          : c
      )
    );
    showToast('Đã xóa học viên khỏi danh sách lớp.');
  };

  const handleCopyFacebookInvite = (cls) => {
    const inviteMsg = `🌸 [NHẬT NGỮ NHẤT TÂM - THÔNG BÁO VÀO LỚP HỌC MIỄN PHÍ] 🌸
📚 Lớp học: ${cls.name}
👩‍🏫 Phụ trách: ${cls.teacher}
⏰ Lịch học: ${cls.schedule}
🔗 Link vào lớp trực tiếp trên Microsoft Teams: ${cls.teamsUrl}
📂 Giáo án & Tài liệu buổi học: ${cls.materialUrl || 'Xem trong App Nhật Ngữ Nhất Tâm'}

👉 Lưu ý: Các bạn mở link App Nhất Tâm bằng trình duyệt Safari (iPhone) hoặc Chrome (Android) bên ngoài Facebook để cài App về máy và vào lớp mượt nhất nhé!`;

    navigator.clipboard?.writeText(inviteMsg).catch(() => {});
    setCopiedClassId(cls.id);
    showToast('Đã sao chép mẫu tin nhắn mời chuẩn để dán vào Facebook Messenger / Fanpage!');
    setTimeout(() => setCopiedClassId(null), 2800);
  };

  // ==========================================================================
  // TAB 4: TRỢ LÝ AI NHẤT TÂM (GIA SƯ HỌC VIÊN & TRỢ LÝ SOẠN GIÁO ÁN GV)
  // ==========================================================================
  const [aiMode, setAiMode] = useState('studentTutor'); // 'studentTutor' | 'teacherLesson'
  const [studentSubTool, setStudentSubTool] = useState('roleplay'); // 'roleplay' | 'sentenceCheck'

  // 4A. Học viên: Luyện hội thoại nhập vai
  const [scenarioId, setScenarioId] = useState(ROLEPLAY_SCENARIOS[0].id);
  const currentScenario = useMemo(
    () => ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) || ROLEPLAY_SCENARIOS[0],
    [scenarioId]
  );

  const [chatHistory, setChatHistory] = useState([
    {
      id: 'init-rp',
      sender: 'ai',
      jp: ROLEPLAY_SCENARIOS[0].openingJp,
      vi: ROLEPLAY_SCENARIOS[0].openingVi,
      tip: 'Gợi ý: Bạn có thể trả lời bằng tiếng Nhật đơn giản hoặc gõ ý tiếng Việt để Gia sư AI hướng dẫn cách nói tự nhiên.'
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef(null);

  const handleSelectScenario = (id) => {
    const sc = ROLEPLAY_SCENARIOS.find((s) => s.id === id) || ROLEPLAY_SCENARIOS[0];
    setScenarioId(sc.id);
    setChatHistory([
      {
        id: `init-${Date.now()}`,
        sender: 'ai',
        jp: sc.openingJp,
        vi: sc.openingVi,
        tip: 'Hãy nhập câu phản hồi của bạn bên dưới nhé!'
      }
    ]);
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;
    const text = chatInput.trim();
    setChatHistory((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text }]);
    setChatInput('');
    setIsChatLoading(true);

    const systemPrompt = `Bạn là Gia sư AI của Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm, đang đóng vai "${currentScenario.persona}" trong bối cảnh "${currentScenario.title}".
Trả về JSON gồm đúng 3 trường:
- "replyJp": Câu đối đáp tiếng Nhật tự nhiên tiếp theo của nhân vật.
- "replyVi": Bản dịch tiếng Việt dễ hiểu.
- "tip": Nhận xét ngắn bằng tiếng Việt về câu học viên vừa nói và gợi ý 1 mẫu câu tiếng Nhật tự nhiên/lịch sự hơn (kèm phiên âm Hiragana).`;

    const res = await callGeminiAPI({
      apiKey: geminiApiKey,
      systemInstruction: systemPrompt,
      userPrompt: `Học viên vừa nói: "${text}"`,
      useJson: true
    });

    if (res.ok) {
      try {
        const parsed = JSON.parse(res.text);
        setChatHistory((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            jp: parsed.replyJp || 'ありがとうございます。よく分かりました！',
            vi: parsed.replyVi || 'Cảm ơn bạn, tôi đã hiểu rõ rồi ạ!',
            tip: parsed.tip || 'Gợi ý: Hãy thêm "〜のですが" ở cuối câu để lời nói mềm mại hơn.'
          }
        ]);
      } catch {
        setChatHistory((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            jp: 'なるほど、そうですね。もう少し詳しく教えていただけますか？',
            vi: 'Ra là vậy. Bạn có thể nói rõ hơn một chút được không?',
            tip: res.text
          }
        ]);
      }
    } else {
      // Chế độ Demo thông minh 0đ hoạt động ngay khi chưa có API Key
      const fallbackMap = {
        welfare: {
          jp: 'お話を聞いてくださって安心しました。無理のない範囲で、少しずつ進めていきたいです。',
          vi: 'Nghe bạn nói vậy tôi thấy yên tâm rồi. Tôi muốn tiến hành từng bước trong khả năng không quá sức.',
          tip: `Chế độ Demo Nhất Tâm: Với ý "${text}", mẫu câu tạo sự tin cậy cao với người cao tuổi là: 「お気持ちはよく分かります。一緒に考えていきましょう。」 (Tôi rất hiểu cảm giác của bác. Chúng ta hãy cùng suy nghĩ nhé).`
        },
        office: {
          jp: 'ご報告ありがとうございます。とても助かります！午後の予定についても共有していただけますか？',
          vi: 'Cảm ơn bạn đã báo cáo. Rất hữu ích ạ! Bạn có thể chia sẻ thêm về lịch trình buổi chiều được không?',
          tip: `Chế độ Demo Nhất Tâm: Trong công sở, hãy mở đầu báo cáo bằng 「お疲れ様です。〇〇の件でご報告いたします。」 để thể hiện tác phong chuyên nghiệp.`
        },
        daily: {
          jp: 'かしこまりました！では、こちらの書類にご記入をお願いいたします。',
          vi: 'Tôi đã rõ ạ! Vậy xin quý khách vui lòng điền vào giấy tờ này.',
          tip: `Chế độ Demo Nhất Tâm: Khi nhờ hỗ trợ tại quầy thủ tục, dùng 「〜をお願いできますでしょうか？」 sẽ lịch sự và tự nhiên hơn 「〜してください」.`
        },
        interview: {
          jp: '素晴らしいご経験ですね！そのお仕事の中で、一番大切にされていたことは何ですか？',
          vi: 'Kinh nghiệm tuyệt vời quá! Trong công việc đó, điều bạn coi trọng nhất là gì?',
          tip: `Chế độ Demo Nhất Tâm: Khi phỏng vấn, nên dùng 「〜ております」 thay cho 「〜ています」 để tăng độ trang trọng.`
        }
      };
      const fb = fallbackMap[scenarioId] || fallbackMap.welfare;
      setChatHistory((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'ai', jp: fb.jp, vi: fb.vi, tip: fb.tip }
      ]);
    }

    setIsChatLoading(false);
    setTimeout(() => chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  // 4B. Học viên: Sửa câu & Phân tích độ lịch sự
  const [sentenceInput, setSentenceInput] = useState('');
  const [sentenceTarget, setSentenceTarget] = useState('Đồng nghiệp / Tiền bối tại nơi làm việc');
  const [sentenceAnalysis, setSentenceAnalysis] = useState(null);
  const [isAnalyzingSentence, setIsAnalyzingSentence] = useState(false);

  const handleCheckSentence = async (e) => {
    e.preventDefault();
    if (!sentenceInput.trim() || isAnalyzingSentence) return;
    setIsAnalyzingSentence(true);

    const systemPrompt = `Bạn là giáo viên tiếng Nhật tận tâm của Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Hãy kiểm tra câu học viên nhập vào khi giao tiếp với "${sentenceTarget}".
Trả về JSON gồm đúng 3 trường:
- "feedback": Nhận xét rõ ràng bằng tiếng Việt về ngữ pháp và sắc thái.
- "politeness": Đánh giá mức độ lịch sự hiện tại.
- "alternatives": Mảng 3 object { "label": mức độ sắc thái, "jp": câu tiếng Nhật chuẩn, "reading": Hiragana, "usage": giải thích ngữ cảnh dùng }.`;

    const res = await callGeminiAPI({
      apiKey: geminiApiKey,
      systemInstruction: systemPrompt,
      userPrompt: `Câu học viên nhập: "${sentenceInput.trim()}"`,
      useJson: true
    });

    if (res.ok) {
      try {
        setSentenceAnalysis(JSON.parse(res.text));
      } catch {
        setSentenceAnalysis({
          feedback: res.text,
          politeness: 'Phân tích chi tiết',
          alternatives: []
        });
      }
    } else {
      setSentenceAnalysis({
        feedback: `Câu "${sentenceInput.trim()}" đã truyền tải được ý chính. Khi nói với "${sentenceTarget}", bạn nên bổ sung từ đệm mở đầu hoặc chuyển đuôi câu sang thể yêu cầu nhẹ nhàng để tránh nghe quá trực diện.`,
        politeness: 'Lịch sự cơ bản (Có thể nâng cấp sắc thái tự nhiên hơn)',
        alternatives: [
          {
            label: '1. Tự nhiên với đồng nghiệp ngang hàng',
            jp: 'ちょっと確認してもいいですか？',
            reading: 'ちょっとかくにんしてもいいですか？',
            usage: 'Dùng khi hỏi nhanh đồng nghiệp trong lúc làm việc.'
          },
          {
            label: '2. Lịch sự chuẩn mực với tiền bối / khách hàng',
            jp: '念のため、確認させていただけますか。',
            reading: 'ねんのため、かくにんさせていただけますか。',
            usage: 'Dùng khi muốn xác nhận lại thông tin mà vẫn giữ sự tôn trọng cao.'
          },
          {
            label: '3. Kính ngữ trang trọng với cấp trên',
            jp: '恐れ入りますが、ご確認いただけますでしょうか。',
            reading: 'おそれいりますが、ごかくにんいただけますでしょうか。',
            usage: 'Dùng trong báo cáo chính thức hoặc trao đổi với quản lý.'
          }
        ]
      });
    }
    setIsAnalyzingSentence(false);
  };

  // 4C. Giáo viên / Admin: Trợ lý Soạn Giáo Án từ tài liệu có sẵn của Nhất Tâm
  const [teacherRawNote, setTeacherRawNote] = useState(
    'Bài 12 - Giao tiếp bàn giao ca & Hỏi thăm sức khỏe:\nNgữ pháp trọng tâm: 〜ていただけますか (Nhờ vả lịch sự) và 〜なさらないでください (Khuyên nhủ tôn trọng).\nTừ vựng cốt lõi: 状況を共有する, 無理をなさらないでください, ご気分はいかがですか.'
  );
  const [teacherTargetLevel, setTeacherTargetLevel] = useState('Lớp N5-N4 & Giao tiếp thực chiến');
  const [teacherLessonOutput, setTeacherLessonOutput] = useState(null);
  const [isBuildingLesson, setIsBuildingLesson] = useState(false);

  const handleBuildTeacherLesson = async (e) => {
    e.preventDefault();
    if (!teacherRawNote.trim() || isBuildingLesson) return;
    setIsBuildingLesson(true);

    const systemPrompt = `Bạn là Trợ lý Đào tạo Giáo viên của Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Từ giáo án thô giáo viên dán vào cho đối tượng "${teacherTargetLevel}", hãy soạn hướng dẫn giảng dạy dễ hiểu và trích xuất thẻ từ vựng.
Trả về JSON gồm đúng 4 trường:
- "explanationForVi": Cách giải thích mẫu câu/ngữ pháp thật dễ hiểu, gần gũi cho học viên Việt Nam (tiếng Việt).
- "commonMistakes": 2 lỗi sai học viên Việt hay mắc phải và cách giáo viên sửa nhẹ nhàng trên Microsoft Teams.
- "classroomActivity": 1 hoạt động luyện nói 10 phút trên Microsoft Teams để học viên tương tác sôi nổi.
- "vocabCards": Mảng 2–3 object { "term": tiếng Nhật, "reading": Hiragana, "meaning": nghĩa tiếng Việt, "track": "${teacherTargetLevel}", "nuance": sắc thái sử dụng, "example": 1 câu ví dụ thực tế }.`;

    const res = await callGeminiAPI({
      apiKey: geminiApiKey,
      systemInstruction: systemPrompt,
      userPrompt: `Nội dung giáo án của Nhất Tâm:\n${teacherRawNote.trim()}`,
      useJson: true
    });

    if (res.ok) {
      try {
        setTeacherLessonOutput(JSON.parse(res.text));
      } catch {
        setTeacherLessonOutput(null);
        showToast('Định dạng phản hồi chưa chuẩn, thầy/cô vui lòng bấm tạo lại nhé.');
      }
    } else {
      // Demo thông minh cho Giáo viên Nhất Tâm
      setTeacherLessonOutput({
        explanationForVi:
          'Thay vì phân tích công thức chia động từ quá dài, giáo viên hãy đưa ra 2 tình huống đối lập: nói với bạn thân vs. nói với tiền bối/người cao tuổi. Nhấn mạnh rằng "〜ていただけますか" giống như thêm chữ "giúp em/giúp cháu với được không ạ" trong tiếng Việt.',
        commonMistakes:
          '1. Học viên hay dùng nhầm "〜てください" với cấp trên hoặc người cao tuổi (nghe giống mệnh lệnh).\n2. Quên đọc nối âm tự nhiên khi thực hành hội thoại. Giáo viên nên đọc mẫu chậm 2 lần và mời 2 bạn đóng vai trên Microsoft Teams.',
        classroomActivity:
          'Hoạt động "Đổi vai trong 5 phút" trên Microsoft Teams: Giáo viên chiếu tình huống (VD: xin xác nhận lịch làm việc hoặc hỏi thăm sức khỏe), chia cặp học viên A (người Việt) và B (tiền bối Nhật) để thực hành đối đáp trực tiếp.',
        vocabCards: [
          {
            term: '状況を共有する',
            reading: 'じょうきょうをきょうゆうする',
            meaning: 'Chia sẻ tình hình / Cập nhật thông tin chung cho nhóm',
            track: 'Giao tiếp thực chiến',
            nuance: 'Dùng trong họp giao ban hoặc bàn giao ca.',
            example: 'チーム全員で現在の状況を共有しましょう。'
          },
          {
            term: '無理をなさらないでください',
            reading: 'むりをなさらないでください',
            meaning: 'Xin đừng cố quá sức nhé',
            track: 'Tiếng Nhật Phúc lợi / Kaigo',
            nuance: 'Kính ngữ tôn trọng thể hiện sự quan tâm chân thành.',
            example: '体調が優れないときは、無理をなさらないでください。'
          }
        ]
      });
    }
    setIsBuildingLesson(false);
  };

  const handlePushAiCardsToBank = () => {
    if (!teacherLessonOutput?.vocabCards?.length) return;
    const newCards = teacherLessonOutput.vocabCards.map((c, idx) => ({
      id: `nt-ai-${Date.now()}-${idx}`,
      term: c.term,
      reading: c.reading || '',
      meaning: c.meaning,
      track: c.track || 'Giao tiếp thực chiến',
      nuance: c.nuance || 'Trích xuất từ giáo án Nhất Tâm.',
      example: c.example || '',
      materialUrl: ''
    }));
    setVocabList((prev) => [...newCards, ...prev]);
    showToast(`Đã lưu ${newCards.length} thẻ từ vựng vào Tab "Kho Giáo Án & Từ Vựng"!`);
  };

  // ==========================================================================
  // GIAO DIỆN NGƯỜI DÙNG (MOBILE-FIRST, TỐI ƯU KHI MỞ TỪ FACEBOOK FANPAGE)
  // ==========================================================================
  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 flex flex-col font-sans pb-20 sm:pb-0">
      {/* Toast thông báo */}
      {toast && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto z-50 flex items-center gap-2.5 bg-indigo-950 text-white px-4 py-3 rounded-xl shadow-xl border border-indigo-700">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* HEADER THƯƠNG HIỆU NHẬT NGỮ NHẤT TÂM                                 */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-3 gap-3">
            {/* Logo & Tên Cộng Đồng */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-teal-700 flex items-center justify-center text-white shadow-md shrink-0">
                <HeartHandshake className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-extrabold text-indigo-950 tracking-tight">
                    Nhật Ngữ Nhất Tâm
                  </h1>
                  <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Cộng đồng Thiện nguyện • 100% Miễn phí
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Hệ sinh thái Học tập, Đào tạo Giáo viên & Kết nối Cộng đồng Miễn phí
                </p>
              </div>
            </div>

            {/* Các nút tiện ích: Tải App về máy (PWA) & Chuyển vai trò */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowInstallModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold shadow-xs transition"
              >
                <Smartphone className="w-4 h-4" />
                <span>Tải App về máy (0đ)</span>
              </button>

              {/* Chuyển đổi vai trò Học viên / Giáo viên-Admin */}
              <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200">
                <button
                  onClick={() => {
                    setUserRole('student');
                    showToast('Đang xem giao diện dành cho Học viên Nhất Tâm');
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    userRole === 'student'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Học viên</span>
                </button>
                <button
                  onClick={() => {
                    setUserRole('teacher');
                    showToast('Đang xem giao diện dành cho Giáo viên / Admin');
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    userRole === 'teacher'
                      ? 'bg-indigo-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>GV / Admin</span>
                </button>
              </div>
            </div>
          </div>

          {/* Thanh điều hướng Desktop (4 Tab chính) */}
          <nav className="hidden sm:flex items-center gap-2 pb-2.5 pt-1">
            <button
              onClick={() => setActiveTab('classes')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'classes'
                  ? 'bg-indigo-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Lớp học & MS Teams</span>
              <span
                className={`px-1.5 py-0.5 text-xs rounded-full ${
                  activeTab === 'classes'
                    ? 'bg-white/20 text-white'
                    : 'bg-indigo-100 text-indigo-900'
                }`}
              >
                {classes.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('vocab')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'vocab'
                  ? 'bg-indigo-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>Kho Giáo Án & Từ Vựng</span>
            </button>

            <button
              onClick={() => setActiveTab('blog')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'blog'
                  ? 'bg-indigo-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-stone-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Kinh nghiệm & Đào tạo GV</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'ai'
                  ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white shadow-sm'
                  : 'bg-teal-50 text-teal-900 hover:bg-teal-100 border border-teal-200'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>Trợ Lý AI Nhất Tâm</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Thanh điều hướng dưới cùng cho Mobile (Tối ưu khi mở từ Facebook điện thoại) */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200 grid grid-cols-4 py-1.5 px-1 shadow-lg">
        <button
          onClick={() => setActiveTab('classes')}
          className={`flex flex-col items-center justify-center py-1 rounded-lg text-[11px] font-semibold ${
            activeTab === 'classes' ? 'text-indigo-900 bg-indigo-50' : 'text-slate-500'
          }`}
        >
          <Video className="w-5 h-5 mb-0.5" />
          <span>Lớp Teams</span>
        </button>
        <button
          onClick={() => setActiveTab('vocab')}
          className={`flex flex-col items-center justify-center py-1 rounded-lg text-[11px] font-semibold ${
            activeTab === 'vocab' ? 'text-indigo-900 bg-indigo-50' : 'text-slate-500'
          }`}
        >
          <Languages className="w-5 h-5 mb-0.5" />
          <span>Giáo án</span>
        </button>
        <button
          onClick={() => setActiveTab('blog')}
          className={`flex flex-col items-center justify-center py-1 rounded-lg text-[11px] font-semibold ${
            activeTab === 'blog' ? 'text-indigo-900 bg-indigo-50' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span>Kinh nghiệm</span>
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`flex flex-col items-center justify-center py-1 rounded-lg text-[11px] font-semibold ${
            activeTab === 'ai' ? 'text-teal-800 bg-teal-50' : 'text-slate-500'
          }`}
        >
          <Bot className="w-5 h-5 mb-0.5" />
          <span>Trợ lý AI</span>
        </button>
      </nav>

      {/* ==================================================================== */}
      {/* NỘI DUNG CHÍNH THEO TỪNG TAB                                         */}
      {/* ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ------------------------------------------------------------------ */}
        {/* TAB 3 (MẶC ĐỊNH): LỚP HỌC & KẾT NỐI MICROSOFT TEAMS                */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'classes' && (
          <div className="space-y-6">
            {/* Banner kết nối Microsoft Teams & Fanpage Facebook */}
            <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-teal-800 rounded-2xl p-6 sm:p-7 text-white shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-semibold">
                    Kết nối trực tiếp Microsoft Teams
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-medium">
                    Dành riêng cho Học viên & GV Nhật Ngữ Nhất Tâm
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  Lớp Học Trực Tuyến Nhất Tâm
                </h2>
                <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
                  Giữ nguyên thói quen học tập trên <strong>Microsoft Teams</strong>. Chọn đúng lớp của bạn để mở ngay phòng học Teams, xem giáo án đi kèm hoặc sao chép thông báo gửi lên nhóm Facebook.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                {userRole === 'teacher' && (
                  <button
                    onClick={() => setShowNewClassModal(true)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-md transition"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Tạo lớp học mới</span>
                  </button>
                )}
                <button
                  onClick={() => setShowInstallModal(true)}
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Hướng dẫn tải từ Fanpage</span>
                </button>
              </div>
            </div>

            {/* Khung phòng họp Web Call dự phòng (Jitsi Meet) nếu giáo viên/học viên cần gọi gấp trên trình duyệt */}
            {backupCallClass && (
              <div className="bg-white rounded-2xl border-2 border-teal-300 p-4 sm:p-5 shadow-lg space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-600 animate-ping" />
                    <h3 className="font-bold text-base sm:text-lg text-slate-900">
                      Phòng họp dự phòng trên Web: {backupCallClass.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsBackupExpanded(!isBackupExpanded)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold"
                    >
                      {isBackupExpanded ? (
                        <>
                          <Minimize2 className="w-3.5 h-3.5" />
                          <span>Thu gọn</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Phóng to</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setBackupCallClassId(null)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-100 text-rose-800 text-xs font-semibold"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Đóng phòng dự phòng</span>
                    </button>
                  </div>
                </div>

                <div
                  className={`w-full ${
                    isBackupExpanded ? 'h-[580px]' : 'h-[430px]'
                  } rounded-xl overflow-hidden bg-slate-900`}
                >
                  <iframe
                    title={`Backup Call ${backupCallClass.name}`}
                    src={`https://meet.jit.si/${backupCallClass.backupRoomSlug}#config.prejoinPageEnabled=false&userInfo.displayName="${encodeURIComponent(
                      userRole === 'teacher' ? 'GV Nhất Tâm' : 'Học viên Nhất Tâm'
                    )}"`}
                    allow="camera; microphone; fullscreen; display-capture; autoplay"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            )}

            {/* Lưới danh sách các lớp học */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {classes.map((cls) => (
                <div
                  key={cls.id}
                  className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-900 border border-indigo-100">
                        {cls.level}
                      </span>
                      <span className="text-xs font-semibold text-teal-800 bg-teal-50 px-2.5 py-1 rounded-full">
                        {(cls.students || []).length} học viên
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{cls.name}</h3>

                    <div className="space-y-1 text-xs text-slate-600">
                      <p className="font-semibold text-indigo-900 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>Phụ trách: {cls.teacher}</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <Calendar className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>{cls.schedule}</span>
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{cls.description}</p>

                    {/* Liên kết Giáo án Google Drive / PDF có sẵn của Nhất Tâm */}
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-2 text-xs">
                      {cls.materialUrl ? (
                        <a
                          href={cls.materialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-teal-800 hover:underline truncate"
                        >
                          <FolderOpen className="w-4 h-4 shrink-0" />
                          <span>Mở Giáo án / Tài liệu lớp</span>
                        </a>
                      ) : (
                        <span className="text-slate-400">Chưa gắn link giáo án</span>
                      )}

                      <button
                        onClick={() => handleCopyFacebookInvite(cls)}
                        title="Sao chép thông báo mời học viên dán vào Facebook"
                        className="inline-flex items-center gap-1 text-indigo-800 hover:text-indigo-950 font-bold shrink-0"
                      >
                        {copiedClassId === cls.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Chép mời FB</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Các nút hành động của lớp */}
                  <div className="space-y-2 pt-3 border-t border-stone-100">
                    <a
                      href={cls.teamsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-indigo-700 hover:bg-indigo-800 text-white font-bold py-2.5 px-4 rounded-xl shadow-xs transition"
                    >
                      <Video className="w-4 h-4" />
                      <span>Vào lớp qua Microsoft Teams</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setBackupCallClassId(cls.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex items-center justify-center gap-1.5 bg-teal-50 hover:bg-teal-100 text-teal-900 font-semibold py-2 px-2.5 rounded-xl text-xs border border-teal-200 transition"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Call dự phòng</span>
                      </button>

                      <button
                        onClick={() => setManagingClassId(cls.id)}
                        className="flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-semibold py-2 px-2.5 rounded-xl text-xs transition"
                      >
                        <Users className="w-3.5 h-3.5 text-indigo-800" />
                        <span>
                          {userRole === 'teacher' ? 'Thêm HV / Sửa' : 'Thành viên'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: KHO GIÁO ÁN, TỪ VỰNG & LUYỆN TẬP                            */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'vocab' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
              <div>
                <h2 className="text-xl font-bold text-indigo-950">
                  Kho Giáo Án, Từ Vựng & Luyện Tập Nhất Tâm
                </h2>
                <p className="text-sm text-slate-500">
                  Hệ thống hóa từ vựng thực chiến, gắn kèm tài liệu giảng dạy có sẵn, thẻ Flashcard và bài trắc nghiệm tự chấm điểm.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setVocabMode('list')}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                    vocabMode === 'list'
                      ? 'bg-indigo-900 text-white'
                      : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                  }`}
                >
                  Kho học liệu ({vocabList.length})
                </button>
                <button
                  onClick={() => {
                    setVocabMode('flashcard');
                    setCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                    vocabMode === 'flashcard'
                      ? 'bg-indigo-900 text-white'
                      : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                  }`}
                >
                  Flashcards ({masteredIds.length}/{vocabList.length})
                </button>
                <button
                  onClick={() => {
                    setVocabMode('quiz');
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                    vocabMode === 'quiz'
                      ? 'bg-indigo-900 text-white'
                      : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                  }`}
                >
                  Trắc nghiệm 5 câu
                </button>

                {userRole === 'teacher' && (
                  <button
                    onClick={() => setShowAddVocabModal(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Thêm từ vựng / Giáo án</span>
                  </button>
                )}
              </div>
            </div>

            {/* Chế độ 1: Danh sách từ vựng & link giáo án */}
            {vocabMode === 'list' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    'Tất cả',
                    'N5-N4 Nền tảng',
                    'Giao tiếp thực chiến',
                    'Tiếng Nhật Phúc lợi / Kaigo',
                    'Giáo án Đào tạo Giáo viên'
                  ].map((track) => (
                    <button
                      key={track}
                      onClick={() => setVocabTrackFilter(track)}
                      className={`px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                        vocabTrackFilter === track
                          ? 'bg-teal-700 text-white'
                          : 'bg-white border border-stone-200 text-slate-600 hover:bg-stone-100'
                      }`}
                    >
                      {track}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredVocab.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:border-indigo-300 transition space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-900 mb-1.5">
                            {item.track}
                          </span>
                          <h3 className="text-xl font-bold text-slate-900">{item.term}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">{item.reading}</p>
                        </div>

                        <button
                          onClick={() => speakJapanese(item.term)}
                          title="Nghe phát âm tiếng Nhật (ja-JP)"
                          className="p-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 transition shrink-0"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                        <p className="text-sm font-bold text-slate-800">{item.meaning}</p>
                      </div>

                      <div className="text-xs text-slate-600 space-y-1.5">
                        <p>
                          <strong className="text-teal-800">Ngữ cảnh dùng:</strong> {item.nuance}
                        </p>
                        {item.example && (
                          <p className="italic text-slate-700 bg-amber-50/70 p-2 rounded-lg border border-amber-100">
                            Ví dụ: {item.example}
                          </p>
                        )}
                      </div>

                      {item.materialUrl && (
                        <div className="pt-1">
                          <a
                            href={item.materialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:underline"
                          >
                            <FolderOpen className="w-3.5 h-3.5" />
                            <span>Xem tài liệu / Giáo án đính kèm</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Chế độ 2: Thẻ lật Flashcard */}
            {vocabMode === 'flashcard' && vocabList.length > 0 && (
              <div className="max-w-xl mx-auto py-4 space-y-5">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>
                    Thẻ <strong>{cardIndex + 1}</strong> / {vocabList.length}
                  </span>
                  <span className="text-emerald-700 font-semibold">
                    Đã thuộc: {masteredIds.length} / {vocabList.length} thẻ
                  </span>
                </div>

                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="cursor-pointer min-h-[270px] bg-white rounded-3xl border-2 border-indigo-200 shadow-lg p-8 flex flex-col items-center justify-center text-center transition hover:border-indigo-500 select-none"
                >
                  {!isFlipped ? (
                    <div className="space-y-4">
                      <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-semibold">
                        {vocabList[cardIndex].track}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        {vocabList[cardIndex].term}
                      </h3>
                      <p className="text-sm text-slate-500">{vocabList[cardIndex].reading}</p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(vocabList[cardIndex].term);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Nghe phát âm</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                        Nghĩa tiếng Việt & Ngữ cảnh
                      </span>
                      <h4 className="text-xl font-bold text-slate-900">
                        {vocabList[cardIndex].meaning}
                      </h4>
                      <p className="text-sm text-slate-600">{vocabList[cardIndex].nuance}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setIsFlipped(false);
                      setCardIndex((prev) => (prev === 0 ? vocabList.length - 1 : prev - 1));
                    }}
                    className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 hover:bg-stone-100 text-sm font-semibold"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Trước</span>
                  </button>

                  <button
                    onClick={() => toggleMastered(vocabList[cardIndex].id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                      masteredIds.includes(vocabList[cardIndex].id)
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {masteredIds.includes(vocabList[cardIndex].id)
                        ? 'Đã thuộc thẻ này'
                        : 'Đánh dấu đã thuộc'}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setIsFlipped(false);
                      setCardIndex((prev) => (prev + 1) % vocabList.length);
                    }}
                    className="flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-indigo-900 text-white hover:bg-indigo-800 text-sm font-semibold"
                  >
                    <span>Tiếp</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Chế độ 3: Trắc nghiệm 5 câu */}
            {vocabMode === 'quiz' && (
              <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-6">
                <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-indigo-950">
                      Kiểm Tra Nhanh 5 Câu Thực Chiến
                    </h3>
                    <p className="text-xs text-slate-500">Chọn ý nghĩa đúng nhất cho từng mẫu câu</p>
                  </div>
                  {quizSubmitted && (
                    <div className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-950 font-bold text-sm">
                      Điểm: {quizScore} / {quizQuestions.length}
                    </div>
                  )}
                </div>

                <div className="space-y-5">
                  {quizQuestions.map((q, index) => (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900">
                          Câu {index + 1}: <span className="text-indigo-900">{q.term}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => speakJapanese(q.term)}
                          className="p-1.5 text-teal-700 hover:bg-teal-100 rounded-lg"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt) => {
                          const isSelected = quizAnswers[q.id] === opt;
                          const isCorrect = opt === q.correct;
                          let style =
                            'bg-white border-stone-200 hover:border-indigo-400 text-slate-700';
                          if (quizSubmitted) {
                            if (isCorrect)
                              style =
                                'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold';
                            else if (isSelected && !isCorrect)
                              style = 'bg-rose-100 border-rose-400 text-rose-900';
                          } else if (isSelected) {
                            style = 'bg-indigo-50 border-indigo-600 text-indigo-950 font-semibold';
                          }

                          return (
                            <button
                              key={opt}
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`text-left px-4 py-2.5 rounded-xl border text-sm transition ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-3">
                  {quizSubmitted ? (
                    <button
                      onClick={() => {
                        setQuizAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-indigo-900 text-white font-semibold text-sm hover:bg-indigo-800"
                    >
                      Làm lại bài kiểm tra
                    </button>
                  ) : (
                    <button
                      onClick={() => setQuizSubmitted(true)}
                      className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400"
                    >
                      Nộp bài & Xem điểm
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: KINH NGHIỆM & GÓC NHÌN (BLOG & ĐÀO TẠO GIÁO VIÊN)           */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs">
              <div>
                <h2 className="text-xl font-bold text-indigo-950">
                  Kinh Nghiệm Sống, Chuyên Ngành & Đào Tạo Giáo Viên
                </h2>
                <p className="text-sm text-slate-500">
                  Nơi lưu trữ các bài chia sẻ thực tế tại Nhật, tiếng Nhật ngành Phúc lợi và tài liệu hướng dẫn phương pháp giảng dạy cho giáo viên Nhất Tâm.
                </p>
              </div>

              {userRole === 'teacher' && (
                <button
                  onClick={() => setShowNewPostModal(true)}
                  className="flex items-center gap-2 bg-indigo-900 hover:bg-indigo-800 text-white font-semibold px-4 py-2.5 rounded-xl shadow-xs transition shrink-0"
                >
                  <Plus className="w-5 h-5" />
                  <span>Đăng bài / Chia sẻ kinh nghiệm</span>
                </button>
              )}
            </div>

            {/* Lọc theo 4 chuyên mục + Tìm kiếm */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                {[
                  'Tất cả',
                  'Kinh nghiệm sống & làm việc tại Nhật',
                  'Phương pháp giảng dạy (Dành cho GV)',
                  'Tiếng Nhật chuyên ngành Phúc lợi',
                  'Tự học hiệu quả'
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setBlogCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                      blogCategory === cat
                        ? 'bg-teal-700 text-white'
                        : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-64 shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={blogSearch}
                  onChange={(e) => setBlogSearch(e.target.value)}
                  placeholder="Tìm kiếm bài viết..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            {/* Danh sách bài viết */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-900 border border-indigo-100">
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3
                      onClick={() => setReadingPostId(post.id)}
                      className="text-lg font-bold text-slate-900 hover:text-indigo-800 cursor-pointer leading-snug"
                    >
                      {post.title}
                    </h3>

                    <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-stone-100 flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      <p className="font-semibold text-slate-700">{post.author}</p>
                      <p>{post.date}</p>
                    </div>

                    <button
                      onClick={() => setReadingPostId(post.id)}
                      className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:text-teal-950"
                    >
                      <span>Đọc bài & Thảo luận</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 4: TRỢ LÝ AI NHẤT TÂM (HỌC VIÊN 24/7 & GIÁO VIÊN SOẠN GIÁO ÁN)  */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'ai' && (
          <div className="space-y-6">
            {/* Header & Chuyển đổi 2 chế độ AI chuyên biệt */}
            <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-teal-900 rounded-2xl p-6 text-white shadow-md space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-bold">
                      Trợ Lý AI Nhất Tâm • 0đ Vận Hành
                    </span>
                    <span className="text-xs text-emerald-300">
                      {geminiApiKey
                        ? '● Đã kết nối Gemini API Key cá nhân'
                        : '● Đang chạy chế độ Demo thông minh miễn phí'}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold">
                    Gia Sư Học Viên 24/7 & Trợ Lý Soạn Giáo Án Giáo Viên
                  </h2>
                  <p className="text-sm text-slate-300">
                    Hỗ trợ học viên tự luyện hội thoại mọi lúc, đồng thời giúp giáo viên thiện nguyện biến giáo án có sẵn thành hướng dẫn giảng dạy dễ hiểu.
                  </p>
                </div>

                <button
                  onClick={() => setShowApiKeyModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold shrink-0"
                >
                  <Key className="w-4 h-4 text-amber-300" />
                  <span>{geminiApiKey ? 'Đổi Gemini API Key' : 'Gắn API Key miễn phí'}</span>
                </button>
              </div>

              {/* 2 Chế độ chính: Học viên vs Giáo viên */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => setAiMode('studentTutor')}
                  className={`p-4 rounded-xl text-left border transition flex items-start gap-3 ${
                    aiMode === 'studentTutor'
                      ? 'bg-white text-slate-900 border-white shadow-md'
                      : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
                  }`}
                >
                  <GraduationCap
                    className={`w-6 h-6 shrink-0 mt-0.5 ${
                      aiMode === 'studentTutor' ? 'text-teal-700' : 'text-teal-300'
                    }`}
                  />
                  <div>
                    <p className="font-bold text-sm sm:text-base">
                      Chế độ Học viên: Gia sư Tiếng Nhật 24/7
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        aiMode === 'studentTutor' ? 'text-slate-500' : 'text-slate-300'
                      }`}
                    >
                      Luyện hội thoại nhập vai (Kaigo, Công sở, Đời sống) & Sửa câu theo độ lịch sự
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setAiMode('teacherLesson')}
                  className={`p-4 rounded-xl text-left border transition flex items-start gap-3 ${
                    aiMode === 'teacherLesson'
                      ? 'bg-white text-slate-900 border-white shadow-md'
                      : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
                  }`}
                >
                  <Wand2
                    className={`w-6 h-6 shrink-0 mt-0.5 ${
                      aiMode === 'teacherLesson' ? 'text-indigo-700' : 'text-amber-300'
                    }`}
                  />
                  <div>
                    <p className="font-bold text-sm sm:text-base">
                      Chế độ Giáo viên / Admin: Trợ lý Soạn Giáo Án
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        aiMode === 'teacherLesson' ? 'text-slate-500' : 'text-slate-300'
                      }`}
                    >
                      Chuyển giáo án Nhất Tâm thành ghi chú giảng dạy, lỗi sai thường gặp & thẻ từ vựng
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* -------------------------------------------------------------- */}
            {/* CHẾ ĐỘ AI 1: GIA SƯ HỌC VIÊN 24/7                              */}
            {/* -------------------------------------------------------------- */}
            {aiMode === 'studentTutor' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setStudentSubTool('roleplay')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                      studentSubTool === 'roleplay'
                        ? 'bg-teal-700 text-white'
                        : 'bg-white border border-stone-200 text-slate-700'
                    }`}
                  >
                    1. Luyện hội thoại nhập vai thực tế
                  </button>
                  <button
                    onClick={() => setStudentSubTool('sentenceCheck')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                      studentSubTool === 'sentenceCheck'
                        ? 'bg-teal-700 text-white'
                        : 'bg-white border border-stone-200 text-slate-700'
                    }`}
                  >
                    2. Kiểm tra câu & Sắc thái lịch sự
                  </button>
                </div>

                {studentSubTool === 'roleplay' ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs space-y-3">
                      <h3 className="font-bold text-sm text-indigo-950">
                        Chọn bối cảnh luyện nói:
                      </h3>
                      <div className="space-y-2">
                        {ROLEPLAY_SCENARIOS.map((sc) => (
                          <button
                            key={sc.id}
                            onClick={() => handleSelectScenario(sc.id)}
                            className={`w-full text-left p-3 rounded-xl border transition ${
                              scenarioId === sc.id
                                ? 'bg-teal-50 border-teal-600 text-teal-950'
                                : 'bg-stone-50 border-stone-200 hover:bg-stone-100 text-slate-700'
                            }`}
                          >
                            <p className="font-bold text-sm">{sc.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">AI đóng vai: {sc.persona}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-8 bg-white rounded-2xl border border-stone-200 shadow-xs flex flex-col h-[530px]">
                      <div className="p-4 border-b border-stone-100 flex items-center justify-between">
                        <div>
                          <p className="font-bold text-sm text-indigo-950">{currentScenario.title}</p>
                          <p className="text-xs text-slate-500">Đối tác: {currentScenario.persona}</p>
                        </div>
                        <button
                          onClick={() => handleSelectScenario(scenarioId)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-teal-700 px-2.5 py-1.5 rounded-lg bg-stone-100"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Luyện lại từ đầu</span>
                        </button>
                      </div>

                      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/50">
                        {chatHistory.map((msg) =>
                          msg.sender === 'ai' ? (
                            <div key={msg.id} className="space-y-2 max-w-[90%]">
                              <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-sm p-4 shadow-xs space-y-1.5">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-bold text-sm sm:text-base text-slate-900">
                                    {msg.jp}
                                  </p>
                                  <button
                                    onClick={() => speakJapanese(msg.jp)}
                                    className="p-1.5 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 shrink-0"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <p className="text-xs text-slate-500">{msg.vi}</p>
                              </div>
                              {msg.tip && (
                                <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 flex items-start gap-2">
                                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                  <span>{msg.tip}</span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div key={msg.id} className="flex justify-end">
                              <div className="bg-indigo-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] text-sm shadow-xs">
                                {msg.text}
                              </div>
                            </div>
                          )
                        )}
                        {isChatLoading && (
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                            <span>Gia sư AI Nhất Tâm đang phản hồi...</span>
                          </div>
                        )}
                        <div ref={chatBottomRef} />
                      </div>

                      <form
                        onSubmit={handleSendChat}
                        className="p-3 border-t border-stone-200 bg-white rounded-b-2xl flex gap-2"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Gõ tiếng Nhật (hoặc ý tiếng Việt để AI gợi ý cách nói)..."
                          className="flex-1 px-4 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600"
                        />
                        <button
                          type="submit"
                          disabled={isChatLoading}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm rounded-xl"
                        >
                          <Send className="w-4 h-4" />
                          <span>Gửi</span>
                        </button>
                      </form>
                    </div>
                  </div>
                ) : (
                  /* Kiểm tra câu & độ lịch sự */
                  <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-indigo-950">
                        Kiểm Tra Câu Tiếng Nhật & Mức Độ Lịch Sự
                      </h3>
                      <p className="text-xs text-slate-500">
                        Nhập câu bạn định nói hoặc viết, AI sẽ chấm độ tự nhiên và gợi ý 3 sắc thái phù hợp từng đối tượng.
                      </p>
                    </div>

                    <form onSubmit={handleCheckSentence} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Đối tượng giao tiếp
                        </label>
                        <select
                          value={sentenceTarget}
                          onChange={(e) => setSentenceTarget(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-stone-50"
                        >
                          <option value="Đồng nghiệp / Tiền bối tại nơi làm việc">
                            Đồng nghiệp / Tiền bối tại nơi làm việc
                          </option>
                          <option value="Người cao tuổi / Người sử dụng dịch vụ phúc lợi">
                            Người cao tuổi / Người sử dụng dịch vụ phúc lợi
                          </option>
                          <option value="Quản lý / Cấp trên / Khách hàng">
                            Quản lý / Cấp trên / Khách hàng
                          </option>
                          <option value="Bạn bè thân thiết">Bạn bè thân thiết</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Câu cần kiểm tra *
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={sentenceInput}
                          onChange={(e) => setSentenceInput(e.target.value)}
                          placeholder="Nhập câu tiếng Nhật hoặc ý tiếng Việt..."
                          className="w-full px-4 py-3 text-sm border border-stone-300 rounded-xl"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isAnalyzingSentence}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm rounded-xl"
                      >
                        {isAnalyzingSentence ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                        <span>Phân tích sắc thái ngay</span>
                      </button>
                    </form>

                    {sentenceAnalysis && (
                      <div className="space-y-4 pt-4 border-t border-stone-100">
                        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-1.5">
                          <span className="inline-block px-2.5 py-0.5 rounded-md bg-teal-800 text-white text-xs font-semibold">
                            Đánh giá: {sentenceAnalysis.politeness}
                          </span>
                          <p className="text-sm text-slate-800">{sentenceAnalysis.feedback}</p>
                        </div>

                        <div className="space-y-3">
                          {(sentenceAnalysis.alternatives || []).map((alt, i) => (
                            <div
                              key={i}
                              className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-start justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <span className="text-xs font-bold text-indigo-800">{alt.label}</span>
                                <p className="text-base font-bold text-slate-900">{alt.jp}</p>
                                <p className="text-xs text-slate-500">{alt.reading}</p>
                                <p className="text-xs text-slate-600 pt-1">{alt.usage}</p>
                              </div>
                              <button
                                onClick={() => speakJapanese(alt.jp)}
                                className="p-2 rounded-xl bg-white border border-stone-200 text-teal-800 hover:bg-teal-50 shrink-0"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* -------------------------------------------------------------- */}
            {/* CHẾ ĐỘ AI 2: TRỢ LÝ SOẠN GIÁO ÁN CHO GIÁO VIÊN / ADMIN         */}
            {/* -------------------------------------------------------------- */}
            {aiMode === 'teacherLesson' && (
              <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-indigo-950">
                    Trợ Lý Soạn Hướng Dẫn Giảng Dạy Từ Giáo Án Nhất Tâm
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dán nội dung ngữ pháp hoặc ghi chú bài giảng từ kho tài liệu có sẵn của Nhất Tâm. AI sẽ tạo bản tóm tắt cách giảng dễ hiểu cho giáo viên thiện nguyện, chỉ ra lỗi sai thường gặp của học viên Việt và xuất thẻ từ vựng lưu thẳng vào Tab "Kho Giáo Án".
                  </p>
                </div>

                <form onSubmit={handleBuildTeacherLesson} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Đối tượng lớp học
                    </label>
                    <select
                      value={teacherTargetLevel}
                      onChange={(e) => setTeacherTargetLevel(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl bg-stone-50"
                    >
                      <option value="Lớp N5-N4 & Giao tiếp thực chiến">
                        Lớp N5-N4 & Giao tiếp thực chiến
                      </option>
                      <option value="Tiếng Nhật Phúc lợi / Kaigo">
                        Tiếng Nhật Phúc lợi / Kaigo
                      </option>
                      <option value="Đào tạo Giáo viên thiện nguyện">
                        Đào tạo Giáo viên thiện nguyện
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nội dung giáo án / Điểm ngữ pháp cần triển khai *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={teacherRawNote}
                      onChange={(e) => setTeacherRawNote(e.target.value)}
                      className="w-full px-4 py-3 text-sm border border-stone-300 rounded-xl"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isBuildingLesson}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-900 hover:bg-indigo-800 text-white font-bold text-sm rounded-xl shadow-xs transition"
                  >
                    {isBuildingLesson ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Wand2 className="w-4 h-4 text-amber-300" />
                    )}
                    <span>Tạo Hướng Dẫn Giảng Dạy & Thẻ Từ Vựng</span>
                  </button>
                </form>

                {teacherLessonOutput && (
                  <div className="space-y-5 pt-5 border-t border-stone-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                        <h4 className="font-bold text-sm text-indigo-950">
                          1. Cách giải thích dễ hiểu cho học viên Việt
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {teacherLessonOutput.explanationForVi}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                        <h4 className="font-bold text-sm text-amber-950">
                          2. Lỗi sai học viên hay mắc & Cách sửa tinh tế
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                          {teacherLessonOutput.commonMistakes}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 space-y-1.5">
                      <h4 className="font-bold text-sm text-teal-950">
                        3. Gợi ý hoạt động tương tác trên Microsoft Teams
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {teacherLessonOutput.classroomActivity}
                      </p>
                    </div>

                    {/* Thẻ từ vựng trích xuất */}
                    {teacherLessonOutput.vocabCards?.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-sm text-slate-900">
                            4. Thẻ từ vựng đi kèm giáo án ({teacherLessonOutput.vocabCards.length} thẻ)
                          </h4>
                          <button
                            onClick={handlePushAiCardsToBank}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-xs"
                          >
                            <BookmarkPlus className="w-4 h-4" />
                            <span>Lưu thẳng vào Kho Giáo Án & Từ Vựng</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {teacherLessonOutput.vocabCards.map((card, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1"
                            >
                              <p className="font-bold text-indigo-950">{card.term}</p>
                              <p className="text-xs text-slate-500">{card.reading}</p>
                              <p className="text-sm font-semibold text-slate-800">{card.meaning}</p>
                              <p className="text-xs text-slate-600 italic">{card.nuance}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* CÁC MODAL TƯƠNG TÁC                                                  */}
      {/* ==================================================================== */}

      {/* Modal 1: Hướng dẫn tải App từ Fanpage Facebook (PWA Install Guide) */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
              <div>
                <span className="text-xs font-bold text-teal-700 uppercase">
                  Hướng dẫn cho Học viên & Giáo viên từ Fanpage
                </span>
                <h3 className="text-xl font-bold text-indigo-950 mt-0.5">
                  Cài Đặt App "Nhật Ngữ Nhất Tâm" Về Máy (0đ)
                </h3>
              </div>
              <button
                onClick={() => setShowInstallModal(false)}
                className="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cảnh báo trình duyệt trong Facebook */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Lưu ý quan trọng khi bấm link từ Facebook:</p>
                <p>
                  Trình duyệt mở sẵn bên trong Facebook không hỗ trợ cài App. Hãy bấm dấu{' '}
                  <strong>3 chấm (•••)</strong> hoặc biểu tượng <strong>La bàn / Chia sẻ</strong>{' '}
                  ở góc màn hình và chọn <strong>"Mở bằng Safari"</strong> (iPhone) hoặc{' '}
                  <strong>"Mở bằng Chrome"</strong> (Android) trước khi cài đặt!
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-700">
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <p className="font-bold text-indigo-950 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-teal-700" />
                  <span>1. Trên điện thoại iPhone / iPad (Trình duyệt Safari):</span>
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mở trang web bằng <strong>Safari</strong> → Bấm biểu tượng{' '}
                  <strong>Chia sẻ (ô vuông có mũi tên hướng lên)</strong> ở thanh dưới cùng → Kéo xuống chọn{' '}
                  <strong>"Thêm vào MH chính" (Add to Home Screen)</strong> → Bấm <strong>Thêm</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <p className="font-bold text-indigo-950 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-teal-700" />
                  <span>2. Trên điện thoại Android (Trình duyệt Chrome):</span>
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mở trang web bằng <strong>Chrome</strong> → Bấm dấu <strong>3 chấm (⋮)</strong> ở góc trên bên phải → Chọn{' '}
                  <strong>"Cài đặt ứng dụng" (Install app)</strong> hoặc <strong>"Thêm vào màn hình chính"</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <p className="font-bold text-indigo-950">
                  3. Trên máy tính (Chrome / Microsoft Edge):
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bấm biểu tượng <strong>Cài đặt App (hình màn hình có mũi tên tải xuống)</strong> ở góc phải thanh địa chỉ trang web để ghim ra màn hình Desktop.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowInstallModal(false)}
                className="px-5 py-2.5 rounded-xl bg-indigo-900 text-white text-sm font-bold"
              >
                Đã hiểu hướng dẫn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Cài đặt Gemini API Key miễn phí */}
      {showApiKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-lg font-bold text-indigo-950 flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-500" />
                <span>Cấu Hình Gemini API Miễn Phí (0đ)</span>
              </h3>
              <button
                onClick={() => setShowApiKeyModal(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-600">
              <p>
                Ứng dụng đã chạy sẵn <strong>chế độ Demo thông minh miễn phí</strong> để mọi học viên và giáo viên dùng ngay mà không cần nhập gì.
              </p>
              <p>
                Nếu Admin muốn AI phản hồi linh hoạt mọi câu hỏi tự do, bạn có thể lấy mã API Key miễn phí từ <strong>Google AI Studio</strong> và dán vào ô dưới đây:
              </p>
              <input
                type="password"
                value={geminiApiKey}
                onChange={(e) => handleSaveApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              {geminiApiKey ? (
                <button
                  onClick={() => {
                    handleSaveApiKey('');
                    showToast('Đã chuyển về chế độ Demo miễn phí.');
                  }}
                  className="text-xs font-semibold text-rose-600 hover:underline"
                >
                  Xóa API Key
                </button>
              ) : (
                <span />
              )}
              <button
                onClick={() => {
                  setShowApiKeyModal(false);
                  showToast('Đã lưu cấu hình Trợ lý AI Nhất Tâm!');
                }}
                className="px-5 py-2 rounded-xl bg-indigo-900 text-white text-sm font-semibold"
              >
                Xong
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal 3: Đọc bài viết chi tiết & Bình luận */}
      {readingPost && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-indigo-50 text-indigo-900">
                  {readingPost.category}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 leading-snug">
                  {readingPost.title}
                </h2>
                <p className="text-xs text-slate-500">
                  Đăng bởi <strong>{readingPost.author}</strong> • {readingPost.date} •{' '}
                  {readingPost.readTime}
                </p>
              </div>
              <button
                onClick={() => setReadingPostId(null)}
                className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line border-t border-b border-stone-100 py-5">
              {readingPost.content}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <MessageSquare className="w-4 h-4 text-teal-700" />
                <span>Thảo luận cộng đồng Nhất Tâm ({(readingPost.comments || []).length})</span>
              </h4>

              <form onSubmit={handleAddComment} className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Viết cảm nhận hoặc câu hỏi..."
                  className="flex-1 px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-semibold"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi</span>
                </button>
              </form>

              <div className="space-y-2.5">
                {(readingPost.comments || []).map((c) => (
                  <div key={c.id} className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-sm">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <strong className="text-slate-800">{c.author}</strong>
                      <span>{c.time}</span>
                    </div>
                    <p className="text-slate-700">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 4: Đăng bài chia sẻ mới (Giáo viên / Admin) */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreatePost}
            className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-lg font-bold text-indigo-950">
                Đăng Bài Chia Sẻ / Hướng Dẫn Giảng Dạy
              </h3>
              <button
                type="button"
                onClick={() => setShowNewPostModal(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tiêu đề bài viết *</label>
                <input
                  type="text"
                  required
                  value={newPostForm.title}
                  onChange={(e) => setNewPostForm((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Chuyên mục</label>
                <select
                  value={newPostForm.category}
                  onChange={(e) => setNewPostForm((p) => ({ ...p, category: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                >
                  <option value="Kinh nghiệm sống & làm việc tại Nhật">
                    Kinh nghiệm sống & làm việc tại Nhật
                  </option>
                  <option value="Phương pháp giảng dạy (Dành cho GV)">
                    Phương pháp giảng dạy (Dành cho GV)
                  </option>
                  <option value="Tiếng Nhật chuyên ngành Phúc lợi">
                    Tiếng Nhật chuyên ngành Phúc lợi
                  </option>
                  <option value="Tự học hiệu quả">Tự học hiệu quả</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tóm tắt ngắn</label>
                <input
                  type="text"
                  value={newPostForm.summary}
                  onChange={(e) => setNewPostForm((p) => ({ ...p, summary: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nội dung chi tiết *</label>
                <textarea
                  rows={5}
                  required
                  value={newPostForm.content}
                  onChange={(e) => setNewPostForm((p) => ({ ...p, content: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewPostModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 text-slate-700 text-sm font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-900 text-white text-sm font-semibold"
              >
                Xuất bản bài viết
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 5: Thêm từ vựng & link giáo án mới */}
      {showAddVocabModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleAddVocab}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-lg font-bold text-indigo-950">Thêm Từ Vựng / Link Giáo Án</h3>
              <button
                type="button"
                onClick={() => setShowAddVocabModal(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Từ vựng / Mẫu câu tiếng Nhật *
                </label>
                <input
                  type="text"
                  required
                  value={newVocabForm.term}
                  onChange={(e) => setNewVocabForm((v) => ({ ...v, term: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phiên âm Hiragana
                  </label>
                  <input
                    type="text"
                    value={newVocabForm.reading}
                    onChange={(e) => setNewVocabForm((v) => ({ ...v, reading: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Chuyên đề</label>
                  <select
                    value={newVocabForm.track}
                    onChange={(e) => setNewVocabForm((v) => ({ ...v, track: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl bg-white"
                  >
                    <option value="N5-N4 Nền tảng">N5-N4 Nền tảng</option>
                    <option value="Giao tiếp thực chiến">Giao tiếp thực chiến</option>
                    <option value="Tiếng Nhật Phúc lợi / Kaigo">
                      Tiếng Nhật Phúc lợi / Kaigo
                    </option>
                    <option value="Giáo án Đào tạo Giáo viên">Giáo án Đào tạo Giáo viên</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nghĩa tiếng Việt *</label>
                <input
                  type="text"
                  required
                  value={newVocabForm.meaning}
                  onChange={(e) => setNewVocabForm((v) => ({ ...v, meaning: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ngữ cảnh sử dụng</label>
                <input
                  type="text"
                  value={newVocabForm.nuance}
                  onChange={(e) => setNewVocabForm((v) => ({ ...v, nuance: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Link tài liệu / Giáo án Google Drive (tùy chọn)
                </label>
                <input
                  type="url"
                  value={newVocabForm.materialUrl}
                  onChange={(e) => setNewVocabForm((v) => ({ ...v, materialUrl: e.target.value }))}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddVocabModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 text-slate-700 text-sm font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-900 text-white text-sm font-semibold"
              >
                Lưu vào kho Nhất Tâm
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 6: Tạo lớp học mới gắn link Microsoft Teams */}
      {showNewClassModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateClass}
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-lg font-bold text-indigo-950">
                Tạo Lớp Học Mới (Gắn Link Microsoft Teams)
              </h3>
              <button
                type="button"
                onClick={() => setShowNewClassModal(false)}
                className="p-1.5 rounded-lg hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tên lớp học *</label>
                <input
                  type="text"
                  required
                  value={newClassForm.name}
                  onChange={(e) => setNewClassForm((c) => ({ ...c, name: e.target.value }))}
                  placeholder="Ví dụ: Lớp Giao Tiếp Thực Chiến K13"
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Chuyên đề / Trình độ</label>
                  <input
                    type="text"
                    value={newClassForm.level}
                    onChange={(e) => setNewClassForm((c) => ({ ...c, level: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Giáo viên phụ trách</label>
                  <input
                    type="text"
                    value={newClassForm.teacher}
                    onChange={(e) => setNewClassForm((c) => ({ ...c, teacher: e.target.value }))}
                    className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Lịch học cố định</label>
                <input
                  type="text"
                  value={newClassForm.schedule}
                  onChange={(e) => setNewClassForm((c) => ({ ...c, schedule: e.target.value }))}
                  placeholder="Thứ 2 & Thứ 6 • 19:30 (VN) / 21:30 (JP)"
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Link phòng học Microsoft Teams *
                </label>
                <input
                  type="url"
                  required
                  value={newClassForm.teamsUrl}
                  onChange={(e) => setNewClassForm((c) => ({ ...c, teamsUrl: e.target.value }))}
                  placeholder="https://teams.microsoft.com/l/meetup-join/..."
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Link thư mục Giáo án Google Drive của lớp
                </label>
                <input
                  type="url"
                  value={newClassForm.materialUrl}
                  onChange={(e) => setNewClassForm((c) => ({ ...c, materialUrl: e.target.value }))}
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mô tả ngắn</label>
                <textarea
                  rows={2}
                  value={newClassForm.description}
                  onChange={(e) => setNewClassForm((c) => ({ ...c, description: e.target.value }))}
                  className="w-full px-3.5 py-2 text-sm border border-stone-300 rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewClassModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 text-slate-700 text-sm font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-900 text-white text-sm font-semibold"
              >
                Tạo lớp học
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 7: Quản lý thành viên lớp & Thêm học viên từ Facebook */}
      {managingClass && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <span className="text-xs font-bold text-teal-700 uppercase">
                  Danh sách lớp học thiện nguyện
                </span>
                <h3 className="text-xl font-bold text-slate-900">{managingClass.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{managingClass.schedule}</p>
              </div>
              <button
                onClick={() => setManagingClassId(null)}
                className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {userRole === 'teacher' && (
              <form
                onSubmit={handleAddStudent}
                className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3"
              >
                <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-indigo-800" />
                  <span>Thêm học viên mới (theo tên / nick Facebook)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    value={newStudentForm.name}
                    onChange={(e) => setNewStudentForm((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Họ và tên học viên *"
                    className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl"
                  />
                  <input
                    type="text"
                    value={newStudentForm.fbNick}
                    onChange={(e) => setNewStudentForm((s) => ({ ...s, fbNick: e.target.value }))}
                    placeholder="Nick Facebook / Link liên hệ"
                    className="px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl"
                  />
                  <input
                    type="text"
                    value={newStudentForm.note}
                    onChange={(e) => setNewStudentForm((s) => ({ ...s, note: e.target.value }))}
                    placeholder="Ghi chú trình độ hoặc mục tiêu học..."
                    className="sm:col-span-2 px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyFacebookInvite(managingClass)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-800 hover:underline"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Sao chép tin nhắn mời dán vào Messenger</span>
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-semibold rounded-xl"
                  >
                    + Thêm vào lớp
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2.5">
              <h4 className="text-sm font-bold text-slate-800">
                Học viên đã tham gia ({(managingClass.students || []).length})
              </h4>
              {(managingClass.students || []).map((st) => (
                <div
                  key={st.id}
                  className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm text-slate-900">{st.name}</p>
                    <p className="text-xs text-indigo-700">{st.fbNick}</p>
                    {st.note && <p className="text-xs text-slate-600 mt-1 italic">{st.note}</p>}
                  </div>
                  {userRole === 'teacher' && (
                    <button
                      onClick={() => handleRemoveStudent(st.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal 8: Xác nhận khôi phục dữ liệu mẫu */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Khôi phục dữ liệu mẫu?</h3>
            <p className="text-sm text-slate-600">
              Thao tác này sẽ đưa danh sách lớp học, bài viết và từ vựng về trạng thái mẫu ban đầu của Nhật Ngữ Nhất Tâm.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 text-slate-700 text-sm font-semibold"
              >
                Hủy
              </button>
              <button
                onClick={handleResetDemoData}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold"
              >
                Khôi phục ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            <strong>Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm</strong> — Kết nối Facebook Fanpage • Học trực tuyến trên Microsoft Teams • Trợ lý AI 0đ.
          </p>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-indigo-800 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Khôi phục dữ liệu mẫu</span>
          </button>
        </div>
      </footer>
    </div>
  );
}