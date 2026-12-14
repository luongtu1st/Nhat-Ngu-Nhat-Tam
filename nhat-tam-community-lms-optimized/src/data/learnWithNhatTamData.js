// =============================================================================
// KHO BÀI HỌC TỪ VỰNG "HỌC CÙNG NHẤT TÂM" (8 BÀI HỌC • 80 TỪ VỰNG CHỌN LỌC)
// Mở công khai cho mọi người học (kể cả Khách chưa tạo tài khoản qua link chia sẻ)
// =============================================================================

export const LEARN_WITH_NHAT_TAM_LESSONS = [
  {
    id: 'lnt_n5_daily',
    level: 'N5',
    icon: '🌸',
    colorKey: 'rose',
    title: {
      vi: 'Bài 1: Giao tiếp chào hỏi & Đời sống hằng ngày',
      jp: '第1課：毎日のあいさつ・日常会話',
      en: 'Lesson 1: Everyday Greetings & Daily Life',
      zh: '第1课：日常问候与生活交流'
    },
    summary: {
      vi: '10 từ vựng và mẫu câu nền tảng giúp giao tiếp tự nhiên ngay ngày đầu sang Nhật.',
      jp: '日本での生活初日から自然に使える基本語彙・フレーズ10選。',
      en: '10 essential words and phrases to communicate naturally from day one in Japan.',
      zh: '10 个基础高频词汇与表达，助您初到日本即可自然交流。'
    },
    words: [
      { id: 'w1_1', word: 'お世話になる', reading: 'おせわになる', meaning: { vi: 'Nhận được sự giúp đỡ, chăm sóc', jp: '人から親切な支援を受けること', en: 'To receive help / be in someone’s care', zh: '承蒙关照、受到照顾' }, exampleJa: 'いつも大変お世話になっております。', exampleVi: 'Tôi luôn nhận được sự giúp đỡ tận tình của anh/chị.' },
      { id: 'w1_2', word: 'よろしくお願いします', reading: 'よろしくおねがいします', meaning: { vi: 'Rất mong được giúp đỡ / Xin gửi gắm', jp: 'これから良い関係を築くときの挨拶', en: 'Please treat me well / Nice to meet you', zh: '请多多关照' }, exampleJa: '本日から配属されました。よろしくお願いします。', exampleVi: 'Từ hôm nay tôi được phân công về đây. Rất mong được giúp đỡ.' },
      { id: 'w1_3', word: 'お疲れ様です', reading: 'おつかれさまです', meaning: { vi: 'Anh/chị đã vất vả rồi (chào nơi làm việc)', jp: '職場で仲間をねぎらう挨拶', en: 'Thank you for your hard work', zh: '您辛苦了（职场问候）' }, exampleJa: 'お疲れ様です。本日の業務は終了しました。', exampleVi: 'Anh/chị vất vả rồi. Công việc hôm nay đã hoàn thành ạ.' },
      { id: 'w1_4', word: '準備する', reading: 'じゅんびする', meaning: { vi: 'Chuẩn bị sẵn sàng', jp: 'あらかじめ用意しておくこと', en: 'To prepare', zh: '准备' }, exampleJa: '授業の前にノートとペンを準備します。', exampleVi: 'Trước giờ học tôi chuẩn bị sẵn vở và bút.' },
      { id: 'w1_5', word: '約束', reading: 'やくそく', meaning: { vi: 'Cuộc hẹn, lời hứa', jp: '人と決めた予定や誓い', en: 'Promise, appointment', zh: '约定、约会' }, exampleJa: '友達と駅の北口で会う約束をしました。', exampleVi: 'Tôi đã hẹn gặp bạn ở cửa Bắc nhà ga.' },
      { id: 'w1_6', word: '習慣', reading: 'しゅうかん', meaning: { vi: 'Thói quen, tập quán', jp: '毎日繰り返す行動や風習', en: 'Habit, custom', zh: '习惯、习俗' }, exampleJa: '毎日15分、日本語を音読する習慣をつけたい。', exampleVi: 'Tôi muốn rèn thói quen đọc to tiếng Nhật 15 phút mỗi ngày.' },
      { id: 'w1_7', word: '便利', reading: 'べんり', meaning: { vi: 'Tiện lợi, thuận tiện', jp: '使いやすくて役に立つこと', en: 'Convenient, handy', zh: '方便、便利' }, exampleJa: 'このアプリはスマホで復習できてとても便利です。', exampleVi: 'Ứng dụng này ôn bài trên điện thoại rất tiện lợi.' },
      { id: 'w1_8', word: '親切', reading: 'しんせつ', meaning: { vi: 'Tốt bụng, nhiệt tình giúp đỡ', jp: '思いやりがあって優しいこと', en: 'Kind, helpful', zh: '热心、亲切' }, exampleJa: '近所の方が親切にゴミの出し方を教えてくれました。', exampleVi: 'Người hàng xóm đã nhiệt tình chỉ tôi cách phân loại rác.' },
      { id: 'w1_9', word: '気をつける', reading: 'きをつける', meaning: { vi: 'Cẩn thận, chú ý giữ gìn', jp: '注意深く行動すること', en: 'To be careful, watch out', zh: '小心、注意' }, exampleJa: '雨が降っているので、気をつけて帰ってください。', exampleVi: 'Trời đang mưa nên hãy về nhà cẩn thận nhé.' },
      { id: 'w1_10', word: '感謝する', reading: 'かんしゃする', meaning: { vi: 'Biết ơn, cảm tạ', jp: 'ありがたい気持ちを表すこと', en: 'To appreciate, be grateful', zh: '感谢、感激' }, exampleJa: '毎日教えてくださる先生方に感謝しています。', exampleVi: 'Tôi rất biết ơn các thầy cô giảng dạy mỗi ngày.' }
    ]
  },
  {
    id: 'lnt_n4_workplace',
    level: 'N4',
    icon: '💼',
    colorKey: 'indigo',
    title: {
      vi: 'Bài 2: Từ vựng Công sở & Quy tắc Báo-Liên-Thảo (報連相)',
      jp: '第2課：職場語彙＆報連相（報告・連絡・相談）',
      en: 'Lesson 2: Workplace Vocabulary & Horenso Rules',
      zh: '第2课：职场核心词汇与报联商（報連相）'
    },
    summary: {
      vi: '10 từ khóa sống còn khi làm việc trong công ty, nhà máy và bệnh viện tại Nhật Bản.',
      jp: '日本の職場・工場・病院で欠かせない基本ビジネス語彙10選。',
      en: '10 vital workplace terms for Japanese companies, factories, and clinics.',
      zh: '在日本公司、工厂和医院工作不可或缺的 10 个核心职场词汇。'
    },
    words: [
      { id: 'w2_1', word: '報告', reading: 'ほうこく', meaning: { vi: 'Báo cáo kết quả/tình hình cho cấp trên', jp: '仕事の進捗や結果を上司に伝えること', en: 'Report (to a superior)', zh: '汇报、报告' }, exampleJa: '作業が完了したら、すぐ上司に報告してください。', exampleVi: 'Sau khi hoàn tất công việc hãy báo cáo ngay cho cấp trên.' },
      { id: 'w2_2', word: '連絡', reading: 'れんらく', meaning: { vi: 'Liên lạc, thông báo thông tin', jp: '関係者に必要な情報を知らせること', en: 'Contact, inform', zh: '联系、通知' }, exampleJa: '電車が遅れているので、会社へ連絡しました。', exampleVi: 'Vì tàu bị trễ nên tôi đã liên lạc báo cho công ty.' },
      { id: 'w2_3', word: '相談', reading: 'そうだん', meaning: { vi: 'Trao đổi, bàn bạc, xin ý kiến', jp: '判断に迷うときに意見を聞くこと', en: 'Consult, discuss', zh: '商量、咨询' }, exampleJa: '分からないことがあれば、早めに先輩に相談します。', exampleVi: 'Nếu có điều chưa rõ tôi sẽ sớm hỏi ý kiến tiền bối.' },
      { id: 'w2_4', word: '確認', reading: 'かくにん', meaning: { vi: 'Xác nhận, kiểm tra lại cho chắc chắn', jp: '間違いがないか確かめること', en: 'Confirm, double-check', zh: '确认、核实' }, exampleJa: '提出する前に、書類の記入漏れを確認しましょう。', exampleVi: 'Trước khi nộp hãy kiểm tra lại xem giấy tờ có sót mục nào không.' },
      { id: 'w2_5', word: '期限', reading: 'きげん', meaning: { vi: 'Thời hạn, hạn chót (deadline)', jp: '決められた最終日・時刻', en: 'Deadline, due date', zh: '期限、截止日期' }, exampleJa: 'レポートの提出期限は今週の金曜日です。', exampleVi: 'Hạn chót nộp báo cáo là thứ Sáu tuần này.' },
      { id: 'w2_6', word: '変更', reading: 'へんこう', meaning: { vi: 'Thay đổi (lịch trình, kế hoạch)', jp: '予定や内容を改めること', en: 'Change, modification', zh: '变更、更改' }, exampleJa: 'シフトの変更がある場合は前日までにお知らせください。', exampleVi: 'Nếu có thay đổi ca làm việc vui lòng báo trước 1 ngày.' },
      { id: 'w2_7', word: '協力', reading: 'きょうりょく', meaning: { vi: 'Hợp tác, chung sức', jp: '力を合わせて取り組むこと', en: 'Cooperation, teamwork', zh: '合作、协作' }, exampleJa: 'チーム全員で協力して無事にイベントを成功させた。', exampleVi: 'Cả nhóm hợp sức tổ chức sự kiện thành công tốt đẹp.' },
      { id: 'w2_8', word: '責任', reading: 'せきにん', meaning: { vi: 'Trách nhiệm', jp: '引き受けた役割を最後まで果たす義務', en: 'Responsibility', zh: '责任' }, exampleJa: '任された仕事は最後まで責任を持ってやり抜きます。', exampleVi: 'Công việc được giao tôi sẽ có trách nhiệm hoàn thành đến cùng.' },
      { id: 'w2_9', word: '遅刻', reading: 'ちこく', meaning: { vi: 'Đi muộn, trễ giờ', jp: '決められた時刻に遅れること', en: 'Being late, tardiness', zh: '迟到' }, exampleJa: '余裕を持って家を出れば、遅刻を防げます。', exampleVi: 'Ra khỏi nhà sớm dư dả thời gian sẽ tránh được việc đi muộn.' },
      { id: 'w2_10', word: '厳守', reading: 'げんしゅ', meaning: { vi: 'Tuân thủ nghiêm ngặt', jp: 'ルールや時間をしっかり守ること', en: 'Strict observance', zh: '严格遵守' }, exampleJa: '安全ルールと開始時刻を厳守してください。', exampleVi: 'Vui lòng tuân thủ nghiêm ngặt quy tắc an toàn và giờ bắt đầu.' }
    ]
  },
  {
    id: 'lnt_n3_communication',
    level: 'N3',
    icon: '📘',
    colorKey: 'emerald',
    title: {
      vi: 'Bài 3: Từ vựng JLPT N3 — Cảm xúc & Ứng xử tinh tế',
      jp: '第3課：JLPT N3 重要語彙 — 気持ちと配慮の表現',
      en: 'Lesson 3: JLPT N3 — Empathy & Nuanced Expression',
      zh: '第3课：JLPT N3 核心词汇 — 情感与细腻表达'
    },
    summary: {
      vi: '10 từ vựng cốt lõi trình độ N3 thường xuyên xuất hiện trong đề đọc hiểu và hội thoại thực tế.',
      jp: 'N3読解・日常会話で頻出する表現力アップの重要語彙10選。',
      en: '10 high-frequency N3 words appearing regularly in reading exams and real conversations.',
      zh: '在 N3 阅读考试与日常交流中高频出现的 10 个核心词汇。'
    },
    words: [
      { id: 'w3_1', word: '思いやり', reading: 'おもいやり', meaning: { vi: 'Lòng trắc ẩn, sự quan tâm thấu hiểu', jp: '相手の気持ちを考えて優しく接する心', en: 'Thoughtfulness, empathy', zh: '体贴、关怀' }, exampleJa: 'お年寄りに対する思いやりが大切です。', exampleVi: 'Sự quan tâm thấu hiểu dành cho người cao tuổi rất quan trọng.' },
      { id: 'w3_2', word: '信頼', reading: 'しんらい', meaning: { vi: 'Sự tin cậy, tín nhiệm lẫn nhau', jp: '相手を信じて頼りにすること', en: 'Trust, reliance', zh: '信赖、信任' }, exampleJa: '小さな約束を守ることで信頼関係が築かれます。', exampleVi: 'Giữ những lời hứa nhỏ giúp xây dựng mối quan hệ tin cậy.' },
      { id: 'w3_3', word: '積極的', reading: 'せっきょくてき', meaning: { vi: 'Tích cực, chủ động tiến lên', jp: '自ら進んで行動する様子', en: 'Proactive, active', zh: '积极主动的' }, exampleJa: '授業では積極的に質問するほど上達が早くなります。', exampleVi: 'Trong lớp càng chủ động đặt câu hỏi thì tiến bộ càng nhanh.' },
      { id: 'w3_4', word: '満足', reading: 'まんぞく', meaning: { vi: 'Hài lòng, thỏa mãn', jp: '十分に満たされて嬉しい気持ち', en: 'Satisfaction', zh: '满意、满足' }, exampleJa: '今日の練習結果にとても満足しています。', exampleVi: 'Tôi rất hài lòng với kết quả luyện tập hôm nay.' },
      { id: 'w3_5', word: '努力', reading: 'どりょく', meaning: { vi: 'Nỗ lực, cố gắng bền bỉ', jp: '目標のために力を尽くすこと', en: 'Effort, endeavor', zh: '努力' }, exampleJa: '毎日の小さな努力が大きな合格につながります。', exampleVi: 'Những nỗ lực nhỏ mỗi ngày dẫn đến kết quả đỗ lớn.' },
      { id: 'w3_6', word: '適応', reading: 'てきおう', meaning: { vi: 'Thích ứng, hòa nhập', jp: '新しい環境に合わせてなじむこと', en: 'Adaptation', zh: '适应' }, exampleJa: '日本の生活リズムにも少しずつ適応してきました。', exampleVi: 'Tôi đã dần thích ứng với nhịp sống tại Nhật Bản.' },
      { id: 'w3_7', word: '解決', reading: 'かいけつ', meaning: { vi: 'Giải quyết dứt điểm vấn đề', jp: '問題や悩みを片づけること', en: 'Resolution, solution', zh: '解决' }, exampleJa: '一人で悩まず、仲間と話し合って問題を解決した。', exampleVi: 'Không tự lo một mình, tôi đã bàn với đồng đội để giải quyết vấn đề.' },
      { id: 'w3_8', word: '節約', reading: 'せつやく', meaning: { vi: 'Tiết kiệm (chi phí, tài nguyên)', jp: '無駄を省いて大切に使うこと', en: 'Saving, economizing', zh: '节约、节省' }, exampleJa: '自炊を心がけて毎月の食費を節約しています。', exampleVi: 'Tôi cố gắng tự nấu ăn để tiết kiệm chi phí sinh hoạt hàng tháng.' },
      { id: 'w3_9', word: '提案', reading: 'ていあん', meaning: { vi: 'Đề xuất ý tưởng / phương án', jp: '意見や計画を差し出すこと', en: 'Proposal, suggestion', zh: '提案、建议' }, exampleJa: '会議で業務を効率化する新しい案を提案した。', exampleVi: 'Tôi đã đề xuất phương án mới giúp tối ưu công việc trong cuộc họp.' },
      { id: 'w3_10', word: '豊か', reading: 'ゆたか', meaning: { vi: 'Phong phú, dồi dào, trù phú', jp: '満ち足りて余裕がある様子', en: 'Rich, abundant', zh: '丰富、丰裕' }, exampleJa: 'この地域は自然が豊かでとても住みやすい。', exampleVi: 'Vùng này thiên nhiên trù phú nên rất dễ sống.' }
    ]
  },
  {
    id: 'lnt_n2_academic',
    level: 'N2',
    icon: '🎯',
    colorKey: 'purple',
    title: {
      vi: 'Bài 4: Từ vựng JLPT N2 — Học thuật & Báo chí',
      jp: '第4課：JLPT N2 厳選語彙 — ニュース・論理表現',
      en: 'Lesson 4: JLPT N2 — Academic & News Vocabulary',
      zh: '第4课：JLPT N2 精选词汇 — 学术与新闻表达'
    },
    summary: {
      vi: '10 từ vựng Hán tự N2 chuyên xuất hiện trong bài đọc trung văn, báo chí và hội nghị.',
      jp: 'N2中文読解・新聞・会議で必ず押さえたい厳選漢語10選。',
      en: '10 essential N2 academic terms found in passages, newspapers, and formal meetings.',
      zh: 'N2 阅读、新闻和正式会议中必掌握的 10 个核心汉语词汇。'
    },
    words: [
      { id: 'w4_1', word: '把握', reading: 'はあく', meaning: { vi: 'Nắm bắt chính xác toàn bộ tình hình', jp: '状況や内容を正確に理解すること', en: 'Grasp, comprehend accurately', zh: '把握、掌握' }, exampleJa: '利用者の生活状況を正確に把握することが重要だ。', exampleVi: 'Việc nắm bắt chính xác tình hình sinh hoạt của người sử dụng rất quan trọng.' },
      { id: 'w4_2', word: '改善', reading: 'かいぜん', meaning: { vi: 'Cải thiện, đổi mới tốt hơn', jp: '悪い点を改めてより良くすること', en: 'Improvement (Kaizen)', zh: '改善、改进' }, exampleJa: '現場の声を聞いて労働環境の改善に取り組んだ。', exampleVi: 'Lắng nghe ý kiến hiện trường để bắt tay cải thiện môi trường làm việc.' },
      { id: 'w4_3', word: '尊重', reading: 'そんちょう', meaning: { vi: 'Tôn trọng (giá trị, nhân quyền)', jp: '相手の立場や価値を大切にすること', en: 'Respect, esteem', zh: '尊重' }, exampleJa: '多様な価値観を互いに尊重できる社会を目指したい。', exampleVi: 'Tôi muốn hướng tới xã hội nơi các giá trị đa dạng được tôn trọng lẫn nhau.' },
      { id: 'w4_4', word: '検討', reading: 'けんとう', meaning: { vi: 'Xem xét, nghiên cứu cân nhắc kỹ', jp: '多角的に調べてよく考えること', en: 'Examine, consider carefully', zh: '研讨、研究评估' }, exampleJa: '実行する前に起こり得るリスクを十分に検討しよう。', exampleVi: 'Trước khi thực hiện hãy cân nhắc kỹ các rủi ro có thể phát sinh.' },
      { id: 'w4_5', word: '柔軟', reading: 'じゅうなん', meaning: { vi: 'Linh hoạt, mềm dẻo', jp: '状況に応じてしなやかに対応できること', en: 'Flexible, adaptable', zh: '灵活、柔软' }, exampleJa: '急な予定変更にも柔軟に対応できる力が求められる。', exampleVi: 'Cần năng lực ứng biến linh hoạt trước những thay đổi đột xuất.' },
      { id: 'w4_6', word: '普及', reading: 'ふきゅう', meaning: { vi: 'Phổ cập rộng rãi', jp: '広く世間にいきわたること', en: 'Spread, popularization', zh: '普及' }, exampleJa: 'オンライン学習の普及により、場所を問わず学べるようになった。', exampleVi: 'Nhờ sự phổ cập của học trực tuyến, mọi người có thể học ở bất cứ đâu.' },
      { id: 'w4_7', word: '貢献', reading: 'こうけん', meaning: { vi: 'Cống hiến, đóng góp tích cực', jp: '社会や組織のために力を尽くすこと', en: 'Contribution', zh: '贡献' }, exampleJa: 'ボランティア活動を通じて地域社会に貢献したい。', exampleVi: 'Tôi muốn đóng góp cho cộng đồng địa phương qua hoạt động thiện nguyện.' },
      { id: 'w4_8', word: '円滑', reading: 'えんかつ', meaning: { vi: 'Trôi chảy, suôn sẻ, nhịp nhàng', jp: '滞りなくスムーズに進む様子', en: 'Smooth, harmonious', zh: '顺利、顺畅' }, exampleJa: '事前に資料を共有し、会議を円滑に進めた。', exampleVi: 'Chia sẻ tài liệu trước để buổi họp diễn ra trôi chảy.' },
      { id: 'w4_9', word: '明確', reading: 'めいかく', meaning: { vi: 'Rõ ràng, minh bạch, dứt khoát', jp: 'はっきりしていて分かりやすいこと', en: 'Clear, explicit', zh: '明确、清晰' }, exampleJa: '目標を明確にすることで、毎日の学習に集中できる。', exampleVi: 'Xác định mục tiêu rõ ràng giúp tập trung hơn vào việc học mỗi ngày.' },
      { id: 'w4_10', word: '整備', reading: 'せいび', meaning: { vi: 'Thiết lập, hoàn thiện cơ sở/hệ thống', jp: '必要な仕組みや環境を整えること', en: 'Maintenance, establishment', zh: '完善、整备' }, exampleJa: '緊急時の連絡体制を日頃から整備しておくことが不可欠だ。', exampleVi: 'Việc thiết lập sẵn hệ thống liên lạc khẩn cấp hằng ngày là không thể thiếu.' }
    ]
  },
  {
    id: 'lnt_kaigo_core',
    level: '介護',
    icon: '🩺',
    colorKey: 'teal',
    title: {
      vi: 'Bài 5: Chuyên ngành 介護福祉士 (Điều dưỡng Nhật Bản)',
      jp: '第5課：介護福祉士 専門用語マスター',
      en: 'Lesson 5: Care Worker (介護福祉士) Core Terminology',
      zh: '第5课：介护福祉士核心专业术语'
    },
    summary: {
      vi: '10 thuật ngữ điều dưỡng trọng tâm dành cho thực tập sinh, nhân viên Kaigo và thí sinh thi Quốc gia.',
      jp: '介護現場の実務と国家試験で最重要な専門用語10選。',
      en: '10 vital care work terms for daily practice and the Japanese National Care Worker Exam.',
      zh: '面向介护一线实务与国家考试的 10 个核心专业术语。'
    },
    words: [
      { id: 'w5_1', word: '自立支援', reading: 'じりつしえん', meaning: { vi: 'Hỗ trợ tự lập (phát huy năng lực còn lại)', jp: '本人の残存能力を活かして支える援助', en: 'Independence support', zh: '自立支援' }, exampleJa: '介護の基本は、すべてを代行せず自立支援を行うことだ。', exampleVi: 'Nguyên tắc cơ bản của điều dưỡng là hỗ trợ tự lập chứ không làm thay tất cả.' },
      { id: 'w5_2', word: '誤嚥性肺炎', reading: 'ごえんせいはいえん', meaning: { vi: 'Viêm phổi do sặc / hít nhầm thức ăn', jp: '食べ物や唾液が気管に入って起こる肺炎', en: 'Aspiration pneumonia', zh: '吸入性肺炎' }, exampleJa: '食後の口腔ケアは誤嚥性肺炎の予防に効果的です。', exampleVi: 'Chăm sóc răng miệng sau ăn giúp phòng ngừa hiệu quả viêm phổi do sặc.' },
      { id: 'w5_3', word: '脱健着患', reading: 'だっけんちゃっかん', meaning: { vi: 'Cởi bên lành trước, mặc bên liệt trước', jp: '麻痺のある方の更衣介助の基本原則', en: 'Undress healthy side first, dress affected side first', zh: '脱健穿患（更衣介护原则）' }, exampleJa: '片麻痺の方の更衣介助では「脱健着患」が基本となる。', exampleVi: 'Khi hỗ trợ thay đồ cho người liệt nửa người, nguyên tắc cơ bản là cởi bên lành, mặc bên yếu.' },
      { id: 'w5_4', word: '褥瘡', reading: 'じょくそう', meaning: { vi: 'Loét tỳ đè (do nằm lâu một tư thế)', jp: '同じ部位が圧迫され続けて起きる床ずれ', en: 'Pressure ulcer / bedsore', zh: '压疮、褥疮' }, exampleJa: '定期的な体位変換で褥瘡を予防します。', exampleVi: 'Thay đổi tư thế định kỳ giúp phòng ngừa loét tỳ đè.' },
      { id: 'w5_5', word: '認知症', reading: 'にんちしょう', meaning: { vi: 'Chứng sa sút trí tuệ', jp: '脳の障害により認知機能が低下する状態', en: 'Dementia', zh: '认知症（失智症）' }, exampleJa: '認知症の方の言葉は否定せず、まず気持ちを受け止める。', exampleVi: 'Không phủ nhận lời nói của người mắc sa sút trí tuệ mà cần đón nhận cảm xúc trước.' },
      { id: 'w5_6', word: '口腔ケア', reading: 'こうくうケア', meaning: { vi: 'Chăm sóc vệ sinh khoang miệng', jp: '口の中の清潔と機能を保つケア', en: 'Oral care', zh: '口腔护理' }, exampleJa: '毎食後の丁寧な口腔ケアが感染症予防につながる。', exampleVi: 'Chăm sóc khoang miệng cẩn thận sau mỗi bữa giúp phòng ngừa nhiễm khuẩn.' },
      { id: 'w5_7', word: '移乗介助', reading: 'いじょうかいじょ', meaning: { vi: 'Hỗ trợ di chuyển (giường ↔ xe lăn)', jp: 'ベッドから車いすなどへ移る際の支援', en: 'Transfer assistance', zh: '移乘介护' }, exampleJa: '車いすのブレーキを必ず確認してから移乗介助を行う。', exampleVi: 'Luôn kiểm tra phanh xe lăn trước khi thực hiện hỗ trợ chuyển chỗ.' },
      { id: 'w5_8', word: 'バイタルサイン', reading: 'バイタルサイン', meaning: { vi: 'Dấu hiệu sinh tồn (nhiệt độ, mạch, huyết áp)', jp: '体温・脈拍・血圧・呼吸などの生命兆候', en: 'Vital signs', zh: '生命体征' }, exampleJa: '入浴前に必ずバイタルサインを測定して体調を確認する。', exampleVi: 'Trước khi tắm luôn đo các chỉ số sinh tồn để kiểm tra sức khỏe.' },
      { id: 'w5_9', word: 'ボディメカニクス', reading: 'ボディメカニクス', meaning: { vi: 'Cơ học cơ thể (tư thế giảm đau lưng cho nhân viên)', jp: '無理のない姿勢で介助する身体力学の原則', en: 'Body mechanics', zh: '人体力学（省力介护姿势）' }, exampleJa: 'ボディメカニクスを活用すると腰痛を防ぎながら安全に介助できる。', exampleVi: 'Áp dụng cơ học cơ thể giúp hỗ trợ an toàn và phòng đau lưng.' },
      { id: 'w5_10', word: 'ヒヤリハット', reading: 'ヒヤリハット', meaning: { vi: 'Sự cố suýt xảy ra (gây giật mình cảnh giác)', jp: '事故には至らなかったが危険を感じた出来事', en: 'Near-miss incident', zh: '险肇事件（虚惊一场）' }, exampleJa: 'ヒヤリハットをチームで共有し、大きな事故を未然に防ぐ。', exampleVi: 'Chia sẻ sự cố suýt xảy ra trong nhóm để phòng tránh tai nạn nghiêm trọng.' }
    ]
  },
  {
    id: 'lnt_shakai_core',
    level: '福祉',
    icon: '⚖️',
    colorKey: 'amber',
    title: {
      vi: 'Bài 6: Chuyên ngành 社会福祉士 (Phúc lợi xã hội)',
      jp: '第6課：社会福祉士 重要コンセプト10選',
      en: 'Lesson 6: Social Worker (社会福祉士) Key Concepts',
      zh: '第6课：社会福祉士核心概念'
    },
    summary: {
      vi: '10 khái niệm cốt lõi về bảo vệ quyền lợi, chăm sóc cộng đồng và an sinh xã hội tại Nhật.',
      jp: '権利擁護・地域包括ケア・社会保障の基礎を固める重要用語10選。',
      en: '10 foundational concepts in advocacy, community care, and Japanese social security.',
      zh: '夯实权益维护、社区综合照护与社会保障基础的 10 个核心术语。'
    },
    words: [
      { id: 'w6_1', word: '権利擁護', reading: 'けんりようご', meaning: { vi: 'Bảo vệ quyền lợi (Advocacy)', jp: '本人の人権や利益を守り代弁すること', en: 'Advocacy / rights protection', zh: '权益维护' }, exampleJa: '判断能力が低下した高齢者の権利擁護を支援する。', exampleVi: 'Hỗ trợ bảo vệ quyền lợi cho người cao tuổi suy giảm năng lực phán đoán.' },
      { id: 'w6_2', word: '成年後見制度', reading: 'せいねんこうけんせいど', meaning: { vi: 'Chế độ giám hộ người trưởng thành', jp: '家庭裁判所が関与し財産や生活を守る制度', en: 'Adult guardianship system', zh: '成年监护制度' }, exampleJa: '成年後見制度には法定後見と任意後見の2種類がある。', exampleVi: 'Chế độ giám hộ người trưởng thành gồm 2 loại: pháp định và tự nguyện.' },
      { id: 'w6_3', word: '地域包括ケア', reading: 'ちいきほうかつケア', meaning: { vi: 'Hệ thống chăm sóc toàn diện tại cộng đồng', jp: '住み慣れた地域で暮らし続けるための支援体制', en: 'Community-based integrated care', zh: '社区综合照护体系' }, exampleJa: '医療・介護・予防・住まい・生活支援を一体的に提供する。', exampleVi: 'Cung cấp đồng bộ y tế, điều dưỡng, phòng ngừa, nhà ở và hỗ trợ sinh hoạt.' },
      { id: 'w6_4', word: '多職種連携', reading: 'たしょくしゅれんけい', meaning: { vi: 'Phối hợp liên chuyên ngành', jp: '医師・看護師・介護職・相談員が協働すること', en: 'Interprofessional collaboration', zh: '多专业协同合作' }, exampleJa: '複雑な課題には多職種連携によるチーム支援が不可欠だ。', exampleVi: 'Các vấn đề phức tạp đòi hỏi sự phối hợp liên chuyên ngành chặt chẽ.' },
      { id: 'w6_5', word: 'インフォームド・コンセント', reading: 'インフォームド・コンセント', meaning: { vi: 'Giải thích đầy đủ và nhận sự đồng ý', jp: '十分な説明を受けた上での本人の納得と同意', en: 'Informed consent', zh: '知情同意' }, exampleJa: '専門職は分かりやすく説明し、インフォームド・コンセントを得る。', exampleVi: 'Chuyên viên giải thích rõ ràng để nhận được sự đồng thuận đầy đủ.' },
      { id: 'w6_6', word: 'ノーマライゼーション', reading: 'ノーマライゼーション', meaning: { vi: 'Bình thường hóa (hòa nhập bình đẳng)', jp: '障害の有無にかかわらず地域で共に暮らす理念', en: 'Normalization', zh: '正常化理念（平等融合）' }, exampleJa: 'ノーマライゼーションは共生社会を支える重要理念である。', exampleVi: 'Tư tưởng bình thường hóa là nền tảng của xã hội cộng sinh.' },
      { id: 'w6_7', word: 'エンパワメント', reading: 'エンパワメント', meaning: { vi: 'Trao quyền & khơi dậy nội lực', jp: '本人が本来持つ力を引き出し高める支援', en: 'Empowerment', zh: '赋权、增能' }, exampleJa: '当事者の強みに着目し、エンパワメントを促す。', exampleVi: 'Tập trung vào thế mạnh của đương sự để khơi dậy nội lực tự chủ.' },
      { id: 'w6_8', word: '守秘義務', reading: 'しゅひぎむ', meaning: { vi: 'Nghĩa vụ giữ bí mật thông tin nghề nghiệp', jp: '業務上知り得た個人情報を漏らさない法的義務', en: 'Duty of confidentiality', zh: '保密义务' }, exampleJa: '社会福祉士には法律で厳格な守秘義務が課されている。', exampleVi: 'Nhân viên phúc lợi xã hội chịu nghĩa vụ bảo mật nghiêm ngặt theo luật.' },
      { id: 'w6_9', word: '自己決定', reading: 'じこけってい', meaning: { vi: 'Quyền tự quyết của đương sự', jp: '自分の生き方や支援内容を自ら選ぶこと', en: 'Self-determination', zh: '自主决定' }, exampleJa: '支援者は常に本人の自己決定を最大限に尊重する。', exampleVi: 'Người hỗ trợ luôn tôn trọng tối đa quyền tự quyết của bản thân người dùng.' },
      { id: 'w6_10', word: '社会資源', reading: 'しゃかいしげん', meaning: { vi: 'Nguồn lực xã hội (chế độ, đoàn thể, nhân lực)', jp: '生活課題の解決に活用できる制度や地域の支え', en: 'Social resources', zh: '社会资源' }, exampleJa: '地域の社会資源をつなぎ合わせて切れ目のない支援を行う。', exampleVi: 'Kết nối các nguồn lực xã hội địa phương để hỗ trợ xuyên suốt.' }
    ]
  },
  {
    id: 'lnt_keigo_master',
    level: 'N3–N2',
    icon: '🙇',
    colorKey: 'indigo',
    title: {
      vi: 'Bài 7: Kính ngữ (敬語) thực chiến cho phỏng vấn & công việc',
      jp: '第7課：面接・ビジネスでそのまま使える実践敬語',
      en: 'Lesson 7: Practical Keigo for Interviews & Business',
      zh: '第7课：面试与商务实战敬语'
    },
    summary: {
      vi: '10 biểu hiện Tôn kính ngữ và Khiêm nhường ngữ chuẩn xác giúp bạn tự tin ghi điểm tuyệt đối.',
      jp: '面接や取引先対応で自信を持って使える尊敬語・謙譲語10選。',
      en: '10 authentic honorific and humble expressions to stand out in interviews and business.',
      zh: '10 个地道尊敬语与自谦语表达，助您在面试和职场中脱颖而出。'
    },
    words: [
      { id: 'w7_1', word: 'いらっしゃる', reading: 'いらっしゃる', meaning: { vi: 'Đi / Đến / Ở (Tôn kính ngữ của 行く・来る・いる)', jp: '「行く・来る・いる」の尊敬語', en: 'To go / come / be (honorific)', zh: '去、来、在（尊敬语）' }, exampleJa: '社長はただいま会議室にいらっしゃいます。', exampleVi: 'Giám đốc hiện đang có mặt ở phòng họp ạ.' },
      { id: 'w7_2', word: '参る', reading: 'まいる', meaning: { vi: 'Đi / Đến (Khiêm nhường ngữ của 行く・来る)', jp: '「行く・来る」の謙譲語', en: 'To go / come (humble)', zh: '去、来（自谦语）' }, exampleJa: '明日10時に御社へ参ります。', exampleVi: '10 giờ ngày mai tôi sẽ đến quý công ty ạ.' },
      { id: 'w7_3', word: '拝見する', reading: 'はいけんする', meaning: { vi: 'Xem, đọc (Khiêm nhường ngữ của 見る)', jp: '「見る」の謙譲語', en: 'To look at / read (humble)', zh: '拜读、查看（自谦语）' }, exampleJa: 'お送りいただいた資料を拝見いたしました。', exampleVi: 'Tôi đã xem tài liệu quý vị gửi rồi ạ.' },
      { id: 'w7_4', word: 'ご覧になる', reading: 'ごらんになる', meaning: { vi: 'Xem (Tôn kính ngữ của 見る)', jp: '「見る」の尊敬語', en: 'To look at / view (honorific)', zh: '看、浏览（尊敬语）' }, exampleJa: 'こちらのパンフレットをご覧ください。', exampleVi: 'Xin mời quý vị xem tờ giới thiệu này ạ.' },
      { id: 'w7_5', word: '申し上げる', reading: 'もうしあげる', meaning: { vi: 'Thưa, nói (Khiêm nhường ngữ của 言う)', jp: '「言う」の謙譲語', en: 'To say / state (humble)', zh: '陈述、谨此表达（自谦语）' }, exampleJa: '心よりお礼申し上げます。', exampleVi: 'Tôi xin gửi lời cảm ơn chân thành từ đáy lòng.' },
      { id: 'w7_6', word: '承知いたしました', reading: 'しょうちいたしました', meaning: { vi: 'Tôi đã rõ / Xin vâng (lịch sự hơn わかりました)', jp: '目上の人への丁寧な「わかりました」', en: 'Understood / Certainly (formal)', zh: '明白了、遵命（敬语）' }, exampleJa: '承知いたしました。すぐに対応いたします。', exampleVi: 'Tôi đã rõ ạ. Tôi sẽ xử lý ngay lập tức.' },
      { id: 'w7_7', word: '伺う', reading: 'うかがう', meaning: { vi: 'Hỏi / Nghe / Ghé thăm (Khiêm nhường ngữ)', jp: '「聞く・訪問する」の謙譲語', en: 'To ask / hear / visit (humble)', zh: '请教、拜访（自谦语）' }, exampleJa: '一つお伺いしてもよろしいでしょうか。', exampleVi: 'Cho phép tôi hỏi một câu có được không ạ?' },
      { id: 'w7_8', word: 'おっしゃる', reading: 'おっしゃる', meaning: { vi: 'Nói (Tôn kính ngữ của 言う)', jp: '「言う」の尊敬語', en: 'To say (honorific)', zh: '说、讲（尊敬语）' }, exampleJa: '先生のおっしゃる通り、毎日復習することが大切ですね。', exampleVi: 'Đúng như thầy nói, việc ôn bài mỗi ngày thật sự rất quan trọng.' },
      { id: 'w7_9', word: '恐縮ですが', reading: 'きょうしゅくですが', meaning: { vi: 'Thật ngại quá nhưng... (khi nhờ vả trang trọng)', jp: '相手に負担をかけるときに添える丁寧なクッション言葉', en: 'I am terribly sorry to trouble you, but...', zh: '非常抱歉打扰您，但...' }, exampleJa: '大変恐縮ですが、再度ご確認いただけますでしょうか。', exampleVi: 'Thật ngại quá nhưng anh/chị có thể kiểm tra lại giúp tôi không ạ?' },
      { id: 'w7_10', word: '差し支えなければ', reading: 'さしつかえなければ', meaning: { vi: 'Nếu không có gì bất tiện thì...', jp: '相手の都合を気遣う丁寧な前置き表現', en: 'If you don’t mind / if it is not inconvenient', zh: '如果方便的话' }, exampleJa: '差し支えなければ、お名前をお聞かせいただけますか。', exampleVi: 'Nếu không có gì bất tiện, cho tôi xin biết quý danh được không ạ?' }
    ]
  },
  {
    id: 'lnt_n1_nuance',
    level: 'N1',
    icon: '🏆',
    colorKey: 'rose',
    title: {
      vi: 'Bài 8: Từ vựng JLPT N1 — Tư duy sắc bén & Diễn đạt đẳng cấp',
      jp: '第8課：JLPT N1 上級語彙 — 深い思考と洗練された表現',
      en: 'Lesson 8: JLPT N1 — Advanced Nuance & Academic Precision',
      zh: '第8课：JLPT N1 高级词汇 — 深度思辨与精炼表达'
    },
    summary: {
      vi: '10 từ vựng N1 tinh túy giúp đọc hiểu trơn tru xã luận, bài nghiên cứu và phát biểu thuyết phục.',
      jp: '社説・学術論文・スピーチを自在に読み解くN1上級語彙10選。',
      en: '10 refined N1 words for editorials, research papers, and persuasive speaking.',
      zh: '10 个精炼 N1 高级词汇，助您流畅读懂社论、学术文章并精准表达。'
    },
    words: [
      { id: 'w8_1', word: '抜本的', reading: 'ばっぽんてき', meaning: { vi: 'Triệt để, mang tính căn cơ từ gốc rễ', jp: '物事の根本から徹底的に改める様子', en: 'Fundamental, drastic, root-and-branch', zh: '根本性的、彻底的' }, exampleJa: '少子化対策には抜本的な見直しが求められている。', exampleVi: 'Chính sách ứng phó giảm sinh đòi hỏi sự xem xét lại mang tính căn cơ.' },
      { id: 'w8_2', word: '真摯', reading: 'しんし', meaning: { vi: 'Chân thành, nghiêm túc, tận tâm', jp: '真面目で誠実に向き合う姿勢', en: 'Sincere, earnest', zh: '真挚、诚恳' }, exampleJa: '課題に対して真摯に向き合う姿勢が周囲の信頼を生む。', exampleVi: 'Thái độ đối diện chân thành với thử thách tạo nên niềm tin xung quanh.' },
      { id: 'w8_3', word: '俯瞰', reading: 'ふかん', meaning: { vi: 'Nhìn bao quát toàn cảnh từ trên cao', jp: '高い視点から全体を見渡すこと', en: 'Bird’s-eye view, holistic overview', zh: '俯瞰、纵览全局' }, exampleJa: '細部だけでなく全体を俯瞰する視点を持つと解決策が見える。', exampleVi: 'Giữ góc nhìn bao quát toàn cảnh thay vì chỉ tiểu tiết sẽ thấy hướng giải quyết.' },
      { id: 'w8_4', word: '培う', reading: 'つちかう', meaning: { vi: 'Bồi đắp, hun đúc qua năm tháng', jp: '長い時間をかけて能力や信頼を育てること', en: 'To cultivate, foster over time', zh: '培养、积淀' }, exampleJa: '長年の実践を通じて培われた経験は何にも代えがたい。', exampleVi: 'Kinh nghiệm được hun đúc qua nhiều năm thực tiễn là vô giá.' },
      { id: 'w8_5', word: '浸透', reading: 'しんとう', meaning: { vi: 'Thấm nhuần, lan tỏa sâu rộng', jp: '理念や習慣が隅々まで広く定着すること', en: 'Permeate, take deep root', zh: '渗透、深入人心' }, exampleJa: 'ボランティア精神が若い世代にも着実に浸透している。', exampleVi: 'Tinh thần thiện nguyện đang thấm nhuần vững chắc trong thế hệ trẻ.' },
      { id: 'w8_6', word: '画期的', reading: 'かっきてき', meaning: { vi: 'Mang tính bước ngoặt, đột phá lịch sử', jp: '新しい時代を開くほど革新的であること', en: 'Epoch-making, groundbreaking', zh: '划时代的、突破性的' }, exampleJa: 'この新しい学習支援システムは画期的な取り組みとして評価された。', exampleVi: 'Hệ thống hỗ trợ học tập mới này được đánh giá là sáng kiến mang tính bước ngoặt.' },
      { id: 'w8_7', word: '払拭', reading: 'ふっしょく', meaning: { vi: 'Xóa bỏ hoàn toàn (định kiến, nghi ngại)', jp: '不安や偏見をすっかり取り除くこと', en: 'Wipe out, dispel completely', zh: '彻底消除（偏见/疑虑）' }, exampleJa: '丁寧な対話を重ねることで互いの誤解を払拭できた。', exampleVi: 'Nhờ kiên trì đối thoại chân thành, hai bên đã xóa bỏ hoàn toàn hiểu lầm.' },
      { id: 'w8_8', word: '見極める', reading: 'みきわめる', meaning: { vi: 'Nhìn thấu, xác định chính xác bản chất', jp: '物事の本質や真相を正しく判断すること', en: 'Discern, ascertain the essence', zh: '看清、准确把握本质' }, exampleJa: '膨大な情報の中から本当に大切な本質を見極める力が要る。', exampleVi: 'Cần năng lực nhìn thấu bản chất quan trọng giữa biển thông tin khổng lồ.' },
      { id: 'w8_9', word: '醍醐味', reading: 'だいごみ', meaning: { vi: 'Cái thú sâu sắc, tinh túy nhất', jp: 'その物事ならではの最も深い面白さ・真髄', en: 'The true thrill / finest essence', zh: '最大乐趣、精髓所在' }, exampleJa: '異文化の仲間と語り合い視野が広がることこそ語学学習の醍醐味だ。', exampleVi: 'Trò chuyện với bạn bè đa văn hóa và mở rộng tầm nhìn chính là cái thú tuyệt vời nhất của việc học ngoại ngữ.' },
      { id: 'w8_10', word: '相まって', reading: 'あいまって', meaning: { vi: 'Cộng hưởng, kết hợp tác động qua lại', jp: '二つの要素が互いに影響し合いより大きな効果を生むこと', en: 'Combined with, working synergistically', zh: '相辅相成、共同作用' }, exampleJa: '講師の熱意と受講生の努力が相まって高い合格率を実現した。', exampleVi: 'Sự nhiệt huyết của thầy cô cộng hưởng với nỗ lực của học viên đã tạo nên tỷ lệ đỗ cao.' }
    ]
  }
];

export function getLearnLessonById(lessonId) {
  if (!lessonId) return null;
  return LEARN_WITH_NHAT_TAM_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getLocalizedLessonField(fieldObj, lang = 'vi') {
  if (!fieldObj) return '';
  if (typeof fieldObj === 'string') return fieldObj;
  return fieldObj[lang] || fieldObj.vi || fieldObj.en || '';
}

export function buildLearnShareUrl(lessonId) {
  const baseOrigin =
    typeof window !== 'undefined' &&
    window.location?.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
      ? window.location.origin
      : 'https://nhattam.congdong.org';
  return `${baseOrigin}/?learn=${encodeURIComponent(lessonId)}`;
}

export function getLearnLessonParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('learn') || params.get('lesson') || '').trim();
  } catch {
    return '';
  }
}
