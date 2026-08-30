import React from 'react';
import { BookOpen, User, CheckCircle2, AlertTriangle, ArrowLeft, Send, Check, AlertCircle, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { ClientQuestion, OptionKey, Subject } from '../../types';

interface ReviewPanelProps {
  studentName: string;
  questions: ClientQuestion[];
  answers: Record<number, OptionKey>;
  lockedQuestions?: Record<number, boolean>;
  onJumpToQuestion: (index: number) => void;
  onContinueReviewing: () => void;
  onRequestSubmit: () => void;
}

export const ReviewPanel: React.FC<ReviewPanelProps> = ({
  studentName,
  questions,
  answers,
  lockedQuestions = {},
  onJumpToQuestion,
  onContinueReviewing,
  onRequestSubmit,
}) => {
  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = total - answeredCount;
  const hasUnanswered = unansweredCount > 0;
  const lockedCount = Object.values(lockedQuestions).filter(Boolean).length;

  const subjectGroups: { subject: Subject; title: string; range: [number, number]; color: string }[] = [
    { subject: 'HTML', title: 'HTML (Questions 1–20)', range: [1, 20], color: 'text-amber-400 border-amber-500/30' },
    { subject: 'CSS', title: 'Basic CSS (Questions 21–40)', range: [21, 40], color: 'text-sky-400 border-sky-500/30' },
    { subject: 'Excel', title: 'Microsoft Excel (Questions 41–60)', range: [41, 60], color: 'text-emerald-400 border-emerald-500/30' },
  ];

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-4 sm:px-6 py-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-6"
      >
        {/* Top Header Card */}
        <div className="rounded-2xl border border-[#1E2E24] bg-[#0C130F] p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#17241C]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <BookOpen className="h-4 w-4" />
                <span>Final Verification</span>
              </div>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-100 uppercase tracking-tight">
                Review Your Answers
              </h1>
            </div>

            <div className="rounded-xl bg-[#121A15] px-4 py-2.5 border border-[#1E2D24] text-left sm:text-right">
              <span className="block text-[11px] text-slate-400 uppercase tracking-wide">Student</span>
              <span className="block text-sm font-bold text-slate-100">{studentName}</span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-center">
            <div className="rounded-xl bg-[#080D0A] border border-[#17241C] p-3 sm:p-4">
              <span className="block text-xl sm:text-2xl font-extrabold text-slate-100">{total}</span>
              <span className="mt-1 block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Total Questions
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#17241C] p-3 sm:p-4">
              <span className="block text-xl sm:text-2xl font-extrabold text-emerald-400">{answeredCount}</span>
              <span className="mt-1 block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Answered
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#17241C] p-3 sm:p-4">
              <span
                className={`block text-xl sm:text-2xl font-extrabold ${
                  hasUnanswered ? 'text-amber-400' : 'text-slate-500'
                }`}
              >
                {unansweredCount}
              </span>
              <span className="mt-1 block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Unanswered
              </span>
            </div>
            <div className="rounded-xl bg-[#080D0A] border border-[#17241C] p-3 sm:p-4">
              <span className="block text-xl sm:text-2xl font-extrabold text-rose-400 flex items-center justify-center gap-1">
                <Lock className="h-4 w-4 inline" /> {lockedCount}
              </span>
              <span className="mt-1 block text-[11px] font-medium text-slate-400 uppercase tracking-wide">
                Locked (99s Expired)
              </span>
            </div>
          </div>

          {/* Unanswered Banner */}
          {hasUnanswered && (
            <div className="mt-6 rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3 text-amber-300 text-xs sm:text-sm">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <strong className="font-bold block text-amber-200">
                  You have {unansweredCount} unanswered {unansweredCount === 1 ? 'question' : 'questions'}.
                </strong>
                <p className="mt-1 text-amber-300/80 text-xs">
                  Questions that have not yet expired their 99-second timer can still be answered. Locked questions cannot be modified.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Question Sections Breakdown */}
        {subjectGroups.map((group) => {
          const groupQuestions = questions.slice(group.range[0] - 1, group.range[1]);
          const groupAnswered = groupQuestions.filter((q) => !!answers[q.id]).length;

          return (
            <div
              key={group.subject}
              className="rounded-2xl border border-[#1A2820] bg-[#0A100D] p-5 sm:p-6 shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#142018]">
                <h2 className="text-sm sm:text-base font-bold text-slate-200 uppercase tracking-wide flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${group.subject === 'HTML' ? 'bg-amber-400' : group.subject === 'CSS' ? 'bg-sky-400' : 'bg-emerald-400'}`} />
                  {group.title}
                </h2>
                <span className="text-xs font-medium text-slate-400">
                  {groupAnswered} / {groupQuestions.length} Completed
                </span>
              </div>

              {/* Grid of Questions for this subject */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                {groupQuestions.map((q) => {
                  const isAnswered = !!answers[q.id];
                  const selectedOpt = answers[q.id];
                  const isLocked = !!lockedQuestions[q.id];

                  return (
                    <button
                      key={q.id}
                      id={`review-jump-q-${q.id}`}
                      type="button"
                      onClick={() => onJumpToQuestion(q.id - 1)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-emerald-400/50 ${
                        isLocked
                          ? isAnswered
                            ? 'border-emerald-500/30 bg-[#0C1711] hover:bg-[#112219]'
                            : 'border-rose-500/20 bg-[#0C0F0E] hover:border-rose-500/40'
                          : isAnswered
                          ? 'border-emerald-500/40 bg-[#0E1B14] hover:bg-[#13241B]'
                          : 'border-[#1E2D23] bg-[#070C09] hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-slate-200">Q{q.id}</span>
                          {isLocked && <Lock className="h-2.5 w-2.5 text-rose-400" />}
                        </div>
                        {isAnswered ? (
                          <span className="flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                            <Check className="h-2.5 w-2.5" />
                            Opt {selectedOpt}
                          </span>
                        ) : isLocked ? (
                          <span className="rounded bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-medium text-rose-400 border border-rose-500/20">
                            Locked
                          </span>
                        ) : (
                          <span className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
                            Empty
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-[11px] text-slate-400 line-clamp-1">
                        {q.question}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Action Buttons Bar */}
        <div className="sticky bottom-4 z-20 rounded-2xl border border-[#1E2F25] bg-[#0A110E]/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            id="continue-reviewing-btn"
            type="button"
            onClick={onContinueReviewing}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#23382D] bg-[#101A14] px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-[#15231B] hover:text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>CONTINUE TO QUESTIONS</span>
          </button>

          <button
            id="review-submit-exam-btn"
            type="button"
            onClick={onRequestSubmit}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-xs sm:text-sm font-bold text-[#06120B] shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>SUBMIT EXAM</span>
            <Send className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
