import React, { useState } from 'react';
import { Flag, X, Send, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { REPORT_CATEGORIES, REPORT_STATUS_META } from '../lib/constants';

export function ReportModal({
  context,
  myReports,
  onSubmitReport,
  onClose
}) {
  const [view, setView] = useState('form'); // 'form' | 'history'
  const [category, setCategory] = useState(
    context?.defaultCategory || 'typo_spelling'
  );
  const [description, setDescription] = useState('');

  const selectedMeta = REPORT_CATEGORIES.find((c) => c.id === category) || REPORT_CATEGORIES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    onSubmitReport({
      group: selectedMeta.group,
      category: selectedMeta.id,
      targetType: context?.targetType || 'general',
      targetId: context?.targetId || 'general',
      targetLabel: context?.targetLabel || 'Phản hồi chung trên hệ thống',
      description: description.trim()
    });
    setDescription('');
    setView('history');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flag className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-sm">Báo Cáo Lỗi & Phản Hồi Vi Phạm</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setView('form')}
            className={`flex-1 py-2.5 border-b-2 transition ${
              view === 'form' ? 'border-rose-600 text-rose-700 bg-white' : 'border-transparent text-slate-500'
            }`}
          >
            Gửi báo cáo mới
          </button>
          <button
            type="button"
            onClick={() => setView('history')}
            className={`flex-1 py-2.5 border-b-2 transition ${
              view === 'history' ? 'border-rose-600 text-rose-700 bg-white' : 'border-transparent text-slate-500'
            }`}
          >
            Lịch sử đã gửi ({myReports.length})
          </button>
        </div>

        {view === 'form' ? (
          <form onSubmit={handleSubmit} className="p-4 space-y-3.5 overflow-y-auto">
            {context?.targetLabel && (
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-500">Đối tượng báo cáo: </span>
                <strong className="text-slate-900">{context.targetLabel}</strong>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                Chọn loại lỗi hoặc vi phạm:
              </label>
              <div className="space-y-1.5">
                {REPORT_CATEGORIES.map((cat) => {
                  const isPolicy = cat.group === 'policy_privacy';
                  return (
                    <label
                      key={cat.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                        category === cat.id
                          ? isPolicy
                            ? 'border-rose-500 bg-rose-50/70'
                            : 'border-indigo-500 bg-indigo-50/70'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="report_category"
                        checked={category === cat.id}
                        onChange={() => setCategory(cat.id)}
                        className="mt-0.5 text-rose-600 focus:ring-rose-500"
                      />
                      <div className="text-xs">
                        <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                          <span>{cat.label}</span>
                          {isPolicy && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">
                              Khẩn
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{cat.hint}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Mô tả chi tiết (vị trí trang/câu bị lỗi, bằng chứng vi phạm...):
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ví dụ: Câu hỏi số 2 phần 社会福祉士 bị sai lỗi chính tả ở đáp án 3 / File PDF bài 12 bị lỗi font chữ tiếng Nhật ở trang 4..."
                className="w-full rounded-xl border border-slate-300 p-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            {selectedMeta.group === 'policy_privacy' && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <span>
                  Báo cáo vi phạm chính sách & quyền riêng tư sẽ được chuyển trực tiếp tới <strong>Admin quản trị trang web (Super Admin)</strong> để xử lý bảo mật.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <Send className="w-4 h-4" />
              <span>Gửi báo cáo ngay</span>
            </button>
          </form>
        ) : (
          <div className="p-4 space-y-3 overflow-y-auto">
            {myReports.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500">
                Bạn chưa gửi báo cáo hoặc phản hồi nào.
              </div>
            ) : (
              myReports.map((rep) => {
                const catObj = REPORT_CATEGORIES.find((c) => c.id === rep.category);
                const statusObj = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.pending;
                return (
                  <div key={rep.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">{catObj?.label || rep.category}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusObj.className}`}>
                        {statusObj.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">Mục: {rep.targetLabel}</p>
                    <p className="text-slate-700">{rep.description}</p>
                    {rep.adminNote && (
                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600" />
                        <span><strong>Phản hồi Admin:</strong> {rep.adminNote}</span>
                      </div>
                    )}
                    <div className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(rep.createdAt).toLocaleString('vi-VN')}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
