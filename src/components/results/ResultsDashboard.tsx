import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, XCircle, HelpCircle, Printer, RotateCcw, ShieldCheck, Sparkles, TrendingUp, Calendar, User, FileText, Download, Eye, LogOut, CloudCheck, Cloud, LayoutDashboard, LogIn } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { ExamResult, Subject } from '../../types';
import { CertificateModal } from '../certificate/CertificateModal';
import { WrongQuestionsModal } from './WrongQuestionsModal';
import { useAuth } from '../../context/AuthContext';

interface ResultsDashboardProps {
  result: ExamResult;
  onRetakeExam: () => void;
  onNavigateToDashboard?: () => void;
  onOpenAuthModal?: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  result,
  onRetakeExam,
  onNavigateToDashboard,
  onOpenAuthModal,
}) => {
  const { user } = useAuth();
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isWrongQuestionsOpen, setIsWrongQuestionsOpen] = useState(false);

  const isEligibleForCertificate = result.percentage >= 60;
  const mistakesCount = (result.incorrectCount || 0) + (result.unansweredCount || 0);

  useEffect(() => {
    // Fire confetti for scores 60% and above
    if (result.percentage >= 60) {
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#059669', '#6ee7b7', '#f59e0b', '#fbbf24'],
        });
      } catch {
        // Safe fallback if confetti isn't available
      }
    }
  }, [result.percentage]);

  const handlePrint = () => {
    window.print();
  };

  const getBadgeColor = (percent: number) => {
    if (percent >= 80) return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';
    if (percent >= 60) return 'text-amber-400 border-amber-500/40 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/40 bg-rose-500/10';
  };

  const subjectOrder: Subject[] = ['HTML', 'CSS', 'Excel'];
  const formattedDate = new Date(result.submittedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 py-10 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        {/* Printable Official Result Card Wrapper */}
        <div id="printable-certificate" className="rounded-3xl border border-[#1E3025] bg-[#0C130F] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Top Accent Glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Exam Completed Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#18261E]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Official Transcript</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-100 uppercase tracking-tight">
                Exam Completed
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
                Sami Gabol — Final Skills Assessment
              </p>
            </div>

            <div className="flex flex-col sm:items-end text-left sm:text-right gap-1 rounded-2xl bg-[#080D0A] p-4 border border-[#17241D]">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Candidate</span>
              <span className="text-lg font-extrabold text-slate-100">{result.studentName}</span>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
                <Calendar className="h-3 w-3" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>

          {/* Account Cloud Status Banner */}
          <div className="no-print mt-4 rounded-2xl border border-[#1C2C22] bg-[#0A110D] p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                <Cloud className="h-5 w-5" />
              </div>
              <div>
                {user ? (
                  <>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 inline" /> Test Record Synced to Account
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Yeh test record aapke account ({user.email}) me save ho chuka hai.
                    </p>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 inline" /> Save Record to Student Account
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Login ya Register karein taake aapka score aur certificate hamesha aapke profile me save rahe.
                    </p>
                  </>
                )}
              </div>
            </div>

            {user ? (
              onNavigateToDashboard && (
                <button
                  type="button"
                  onClick={onNavigateToDashboard}
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#141F19] hover:bg-emerald-500/20 border border-[#22352B] hover:border-emerald-500/40 text-emerald-300 text-xs font-bold px-4 py-2 transition-all cursor-pointer"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>View All My Test Records</span>
                </button>
              )
            ) : (
              onOpenAuthModal && (
                <button
                  type="button"
                  onClick={onOpenAuthModal}
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 transition-all shadow-md shadow-emerald-950/40 cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Login / Save Record</span>
                </button>
              )
            )}
          </div>

          {/* Certificate Claim Banner if Passed */}
          {isEligibleForCertificate && (
            <div className="no-print mt-6 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-[#0C2216] to-[#0A1710] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-emerald-950/20">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shrink-0">
                  <Award className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                    Congratulations! Certificate Unlocked
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Official Certificate of Achievement is Ready
                  </h3>
                  <p className="text-xs text-slate-300">
                    Aapne passing criteria mukammal kar liya hai. Apna verified certificate view aur download karein.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCertificateOpen(true)}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-xs sm:text-sm font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 transition-all cursor-pointer"
              >
                <Award className="h-4 w-4" />
                <span>VIEW CERTIFICATE</span>
              </button>
            </div>
          )}

          {/* Score & Performance Banner */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Primary Score Dial (5 Cols) */}
            <div className="md:col-span-5 rounded-2xl border border-emerald-500/30 bg-[#080E0A] p-6 sm:p-8 text-center flex flex-col items-center justify-center relative shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3">
                <Award className="h-8 w-8" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Total Score
              </span>
              <div className="mt-2 flex items-baseline justify-center gap-2">
                <span className="text-4xl sm:text-6xl font-black text-slate-100 tracking-tight">
                  {result.totalScore}
                </span>
                <span className="text-lg sm:text-xl font-bold text-slate-500 font-mono">
                  / {result.maxScore}
                </span>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 border border-emerald-500/40 text-emerald-300 font-bold text-sm font-mono">
                {result.percentage.toFixed(2)}%
              </div>
            </div>

            {/* Performance Message & Stats (7 Cols) */}
            <div className="md:col-span-7 space-y-4">
              <div className="rounded-2xl border border-[#1A2A20] bg-[#0E1612] p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <TrendingUp className="h-4 w-4" />
                  <span>Performance Evaluation</span>
                </div>
                <p className="mt-2 text-base sm:text-lg font-bold text-slate-100">
                  "{result.performanceFeedback}"
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Assessment covered 20 questions each in HTML, Basic CSS, and Microsoft Excel.
                </p>
              </div>

              {/* 3 Quick Metric Boxes (Clickable to review) */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setIsWrongQuestionsOpen(true)}
                  className="rounded-xl border border-emerald-500/30 bg-[#080E0A] p-3 text-center transition-all hover:bg-emerald-500/10 cursor-pointer"
                  title="Click to view question review"
                >
                  <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span className="text-[11px] font-bold uppercase">Correct</span>
                  </div>
                  <span className="text-xl font-extrabold text-emerald-400 font-mono">
                    {result.correctCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsWrongQuestionsOpen(true)}
                  className="rounded-xl border border-rose-500/30 bg-[#080E0A] p-3 text-center transition-all hover:bg-rose-500/10 cursor-pointer group"
                  title="Click to view mistakes"
                >
                  <div className="flex items-center justify-center gap-1 text-rose-400 mb-1">
                    <XCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-bold uppercase">Incorrect</span>
                  </div>
                  <span className="text-xl font-extrabold text-rose-400 font-mono">
                    {result.incorrectCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsWrongQuestionsOpen(true)}
                  className="rounded-xl border border-slate-700/60 bg-[#080E0A] p-3 text-center transition-all hover:bg-slate-700/20 cursor-pointer group"
                  title="Click to view unanswered questions"
                >
                  <div className="flex items-center justify-center gap-1 text-slate-400 mb-1">
                    <HelpCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-bold uppercase">Empty</span>
                  </div>
                  <span className="text-xl font-extrabold text-slate-400 font-mono">
                    {result.unansweredCount}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Subject Breakdown Module */}
          <div className="mt-10 pt-8 border-t border-[#18261E]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                  Subject Breakdown
                </h2>
                <p className="text-xs text-slate-500">Individual performance across the 3 curriculum modules</p>
              </div>
              <span className="text-xs font-mono text-slate-400">20 Marks Each</span>
            </div>

            <div className="space-y-4">
              {subjectOrder.map((subKey) => {
                const sub = result.subjectBreakdown[subKey];
                const subPercent = sub.percentage;
                const subBadge = getBadgeColor(subPercent);

                return (
                  <div
                    key={subKey}
                    className="rounded-2xl border border-[#18261E] bg-[#080D0A] p-4 sm:p-5 transition-all hover:border-[#22352B]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${subKey === 'HTML' ? 'bg-amber-400' : subKey === 'CSS' ? 'bg-sky-400' : 'bg-emerald-400'}`} />
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-100">
                            {sub.displayName}
                          </h3>
                          <span className="text-[11px] text-slate-400">
                            {sub.correctCount} Correct • {sub.incorrectCount} Incorrect • {sub.unansweredCount} Unanswered
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-mono text-sm sm:text-base font-extrabold text-slate-100">
                          {sub.score} <span className="text-xs font-normal text-slate-500">/ {sub.total}</span>
                        </span>
                        <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${subBadge}`}>
                          {subPercent.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    {/* Visual Progress Bar */}
                    <div className="mt-3.5">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#121A15]">
                        <div
                          className={`h-full transition-all duration-500 rounded-full ${
                            subPercent >= 75
                              ? 'bg-emerald-400'
                              : subPercent >= 50
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                          }`}
                          style={{ width: `${subPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Official Verification Seal & Attempt ID */}
          <div className="mt-8 pt-6 border-t border-[#18261E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Assessment Verification Code: <strong className="text-slate-300 font-mono">{result.attemptId}</strong></span>
            </div>
            <span>Instructor: Sami Gabol • Technical Assessment</span>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="no-print flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* View Wrong / All Questions Button */}
            <button
              id="review-wrong-questions-btn"
              type="button"
              onClick={() => setIsWrongQuestionsOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-5 py-3.5 text-xs sm:text-sm font-bold text-rose-300 hover:bg-rose-500/20 shadow-sm transition-all cursor-pointer"
            >
              <Eye className="h-4 w-4 text-rose-400" />
              <span>
                {mistakesCount > 0
                  ? `CHECK WRONG QUESTIONS (${mistakesCount})`
                  : 'REVIEW ALL QUESTIONS (60)'}
              </span>
            </button>

            {isEligibleForCertificate && (
              <button
                type="button"
                onClick={() => setIsCertificateOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-3.5 text-xs sm:text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 shadow-sm transition-all cursor-pointer"
              >
                <Award className="h-4 w-4 text-emerald-400" />
                <span>OFFICIAL CERTIFICATE</span>
              </button>
            )}

            <button
              id="print-certificate-btn"
              type="button"
              onClick={handlePrint}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#22352B] bg-[#0E1612] px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-200 hover:bg-[#15221B] hover:text-white transition-all cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>PRINT TRANSCRIPT</span>
            </button>
          </div>

          {/* Secondary Exit / New Candidate Session Button */}
          <button
            id="retake-exam-btn"
            type="button"
            onClick={onRetakeExam}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#2A3F33] bg-[#0A120E] px-5 py-3.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-[#14231B] transition-all cursor-pointer"
            title="Start fresh exam session for another student"
          >
            <LogOut className="h-4 w-4" />
            <span>EXIT / NEW CANDIDATE</span>
          </button>
        </div>
      </motion.div>

      {/* Official Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        result={result}
      />

      {/* Wrong Questions & Answer Review Modal */}
      <WrongQuestionsModal
        isOpen={isWrongQuestionsOpen}
        onClose={() => setIsWrongQuestionsOpen(false)}
        questionReviews={result.questionReviews || []}
        studentName={result.studentName}
      />
    </div>
  );
};
