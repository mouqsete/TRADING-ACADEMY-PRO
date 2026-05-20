-- ============================================================
-- TRADING ACADEMY PRO - Initial Schema Migration
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- CONTENT TABLES
-- ============================================================

-- 1. learning_levels
CREATE TABLE public.learning_levels (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    title       text NOT NULL,
    slug        text UNIQUE NOT NULL,
    description text,
    order_index int NOT NULL,
    icon        text,
    color       text,
    created_at  timestamptz DEFAULT now()
);

-- 2. lessons
CREATE TABLE public.lessons (
    id                uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    level_id          uuid REFERENCES public.learning_levels ON DELETE CASCADE,
    title             text NOT NULL,
    slug              text UNIQUE NOT NULL,
    description       text,
    content           jsonb NOT NULL,
    estimated_minutes int DEFAULT 10,
    order_index       int NOT NULL,
    created_at        timestamptz DEFAULT now()
);

-- 3. lesson_progress
CREATE TABLE public.lesson_progress (
    id           uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    lesson_id    uuid REFERENCES public.lessons ON DELETE CASCADE NOT NULL,
    completed    boolean DEFAULT false,
    completed_at timestamptz,
    score        int DEFAULT 0,
    created_at   timestamptz DEFAULT now(),
    UNIQUE(user_id, lesson_id)
);

-- 4. quizzes
CREATE TABLE public.quizzes (
    id            uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    lesson_id     uuid REFERENCES public.lessons ON DELETE CASCADE,
    level_id      uuid REFERENCES public.learning_levels ON DELETE CASCADE,
    title         text NOT NULL,
    description   text,
    passing_score int DEFAULT 70,
    created_at    timestamptz DEFAULT now()
);

-- 5. quiz_questions
CREATE TABLE public.quiz_questions (
    id             uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    quiz_id        uuid REFERENCES public.quizzes ON DELETE CASCADE NOT NULL,
    question       text NOT NULL,
    options        jsonb NOT NULL,
    correct_answer int NOT NULL,
    explanation    text,
    order_index    int NOT NULL,
    created_at     timestamptz DEFAULT now()
);

-- 6. quiz_attempts
CREATE TABLE public.quiz_attempts (
    id         uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id    uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    quiz_id    uuid REFERENCES public.quizzes ON DELETE CASCADE NOT NULL,
    score      int NOT NULL,
    passed     boolean NOT NULL,
    answers    jsonb NOT NULL,
    created_at timestamptz DEFAULT now()
);

-- 7. exercises
CREATE TABLE public.exercises (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    title       text NOT NULL,
    description text,
    type        text NOT NULL,
    content     jsonb NOT NULL,
    level_id    uuid REFERENCES public.learning_levels,
    lesson_id   uuid REFERENCES public.lessons,
    difficulty  int DEFAULT 1,
    created_at  timestamptz DEFAULT now()
);

-- 8. exercise_attempts
CREATE TABLE public.exercise_attempts (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id     uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    exercise_id uuid REFERENCES public.exercises ON DELETE CASCADE NOT NULL,
    correct     boolean NOT NULL,
    user_answer jsonb,
    created_at  timestamptz DEFAULT now()
);

-- 9. trading_journal
CREATE TABLE public.trading_journal (
    id             uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id        uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    market         text NOT NULL,
    direction      text NOT NULL,
    reason         text NOT NULL,
    entry_level    numeric NOT NULL,
    stop_loss      numeric NOT NULL,
    take_profit    numeric NOT NULL,
    result         text NOT NULL CHECK (result IN ('win', 'loss', 'breakeven')),
    emotion        text NOT NULL,
    mistakes       text,
    lesson_learned text,
    created_at     timestamptz DEFAULT now()
);

-- 10. trade_plans
CREATE TABLE public.trade_plans (
    id                uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id           uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    market            text NOT NULL,
    trend             text NOT NULL,
    key_zone          text,
    buyer_scenario    text,
    seller_scenario   text,
    expected_signal   text,
    planned_entry     numeric,
    stop_loss         numeric,
    take_profit       numeric,
    risk_percent      numeric,
    risk_reward       numeric,
    decision          text NOT NULL CHECK (decision IN ('buy', 'sell', 'wait')),
    analysis_feedback text,
    created_at        timestamptz DEFAULT now()
);

-- 11. badges
CREATE TABLE public.badges (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    title       text NOT NULL,
    description text,
    icon        text,
    color       text,
    criteria    text,
    created_at  timestamptz DEFAULT now()
);

-- 12. user_badges
CREATE TABLE public.user_badges (
    id        uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id   uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    badge_id  uuid REFERENCES public.badges ON DELETE CASCADE NOT NULL,
    earned_at timestamptz DEFAULT now(),
    UNIQUE(user_id, badge_id)
);

-- 13. glossary_terms
CREATE TABLE public.glossary_terms (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    term        text NOT NULL,
    definition  text NOT NULL,
    example     text,
    difficulty  int DEFAULT 1,
    slug        text UNIQUE NOT NULL,
    created_at  timestamptz DEFAULT now()
);

-- 14. user_profiles
CREATE TABLE public.user_profiles (
    id              uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
    full_name       text NOT NULL,
    level           text DEFAULT 'beginner',
    global_score    int DEFAULT 0,
    global_progress int DEFAULT 0,
    streak_days     int DEFAULT 0,
    last_active     timestamptz DEFAULT now(),
    created_at      timestamptz DEFAULT now()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_lesson_progress_user_completed ON public.lesson_progress(user_id, completed);
CREATE INDEX idx_lessons_level_order          ON public.lessons(level_id, order_index);
CREATE INDEX idx_quiz_attempts_user_quiz       ON public.quiz_attempts(user_id, quiz_id);
CREATE INDEX idx_exercise_attempts_user        ON public.exercise_attempts(user_id);
CREATE INDEX idx_trading_journal_user_date     ON public.trading_journal(user_id, created_at DESC);
CREATE INDEX idx_trade_plans_user_date         ON public.trade_plans(user_id, created_at DESC);

-- ============================================================
-- NEW USER TRIGGER & FUNCTION
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, full_name)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.email)
    );
    RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE public.learning_levels      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_attempts    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trading_journal      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trade_plans          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.glossary_terms       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles        ENABLE ROW LEVEL SECURITY;

-- --- Content tables: SELECT for authenticated users ---

CREATE POLICY "Allow SELECT for authenticated users" ON public.learning_levels
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.lessons
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.quizzes
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.quiz_questions
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.exercises
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.badges
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow SELECT for authenticated users" ON public.glossary_terms
    FOR SELECT TO authenticated USING (true);

-- --- lesson_progress: SELECT, INSERT, UPDATE, DELETE by owner ---

CREATE POLICY "Users can view own lesson progress" ON public.lesson_progress
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own lesson progress" ON public.lesson_progress
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own lesson progress" ON public.lesson_progress
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own lesson progress" ON public.lesson_progress
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

-- --- quiz_attempts: SELECT, INSERT by owner ---

CREATE POLICY "Users can view own quiz attempts" ON public.quiz_attempts
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own quiz attempts" ON public.quiz_attempts
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

-- --- exercise_attempts: SELECT, INSERT by owner ---

CREATE POLICY "Users can view own exercise attempts" ON public.exercise_attempts
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own exercise attempts" ON public.exercise_attempts
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

-- --- trading_journal: SELECT, INSERT, UPDATE, DELETE by owner ---

CREATE POLICY "Users can view own journal entries" ON public.trading_journal
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own journal entries" ON public.trading_journal
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own journal entries" ON public.trading_journal
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own journal entries" ON public.trading_journal
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

-- --- trade_plans: SELECT, INSERT, UPDATE, DELETE by owner ---

CREATE POLICY "Users can view own trade plans" ON public.trade_plans
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "Users can insert own trade plans" ON public.trade_plans
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own trade plans" ON public.trade_plans
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own trade plans" ON public.trade_plans
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

-- --- user_profiles: SELECT, UPDATE by owner ---

CREATE POLICY "Users can view own profile" ON public.user_profiles
    FOR SELECT TO authenticated
    USING (id = auth.uid());

CREATE POLICY "Users can update own profile" ON public.user_profiles
    FOR UPDATE TO authenticated
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- --- user_badges: SELECT by owner ---

CREATE POLICY "Users can view own badges" ON public.user_badges
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());
