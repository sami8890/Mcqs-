import React, { useState } from 'react';
import {
  ShieldCheck,
  BookOpen,
  User,
  RotateCcw,
  LogIn,
  LayoutDashboard,
  LogOut,
  ShieldAlert,
  Sparkles,
  Award,
  Layers,
  Menu,
  X,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ExamViewMode, ExamTrack } from '../../types';
import { ThemeSwitcher } from '../common/ThemeSwitcher';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  currentView: ExamViewMode;
  studentName: string;
  answeredCount: number;
  totalQuestions: number;
  selectedTrack?: ExamTrack;
  onSelectTrack?: (track: ExamTrack) => void;
  onNavigateToReview?: () => void;
  onResetExam?: () => void;
  onOpenAuthModal?: () => void;
  onNavigateToDashboard?: () => void;
  onNavigateToLanding?: () => void;
  onOpenAdmin?: () => void;
  onOpenFeatures?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  studentName,
  answeredCount,
  totalQuestions,
  selectedTrack = 'standard',
  onSelectTrack,
  onNavigateToReview,
  onResetExam,
  onOpenAuthModal,
  onNavigateToDashboard,
  onNavigateToLanding,
  onOpenAdmin,
  onOpenFeatures,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, userProfile, logout } = useAuth();
  const displayName = userProfile?.name || user?.displayName || user?.email?.split('@')[0] || 'Candidate';
  const isInstructor = user?.email === 'samigabol12@gmail.com';

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A2620] bg-[#090D0B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-13 sm:h-15 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            closeMenu();
            onNavigateToLanding && onNavigateToLanding();
          }}
          className="flex items-center gap-2 sm:gap-3 text-left cursor-pointer focus:outline-none group shrink-0"
        >
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-900/40 border border-emerald-500/30 text-emerald-400 font-extrabold text-xs sm:text-sm tracking-tight shadow-sm shadow-emerald-950 group-hover:border-emerald-400/50 transition-colors">
            SG
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs sm:text-sm tracking-wider text-slate-100 uppercase">
                Sami Gabol
              </span>
              <span className="hidden md:inline-block rounded-full bg-emerald-500/10 px-1.5 py-0.2 text-[9px] font-semibold text-emerald-400 border border-emerald-500/20">
                Portal
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] font-medium tracking-wide text-slate-400 uppercase leading-none mt-0.5">
              Skills Assessment
            </p>
          </div>
        </button>

        {/* =========================================================================
            DESKTOP NAV CONTROLS (Hidden on small mobile, visible md+)
            ========================================================================= */}
        <div className="hidden md:flex items-center gap-2 lg:gap-2.5">
          {/* Track Switcher Segmented Toggle (Visible when in landing or instructions) */}
          {['landing', 'instructions'].includes(currentView) && onSelectTrack && (
            <div
              className="flex items-center p-0.5 rounded-full bg-[#0E1712] border border-[#1E2E24] shadow-inner"
              role="tablist"
              aria-label="Select Exam Track"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedTrack === 'standard'}
                onClick={() => onSelectTrack('standard')}
                className={`relative flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  selectedTrack === 'standard'
                    ? 'bg-emerald-500 text-black shadow-sm font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Award className={`h-3.5 w-3.5 ${selectedTrack === 'standard' ? 'text-black' : 'text-emerald-400'}`} />
                <span>Standard Track</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={selectedTrack === 'advanced'}
                onClick={() => onSelectTrack('advanced')}
                className={`relative flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  selectedTrack === 'advanced'
                    ? 'bg-sky-400 text-black shadow-sm font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className={`h-3.5 w-3.5 ${selectedTrack === 'advanced' ? 'text-black' : 'text-sky-400'}`} />
                <span>Advanced Track</span>
              </button>
            </div>
          )}

          {/* Features / Syllabus Trigger */}
          {onOpenFeatures && (
            <button
              type="button"
              onClick={onOpenFeatures}
              title="Explore Portal Features & Syllabus Breakdown"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#121A16] border border-[#1F2D25] text-slate-300 hover:text-emerald-300 hover:border-emerald-500/40 transition-all cursor-pointer shadow-sm"
            >
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              <span>Features</span>
            </button>
          )}

          {/* Theme Switcher */}
          <ThemeSwitcher />

          {/* Instructor Admin Quick Trigger */}
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              title="Open Sir Sami Gabol Instructor Student Records"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isInstructor
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-md shadow-amber-950/40'
                  : 'bg-[#121A16] border-[#1F2D25] text-slate-300 hover:text-emerald-300 hover:border-emerald-500/30'
              }`}
            >
              <ShieldAlert className={`h-3.5 w-3.5 ${isInstructor ? 'text-amber-400' : 'text-emerald-400'}`} />
              <span>{isInstructor ? 'Instructor Admin' : 'Admin Hub'}</span>
            </button>
          )}

          {/* Exam Mode Controls */}
          {currentView === 'exam' && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-lg bg-[#121A16] px-2.5 py-1 border border-[#1F2D25]">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200">
                  {answeredCount} <span className="text-slate-500">/</span> {totalQuestions}
                </span>
                <span className="text-[10px] text-slate-400">Answered</span>
              </div>

              {onNavigateToReview && (
                <button
                  id="navbar-review-btn"
                  onClick={onNavigateToReview}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Review
                </button>
              )}

              {onResetExam && (
                <button
                  id="navbar-reset-btn"
                  onClick={onResetExam}
                  title="Quit exam"
                  className="rounded-lg p-1.5 text-slate-400 hover:text-slate-200 hover:bg-[#15201A] border border-transparent hover:border-[#1F2D25] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* User Sign In / Dashboard Controls */}
          {currentView !== 'exam' && (
            <div className="flex items-center gap-1.5">
              {user ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    id="navbar-dashboard-btn"
                    onClick={onNavigateToDashboard}
                    className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer border ${
                      currentView === 'dashboard'
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                        : 'bg-[#121A16] border-[#1F2D25] text-slate-300 hover:text-slate-100 hover:border-emerald-500/30'
                    }`}
                  >
                    <LayoutDashboard className="h-3.5 w-3.5 text-emerald-400" />
                    <span>My Records</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => logout()}
                    title="Sign Out"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  id="navbar-login-btn"
                  onClick={onOpenAuthModal}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold px-3 py-1 text-xs transition-all shadow-sm cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Candidate Sign In</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* =========================================================================
            MOBILE NAVBAR CONTROLS (Compact Bar + Hamburger Trigger)
            ========================================================================= */}
        <div className="flex md:hidden items-center gap-1.5">
          {/* Active Track Mini Badge */}
          {['landing', 'instructions'].includes(currentView) && (
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                selectedTrack === 'advanced'
                  ? 'bg-sky-950/70 border-sky-500/40 text-sky-300'
                  : 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
              }`}
            >
              {selectedTrack === 'advanced' ? (
                <>
                  <Sparkles className="h-2.5 w-2.5 text-sky-400" />
                  <span>Adv</span>
                </>
              ) : (
                <>
                  <Award className="h-2.5 w-2.5 text-emerald-400" />
                  <span>Std</span>
                </>
              )}
            </span>
          )}

          {/* Exam Progress Indicator on Mobile */}
          {currentView === 'exam' && (
            <div className="flex items-center gap-1 rounded-lg bg-[#121A16] px-2 py-1 border border-[#1F2D25] text-[11px] font-mono font-bold text-slate-200">
              <span className="text-emerald-400">{answeredCount}</span>
              <span className="text-slate-600">/</span>
              <span>{totalQuestions}</span>
            </div>
          )}

          {/* Compact Theme Switcher */}
          <ThemeSwitcher />

          {/* Hamburger Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121A16] border border-[#1F2D25] text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* =========================================================================
          MOBILE HAMBURGER DRAWER & OVERLAY
          ========================================================================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 top-[52px] z-40 bg-black/70 backdrop-blur-sm md:hidden"
            />

            {/* Slide Down Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute left-0 right-0 top-full z-50 border-b border-[#1A2620] bg-[#090E0B] shadow-2xl p-4 md:hidden text-slate-200 flex flex-col gap-3.5 max-h-[85vh] overflow-y-auto"
            >
              {/* User Identity / Sign In Status Bar */}
              <div className="p-3 rounded-xl bg-[#0F1813] border border-[#1B2B20] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold text-white truncate">
                      {user ? displayName : 'Candidate Guest'}
                    </span>
                    <span className="block text-[10px] text-slate-400 truncate">
                      {user ? user.email : 'Sign in to save attempt history'}
                    </span>
                  </div>
                </div>

                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0"
                    title="Sign Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onOpenAuthModal && onOpenAuthModal();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500 text-black text-xs font-bold shrink-0 shadow-sm"
                  >
                    Sign In
                  </button>
                )}
              </div>

              {/* Track Selector Section */}
              {onSelectTrack && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Select Exam Track
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTrack('standard');
                        closeMenu();
                      }}
                      className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                        selectedTrack === 'standard'
                          ? 'bg-emerald-950/80 border-emerald-500/60 text-white shadow-sm'
                          : 'bg-[#0E1712] border-[#18261E] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-bold text-emerald-400">
                        <Award className="h-3.5 w-3.5" />
                        <span>Standard</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                        Core Foundations
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectTrack('advanced');
                        closeMenu();
                      }}
                      className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                        selectedTrack === 'advanced'
                          ? 'bg-sky-950/80 border-sky-500/60 text-white shadow-sm'
                          : 'bg-[#0E1712] border-[#18261E] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-bold text-sky-400">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Advanced</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                        Complex & Dynamic
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Navigation Items List */}
              <div className="space-y-1 pt-1 border-t border-[#16251C]">
                {onOpenFeatures && (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onOpenFeatures();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0E1712] hover:bg-[#14221A] border border-[#18261E] text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-emerald-400" />
                      <span>Features & Syllabus Hub</span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                )}

                {user && onNavigateToDashboard && (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onNavigateToDashboard();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0E1712] hover:bg-[#14221A] border border-[#18261E] text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4 text-emerald-400" />
                      <span>My Exam History & Certificates</span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                )}

                {onOpenAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onOpenAdmin();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0E1712] hover:bg-[#14221A] border border-[#18261E] text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-amber-400" />
                      <span>{isInstructor ? 'Instructor Admin Dashboard' : 'Admin Hub'}</span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                )}

                {currentView === 'exam' && onNavigateToReview && (
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      onNavigateToReview();
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-emerald-400" />
                      <span>Review All Questions</span>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-emerald-400" />
                  </button>
                )}
              </div>

              {/* Footer Portal Note */}
              <div className="pt-2 text-center text-[10px] text-slate-500">
                Official Examination Portal • Sir Sami Gabol
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
