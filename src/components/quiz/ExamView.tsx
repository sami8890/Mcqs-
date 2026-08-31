import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Send,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  Bookmark,
  AlertTriangle,
  Pause,
  Play,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ClientQuestion, OptionKey, Subject } from '../../types';
import { AnswerOption } from './AnswerOption';
import { QuestionNavigator } from './QuestionNavigator';
import { VisualTimer } from './VisualTimer';
import { AntiCheatMonitor } from './AntiCheatMonitor';
import { TimerPauseDialog } from './TimerPauseDialog';

interface ExamViewProps {
  studentName: string;
  questions: ClientQuestion[];
  answers: Record<number, OptionKey>;
  currentIndex: number;
  questionTimers: Record<number, number>;
  lockedQuestions: Record<number, boolean>;
  flaggedQuestions?: Record<number, boolean>;
  onSelectOption: (questionId: number, optionKey: OptionKey) => void;
  onNavigateQuestion: (index: number) => void;
  onToggleFlag?: (questionId: number) => void;
  onOpenReview: () => void;
  onRequestSubmit: () => void;
  onTickQuestionTimer: (questionId: number, newRemaining: number) => void;
  onLockQuestion: (questionId: number) => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  studentName,
  questions,
  answers,
  currentIndex,
  questionTimers,
  lockedQuestions,
  flaggedQuestions = {},
  onSelectOption,
  onNavigateQuestion,
  onToggleFlag,
  onOpenReview,
  onRequestSubmit,
  onTickQuestionTimer,
  onLockQuestion,
}) => {
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  const currentQId = currentQuestion ? currentQuestion.id : 1;
  const isCurrentLocked = !!lockedQuestions[currentQId];
  const isCurrentFlagged = !!flaggedQuestions[currentQId];
  const remainingSeconds = questionTimers[currentQId] !== undefined ? questionTimers[currentQId] : 150;

  const [timeExpiredAlert, setTimeExpiredAlert] = useState<boolean>(false);
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const [isPauseDialogOpen, setIsPauseDialogOpen] = useState<boolean>(false);

  // Auto-countdown timer (1 second interval) for the currently active question
  useEffect(() => {
    if (!currentQuestion || isCurrentLocked || isTimerPaused) return;

    if (remainingSeconds <= 0) {
      onLockQuestion(currentQId);
      setTimeExpiredAlert(true);
      return;
    }

    const interval = setInterval(() => {
      onTickQuestionTimer(currentQId, Math.max(0, remainingSeconds - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQId, isCurrentLocked, isTimerPaused, remainingSeconds, currentQuestion, onLockQuestion, onTickQuestionTimer]);

  // When timer reaches 0, trigger lock and auto-advance after brief notification
  useEffect(() => {
    if (remainingSeconds === 0 && !isCurrentLocked && !isTimerPaused) {
      onLockQuestion(currentQId);
      setTimeExpiredAlert(true);

      const autoTimer = setTimeout(() => {
        setTimeExpiredAlert(false);
        if (currentIndex < totalQuestions - 1) {
          onNavigateQuestion(currentIndex + 1);
        }
      }, 1800);

      return () => clearTimeout(autoTimer);
    }
  }, [remainingSeconds, isCurrentLocked, isTimerPaused, currentQId, currentIndex, totalQuestions, onLockQuestion, onNavigateQuestion]);

  // Hide alert, unpause, and scroll to top when switching questions
  useEffect(() => {
    setTimeExpiredAlert(false);
    setIsTimerPaused(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentIndex]);

  // Keyboard shortcut support: 1/2/3/4 or A/B/C/D to select, F for flag, Arrows for navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) {
        return;
      }

      if (!currentQuestion) return;

      const key = e.key.toUpperCase();
      if (!isCurrentLocked) {
        if (['A', 'B', 'C', 'D'].includes(key)) {
          onSelectOption(currentQuestion.id, key as OptionKey);
        } else if (e.key === '1') {
          onSelectOption(currentQuestion.id, 'A');
        } else if (e.key === '2') {
          onSelectOption(currentQuestion.id, 'B');
        } else if (e.key === '3') {
          onSelectOption(currentQuestion.id, 'C');
        } else if (e.key === '4') {
          onSelectOption(currentQuestion.id, 'D');
        }
      }

      if (key === 'P' && !isCurrentLocked) {
        setIsPauseDialogOpen(true);
      }

      if (key === 'F' && onToggleFlag) {
        onToggleFlag(currentQuestion.id);
      }

      if (e.key === 'ArrowRight') {
        if (currentIndex < totalQuestions - 1) {
          onNavigateQuestion(currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          onNavigateQuestion(currentIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentQuestion, isCurrentLocked, onSelectOption, onNavigateQuestion, onToggleFlag, totalQuestions]);

  if (!currentQuestion) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-400">
        Loading question...
      </div>
    );
  }

  const subjectBadges: Record<Subject, { label: string; style: string }> = {
    HTML: {
      label: 'HTML Module (Q1–Q20)',
      style: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    },
    CSS: {
      label: 'Basic CSS Module (Q21–Q40)',
      style: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
    },
    Excel: {
      label: 'Microsoft Excel Module (Q41–Q60)',
      style: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
  };

  const isLastQuestion = currentIndex === totalQuestions - 1;
  const timerPercentage = Math.max(0, Math.min(100, (remainingSeconds / 150) * 100));

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] px-3 sm:px-6 py-4 sm:py-6 max-w-7xl mx-auto">
      {/* Top Header & Overview Bar */}
      <div className="rounded-2xl border border-[#19271F] bg-[#0A100D] p-3.5 sm:p-5 shadow-lg mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                Sami Gabol
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Final Assessment
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-bold text-slate-100">
                Question {currentIndex + 1} <span className="text-xs font-normal text-slate-400">of {totalQuestions}</span>
              </h1>
              <span className={`text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md border ${subjectBadges[currentQuestion.subject].style}`}>
                {subjectBadges[currentQuestion.subject].label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* 150s (2.5 mins) Countdown / Paused Timer Pill */}
            <button
              type="button"
              id="question-timer-pill"
              onClick={() => {
                if (!isCurrentLocked) setIsPauseDialogOpen(true);
              }}
              title={isCurrentLocked ? 'Question locked' : isTimerPaused ? 'Click to Resume' : 'Click to Pause Timer (Secret Code)'}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 border font-mono font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                isCurrentLocked
                  ? 'bg-rose-500/10 border-rose-500/40 text-rose-400 cursor-not-allowed'
                  : isTimerPaused
                  ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 ring-1 ring-amber-500/40'
                  : remainingSeconds <= 10
                  ? 'bg-rose-500/15 border-rose-500/60 text-rose-400 animate-pulse'
                  : remainingSeconds <= 30
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
              }`}
            >
              {isCurrentLocked ? (
                <>
                  <Lock className="h-3.5 w-3.5 text-rose-400" />
                  <span>00:00 (LOCKED)</span>
                </>
              ) : isTimerPaused ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                  <span>{formatSeconds(remainingSeconds)} (PAUSED)</span>
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5" />
                  <span>{formatSeconds(remainingSeconds)}</span>
                  <span className="text-[9px] font-sans font-semibold uppercase tracking-wider text-slate-400">
                    LEFT
                  </span>
                </>
              )}
            </button>

            {/* Dedicated Stop/Pause Button with Secret Code requirement */}
            {!isCurrentLocked && (
              <button
                type="button"
                id="header-stop-timer-btn"
                onClick={() => setIsPauseDialogOpen(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer border ${
                  isTimerPaused
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/30'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/50'
                }`}
                title="Stop timer to read question (Requires Secret Code)"
              >
                {isTimerPaused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-emerald-400" />
                    <span>Resume ▶</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-amber-400" />
                    <span>Stop Timer (Code)</span>
                  </>
                )}
              </button>
            )}

            {/* Anti-Cheat Tab-Switch Monitor Component */}
            <AntiCheatMonitor
              studentName={studentName}
              isActive={true}
            />

            <div className="rounded-xl bg-[#111A15] px-2.5 py-1.5 border border-[#1B2920] text-xs">
              <span className="text-slate-400">Progress: </span>
              <span className="font-bold text-emerald-400 font-mono">{answeredCount}</span>
              <span className="text-slate-500 font-mono">/{totalQuestions}</span>
            </div>

            <button
              id="exam-view-review-btn"
              onClick={onOpenReview}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Review All</span>
            </button>
          </div>
        </div>

        {/* Question Timer Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mb-1">
            <span>Timer (2.5m / 150s)</span>
            <span>
              {isCurrentLocked
                ? 'Time Expired • Locked'
                : isTimerPaused
                ? 'Timer Paused (Reading Mode)'
                : `${remainingSeconds}s remaining`}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#121A15]">
            <div
              className={`h-full transition-all duration-1000 ease-linear ${
                isCurrentLocked
                  ? 'bg-rose-500'
                  : remainingSeconds <= 10
                  ? 'bg-rose-500'
                  : remainingSeconds <= 25
                  ? 'bg-amber-400'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${isCurrentLocked ? 0 : timerPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Time Expired Toast Alert */}
      <AnimatePresence>
        {timeExpiredAlert && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 sm:mb-6 rounded-2xl border border-rose-500/50 bg-rose-950/40 p-3 sm:p-4 text-rose-200 flex items-center justify-between gap-3 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shrink-0">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-rose-100">
                  ⏱️ 2.5 Minutes Time Expired!
                </strong>
                <p className="text-[11px] text-rose-300/90">
                  Is question ka 2.5 minutes (150 seconds) waqt khatam ho chuka hai aur yeh lock ho gaya hai.
                </p>
              </div>
            </div>
            {currentIndex < totalQuestions - 1 && (
              <button
                onClick={() => {
                  setTimeExpiredAlert(false);
                  onNavigateQuestion(currentIndex + 1);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 transition-colors shrink-0 cursor-pointer"
              >
                Next →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column: Question & Options */}
        <div className="lg:col-span-8 space-y-4 sm:space-y-5">
          {/* Radial Countdown Timer */}
          <VisualTimer
            remainingSeconds={remainingSeconds}
            isLocked={isCurrentLocked}
            isPaused={isTimerPaused}
            totalSeconds={150}
            onOpenPauseDialog={() => setIsPauseDialogOpen(true)}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl border bg-[#0C130F] p-4 sm:p-6 shadow-xl transition-all ${
                isCurrentLocked
                  ? 'border-rose-500/30 bg-[#0E0C0E]'
                  : isTimerPaused
                  ? 'border-amber-500/50 bg-[#0D120E] ring-1 ring-amber-500/20'
                  : remainingSeconds <= 5
                  ? 'border-rose-500/80 shadow-2xl shadow-rose-950/40 ring-1 ring-rose-500/40'
                  : remainingSeconds <= 20
                  ? 'border-amber-500/60 shadow-lg shadow-amber-950/20'
                  : isCurrentFlagged
                  ? 'border-amber-500/50 shadow-lg shadow-amber-950/15'
                  : 'border-[#1E2E24]'
              }`}
            >
              {/* Question Meta Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#16221A] text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-emerald-400">
                    QUESTION #{currentQuestion.id}
                  </span>
                  {isCurrentLocked ? (
                    <span className="inline-flex items-center gap-1 rounded bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold text-rose-400">
                      <Lock className="h-3 w-3" /> LOCKED
                    </span>
                  ) : isTimerPaused ? (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      <Pause className="h-2.5 w-2.5" /> READING PAUSED
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  {/* Flag / Bookmark Button */}
                  {onToggleFlag && (
                    <button
                      type="button"
                      onClick={() => onToggleFlag(currentQuestion.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer border ${
                        isCurrentFlagged
                          ? 'bg-amber-500/20 border-amber-500/60 text-amber-300'
                          : 'bg-[#121B16] border-[#1F2D25] text-slate-400 hover:text-amber-300 hover:border-amber-500/40'
                      }`}
                      title="Flag question to review later (Press F)"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isCurrentFlagged ? 'fill-amber-400 text-amber-400' : ''}`} />
                      <span>{isCurrentFlagged ? 'Flagged' : 'Flag (Review Later)'}</span>
                    </button>
                  )}

                  <span className="rounded bg-[#121B16] px-2 py-1 text-[11px] font-semibold text-slate-400 border border-[#1F2D25]">
                    1 Mark
                  </span>
                </div>
              </div>

              {/* Question Text */}
              <div className="mt-3 sm:mt-4">
                <h2 className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed break-words">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Locked Warning Banner */}
              {isCurrentLocked && (
                <div className="mt-3 rounded-xl bg-rose-500/10 border border-rose-500/30 p-2.5 flex items-start gap-2 text-xs text-rose-300">
                  <Lock className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Question Locked:</strong> 2.5 minutes timer expire ho chuka hai. Selected answer lock hai aur change nahi ho sakta.
                  </span>
                </div>
              )}

              {/* 4 Options Grid */}
              <div
                className="mt-4 sm:mt-5 space-y-2.5"
                role="radiogroup"
                aria-label={`Options for Question ${currentQuestion.id}`}
              >
                {currentQuestion.options.map((option) => (
                  <AnswerOption
                    key={option.id}
                    optionKey={option.id}
                    text={option.text}
                    isSelected={selectedOption === option.id}
                    disabled={isCurrentLocked}
                    onSelect={(key) => {
                      if (!isCurrentLocked) {
                        onSelectOption(currentQuestion.id, key);
                      }
                    }}
                  />
                ))}
              </div>

              {/* Status Hint */}
              <div className="mt-4 pt-3 border-t border-[#16221A] flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${selectedOption ? 'text-emerald-400' : 'text-slate-600'}`}
                  />
                  {selectedOption ? (
                    <span className="text-emerald-400 font-semibold text-[11px] sm:text-xs">
                      Answered: Option {selectedOption} {isCurrentLocked && '(Locked)'}
                    </span>
                  ) : isCurrentLocked ? (
                    <span className="text-rose-400 font-semibold text-[11px] sm:text-xs">Unanswered (Locked)</span>
                  ) : (
                    <span className="text-slate-400 text-[11px] sm:text-xs">Press A, B, C, or D to choose</span>
                  )}
                </span>
                <span className="hidden sm:inline text-slate-500 text-[11px]">
                  Press &apos;P&apos; to Pause • &apos;F&apos; to Flag • ← and → to navigate
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="rounded-2xl border border-[#19271F] bg-[#0A100D] p-3 sm:p-4 flex items-center justify-between gap-2 sm:gap-3 shadow-md">
            <button
              id="prev-question-btn"
              type="button"
              onClick={() => onNavigateQuestion(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#203126] bg-[#0F1813] px-3.5 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-slate-300 hover:bg-[#15231B] hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>PREV</span>
            </button>

            <span className="text-xs font-mono text-slate-400 font-medium">
              {currentIndex + 1} / {totalQuestions}
            </span>

            {isLastQuestion ? (
              <button
                id="exam-finish-review-btn"
                type="button"
                onClick={onOpenReview}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>REVIEW & SUBMIT</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                id="next-question-btn"
                type="button"
                onClick={() => onNavigateQuestion(currentIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>NEXT</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Question Navigator */}
        <div className="lg:col-span-4 space-y-4">
          <QuestionNavigator
            totalQuestions={totalQuestions}
            currentIndex={currentIndex}
            answers={answers}
            lockedQuestions={lockedQuestions}
            flaggedQuestions={flaggedQuestions}
            onSelectQuestion={onNavigateQuestion}
          />

          {/* Candidate Status Card */}
          <div className="rounded-2xl border border-[#1A2820] bg-[#0A100D] p-3.5 sm:p-4 text-xs space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-[#142018]">
              <span className="text-slate-400 font-medium">Candidate</span>
              <span className="font-bold text-slate-200">{studentName}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Answered</span>
              <span className="font-mono font-bold text-emerald-400">{answeredCount}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Flagged for Review</span>
              <span className="font-mono font-bold text-amber-400">
                {Object.values(flaggedQuestions).filter(Boolean).length}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Unanswered</span>
              <span className="font-mono font-bold text-slate-300">
                {totalQuestions - answeredCount}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Locked</span>
              <span className="font-mono font-bold text-rose-400">
                {Object.values(lockedQuestions).filter(Boolean).length}
              </span>
            </div>
            <button
              id="sidebar-finish-review-btn"
              type="button"
              onClick={onOpenReview}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Finalize & Submit Exam
            </button>
          </div>
        </div>
      </div>

      {/* Secret Code Timer Pause Dialog */}
      <TimerPauseDialog
        isOpen={isPauseDialogOpen}
        isPaused={isTimerPaused}
        onClose={() => setIsPauseDialogOpen(false)}
        onTogglePause={(paused) => setIsTimerPaused(paused)}
      />
    </div>
  );
};
