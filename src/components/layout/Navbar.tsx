import React from 'react';
import { ShieldCheck, BookOpen, Clock, User, Award, RotateCcw } from 'lucide-react';
import { ExamViewMode } from '../../types';
import { ThemeSwitcher } from '../common/ThemeSwitcher';

interface NavbarProps {
  currentView: ExamViewMode;
  studentName: string;
  answeredCount: number;
  totalQuestions: number;
  onNavigateToReview?: () => void;
  onResetExam?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  studentName,
  answeredCount,
  totalQuestions,
  onNavigateToReview,
  onResetExam,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A2620] bg-[#090D0B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-900/40 border border-emerald-500/30 text-emerald-400 font-extrabold text-sm tracking-tight shadow-sm shadow-emerald-950">
            SG
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base tracking-wider text-slate-100 uppercase">
                Sami Gabol
              </span>
              <span className="hidden xs:inline-block rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
                Official Exam
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
              Final Skills Assessment
            </p>
          </div>
        </div>

        {/* Dynamic Context Header & Theme Switcher */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Visual Theme Switcher */}
          <ThemeSwitcher />

          {currentView === 'exam' && (
            <div className="flex items-center gap-3">
              {studentName && (
                <div className="hidden md:flex items-center gap-1.5 rounded-lg bg-[#121A16] px-2.5 py-1.5 border border-[#1F2D25] text-xs text-slate-300">
                  <User className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-medium max-w-[140px] truncate">{studentName}</span>
                </div>
              )}

              <div className="flex items-center gap-2 rounded-lg bg-[#121A16] px-3 py-1.5 border border-[#1F2D25]">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200">
                  {answeredCount} <span className="text-slate-500">/</span> {totalQuestions}
                </span>
                <span className="hidden sm:inline text-[11px] text-slate-400">Answered</span>
              </div>

              {onNavigateToReview && (
                <button
                  id="navbar-review-btn"
                  onClick={onNavigateToReview}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Review
                </button>
              )}

              {onResetExam && (
                <button
                  id="navbar-reset-btn"
                  onClick={onResetExam}
                  title="Quit or restart exam"
                  aria-label="Restart exam"
                  className="rounded-lg p-2 text-slate-400 hover:text-slate-200 hover:bg-[#15201A] border border-transparent hover:border-[#1F2D25] transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {currentView === 'results' && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1.5 border border-emerald-500/20">
              <Award className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-300">Assessment Completed</span>
            </div>
          )}

          {currentView === 'landing' && (
            <div className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 60 Marks
              </span>
              <span className="text-slate-600">•</span>
              <span>3 Subjects</span>
              <span className="text-slate-600">•</span>
              <span>Roman Urdu</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
