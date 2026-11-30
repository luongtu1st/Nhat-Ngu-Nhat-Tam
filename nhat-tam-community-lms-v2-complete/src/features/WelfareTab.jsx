import React, { useState, useMemo, useEffect } from 'react';
import {
  GraduationCap, HeartHandshake, BookOpen, CheckCircle2, X,
  RotateCcw, Sparkles, Flag, Plus, Clock, Award, AlertCircle
} from 'lucide-react';
import { TranslatableText } from '../components/TranslatableText';
import { SHAKAI_KNOWLEDGE, KAIGO_KNOWLEDGE } from '../data/welfareData';

export function WelfareTab({
  t,
  questions,
  onAddQuestion,
  onAskAiExplain,
  onOpenReport,
  showToast
}) {
  const [track, setTrack] = useState('shakai_fukushishi'); // 'shakai_fukushishi' | 'kaigo_fukushishi'
  const [subMode, setSubMode] = useState('exam'); // 'knowledge' | 'exam' | 'add'
  const [subjectFilter, setSubjectFilter] = useState('ALL');

  // Trạng thái làm đề
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { qId: [idx, ...] }
  const [checkedMap, setCheckedMap] = useState({}); // { qId: true }
  const [mockRunning, setMockRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Form thêm câu hỏi mới
  const [newSubject, setNewSubject] = useState('');
  const [newType, setNewType] = useState('knowledge');
  const [newSelectCount, setNewSelectCount] = useState(1);
  const [newQuestionJa, setNewQuestionJa] = useState('');
  const [newOptions, setNewOptions] = useState(['', '', '', '', '']);
  const [newCorrectIndices, setNewCorrectIndices] = useState([0]);
  const [newExplanationJa, setNewExplanationJa] = useState('');
  const [newExplanationVi, setNewExplanationVi] = useState('');

  useEffect(() => {
    if (!mockRunning || mockSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setMockSubmitted(true);
          setMockRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mockRunning, mockSubmitted]);

  const knowledgeList = track === 'shakai_fukushishi' ? SHAKAI_KNOWLEDGE : KAIGO_KNOWLEDGE;

  const trackQuestions = useMemo(
    () => questions.filter((q) => q.track === track),
    [questions, track]
  );

  const subjects = useMemo(() => {
    const set = new Set([
      ...knowledgeList.map((k) => k.subject),
      ...trackQuestions.map((q) => q.subject)
    ]);
    return ['ALL', ...Array.from(set)];
  }, [knowledgeList, trackQuestions]);

  const filteredKnowledge = useMemo(
    () => knowledgeList.filter((k) => subjectFilter === 'ALL' || k.subject === subjectFilter),
    [knowledgeList, subjectFilter]
  );

  const filteredQuestions = useMemo(
    () => trackQuestions.filter((q) => subjectFilter === 'ALL' || q.subject === subjectFilter),
    [trackQuestions, subjectFilter]
  );

  const toggleOption = (q, optIdx) => {
    if (!mockRunning && checkedMap[q.id]) return;
    if (mockSubmitted) return;

    setSelectedAnswers((prev) => {
      const current = prev[q.id] || [];
      if (q.selectCount === 1) {
        return { ...prev, [q.id]: [optIdx] };
      }
      if (current.includes(optIdx)) {
        return { ...prev, [q.id]: current.filter((i) => i !== optIdx) };
      }
      if (current.length >= q.selectCount) {
        return { ...prev, [q.id]: [...current.slice(1), optIdx] };
      }
      return { ...prev, [q.id]: [...current, optIdx] };
    });
  };

  const isQuestionCorrect = (q) => {
    const chosen = [...(selectedAnswers[q.id] || [])].sort((a, b) => a - b);
    const correct = [...q.correctIndices].sort((a, b) => a - b);
    return chosen.length === correct.length && chosen.every((v, idx) => v === correct[idx]);
  };

  const handleStartMock = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockSubmitted(false);
    setSecondsLeft(Math.max(300, filteredQuestions.length * 90));
    setMockRunning(true);
  };

  const handleSubmitMock = () => {
    setMockSubmitted(true);
    setMockRunning(false);
    const allChecked = {};
    filteredQuestions.forEach((q) => { allChecked[q.id] = true; });
    setCheckedMap(allChecked);
  };

  const handleResetPractice = () => {
    setSelectedAnswers({});
    setCheckedMap({});
    setMockRunning(false);
    setMockSubmitted(false);
  };

  const correctTotal = filteredQuestions.filter((q) => checkedMap[q.id] && isQuestionCorrect(q)).length;
  const attemptedTotal = filteredQuestions.filter((q) => checkedMap[q.id]).length;

  const formatClock = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    const cleanedOpts = newOptions.map((o) => o.trim()).filter(Boolean);
    if (!newQuestionJa.trim() || cleanedOpts.length < 3 || newCorrectIndices.length !== newSelectCount) {
      showToast(`Vui lòng nhập đề bài, tối thiểu 3 đáp án và chọn đúng ${newSelectCount} đáp án đúng!`);
      return;
    }

    onAddQuestion({
      id: 'custom_q_' + Date.now(),
      track,
      subject: newSubject.trim() || (track === 'shakai_fukushishi' ? '社会福祉士 専門科目' : '介護福祉士 復習'),
      type: newType,
      selectCount: newSelectCount,
      questionJa: newQuestionJa.trim(),
      optionsJa: cleanedOpts,
      correctIndices: newCorrectIndices.filter((i) => i < cleanedOpts.length),
      explanationJa: newExplanationJa.trim() || '自分で追加した問題です。',
      explanationVi: newExplanationVi.trim() || 'Câu hỏi tự soạn để ôn tập.'
    });

    setNewQuestionJa('');
    setNewOptions(['', '', '', '', '']);
    setNewCorrectIndices([0]);
    setNewExplanationJa('');
    setNewExplanationVi('');
    setSubMode('exam');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header chọn chuyên ngành 社会福祉士 / 介護福祉士 */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-rose-950 text-white rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-rose-300" />
              <span>Trung Tâm Luyện Thi 社会福祉士 & Ôn Tập 介護福祉士</span>
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Hỗ trợ câu chọn 1 hoặc 2 đáp án, câu tình huống (事例問題), dịch thuật tại chỗ và giải thích cùng Gia sư AI.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => { setTrack('shakai_fukushishi'); setSubjectFilter('ALL'); handleResetPractice(); }}
            className={`p-3 rounded-xl text-left border transition ${
              track === 'shakai_fukushishi'
                ? 'bg-white text-slate-900 border-white shadow'
                : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
              <GraduationCap className="w-4 h-4 text-rose-600 shrink-0" />
              <span>社会福祉士 (Luyện thi)</span>
            </div>
            <p className={`text-[11px] mt-0.5 ${track === 'shakai_fukushishi' ? 'text-slate-500' : 'text-slate-300'}`}>
              Kiến thức 19 môn + Đề thi 1–2 đáp án & 事例問題
            </p>
          </button>

          <button
            type="button"
            onClick={() => { setTrack('kaigo_fukushishi'); setSubjectFilter('ALL'); handleResetPractice(); }}
            className={`p-3 rounded-xl text-left border transition ${
              track === 'kaigo_fukushishi'
                ? 'bg-white text-slate-900 border-white shadow'
                : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
              <HeartHandshake className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>介護福祉士 (Ôn tập)</span>
            </div>
            <p className={`text-[11px] mt-0.5 ${track === 'kaigo_fukushishi' ? 'text-slate-500' : 'text-slate-300'}`}>
              Ôn lại kiến thức nền tảng, chăm sóc y tế & trắc nghiệm
            </p>
          </button>
        </div>
      </div>

      {/* Thanh chuyển chế độ + lọc môn học */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'exam', label: `Luyện đề (${filteredQuestions.length})` },
            { id: 'knowledge', label: `Kiến thức trọng tâm (${filteredKnowledge.length})` },
            { id: 'add', label: '+ Thêm câu hỏi mới' }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSubMode(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                subMode === m.id
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="text-xs font-medium bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-700"
        >
          {subjects.map((sub) => (
            <option key={sub} value={sub}>
              {sub === 'ALL' ? 'Tất cả chuyên đề' : sub}
            </option>
          ))}
        </select>
      </div>

      {/* CHẾ ĐỘ 1: KIẾN THỨC TRỌNG TÂM */}
      {subMode === 'knowledge' && (
        <div className="space-y-3">
          {filteredKnowledge.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {item.subject}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-1.5">{item.titleJa}</h3>
                  <p className="text-xs font-semibold text-rose-700">{item.titleVi}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenReport({
                      targetType: 'welfare_knowledge',
                      targetId: item.id,
                      targetLabel: `Kiến thức: ${item.titleJa}`,
                      defaultCategory: 'typo_spelling'
                    })
                  }
                  title="Báo lỗi chính tả / font chữ"
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Flag className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <TranslatableText
                  text={item.summaryJa}
                  t={t}
                  defaultTarget="vi"
                  className="text-xs sm:text-sm text-slate-800 leading-relaxed"
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Tóm tắt tiếng Việt:</strong> {item.summaryVi}
              </p>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <Award className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <span>
                  <strong>Điểm cần nhớ:</strong> {item.examTip || item.reviewCheck}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CHẾ ĐỘ 2: LUYỆN ĐỀ & THI THỬ */}
      {subMode === 'exam' && (
        <div className="space-y-4">
          {/* Thanh điều khiển thi thử & thống kê */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-bold text-slate-800">
                Kết quả: <span className="text-emerald-600">{correctTotal}</span> / {attemptedTotal} câu đã chấm
              </span>
              {mockRunning && (
                <span className="inline-flex items-center gap-1 font-bold px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700">
                  <Clock className="w-3.5 h-3.5" />
                  {formatClock(secondsLeft)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!mockRunning ? (
                <button
                  type="button"
                  onClick={handleStartMock}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Thi thử bấm giờ</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitMock}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Nộp bài & Chấm điểm
                </button>
              )}
              <button
                type="button"
                onClick={handleResetPractice}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            </div>
          </div>

          {filteredQuestions.map((q, qIndex) => {
            const chosen = selectedAnswers[q.id] || [];
            const isChecked = !!checkedMap[q.id];
            const isRight = isChecked && isQuestionCorrect(q);

            return (
              <div key={q.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">
                      Câu {qIndex + 1}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {q.subject}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                      q.selectCount === 2 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      Chọn {q.selectCount} đáp án
                    </span>
                    {q.type === 'case_study' && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                        事例問題
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenReport({
                        targetType: 'exam_question',
                        targetId: q.id,
                        targetLabel: `Câu hỏi ${q.track === 'shakai_fukushishi' ? '社会福祉士' : '介護福祉士'} #${qIndex + 1}`,
                        defaultCategory: 'typo_spelling'
                      })
                    }
                    title="Báo lỗi sai chính tả / sai đáp án / lỗi font"
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Flag className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Đề bài tiếng Nhật + Dịch thuật ngay bên dưới */}
                <TranslatableText
                  text={q.questionJa}
                  t={t}
                  defaultTarget="vi"
                  className="text-sm font-semibold text-slate-900 leading-relaxed"
                />

                {/* Các phương án lựa chọn */}
                <div className="space-y-2 pt-1">
                  {q.optionsJa.map((opt, idx) => {
                    const picked = chosen.includes(idx);
                    const isAnswer = q.correctIndices.includes(idx);

                    let optionStyle = 'border-slate-200 hover:border-indigo-300 bg-white';
                    if (isChecked) {
                      if (isAnswer) {
                        optionStyle = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
                      } else if (picked && !isAnswer) {
                        optionStyle = 'border-rose-500 bg-rose-50/80 text-rose-950';
                      }
                    } else if (picked) {
                      optionStyle = 'border-indigo-600 bg-indigo-50/80 text-indigo-950';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleOption(q, idx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition flex items-start gap-2.5 ${optionStyle}`}
                      >
                        <span className={`shrink-0 w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center mt-0.5 ${
                          picked ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {isChecked && isAnswer && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                        {isChecked && picked && !isAnswer && <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Nút kiểm tra (trong chế độ luyện từng câu) */}
                {!mockRunning && !isChecked && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">
                      Đã chọn {chosen.length}/{q.selectCount} đáp án
                    </span>
                    <button
                      type="button"
                      disabled={chosen.length !== q.selectCount}
                      onClick={() => setCheckedMap({ ...checkedMap, [q.id]: true })}
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-xs font-bold transition"
                    >
                      Kiểm tra đáp án
                    </button>
                  </div>
                )}

                {/* Giải thích chi tiết sau khi chấm */}
                {isChecked && (
                  <div className={`p-3.5 rounded-xl border space-y-2 text-xs sm:text-sm ${
                    isRight ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
                  }`}>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className={`font-bold flex items-center gap-1.5 ${
                        isRight ? 'text-emerald-800' : 'text-rose-800'
                      }`}>
                        {isRight ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        {isRight
                          ? 'Chính xác!'
                          : `Chưa đúng — Đáp án đúng: ${q.correctIndices.map((i) => `(${i + 1})`).join(', ')}`}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onAskAiExplain(
                            `Giải thích chi tiết câu hỏi ${track === 'shakai_fukushishi' ? '社会福祉士' : '介護福祉士'} sau đây và phân tích tại sao đáp án ${q.correctIndices.map((i) => i + 1).join(', ')} là đúng:
${q.questionJa}
${q.optionsJa.map((o, i) => `${i + 1}. ${o}`).join('\n')}`
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Hỏi Gia sư AI giải thích sâu</span>
                      </button>
                    </div>
                    <p className="text-slate-800"><strong>解説 (JP):</strong> {q.explanationJa}</p>
                    <p className="text-slate-700"><strong>Giải thích (VI):</strong> {q.explanationVi}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CHẾ ĐỘ 3: TỰ THÊM CÂU HỎI LUYỆN THI */}
      {subMode === 'add' && (
        <form onSubmit={handleCreateQuestion} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3.5">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <Plus className="w-4 h-4 text-rose-600" />
            <span>
              Thêm câu hỏi mới vào kho {track === 'shakai_fukushishi' ? '社会福祉士' : '介護福祉士'}
            </span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Chuyên đề / Môn học</label>
              <input
                type="text"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="VD: 刑事司法と福祉"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Dạng câu hỏi</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="knowledge">Kiến thức (知識問題)</option>
                <option value="case_study">Tình huống (事例問題)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Số đáp án đúng</label>
              <select
                value={newSelectCount}
                onChange={(e) => {
                  const cnt = Number(e.target.value);
                  setNewSelectCount(cnt);
                  setNewCorrectIndices(cnt === 2 ? [0, 1] : [0]);
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value={1}>Chọn 1 đáp án (1つ選びなさい)</option>
                <option value={2}>Chọn 2 đáp án (2つ選びなさい)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Nội dung câu hỏi (Tiếng Nhật) *</label>
            <textarea
              rows={3}
              required
              value={newQuestionJa}
              onChange={(e) => setNewQuestionJa(e.target.value)}
              placeholder="Nhập đề bài tiếng Nhật..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700">
              Các phương án (tick chọn {newSelectCount} đáp án đúng):
            </label>
            {newOptions.map((val, idx) => {
              const isSelectedCorrect = newCorrectIndices.includes(idx);
              return (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isSelectedCorrect}
                    onChange={() => {
                      if (newSelectCount === 1) {
                        setNewCorrectIndices([idx]);
                      } else if (isSelectedCorrect) {
                        setNewCorrectIndices(newCorrectIndices.filter((i) => i !== idx));
                      } else if (newCorrectIndices.length < 2) {
                        setNewCorrectIndices([...newCorrectIndices, idx]);
                      }
                    }}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      const next = [...newOptions];
                      next[idx] = e.target.value;
                      setNewOptions(next);
                    }}
                    placeholder={`Lựa chọn ${idx + 1}`}
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giải thích tiếng Nhật (解説)</label>
              <textarea
                rows={2}
                value={newExplanationJa}
                onChange={(e) => setNewExplanationJa(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Giải thích tiếng Việt</label>
              <textarea
                rows={2}
                value={newExplanationVi}
                onChange={(e) => setNewExplanationVi(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold"
          >
            Lưu câu hỏi vào ngân hàng luyện thi
          </button>
        </form>
      )}
    </div>
  );
}
