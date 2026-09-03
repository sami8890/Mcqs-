import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  LogOut,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getUserExamAttempts } from '../../services/examService';
import { ExamResult, SavedExamAttempt, Subject } from '../../types';
import { CertificateModal } from '../certificate/CertificateModal';

interface UserDashboardProps {
  onStartExam: () => void;
  onViewAttemptDetails: (result: ExamResult) => void;
  onLogout: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  onStartExam,
  onViewAttemptDetails,
  onLogout,
}) => {
  const { user, userProfile, logout } = useAuth();
  const [attempts, setAttempts] = useState<SavedExamAttempt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCertificateResult, setSelectedCertificateResult] = useState<ExamResult | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!user) return;
      setIsLoading(true);
      try {
        const data = await getUserExamAttempts(user.uid);
        setAttempts(data);
      } catch (err) {
        console.error('Failed to load user attempts:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [user]);

  // Convert SavedExamAttempt to ExamResult
  const convertToExamResult = (attempt: SavedExamAttempt): ExamResult => {
    return {
      studentName: attempt.studentName || userProfile?.name || 'Candidate',
      totalScore: attempt.totalScore,
      maxScore: attempt.maxScore || 60,
      percentage: attempt.percentage,
      correctCount: attempt.correctCount,
      incorrectCount: attempt.incorrectCount,
      unansweredCount: attempt.unansweredCount,
      subjectBreakdown: attempt.subjectBreakdown,
      performanceFeedback: attempt.performanceFeedback || '',
      submittedAt: attempt.submittedAt,
      attemptId: attempt.attemptId,
      questionReviews: attempt.questionReviews || [],
    };
  };

  const displayName = userProfile?.name || user?.displayName || user?.email?.split('@')[0] || 'Candidate';
  const totalAttemptsCount = attempts.length;
  const bestAttempt = attempts.reduce<SavedExamAttempt | null>((best, current) => {
    if (!best || current.percentage > best.percentage) return current;
    return best;
  }, null);

  const highestPercent = bestAttempt ? Math.round(bestAttempt.percentage) : 0;
  const highestScore = bestAttempt ? bestAttempt.totalScore : 0;
  const isPassedAny = attempts.some((a) => a.percentage >= 60);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 py-10 max-w-6xl mx-auto">
      {/* Background Glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        {/* Profile Card Header */}
        <div className="rounded-3xl border border-[#1C2C22] bg-[#0C130F] p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/30 to-emerald-900/50 border border-emerald-500/40 text-emerald-300 text-2xl font-black shadow-lg shadow-emerald-950 shrink-0">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-3xl font-extrabold text-slate-100 uppercase tracking-tight">
                    {displayName}
                  </h1>
                  {isPassedAny && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                      <Award className="h-3 w-3" /> CERTIFIED
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-mono">
                  {user?.email}
                </p>
                <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Student Portal Account • Cloud Synced</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                type="button"
                onClick={onStartExam}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 text-xs sm:text-sm transition-all shadow-lg shadow-emerald-950/40 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Start New Exam</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  await logout();
                  onLogout();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#121A16] hover:bg-rose-500/10 border border-[#1E2D25] hover:border-rose-500/30 text-slate-300 hover:text-rose-400 font-semibold px-4 py-2.5 text-xs transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-[#18261E]">
            <div className="rounded-2xl bg-[#080D0A] border border-[#17241D] p-4 text-center">
              <span className="block text-2xl font-black text-slate-100">{totalAttemptsCount}</span>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Total Attempts
              </span>
            </div>

            <div className="rounded-2xl bg-[#080D0A] border border-[#17241D] p-4 text-center">
              <span className="block text-2xl font-black text-emerald-400">
                {highestScore} <span className="text-sm font-normal text-slate-500">/ 60</span>
              </span>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Best Score
              </span>
            </div>

            <div className="rounded-2xl bg-[#080D0A] border border-[#17241D] p-4 text-center">
              <span
                className={`block text-2xl font-black ${
                  highestPercent >= 60 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {highestPercent}%
              </span>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Highest Accuracy
              </span>
            </div>

            <div className="rounded-2xl bg-[#080D0A] border border-[#17241D] p-4 text-center">
              <span
                className={`block text-base font-bold sm:text-lg ${
                  isPassedAny ? 'text-emerald-400' : 'text-slate-400'
                }`}
              >
                {isPassedAny ? 'Earned' : 'Not Yet'}
              </span>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Certificate
              </span>
            </div>
          </div>
        </div>

        {/* History / Attempts Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-emerald-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-100 uppercase tracking-tight">
                Your Exam History & Transcripts
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              {attempts.length} {attempts.length === 1 ? 'Record' : 'Records'} Saved
            </span>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 rounded-3xl border border-[#18261E] bg-[#0C130F]">
              <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin mb-3" />
              <p className="text-xs text-slate-400">Loading your test records from database...</p>
            </div>
          ) : attempts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-16 px-4 rounded-3xl border border-[#18261E] bg-[#0C130F]">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-200">Abhi tak koi Test Record nahi mila</h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mt-1 mb-6">
                Aapne abhi tak koi test submit nahi kiya. 60 Questions ka official skills test dein aur apna record yahan hamesha save rakhein.
              </p>
              <button
                type="button"
                onClick={onStartExam}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 text-sm transition-all shadow-lg shadow-emerald-950/40 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Start Assessment Now</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {attempts.map((attempt, index) => {
                const isPassed = attempt.percentage >= 60;
                const formattedDate = new Date(attempt.submittedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });
                const examResult = convertToExamResult(attempt);

                return (
                  <motion.div
                    key={attempt.attemptId || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-2xl border border-[#1B2920] bg-[#0C130F] p-4 sm:p-5 hover:border-emerald-500/30 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs text-slate-400 font-bold">
                          #{attempts.length - index}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isPassed
                              ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400'
                              : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'
                          }`}
                        >
                          {isPassed ? (
                            <>
                              <CheckCircle2 className="h-3 w-3" /> PASSED ({Math.round(attempt.percentage)}%)
                            </>
                          ) : (
                            <>
                              <XCircle className="h-3 w-3" /> FAILED ({Math.round(attempt.percentage)}%)
                            </>
                          )}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400">
                          <Calendar className="h-3 w-3" />
                          <span>{formattedDate}</span>
                        </div>
                      </div>

                      {/* Subject breakdown indicators */}
                      <div className="flex items-center gap-2 flex-wrap text-xs">
                        {attempt.subjectBreakdown && (
                          <>
                            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-amber-300 text-[11px] border border-amber-500/20">
                              HTML: {attempt.subjectBreakdown.HTML?.score ?? 0}/20
                            </span>
                            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-sky-300 text-[11px] border border-sky-500/20">
                              CSS: {attempt.subjectBreakdown.CSS?.score ?? 0}/20
                            </span>
                            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-300 text-[11px] border border-emerald-500/20">
                              Excel: {attempt.subjectBreakdown.Excel?.score ?? 0}/20
                            </span>
                          </>
                        )}
                        <span className="text-slate-500 text-[11px]">
                          • Correct: {attempt.correctCount} | Wrong: {attempt.incorrectCount} | Skip:{' '}
                          {attempt.unansweredCount}
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 self-start lg:self-center flex-wrap">
                      <button
                        type="button"
                        onClick={() => onViewAttemptDetails(examResult)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#141F18] hover:bg-emerald-500/20 border border-[#1E2E24] hover:border-emerald-500/40 text-slate-200 hover:text-emerald-300 px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>View Transcript</span>
                      </button>

                      {isPassed && (
                        <button
                          type="button"
                          onClick={() => setSelectedCertificateResult(examResult)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 px-3.5 py-2 text-xs font-bold transition-all cursor-pointer"
                        >
                          <Award className="h-3.5 w-3.5" />
                          <span>Certificate</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>

      {/* Certificate Modal for Saved Attempts */}
      {selectedCertificateResult && (
        <CertificateModal
          isOpen={true}
          onClose={() => setSelectedCertificateResult(null)}
          result={selectedCertificateResult}
        />
      )}
    </div>
  );
};
