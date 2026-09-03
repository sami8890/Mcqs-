/**
 * @license
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 * Production Examination Portal with Firebase Authentication & Cloud Storage
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingView } from './components/landing/LandingView';
import { NameEntryView } from './components/entry/NameEntryView';
import { InstructionsView } from './components/instructions/InstructionsView';
import { ExamView } from './components/quiz/ExamView';
import { ReviewPanel } from './components/review/ReviewPanel';
import { ResultsDashboard } from './components/results/ResultsDashboard';
import { SubmitDialog } from './components/quiz/SubmitDialog';
import { ResetDialog } from './components/quiz/ResetDialog';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AuthModal } from './components/auth/AuthModal';
import { SessionRecoveryPrompt } from './components/common/SessionRecoveryPrompt';
import { ClientQuestion, ExamResult, ExamViewMode, OptionKey, ExamTrack } from './types';
import { getClientQuestions } from './data/questions';
import { evaluateExam } from './utils/scoring';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { saveExamAttempt } from './services/examService';
import { InstructorAdminModal } from './components/admin/InstructorAdminModal';
import { FeaturesModal } from './components/common/FeaturesModal';

const SESSION_STORAGE_KEY = 'sg_final_skills_assessment_v1';

interface SavedSessionData {
  studentName: string;
  track?: ExamTrack;
  answers: Record<number, OptionKey>;
  currentIndex: number;
  view: ExamViewMode;
  questionTimers?: Record<number, number>;
  lockedQuestions?: Record<number, boolean>;
  flaggedQuestions?: Record<number, boolean>;
  updatedAt: number;
}

function MainApp() {
  const { user, userProfile } = useAuth();
  const [selectedTrack, setSelectedTrack] = useState<ExamTrack>('standard');
  const [questions, setQuestions] = useState<ClientQuestion[]>(() => getClientQuestions('standard'));
  const [currentView, setCurrentView] = useState<ExamViewMode>('landing');
  const [studentName, setStudentName] = useState<string>('');
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [result, setResult] = useState<ExamResult | null>(null);
  
  // Auth & Admin Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isFeaturesModalOpen, setIsFeaturesModalOpen] = useState<boolean>(false);
  const [authReason, setAuthReason] = useState<{ title?: string; message?: string } | null>(null);
  const [pendingStartExam, setPendingStartExam] = useState<boolean>(false);

  // Per-question 150-second (2.5 minutes) timers & locked states
  const [questionTimers, setQuestionTimers] = useState<Record<number, number>>(() => {
    const initial: Record<number, number> = {};
    for (let i = 1; i <= 60; i++) {
      initial[i] = 150;
    }
    return initial;
  });
  const [lockedQuestions, setLockedQuestions] = useState<Record<number, boolean>>({});

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState<boolean>(false);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState<boolean>(false);

  const [savedSession, setSavedSession] = useState<SavedSessionData | null>(null);

  // Track selection change handler
  const handleSelectTrack = (track: ExamTrack) => {
    setSelectedTrack(track);
    setQuestions(getClientQuestions(track));
  };

  // Auto populate studentName from authenticated profile if available
  useEffect(() => {
    if (!studentName && (userProfile?.name || user?.displayName)) {
      setStudentName(userProfile?.name || user?.displayName || '');
    }
  }, [userProfile?.name, user?.displayName, studentName]);

  // If user logs in while viewing a newly completed result, auto-save that result to their account
  useEffect(() => {
    if (user && result && currentView === 'results') {
      saveExamAttempt(user.uid, result, answers, user.email || '').catch((err) => {
        console.warn('Auto-save on auth failed:', err);
      });
    }
  }, [user, result, currentView]);

  // 1. Fetch questions when track or view changes
  useEffect(() => {
    async function loadQuestions() {
      try {
        const res = await fetch(`/api/questions?track=${selectedTrack}`);
        if (res.ok) {
          const data = await res.json();
          if (data.questions && Array.isArray(data.questions) && data.questions.length === 60) {
            setQuestions(data.questions);
          }
        }
      } catch (err) {
        console.warn('Using client-bundled questions data:', err);
      }
    }
    loadQuestions();
  }, [selectedTrack]);

  // 2. Check for unfinished session on initial mount
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed: SavedSessionData = JSON.parse(raw);
        if (parsed && parsed.studentName && ['exam', 'review', 'instructions'].includes(parsed.view)) {
          setSavedSession(parsed);
          if (parsed.track) {
            setSelectedTrack(parsed.track);
            setQuestions(getClientQuestions(parsed.track));
          }
        }
      }
    } catch (e) {
      console.warn('Session recovery read error:', e);
    }
  }, []);

  // Reset scroll to top whenever the user switches view or navigates questions
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentView, currentIndex]);

  // Save in-flight test session
  useEffect(() => {
    if (['exam', 'review', 'instructions'].includes(currentView) && studentName) {
      try {
        const sessionData: SavedSessionData = {
          studentName,
          track: selectedTrack,
          answers,
          currentIndex,
          view: currentView,
          questionTimers,
          lockedQuestions,
          flaggedQuestions,
          updatedAt: Date.now(),
        };
        sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
      } catch (e) {
        console.warn('Session save error:', e);
      }
    }
  }, [currentView, studentName, selectedTrack, answers, currentIndex, questionTimers, lockedQuestions, flaggedQuestions]);

  // Session Recovery Handlers
  const handleContinueSavedSession = () => {
    if (!savedSession) return;
    setStudentName(savedSession.studentName);
    setAnswers(savedSession.answers || {});
    setCurrentIndex(savedSession.currentIndex || 0);
    if (savedSession.questionTimers) {
      setQuestionTimers(savedSession.questionTimers);
    }
    if (savedSession.lockedQuestions) {
      setLockedQuestions(savedSession.lockedQuestions);
    }
    if (savedSession.flaggedQuestions) {
      setFlaggedQuestions(savedSession.flaggedQuestions);
    }
    setCurrentView(savedSession.view === 'instructions' ? 'exam' : savedSession.view);
    setSavedSession(null);
  };

  const handleDiscardSavedSession = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    setSavedSession(null);
  };

  // Flag / Bookmark question handler
  const handleToggleFlagQuestion = useCallback((questionId: number) => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  }, []);

  // Option selection handler (prevent selection if question is locked)
  const handleSelectOption = useCallback((questionId: number, optionKey: OptionKey) => {
    setLockedQuestions((currLocked) => {
      if (currLocked[questionId]) {
        return currLocked;
      }
      setAnswers((prev) => ({
        ...prev,
        [questionId]: optionKey,
      }));
      return currLocked;
    });
  }, []);

  // Timer Tick handler
  const handleTickQuestionTimer = useCallback((questionId: number, newRemaining: number) => {
    setQuestionTimers((prev) => {
      if (prev[questionId] === newRemaining) return prev;
      return {
        ...prev,
        [questionId]: newRemaining,
      };
    });
  }, []);

  // Lock Question handler (called when timer reaches 0)
  const handleLockQuestion = useCallback((questionId: number) => {
    setLockedQuestions((prev) => {
      if (prev[questionId]) return prev;
      return {
        ...prev,
        [questionId]: true,
      };
    });
    setQuestionTimers((prev) => ({
      ...prev,
      [questionId]: 0,
    }));
  }, []);

  // View transition handlers with MANDATORY login enforcement
  const handleStartExamFlow = () => {
    if (!user) {
      setAuthReason({
        title: 'Candidate Login Required to Take Exam',
        message: 'Exam start karne se pehle login ya register karna laazmi hai taake aapka score aur certificate hamesha aapke profile me save rahe.',
      });
      setPendingStartExam(true);
      setIsAuthModalOpen(true);
      return;
    }
    setCurrentView('name-entry');
  };

  const handleOpenGeneralAuth = () => {
    setAuthReason(null);
    setPendingStartExam(false);
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = () => {
    if (pendingStartExam) {
      setPendingStartExam(false);
      setAuthReason(null);
      setCurrentView('name-entry');
    }
  };

  const handleNameContinue = (name: string, _accessKey?: string) => {
    setStudentName(name);
    setCurrentView('instructions');
  };

  const handleBeginExam = () => {
    setCurrentView('exam');
  };

  const handleNavigateQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
      if (currentView !== 'exam') {
        setCurrentView('exam');
      }
    }
  };

  const handleOpenReview = () => {
    setCurrentView('review');
  };

  const handleContinueReviewing = () => {
    setCurrentView('exam');
  };

  const handleRequestSubmit = () => {
    setIsSubmitDialogOpen(true);
  };

  // Authoritative Exam Submission & Cloud Save
  const handleConfirmSubmit = async () => {
    setIsSubmitting(true);

    try {
      let evaluatedResult: ExamResult | null = null;

      // 1. Try server-side authoritative evaluation
      try {
        const response = await fetch('/api/submit-exam', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentName: studentName.trim() || (userProfile?.name || 'Candidate'),
            answers,
            track: selectedTrack,
            attemptToken: Date.now().toString(),
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.result) {
            evaluatedResult = data.result;
          }
        }
      } catch (e) {
        console.warn('Server evaluate error, fallback to client:', e);
      }

      // 2. Fallback to client scoring if server not reached
      if (!evaluatedResult) {
        evaluatedResult = evaluateExam(
          studentName.trim() || (userProfile?.name || 'Candidate'),
          answers,
          selectedTrack
        );
      }

      setResult(evaluatedResult);
      setIsSubmitDialogOpen(false);
      setCurrentView('results');

      // 3. Save to Firestore if user is authenticated
      if (user && evaluatedResult) {
        try {
          await saveExamAttempt(user.uid, evaluatedResult, answers, user.email || '');
        } catch (dbErr) {
          console.warn('Could not save to Firestore immediately:', dbErr);
        }
      }

      try {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {
        // ignore
      }
    } catch (error) {
      console.warn('Evaluation submission error:', error);
      const evaluated = evaluateExam(studentName.trim() || 'Candidate', answers, selectedTrack);
      setResult(evaluated);
      setIsSubmitDialogOpen(false);
      setCurrentView('results');
      if (user) {
        saveExamAttempt(user.uid, evaluated, answers, user.email || '').catch(() => {});
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset / Retake exam handlers
  const handleRetakeExam = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    const freshTimers: Record<number, number> = {};
    for (let i = 1; i <= 60; i++) {
      freshTimers[i] = 150;
    }
    setQuestionTimers(freshTimers);
    setLockedQuestions({});
    setFlaggedQuestions({});
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setCurrentView('landing');
  };

  const handleConfirmReset = () => {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    const freshTimers: Record<number, number> = {};
    for (let i = 1; i <= 60; i++) {
      freshTimers[i] = 150;
    }
    setQuestionTimers(freshTimers);
    setLockedQuestions({});
    setFlaggedQuestions({});
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setIsResetDialogOpen(false);
    setCurrentView('landing');
  };

  // View a specific past attempt from dashboard
  const handleViewAttemptDetails = (pastResult: ExamResult) => {
    setResult(pastResult);
    setCurrentView('results');
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-main)] transition-colors duration-150 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Navbar */}
      <Navbar
        currentView={currentView}
        studentName={studentName}
        answeredCount={answeredCount}
        totalQuestions={questions.length}
        selectedTrack={selectedTrack}
        onSelectTrack={handleSelectTrack}
        onNavigateToReview={currentView === 'exam' ? handleOpenReview : undefined}
        onResetExam={
          ['exam', 'review'].includes(currentView)
            ? () => setIsResetDialogOpen(true)
            : undefined
        }
        onOpenAuthModal={handleOpenGeneralAuth}
        onNavigateToDashboard={() => setCurrentView('dashboard')}
        onNavigateToLanding={() => setCurrentView('landing')}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onOpenFeatures={() => setIsFeaturesModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1">
        {/* Unfinished session recovery banner if on landing */}
        {currentView === 'landing' && savedSession && (
          <div className="px-4 pt-6">
            <SessionRecoveryPrompt
              savedStudentName={savedSession.studentName}
              savedAnsweredCount={Object.keys(savedSession.answers || {}).length}
              totalQuestions={questions.length}
              onContinueSession={handleContinueSavedSession}
              onDiscardSession={handleDiscardSavedSession}
            />
          </div>
        )}

        {/* View Switcher */}
        {currentView === 'landing' && (
          <LandingView
            selectedTrack={selectedTrack}
            onSelectTrack={handleSelectTrack}
            onStartExam={handleStartExamFlow}
            onOpenAuthModal={handleOpenGeneralAuth}
            onNavigateToDashboard={() => setCurrentView('dashboard')}
            onOpenFeatures={() => setIsFeaturesModalOpen(true)}
          />
        )}

        {currentView === 'name-entry' && (
          <NameEntryView
            initialName={studentName}
            onContinue={handleNameContinue}
            onBack={() => setCurrentView('landing')}
          />
        )}

        {currentView === 'instructions' && (
          <InstructionsView
            studentName={studentName}
            onBeginExam={handleBeginExam}
            onChangeName={() => setCurrentView('name-entry')}
          />
        )}

        {currentView === 'exam' && (
          <ExamView
            studentName={studentName}
            questions={questions}
            answers={answers}
            currentIndex={currentIndex}
            questionTimers={questionTimers}
            lockedQuestions={lockedQuestions}
            flaggedQuestions={flaggedQuestions}
            onSelectOption={handleSelectOption}
            onNavigateQuestion={handleNavigateQuestion}
            onToggleFlag={handleToggleFlagQuestion}
            onOpenReview={handleOpenReview}
            onRequestSubmit={handleRequestSubmit}
            onTickQuestionTimer={handleTickQuestionTimer}
            onLockQuestion={handleLockQuestion}
          />
        )}

        {currentView === 'review' && (
          <ReviewPanel
            studentName={studentName}
            questions={questions}
            answers={answers}
            lockedQuestions={lockedQuestions}
            flaggedQuestions={flaggedQuestions}
            onJumpToQuestion={handleNavigateQuestion}
            onContinueReviewing={handleContinueReviewing}
            onRequestSubmit={handleRequestSubmit}
          />
        )}

        {currentView === 'results' && result && (
          <ResultsDashboard
            result={result}
            onRetakeExam={handleRetakeExam}
            onNavigateToDashboard={() => setCurrentView('dashboard')}
            onOpenAuthModal={handleOpenGeneralAuth}
          />
        )}

        {currentView === 'dashboard' && (
          <UserDashboard
            onStartExam={handleStartExamFlow}
            onViewAttemptDetails={handleViewAttemptDetails}
            onLogout={() => setCurrentView('landing')}
          />
        )}
      </div>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminModalOpen(true)} />

      {/* Instructor Admin Hub Modal */}
      <InstructorAdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        currentUserEmail={user?.email || ''}
      />

      {/* Submit Confirmation Dialog */}
      <SubmitDialog
        isOpen={isSubmitDialogOpen}
        studentName={studentName}
        totalQuestions={questions.length}
        answeredCount={answeredCount}
        isSubmitting={isSubmitting}
        onCancel={() => setIsSubmitDialogOpen(false)}
        onConfirmSubmit={handleConfirmSubmit}
      />

      {/* Reset / Quit Exam Dialog */}
      <ResetDialog
        isOpen={isResetDialogOpen}
        onCancel={() => setIsResetDialogOpen(false)}
        onConfirmReset={handleConfirmReset}
      />

      {/* Candidate Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        reasonTitle={authReason?.title}
        reasonMessage={authReason?.message}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingStartExam(false);
          setAuthReason(null);
        }}
        onSuccess={handleAuthSuccess}
      />

      {/* Features & Syllabus Showcase Modal */}
      <FeaturesModal
        isOpen={isFeaturesModalOpen}
        onClose={() => setIsFeaturesModalOpen(false)}
        selectedTrack={selectedTrack}
        onSelectTrack={handleSelectTrack}
        onStartExam={handleStartExamFlow}
      />

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
