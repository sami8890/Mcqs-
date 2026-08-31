import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, HelpCircle, Filter, BookOpen, AlertTriangle, ChevronRight } from 'lucide-react';
import { QuestionReviewItem, Subject } from '../../types';

interface WrongQuestionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  questionReviews: QuestionReviewItem[];
  studentName: string;
}

type FilterType = 'mistakes' | 'all' | 'unanswered' | 'correct';

export const WrongQuestionsModal: React.FC<WrongQuestionsModalProps> = ({
  isOpen,
  onClose,
  questionReviews = [],
  studentName,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('mistakes');
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'ALL'>('ALL');

  if (!isOpen) return null;

  const totalWrong = questionReviews.filter((q) => q.status === 'incorrect').length;
  const totalUnanswered = questionReviews.filter((q) => q.status === 'unanswered').length;
  const totalCorrect = questionReviews.filter((q) => q.status === 'correct').length;
  const totalMistakes = totalWrong + totalUnanswered;

  const filteredQuestions = questionReviews.filter((q) => {
    // Subject filter
    if (selectedSubject !== 'ALL' && q.subject !== selectedSubject) {
      return false;
    }

    // Status filter
    if (activeFilter === 'mistakes') {
      return q.status === 'incorrect' || q.status === 'unanswered';
    }
    if (activeFilter === 'unanswered') {
      return q.status === 'unanswered';
    }
    if (activeFilter === 'correct') {
      return q.status === 'correct';
    }
    return true; // 'all'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative flex flex-col w-full max-w-3xl max-h-[92vh] sm:max-h-[86vh] rounded-2xl sm:rounded-3xl border border-[#203226] bg-[#0A110D] shadow-2xl overflow-hidden text-slate-200">
        
        {/* Compact Header */}
        <div className="flex items-center justify-between px-3.5 sm:px-6 py-3 sm:py-4 border-b border-[#18261E] bg-[#070D09]">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-rose-500/15 border border-rose-500/30 text-rose-400">
                <XCircle className="h-3 w-3" />
                Mistakes Review
              </span>
              <span className="text-[11px] text-slate-400 font-medium truncate max-w-[150px] sm:max-w-none">
                {studentName}
              </span>
            </div>
            <h2 className="mt-0.5 text-sm sm:text-base font-bold text-slate-100 tracking-tight">
              Question Analysis & Correct Answers
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl border border-[#1E2D24] text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Close Analysis"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        {/* Responsive Compact Filter & Toolbar */}
        <div className="px-3.5 sm:px-6 py-2.5 border-b border-[#18261E] bg-[#0A110D] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-[#060B08] border border-[#18261E] text-[11px] font-semibold overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveFilter('mistakes')}
              className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 shrink-0 ${
                activeFilter === 'mistakes'
                  ? 'bg-rose-500 text-white font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <XCircle className="h-3 w-3" />
              <span>Mistakes ({totalMistakes})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All (60)
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('correct')}
              className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 shrink-0 ${
                activeFilter === 'correct'
                  ? 'bg-emerald-500 text-black font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>Correct ({totalCorrect})</span>
            </button>

            {totalUnanswered > 0 && (
              <button
                type="button"
                onClick={() => setActiveFilter('unanswered')}
                className={`px-2.5 py-1 rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 shrink-0 ${
                  activeFilter === 'unanswered'
                    ? 'bg-amber-500 text-black font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <HelpCircle className="h-3 w-3" />
                <span>Empty ({totalUnanswered})</span>
              </button>
            )}
          </div>

          {/* Subject Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 text-[11px]">
            {(['ALL', 'HTML', 'CSS', 'Excel'] as const).map((sub) => {
              const isSelected = selectedSubject === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-2 py-0.5 rounded-lg border font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                      : 'border-[#18261E] bg-[#070D09] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {sub === 'ALL' ? 'All Subjects' : sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Questions List with Compact Typography */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-3.5 sm:space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto mb-2 opacity-80" />
              <h3 className="text-sm font-bold text-slate-100">No Questions in this category</h3>
              <p className="text-xs text-slate-400 mt-1">
                {activeFilter === 'mistakes'
                  ? 'Kamaal hai! Aapka is filter me koi sawal ghalat nahi hua.'
                  : 'Selected filters ke mutabiq koi question nahi hai.'}
              </p>
            </div>
          ) : (
            filteredQuestions.map((item) => {
              const isWrong = item.status === 'incorrect';
              const isUnanswered = item.status === 'unanswered';
              const isCorrect = item.status === 'correct';

              return (
                <div
                  key={item.id}
                  className={`rounded-xl sm:rounded-2xl border p-3 sm:p-4 transition-all ${
                    isWrong
                      ? 'border-rose-500/35 bg-[#0D0B0D]'
                      : isUnanswered
                      ? 'border-amber-500/35 bg-[#0E0C0A]'
                      : 'border-emerald-500/25 bg-[#080E0B]'
                  }`}
                >
                  {/* Top Bar for Question */}
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#060A08] border border-[#1E2E24] text-slate-200">
                        Q{item.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          item.subject === 'HTML'
                            ? 'text-amber-400 bg-amber-500/10'
                            : item.subject === 'CSS'
                            ? 'text-sky-400 bg-sky-500/10'
                            : 'text-emerald-400 bg-emerald-500/10'
                        }`}
                      >
                        {item.subject}
                      </span>
                    </div>

                    <div>
                      {isWrong && (
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-rose-400 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded-full">
                          <XCircle className="h-3 w-3" /> Incorrect
                        </span>
                      )}
                      {isUnanswered && (
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full">
                          <AlertTriangle className="h-3 w-3" /> Unanswered (0 Marks)
                        </span>
                      )}
                      {isCorrect && (
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="h-3 w-3" /> +1 Mark (Correct)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Question Text (Compact & Readable) */}
                  <h4 className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug mb-3">
                    {item.question}
                  </h4>

                  {/* Options List with Clean Badges */}
                  <div className="space-y-1.5">
                    {item.options.map((opt) => {
                      const isStudentChoice = item.studentAnswer === opt.id;
                      const isRightChoice = item.correctAnswer === opt.id;

                      let optStyle =
                        'border-[#16221A] bg-[#070C09] text-slate-300';
                      let labelBadge = null;

                      if (isRightChoice) {
                        optStyle =
                          'border-emerald-500/60 bg-emerald-500/10 text-emerald-200 font-semibold shadow-sm';
                        labelBadge = (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500 text-[#06120B] text-[9px] font-extrabold uppercase tracking-wide shrink-0">
                            <CheckCircle2 className="h-2.5 w-2.5" /> Correct Answer
                          </span>
                        );
                      } else if (isStudentChoice && !isRightChoice) {
                        optStyle =
                          'border-rose-500/60 bg-rose-500/10 text-rose-300 font-semibold';
                        labelBadge = (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-rose-500 text-white text-[9px] font-extrabold uppercase tracking-wide shrink-0">
                            <XCircle className="h-2.5 w-2.5" /> Your Choice (Wrong)
                          </span>
                        );
                      }

                      return (
                        <div
                          key={opt.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between p-2 sm:p-2.5 rounded-lg border text-xs gap-1.5 transition-all ${optStyle}`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-mono font-bold ${
                                isRightChoice
                                  ? 'bg-emerald-500 text-[#06120B]'
                                  : isStudentChoice
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-[#152019] text-slate-400'
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span className="break-words leading-relaxed">{opt.text}</span>
                          </div>

                          {labelBadge && <div className="self-end sm:self-auto shrink-0">{labelBadge}</div>}
                        </div>
                      );
                    })}
                  </div>

                  {isUnanswered && (
                    <div className="mt-2 text-[11px] text-amber-400/90 font-medium">
                      ⚠️ Is sawal ka koi option select nahi hua tha (Time out ya skip).
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Compact Footer */}
        <div className="flex items-center justify-between px-3.5 sm:px-6 py-2.5 sm:py-3 border-t border-[#18261E] bg-[#070D09]">
          <span className="text-[11px] text-slate-400">
            Showing {filteredQuestions.length} of {questionReviews.length}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#18281F] text-slate-100 text-xs font-bold hover:bg-[#22382C] transition-colors cursor-pointer"
          >
            Close Analysis
          </button>
        </div>
      </div>
    </div>
  );
};
