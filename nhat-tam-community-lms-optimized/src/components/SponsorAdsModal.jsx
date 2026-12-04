import React, { useState, useEffect, useMemo } from 'react';
import { X, ArrowLeft, CheckCircle2, Play } from 'lucide-react';

const DEFAULT_THIRD_PARTY_ADS = [
  {
    id: 'ad_partner_1',
    sponsor: 'Partner Ad Network #1',
    title: 'Quảng cáo tài trợ #1 — Học tập & Phát triển kỹ năng',
    embedUrl: 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1&rel=0&modestbranding=1'
  },
  {
    id: 'ad_partner_2',
    sponsor: 'Partner Ad Network #2',
    title: 'Quảng cáo tài trợ #2 — Công nghệ & Cộng đồng',
    embedUrl: 'https://www.youtube-nocookie.com/embed/YE7VzlLtp-4?autoplay=1&rel=0&modestbranding=1'
  },
  {
    id: 'ad_partner_3',
    sponsor: 'Partner Ad Network #3',
    title: 'Quảng cáo tài trợ #3 — Khám phá thiên nhiên & Văn hóa',
    embedUrl: 'https://www.youtube-nocookie.com/embed/LXb3EKWsInQ?autoplay=1&rel=0&modestbranding=1'
  }
];

function getConfiguredThirdPartyAds() {
  try {
    const rawEnv = import.meta?.env?.VITE_AD_VIDEO_URLS;
    if (rawEnv && typeof rawEnv === 'string') {
      const urls = rawEnv
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean);
      if (urls.length > 0) {
        return urls.map((url, idx) => ({
          id: `env_ad_${idx + 1}`,
          sponsor: `Third-Party Ad #${idx + 1}`,
          title: `Quảng cáo tài trợ #${idx + 1}`,
          embedUrl: url
        }));
      }
    }
  } catch {
    // Fallback sang danh sách video đối tác mặc định
  }
  return DEFAULT_THIRD_PARTY_ADS;
}

export function SponsorAdsModal({ open, onClose, t }) {
  const [step, setStep] = useState('confirm'); // 'confirm' | 'player'
  const [activeAdIdx, setActiveAdIdx] = useState(0);

  const adPlaylist = useMemo(() => getConfiguredThirdPartyAds(), []);

  useEffect(() => {
    if (open) {
      setStep('confirm');
      setActiveAdIdx(0);
    }
  }, [open]);

  if (!open) return null;

  const sa = t.sponsorAds || {
    confirmTitle: 'Bạn có muốn xem quảng cáo không?',
    confirmDesc:
      'Với mỗi lượt xem quảng cáo của bạn, thì bên phía công ty quảng cáo sẽ trả (vài xu ~ 0.1 $) kinh phí duy trì video quảng cáo đó cho Nhất Tâm. Giúp cho Tập thể Admin Nhất Tâm có thêm động lực, để duy trì và phát triển Cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm',
    agreeBtn: 'Đồng ý',
    backBtn: 'Quay trở lại',
    playerTitle: 'Video Quảng Cáo Tài Trợ Nhất Tâm',
    playerSubtitle: 'Cảm ơn bạn đã xem video quảng cáo từ đối tác bên thứ ba để ủng hộ cộng đồng!',
    adSlotPrefix: 'Quảng cáo'
  };

  const currentAd = adPlaylist[activeAdIdx] || adPlaylist[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={step === 'confirm' ? sa.confirmTitle : sa.playerTitle}
      className="fixed inset-0 z-[105] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      {step === 'confirm' ? (
        <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-3xl select-none">
            ♥️
          </div>

          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
            {sa.confirmTitle}
          </h3>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-rose-50/60 border border-rose-100 rounded-2xl p-3.5 text-left">
            {sa.confirmDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{sa.backBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('player')}
              className="flex-1 py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-1.5 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{sa.agreeBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3.5 bg-gradient-to-r from-rose-600 to-pink-600 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg leading-none shrink-0" aria-hidden="true">♥️</span>
              <h3 className="font-extrabold text-sm sm:text-base truncate">
                {sa.playerTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-slate-950 space-y-3">
            <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-xl">
              <iframe
                key={currentAd.id}
                src={currentAd.embedUrl}
                title={currentAd.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {adPlaylist.map((ad, idx) => {
                  const active = idx === activeAdIdx;
                  return (
                    <button
                      key={ad.id}
                      type="button"
                      onClick={() => setActiveAdIdx(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                        active
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Play className="w-3 h-3" />
                      <span>{sa.adSlotPrefix} #{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-slate-400">{currentAd.sponsor}</span>
            </div>

            <p className="text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 rounded-xl px-3 py-2 text-center font-medium">
              {sa.playerSubtitle}
            </p>
          </div>

          <div className="p-3.5 bg-white border-t border-slate-200 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{sa.backBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
