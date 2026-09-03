/**
 * @license
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 */

export type Subject = 'HTML' | 'CSS' | 'Excel';

export type ExamTrack = 'standard' | 'advanced';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface Option {
  id: OptionKey;
  text: string;
}

export interface Question {
  id: number;
  subject: Subject;
  question: string;
  options: Option[];
  correctAnswer: OptionKey;
}

export type ClientQuestion = Omit<Question, 'correctAnswer'>;

export interface ExamSubmission {
  studentName: string;
  answers: Record<number, OptionKey>;
  track?: ExamTrack;
  startedAt?: number;
  completedAt?: number;
}

export interface SubjectResult {
  subject: Subject;
  displayName: string;
  score: number;
  total: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
}

export interface QuestionReviewItem {
  id: number;
  subject: Subject;
  question: string;
  options: Option[];
  studentAnswer: OptionKey | null;
  correctAnswer: OptionKey;
  isCorrect: boolean;
  status: 'correct' | 'incorrect' | 'unanswered';
}

export interface ExamResult {
  studentName: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  track?: ExamTrack;
  subjectBreakdown: Record<Subject, SubjectResult>;
  performanceFeedback: string;
  submittedAt: string;
  attemptId: string;
  questionReviews: QuestionReviewItem[];
}

export type ExamViewMode = 'landing' | 'name-entry' | 'instructions' | 'exam' | 'review' | 'results' | 'dashboard';
export type ExamView = ExamViewMode;

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: string;
  lastLoginAt: string;
  totalAttempts: number;
  highestScore: number;
  highestPercentage: number;
  hasPassed: boolean;
}

export interface SavedExamAttempt {
  attemptId: string;
  userId: string;
  studentName: string;
  track?: ExamTrack;
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  subjectBreakdown: Record<Subject, SubjectResult>;
  performanceFeedback: string;
  submittedAt: string;
  answers: Record<number, OptionKey>;
  questionReviews?: QuestionReviewItem[];
}

export interface QuestionTimerState {
  remainingSeconds: Record<number, number>;
  locked: Record<number, boolean>;
}

