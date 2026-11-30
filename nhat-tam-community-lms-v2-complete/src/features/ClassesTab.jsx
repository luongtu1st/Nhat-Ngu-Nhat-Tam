import React from 'react';
import { Video, Clock, Lock, Users } from 'lucide-react';
import { SYSTEM_ROLES } from '../lib/constants';

export function ClassesTab({
  t,
  classes,
  users,
  currentUser,
  onSelectTeamsClass,
  onViewProfile
}) {
  const isAdmin = currentUser.systemRole !== SYSTEM_ROLES.NORMAL_USER;

  const getUserById = (id) => users.find((u) => u.id === id);

  return (
    <div className="space-y-4">
      <div className="bg-indigo-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
            <Video className="w-5 h-5 text-indigo-300" />
            <span>Lịch Học Trực Tuyến Qua Microsoft Teams</span>
          </h2>
          <p className="text-xs text-indigo-200 mt-1">
            Chỉ Giáo viên & Học viên đã được <strong>Admin phụ trách việc học</strong> thêm vào lớp mới mở được link phòng Teams.
          </p>
        </div>
        <span className="text-xs bg-indigo-800 px-3 py-1.5 rounded-xl font-medium self-start">
          {isAdmin ? 'Quyền xem: Toàn bộ lớp (Admin)' : 'Quyền xem: Lớp được phân công'}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {classes.map((cls) => {
          const isEnrolledTeacher = cls.teacherIds.includes(currentUser.id);
          const isEnrolledStudent = cls.studentIds.includes(currentUser.id);
          const canJoin = isAdmin || isEnrolledTeacher || isEnrolledStudent;

          const teacherList = cls.teacherIds.map(getUserById).filter(Boolean);

          return (
            <div
              key={cls.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
            >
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

                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                  <span className="text-slate-400">Giáo viên:</span>
                  {teacherList.length === 0 ? (
                    <span className="italic text-slate-400">Đang cập nhật</span>
                  ) : (
                    teacherList.map((teacher) => (
                      <button
                        key={teacher.id}
                        type="button"
                        onClick={() => onViewProfile(teacher)}
                        className="font-semibold text-indigo-700 hover:underline bg-indigo-50/70 px-2 py-0.5 rounded-md"
                      >
                        {teacher.name}
                      </button>
                    ))
                  )}
                </div>

                <div className="mt-2 flex items-center gap-3 text-xs font-medium text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-rose-600" />
                    {cls.schedule}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <Users className="w-3.5 h-3.5" />
                  <span>{cls.studentIds.length} học viên đã ghi danh</span>
                </div>

                {cls.note && (
                  <div className="mt-2.5 bg-amber-50 border border-amber-100 rounded-xl p-2.5 text-xs text-amber-900">
                    <strong>Lưu ý:</strong> {cls.note}
                  </div>
                )}
              </div>

              {canJoin ? (
                <button
                  type="button"
                  onClick={() => onSelectTeamsClass(cls)}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Video className="w-4 h-4" />
                  <span>{t.joinTeams}</span>
                </button>
              ) : (
                <div className="w-full py-2.5 px-3 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium flex items-center justify-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Chưa ghi danh — Liên hệ Admin Học vụ để thêm vào lớp</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
