-- =============================================================================
-- NHẬT NGỮ NHẤT TÂM LMS v2 — PRODUCTION SCHEMA (PostgreSQL / Supabase)
-- Phân quyền 3 nhóm: normal_user | academic_admin | super_admin
-- Chính sách bắt buộc, Hồ sơ Bio, Quản lý lớp, Đề thi Phúc lợi & Báo cáo vi phạm
-- =============================================================================

CREATE TYPE public.system_role AS ENUM ('normal_user', 'academic_admin', 'super_admin');
CREATE TYPE public.member_type AS ENUM ('student', 'teacher');
CREATE TYPE public.report_group AS ENUM ('technical_content', 'policy_privacy');
CREATE TYPE public.report_status AS ENUM ('pending', 'in_progress', 'resolved', 'rejected');

-- 1. Hồ sơ người dùng (Mặc định mọi tài khoản mới đều là normal_user)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  member_type public.member_type NOT NULL DEFAULT 'student',
  system_role public.system_role NOT NULL DEFAULT 'normal_user',
  bio TEXT NOT NULL DEFAULT '' CHECK (char_length(bio) <= 500),
  study_goal TEXT DEFAULT '',
  accepted_policy_version TEXT,
  accepted_policy_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger: Tự động tạo profile với quyền normal_user khi user đăng ký mới
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, member_type, system_role, bio)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'member_type')::public.member_type, 'student'),
    'normal_user', -- Cố định bắt buộc là nhóm người dùng bình thường
    COALESCE(NEW.raw_user_meta_data->>'bio', '')
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Lớp học Microsoft Teams
CREATE TABLE public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  schedule TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('live', 'upcoming', 'archived')),
  teams_url TEXT NOT NULL,
  note TEXT DEFAULT '',
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Kết nối Học viên & Giáo viên vào lớp (academic_admin & super_admin quản lý)
CREATE TABLE public.class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  class_role public.member_type NOT NULL DEFAULT 'student',
  assigned_by UUID REFERENCES public.profiles(id),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (class_id, user_id)
);

-- 4. Ngân hàng đề thi 社会福祉士 & ôn tập 介護福祉士
CREATE TABLE public.welfare_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track TEXT NOT NULL CHECK (track IN ('shakai_fukushishi', 'kaigo_fukushishi')),
  subject TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'knowledge' CHECK (question_type IN ('knowledge', 'case_study')),
  select_count SMALLINT NOT NULL DEFAULT 1 CHECK (select_count IN (1, 2)),
  question_ja TEXT NOT NULL,
  options_ja JSONB NOT NULL,
  correct_indices JSONB NOT NULL, -- VD: [2] hoặc [0, 3]
  explanation_ja TEXT NOT NULL,
  explanation_vi TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Hệ thống Báo cáo lỗi & Phản hồi vi phạm chính sách / quyền riêng tư
CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  report_group public.report_group NOT NULL,
  category TEXT NOT NULL CHECK (
    category IN (
      'font_error',
      'typo_spelling',
      'pdf_file_error',
      'other_bug',
      'policy_violation',
      'privacy_violation'
    )
  ),
  target_type TEXT NOT NULL, -- 'post', 'exam_question', 'lesson_pdf', 'user', 'general'
  target_id TEXT,
  target_label TEXT,
  description TEXT NOT NULL,
  status public.report_status NOT NULL DEFAULT 'pending',
  admin_note TEXT DEFAULT '',
  handled_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Cache dịch thuật để tiết kiệm quota AI
CREATE TABLE public.translation_cache (
  text_hash TEXT NOT NULL,
  target_lang TEXT NOT NULL,
  source_text TEXT NOT NULL,
  translated_text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (text_hash, target_lang)
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.welfare_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- Hàm kiểm tra quyền an toàn
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS public.system_role
LANGUAGE sql STABLE SECURITY DEFINER
AS $$
  SELECT system_role FROM public.profiles WHERE id = auth.uid();
$$;

-- Profiles: mọi thành viên đăng nhập xem được hồ sơ cơ bản; tự sửa Bio của mình; chỉ super_admin được đổi system_role
CREATE POLICY "profiles_select_authenticated"
  ON public.profiles FOR SELECT TO authenticated USING (true);

CREATE POLICY "profiles_update_self_bio_and_policy"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND system_role = (SELECT system_role FROM public.profiles WHERE id = auth.uid())
  );

CREATE POLICY "profiles_super_admin_manage_roles"
  ON public.profiles FOR UPDATE TO authenticated
  USING (public.get_my_role() = 'super_admin');

-- Class enrollments: học viên/GV xem lớp mình tham gia; academic_admin & super_admin quản lý toàn bộ
CREATE POLICY "enrollments_select"
  ON public.class_enrollments FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR public.get_my_role() IN ('academic_admin', 'super_admin')
  );

CREATE POLICY "enrollments_admin_manage"
  ON public.class_enrollments FOR ALL TO authenticated
  USING (public.get_my_role() IN ('academic_admin', 'super_admin'))
  WITH CHECK (public.get_my_role() IN ('academic_admin', 'super_admin'));

-- Reports: người dùng tạo & xem báo cáo của mình; academic_admin xem/xử lý lỗi học liệu; super_admin xem/xử lý tất cả
CREATE POLICY "reports_insert_own"
  ON public.reports FOR INSERT TO authenticated
  WITH CHECK (reporter_id = auth.uid());

CREATE POLICY "reports_select_scoped"
  ON public.reports FOR SELECT TO authenticated
  USING (
    reporter_id = auth.uid()
    OR public.get_my_role() = 'super_admin'
    OR (public.get_my_role() = 'academic_admin' AND report_group = 'technical_content')
  );

CREATE POLICY "reports_update_scoped"
  ON public.reports FOR UPDATE TO authenticated
  USING (
    public.get_my_role() = 'super_admin'
    OR (public.get_my_role() = 'academic_admin' AND report_group = 'technical_content')
  );
