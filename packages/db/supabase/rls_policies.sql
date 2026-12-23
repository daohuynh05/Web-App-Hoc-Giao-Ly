-- ============================================================================
-- ROW LEVEL SECURITY (RLS) ĐA GIÁO XỨ - SUPABASE POSTGRESQL
-- Đảm bảo cô lập dữ liệu tuyệt đối giữa các Giáo xứ / Xứ đoàn,
-- đồng thời cho phép mọi người học kho nội dung chung đã được duyệt.
-- ============================================================================

-- 1. Bật RLS trên tất cả các bảng
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guardian_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.video_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spaced_repetition_reviews ENABLE ROW LEVEL SECURITY;

-- 2. Hàm tiện ích lấy app user_id hiện tại từ Supabase JWT (auth.uid())
CREATE OR REPLACE FUNCTION public.current_app_user_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.users WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

-- 3. Kiểm tra người dùng hiện tại có thuộc tổ chức (Giáo xứ / Xứ đoàn) không
CREATE OR REPLACE FUNCTION public.is_org_member(target_org_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.memberships m
    WHERE m.org_id = target_org_id
      AND m.user_id = public.current_app_user_id()
  );
$$;

-- 4. Kiểm tra người dùng hiện tại có quyền quản lý / GLV trong tổ chức không
CREATE OR REPLACE FUNCTION public.is_org_staff(target_org_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.memberships m
    WHERE m.org_id = target_org_id
      AND m.user_id = public.current_app_user_id()
      AND m.role IN ('system_admin', 'org_admin', 'priest_reviewer', 'catechist')
  );
$$;

-- 5. Chính sách cho kho nội dung (Learning Paths, Units, Lessons, Steps, Videos)
-- Ai cũng đọc được nội dung KHO CHUNG đã xuất bản (owner_org_id IS NULL AND status = 'published')
-- Nội dung riêng của Giáo xứ chỉ thành viên Giáo xứ đó mới thấy; bản nháp chỉ GLV/Admin xứ đó thấy.

CREATE POLICY "Read published global or own-parish learning paths"
  ON public.learning_paths FOR SELECT
  USING (
    (owner_org_id IS NULL AND status = 'published')
    OR (owner_org_id IS NOT NULL AND status = 'published' AND public.is_org_member(owner_org_id))
    OR (owner_org_id IS NOT NULL AND public.is_org_staff(owner_org_id))
  );

CREATE POLICY "Read learning units of visible paths"
  ON public.learning_units FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.learning_paths p
      WHERE p.id = learning_units.path_id
    )
  );

CREATE POLICY "Read published global or own-parish lessons"
  ON public.lessons FOR SELECT
  USING (
    (owner_org_id IS NULL AND status = 'published')
    OR (owner_org_id IS NOT NULL AND status = 'published' AND public.is_org_member(owner_org_id))
    OR (owner_org_id IS NOT NULL AND public.is_org_staff(owner_org_id))
  );

CREATE POLICY "Parish staff manage own-parish lessons"
  ON public.lessons FOR ALL
  USING (owner_org_id IS NOT NULL AND public.is_org_staff(owner_org_id))
  WITH CHECK (owner_org_id IS NOT NULL AND public.is_org_staff(owner_org_id));

CREATE POLICY "Read steps of visible lessons"
  ON public.lesson_steps FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.lessons l
      WHERE l.id = lesson_steps.lesson_id
    )
  );

CREATE POLICY "Read published or own-parish videos"
  ON public.video_assets FOR SELECT
  USING (
    (owner_org_id IS NULL AND status = 'published')
    OR (owner_org_id IS NOT NULL AND public.is_org_member(owner_org_id))
  );

-- 6. Chính sách cô lập Lớp học & Giao bài theo Giáo xứ
CREATE POLICY "Org members view classes in their parish"
  ON public.classes FOR SELECT
  USING (public.is_org_member(org_id));

CREATE POLICY "Org staff manage classes in their parish"
  ON public.classes FOR ALL
  USING (public.is_org_staff(org_id))
  WITH CHECK (public.is_org_staff(org_id));

CREATE POLICY "Class members and parish staff view enrollments"
  ON public.class_members FOR SELECT
  USING (
    user_id = public.current_app_user_id()
    OR EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.id = class_members.class_id AND public.is_org_staff(c.org_id)
    )
  );

CREATE POLICY "View assignments in own class"
  ON public.class_assignments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.class_members cm
      WHERE cm.class_id = class_assignments.class_id
        AND cm.user_id = public.current_app_user_id()
    )
    OR EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.id = class_assignments.class_id AND public.is_org_staff(c.org_id)
    )
  );

-- 7. Chính sách Tiến độ học tập & Dữ liệu thiếu nhi (Người học + Phụ huynh + GLV lớp đó)
CREATE POLICY "Users manage own progress"
  ON public.lesson_progress FOR ALL
  USING (user_id = public.current_app_user_id())
  WITH CHECK (user_id = public.current_app_user_id());

CREATE POLICY "Parents and Catechists read student progress"
  ON public.lesson_progress FOR SELECT
  USING (
    -- Phụ huynh được liên kết
    EXISTS (
      SELECT 1 FROM public.guardian_links g
      WHERE g.child_user_id = lesson_progress.user_id
        AND g.parent_user_id = public.current_app_user_id()
    )
    -- Hoặc GLV cùng giáo xứ với đoàn sinh
    OR EXISTS (
      SELECT 1
      FROM public.class_members student_cm
      JOIN public.classes c ON c.id = student_cm.class_id
      WHERE student_cm.user_id = lesson_progress.user_id
        AND public.is_org_staff(c.org_id)
    )
  );

CREATE POLICY "Users manage own spaced repetition queue"
  ON public.spaced_repetition_reviews FOR ALL
  USING (user_id = public.current_app_user_id())
  WITH CHECK (user_id = public.current_app_user_id());
