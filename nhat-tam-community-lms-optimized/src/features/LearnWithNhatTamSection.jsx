import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft, Share2, Copy, Check, X, Sparkles, BookOpen,
  RotateCw, BookmarkPlus, CheckCircle2, ChevronLeft, ChevronRight, Lock
} from 'lucide-react';
import {
  LEARN_WITH_NHAT_TAM_LESSONS,
  buildLearnShareUrl,
  getLearnLessonById,
  getLocalizedLessonField
} from '../data/learnWithNhatTamData';
import { TOPIC_COLOR_STYLES } from '../data/vocabTopics';
import { copyTextSafely } from '../lib/deviceNotifications';
import {
  ReorderConfirmModals,
  ReorderItemButtons,
  ReorderToolbar,
  useReorderController
} from '../components/ReorderControls';

export function LearnWithNhatTamSection({
  t,
  lang = 'vi',
  currentUser = null,
  isGuestMode = false,
  lockedLessonId = null,
  initialLessonId = null,
  onBackToVocab,
  onSaveWordToPersonal,
  onRequireLogin,
  showToast
}) {
  const lt = t?.learnTogether || {};
  const [selectedLessonId, setSelectedLessonId] = useState(() => lockedLessonId || initialLessonId || null);
  const [studyMode, setStudyMode] = useState('list'); // 'list' | 'flashcard'
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [knownWordIds, setKnownWordIds] = useState({});
  const [shareLesson, setShareLesson] = useState(null);
  const [copiedMode, setCopiedMode] = useState('');

  const reorderCtrl = useReorderController({
    scopeKey: 'learn_nhattam_lessons',
    items: LEARN_WITH_NHAT_TAM_LESSONS,
    currentUser: isGuestMode ? null : currentUser,
    t,
    showToast
  });

  useEffect(() => {
    if (lockedLessonId) {
      setSelectedLessonId(lockedLessonId);
    } else if (initialLessonId) {
      setSelectedLessonId(initialLessonId);
    }
  }, [lockedLessonId, initialLessonId]);

  const activeLesson = useMemo(() => {
    if (!selectedLessonId) return null;
    return getLearnLessonById(selectedLessonId) || LEARN_WITH_NHAT_TAM_LESSONS[0];
  }, [selectedLessonId]);

  const handleOpenLesson = (lessonId) => {
    if (isGuestMode && lockedLessonId && lessonId !== lockedLessonId) {
      if (onRequireLogin) onRequireLogin();
      return;
    }
    setSelectedLessonId(lessonId);
    setStudyMode('list');
    setCardIdx(0);
    setCardFlipped(false);
  };

  const buildShareText = (lesson) => {
    const titleStr = getLocalizedLessonField(lesson.title, lang);
    const urlStr = buildLearnShareUrl(lesson.id);
    const introPrefix = lt.shareIntroPrefix || '🌸 Học cùng Nhất Tâm —';
    const introBody =
      lt.shareIntroBody ||
      'Trải nghiệm học từ vựng tiếng Nhật miễn phí ngay (không cần đăng ký tài khoản):';
    return `${introPrefix} ${titleStr}\n${introBody}\n${urlStr}`;
  };

  const handleCopyFullShare = async () => {
    if (!shareLesson) return;
    const ok = await copyTextSafely(buildShareText(shareLesson));
    if (ok) {
      setCopiedMode('full');
      if (showToast) showToast(lt.copiedFullToast || '✓ Đã sao chép mô tả & đường link bài học!');
      setTimeout(() => setCopiedMode(''), 2400);
    }
  };

  const handleCopyLinkOnly = async () => {
    if (!shareLesson) return;
    const ok = await copyTextSafely(buildLearnShareUrl(shareLesson.id));
    if (ok) {
      setCopiedMode('link');
      if (showToast) showToast(lt.copiedLinkToast || '✓ Đã sao chép đường link bài học!');
      setTimeout(() => setCopiedMode(''), 2400);
    }
  };

  const handleNativeShare = async () => {
    if (!shareLesson || typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      handleCopyFullShare();
      return;
    }
    const titleStr = getLocalizedLessonField(shareLesson.title, lang);
    const urlStr = buildLearnShareUrl(shareLesson.id);
    try {
      await navigator.share({
        title: `${lt.brandTitle || 'Học cùng Nhất Tâm'} — ${titleStr}`,
        text: `${lt.shareIntroPrefix || '🌸 Học cùng Nhất Tâm —'} ${titleStr}\n${lt.shareIntroBody || 'Học từ vựng tiếng Nhật miễn phí tại Nhật Ngữ Nhất Tâm:'}`,
        url: urlStr
      });
    } catch {
      // Người dùng đóng bảng chia sẻ gốc
    }
  };

  const renderShareModal = () => {
    if (!shareLesson) return null;
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lt.shareModalTitle || 'Chia sẻ bài học'}
        className="fixed inset-0 z-[105] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <Share2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {lt.shareModalTitle || 'Chia sẻ bài học từ vựng'}
                </h4>
                <p className="text-xs text-rose-700 font-bold truncate">
                  {getLocalizedLessonField(shareLesson.title, lang)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShareLesson(null)}
              className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-600">
              {lt.sharePreviewLabel || 'Nội dung & đường link chia sẻ (người nhận chưa có tài khoản vẫn xem ngay được bài học này):'}
            </p>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 whitespace-pre-line break-all leading-relaxed select-all">
              {buildShareText(shareLesson)}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleCopyFullShare}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              {copiedMode === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>
                {copiedMode === 'full'
                  ? (lt.copiedBtn || 'Đã sao chép!')
                  : (lt.copyFullBtn || 'Sao chép mô tả & link bài học')}
              </span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCopyLinkOnly}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                {copiedMode === 'link' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMode === 'link' ? (lt.copiedBtn || 'Đã sao chép!') : (lt.copyLinkOnlyBtn || 'Chỉ sao chép link')}</span>
              </button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lt.nativeShareBtn || 'Gửi qua ứng dụng'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (activeLesson) {
    const style = TOPIC_COLOR_STYLES[activeLesson.colorKey] || TOPIC_COLOR_STYLES.indigo;
    const lessonTitle = getLocalizedLessonField(activeLesson.title, lang);
    const lessonSummary = getLocalizedLessonField(activeLesson.summary, lang);
    const words = activeLesson.words || [];
    const currentCard = words[cardIdx] || words[0];
    const masteredCount = words.filter((w) => knownWordIds[w.id]).length;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!isGuestMode ? (
            <button
              type="button"
              onClick={() => setSelectedLessonId(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lt.backToLessonsList || 'Danh sách bài học Nhất Tâm'}</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{lt.guestViewingBanner || 'Chế độ trải nghiệm dành cho Khách'}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              setCopiedMode('');
              setShareLesson(activeLesson);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{lt.shareBtn || 'Chia sẻ'}</span>
          </button>
        </div>

        <div className={`rounded-3xl p-5 text-white bg-gradient-to-br ${style.header} shadow-md space-y-3`}>
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0">
              {activeLesson.icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap mb-1">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/25">
                  {lt.brandTitle || 'Học cùng Nhất Tâm'}
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-900/35">
                  {activeLesson.level}
                </span>
              </div>
              <h2 className="font-extrabold text-base sm:text-lg leading-snug">{lessonTitle}</h2>
              <p className="text-xs text-white/90 mt-1 leading-relaxed">{lessonSummary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="inline-flex bg-white/15 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setStudyMode('list')}
                className={`px-3 py-1.5 rounded-lg transition ${
                  studyMode === 'list' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                {lt.listModeBtn || 'Danh sách từ vựng'} ({words.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setStudyMode('flashcard');
                  setCardFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-lg transition ${
                  studyMode === 'flashcard' ? 'bg-white text-slate-900 shadow-xs' : 'text-white/90 hover:text-white'
                }`}
              >
                {lt.flashcardModeBtn || 'Thẻ ghi nhớ (Flashcard)'}
              </button>
            </div>

            <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">
              ✓ {lt.masteredCountLabel || 'Đã thuộc'}: {masteredCount}/{words.length}
            </span>
          </div>
        </div>

        {studyMode === 'flashcard' && currentCard ? (
          <div className="max-w-xl mx-auto space-y-4">
            <button
              type="button"
              onClick={() => setCardFlipped((v) => !v)}
              className="w-full min-h-[250px] p-6 rounded-3xl bg-white border-2 border-indigo-200 hover:border-indigo-400 shadow-md text-center flex flex-col items-center justify-center gap-3 transition"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                {cardFlipped
                  ? (lt.flashcardBackLabel || 'Nghĩa & Ví dụ')
                  : (lt.flashcardFrontLabel || 'Từ vựng tiếng Nhật — Chạm để lật thẻ')}
              </span>

              {!cardFlipped ? (
                <>
                  <p className="font-black text-3xl sm:text-4xl text-slate-900 tracking-wide">
                    {currentCard.word}
                  </p>
                  <p className="text-sm font-semibold text-indigo-700">
                    {currentCard.reading}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-2">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{lt.tapToFlip || 'Nhấn vào thẻ để xem nghĩa'}</span>
                  </span>
                </>
              ) : (
                <>
                  <p className="font-extrabold text-lg sm:text-xl text-rose-700">
                    {getLocalizedLessonField(currentCard.meaning, lang)}
                  </p>
                  <div className="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-1 mt-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">{currentCard.exampleJa}</p>
                    <p className="text-xs text-slate-600">{currentCard.exampleVi}</p>
                  </div>
                </>
              )}
            </button>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={cardIdx === 0}
                onClick={() => {
                  setCardIdx((i) => Math.max(0, i - 1));
                  setCardFlipped(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lt.prevCardBtn || 'Thẻ trước'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setKnownWordIds((prev) => ({ ...prev, [currentCard.id]: !prev[currentCard.id] }))
                }
                className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition ${
                  knownWordIds[currentCard.id]
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {knownWordIds[currentCard.id]
                    ? (lt.markedKnown || 'Đã thuộc từ này')
                    : (lt.markKnown || 'Đánh dấu đã thuộc')}
                </span>
              </button>

              <button
                type="button"
                disabled={cardIdx >= words.length - 1}
                onClick={() => {
                  setCardIdx((i) => Math.min(words.length - 1, i + 1));
                  setCardFlipped(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs font-bold text-white inline-flex items-center gap-1"
              >
                <span>{lt.nextCardBtn || 'Thẻ tiếp'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {words.map((w, idx) => {
              const isKnown = Boolean(knownWordIds[w.id]);
              const meaningStr = getLocalizedLessonField(w.meaning, lang);
              return (
                <div
                  key={w.id}
                  className={`rounded-2xl p-4 border shadow-2xs space-y-2 transition ${
                    isKnown ? 'bg-emerald-50/50 border-emerald-300' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                          #{idx + 1}
                        </span>
                        <span className="font-extrabold text-base text-slate-900">{w.word}</span>
                        <span className="text-xs font-medium text-indigo-700">{w.reading}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-rose-700 mt-1">
                        {meaningStr}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setKnownWordIds((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                      }
                      title={lt.markKnown || 'Đánh dấu đã thuộc'}
                      className={`p-1.5 rounded-lg border transition shrink-0 ${
                        isKnown
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-emerald-600'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-0.5 text-xs">
                    <p className="font-semibold text-slate-800">{w.exampleJa}</p>
                    <p className="text-slate-500">{w.exampleVi}</p>
                  </div>

                  {!isGuestMode && onSaveWordToPersonal && (
                    <div className="pt-0.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onSaveWordToPersonal({
                            word: w.word,
                            reading: w.reading,
                            meaning: meaningStr,
                            level: activeLesson.level,
                            example: w.exampleJa,
                            topicId: 'topic_daily'
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold transition"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>{lt.saveToPersonalBtn || 'Lưu vào sổ từ cá nhân'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {isGuestMode && (
          <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-rose-50 via-amber-50/70 to-indigo-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{lt.guestUnlockTitle || 'Đăng nhập để mở khoá toàn bộ bài học & 120 bộ đề miễn phí'}</span>
              </p>
              <p className="text-xs text-slate-600">
                {lt.guestUnlockDesc ||
                  'Bạn đang xem bài học này với tư cách Khách. Đăng nhập bằng ID hoặc tạo tài khoản miễn phí để tham gia Cộng đồng, Lớp học trực tuyến và Kho luyện đề JLPT.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onRequireLogin}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
            >
              {t?.auth?.loginBtn || 'Đăng nhập'}
            </button>
          </div>
        )}

        {renderShareModal()}
      </div>
    );
  }

  const displayLessons = reorderCtrl.orderedItems;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white rounded-3xl p-5 shadow-md space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {onBackToVocab && (
            <button
              type="button"
              onClick={onBackToVocab}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-bold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t?.common?.back || 'Quay lại'}</span>
            </button>
          )}
          <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-white/20">
            ✨ {displayLessons.length} {lt.lessonsCountLabel || 'bài học chọn lọc'}
          </span>
        </div>

        <div className="space-y-1">
          <h2 className="font-black text-lg sm:text-xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-200 shrink-0" />
            <span>{lt.brandTitle || 'Học cùng Nhất Tâm'}</span>
          </h2>
          <p className="text-xs sm:text-sm text-rose-50 leading-relaxed">
            {lt.catalogSubtitle ||
              'Kho bài học từ vựng biên soạn bởi Nhất Tâm — hỗ trợ học qua thẻ Flashcard và chia sẻ link trực tiếp cho bạn bè trải nghiệm ngay cả khi chưa tạo tài khoản!'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <ReorderToolbar controller={reorderCtrl} t={t} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {displayLessons.map((lesson, idx) => {
          const style = TOPIC_COLOR_STYLES[lesson.colorKey] || TOPIC_COLOR_STYLES.indigo;
          const titleStr = getLocalizedLessonField(lesson.title, lang);
          const summaryStr = getLocalizedLessonField(lesson.summary, lang);
          return (
            <div
              key={lesson.id}
              className={`rounded-2xl p-4 border-2 shadow-2xs transition flex flex-col justify-between gap-3 ${style.card}`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xl shrink-0">
                      {lesson.icon}
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${style.badge}`}>
                        {lesson.level}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {lesson.words.length} {lt.wordsUnit || 'từ vựng'}
                      </span>
                    </div>
                  </div>

                  {reorderCtrl.isReordering && (
                    <ReorderItemButtons
                      itemId={lesson.id}
                      index={idx}
                      total={displayLessons.length}
                      onMove={reorderCtrl.moveItem}
                      t={t}
                    />
                  )}
                </div>

                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 leading-snug">
                  {titleStr}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {summaryStr}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  disabled={reorderCtrl.isReordering}
                  onClick={() => handleOpenLesson(lesson.id)}
                  className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{lt.openLessonBtn || 'Vào học ngay'}</span>
                </button>
                <button
                  type="button"
                  disabled={reorderCtrl.isReordering}
                  onClick={() => {
                    setCopiedMode('');
                    setShareLesson(lesson);
                  }}
                  className="py-2 px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 disabled:opacity-50 text-rose-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition shrink-0"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{lt.shareBtn || 'Chia sẻ'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {renderShareModal()}
      <ReorderConfirmModals controller={reorderCtrl} t={t} />
    </div>
  );
}
