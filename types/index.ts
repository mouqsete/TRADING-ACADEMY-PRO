export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      learning_levels: {
        Row: {
          id: string
          title: string
          slug: string
          description: string
          order_index: number
          icon: string
          color: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['learning_levels']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['learning_levels']['Row']>
      }
      lessons: {
        Row: {
          id: string
          level_id: string
          title: string
          slug: string
          description: string
          content: Json
          estimated_minutes: number
          order_index: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['lessons']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['lessons']['Row']>
      }
      lesson_progress: {
        Row: {
          id: string
          user_id: string
          lesson_id: string
          completed: boolean
          completed_at: string | null
          score: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['lesson_progress']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['lesson_progress']['Row']>
      }
      quizzes: {
        Row: {
          id: string
          lesson_id: string | null
          level_id: string | null
          title: string
          description: string
          passing_score: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['quizzes']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['quizzes']['Row']>
      }
      quiz_questions: {
        Row: {
          id: string
          quiz_id: string
          question: string
          options: Json
          correct_answer: number
          explanation: string
          order_index: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['quiz_questions']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['quiz_questions']['Row']>
      }
      quiz_attempts: {
        Row: {
          id: string
          user_id: string
          quiz_id: string
          score: number
          passed: boolean
          answers: Json
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['quiz_attempts']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['quiz_attempts']['Row']>
      }
      exercises: {
        Row: {
          id: string
          title: string
          description: string
          type: string
          content: Json
          level_id: string | null
          lesson_id: string | null
          difficulty: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['exercises']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['exercises']['Row']>
      }
      exercise_attempts: {
        Row: {
          id: string
          user_id: string
          exercise_id: string
          correct: boolean
          user_answer: Json
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['exercise_attempts']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['exercise_attempts']['Row']>
      }
      trading_journal: {
        Row: {
          id: string
          user_id: string
          market: string
          direction: string
          reason: string
          entry_level: number
          stop_loss: number
          take_profit: number
          result: string
          emotion: string
          mistakes: string | null
          lesson_learned: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          market: string
          direction: string
          reason: string
          entry_level: number
          stop_loss: number
          take_profit: number
          result: string
          emotion: string
          mistakes?: string | null
          lesson_learned?: string | null
        }
        Update: Partial<Database['public']['Tables']['trading_journal']['Row']>
      }
      trade_plans: {
        Row: {
          id: string
          user_id: string
          market: string
          trend: string
          key_zone: string | null
          buyer_scenario: string | null
          seller_scenario: string | null
          expected_signal: string | null
          planned_entry: number | null
          stop_loss: number | null
          take_profit: number | null
          risk_percent: number | null
          risk_reward: number | null
          decision: string
          analysis_feedback: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['trade_plans']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['trade_plans']['Row']>
      }
      badges: {
        Row: {
          id: string
          title: string
          description: string
          icon: string
          color: string
          criteria: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['badges']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['badges']['Row']>
      }
      user_badges: {
        Row: {
          id: string
          user_id: string
          badge_id: string
          earned_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_badges']['Row'], 'id' | 'earned_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['user_badges']['Row']>
      }
      glossary_terms: {
        Row: {
          id: string
          term: string
          definition: string
          example: string
          difficulty: number
          slug: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['glossary_terms']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['glossary_terms']['Row']>
      }
      user_profiles: {
        Row: {
          id: string
          full_name: string
          level: string
          global_score: number
          global_progress: number
          streak_days: number
          last_active: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_profiles']['Row'], 'id' | 'created_at'> & { id?: string }
        Update: Partial<Database['public']['Tables']['user_profiles']['Row']>
      }
    }
  }
}

export interface UserProfile {
  id: string
  full_name: string
  level: string
  global_score: number
  global_progress: number
  streak_days: number
  last_active: string
  created_at: string
}

export interface LearningLevel {
  id: string
  title: string
  slug: string
  description: string
  order_index: number
  icon: string
  color: string
}

export interface Lesson {
  id: string
  level_id: string
  title: string
  slug: string
  description: string
  content: LessonContent
  estimated_minutes: number
  order_index: number
}

export interface LessonContent {
  introduction: string
  explanation: string
  analogy: string
  example: string
  keyTakeaway: string
  commonMistake: string
  summary: string
  exercise?: {
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }
}

export interface LessonProgress {
  id: string
  user_id: string
  lesson_id: string
  completed: boolean
  completed_at: string | null
  score: number
}

export interface Quiz {
  id: string
  lesson_id: string | null
  level_id: string | null
  title: string
  description: string
  passing_score: number
}

export interface QuizQuestion {
  id: string
  quiz_id: string
  question: string
  options: string[]
  correct_answer: number
  explanation: string
  order_index: number
  visual_key?: string | null
  visual_title?: string | null
  visual_caption?: string | null
}

export interface QuizAttempt {
  id: string
  user_id: string
  quiz_id: string
  score: number
  passed: boolean
  answers: number[]
}

export interface Exercise {
  id: string
  title: string
  description: string
  type: string
  content: ExerciseContent
  visual_key?: string
  level_id: string | null
  lesson_id: string | null
  difficulty: number
}

export interface ExerciseContent {
  question: string
  chartData?: {
    candles: CandleData[]
  }
  options?: string[]
  correctAnswer?: number
  zones?: ZoneData[]
  explanation: string
  visualKey?: string
  chartType?: 'uptrend' | 'downtrend' | 'range' | 'bos' | 'choch'
  scenario?: string
}

export interface CandleData {
  time: number
  open: number
  high: number
  low: number
  close: number
}

export interface ZoneData {
  label: string
  price: number
  type: 'support' | 'resistance'
}

export interface ExerciseAttempt {
  id: string
  user_id: string
  exercise_id: string
  correct: boolean
  user_answer: unknown
}

export interface JournalEntry {
  id: string
  user_id: string
  market: string
  direction: string
  reason: string
  entry_level: number
  stop_loss: number
  take_profit: number
  result: string
  emotion: string
  mistakes: string | null
  lesson_learned: string | null
  created_at: string
}

export interface TradePlan {
  id: string
  user_id: string
  market: string
  trend: string
  key_zone: string | null
  buyer_scenario: string | null
  seller_scenario: string | null
  expected_signal: string | null
  planned_entry: number | null
  stop_loss: number | null
  take_profit: number | null
  risk_percent: number | null
  risk_reward: number | null
  decision: string
  analysis_feedback: string | null
  created_at: string
}

export interface Badge {
  id: string
  title: string
  description: string
  icon: string
  color: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  earned_at: string
}

export interface GlossaryTerm {
  id: string
  term: string
  definition: string
  example: string
  difficulty: number
  slug: string
}

export interface DashboardStats {
  profile: UserProfile
  lessonsCompleted: number
  totalLessons: number
  quizzesPassed: number
  totalQuizzes: number
  averageScore: number
  nextLesson: { levelTitle: string; levelSlug: string; lesson: Lesson } | null
  recentLessons: (Lesson & { levelTitle: string; levelSlug: string })[]
  streakDays: number
  levelProgress: number
  badges: Badge[]
}
