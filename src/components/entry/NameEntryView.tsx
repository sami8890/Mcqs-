import React, { useState, useEffect } from 'react';
import { User, ArrowRight, AlertCircle, ArrowLeft, Shield, KeyRound, Eye, EyeOff, Lock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { validateAccessKey } from '../../utils/accessKey';
import { useAuth } from '../../context/AuthContext';

interface NameEntryViewProps {
  initialName?: string;
  onContinue: (name: string, accessKey: string) => void;
  onBack: () => void;
}

export const NameEntryView: React.FC<NameEntryViewProps> = ({
  initialName = '',
  onContinue,
  onBack,
}) => {
  const { user, userProfile } = useAuth();
  const [name, setName] = useState(
    initialName || userProfile?.name || user?.displayName || ''
  );
  const [accessKey, setAccessKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (!name && (userProfile?.name || user?.displayName)) {
      setName(userProfile?.name || user?.displayName || '');
    }
  }, [userProfile?.name, user?.displayName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    // 1. Validate Student Name
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError('Please enter your full name.');
      hasError = true;
    } else if (trimmedName.length < 2) {
      setNameError('Name must be at least 2 characters long.');
      hasError = true;
    } else if (trimmedName.length > 80) {
      setNameError('Name cannot exceed 80 characters.');
      hasError = true;
    } else {
      setNameError(null);
    }

    // 2. Validate Access Key / Passcode (STRICTLY samigabolbaloch123sami)
    const trimmedKey = accessKey.trim();
    if (!trimmedKey) {
      setKeyError('Quiz start karne ke liye Instructor Access Key enter karein.');
      hasError = true;
    } else if (!validateAccessKey(trimmedKey)) {
      setKeyError('Ghalat Access Key! Sirf Sir Sami Gabol ki di hui authorized key se open hoga.');
      hasError = true;
    } else {
      setKeyError(null);
    }

    if (hasError) return;

    // Optional server verification step
    setIsVerifying(true);
    try {
      const res = await fetch('/api/verify-access-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessKey: trimmedKey }),
      });

      if (!res.ok) {
        const data = await res.json();
        setKeyError(data.error || 'Ghalat Access Key! Sahi key sirf Sir Sami Gabol se hasil karein.');
        setIsVerifying(false);
        return;
      }
    } catch {
      // Fallback to client validateAccessKey
      if (!validateAccessKey(trimmedKey)) {
        setKeyError('Ghalat Access Key! Sahi key sirf Sir Sami Gabol se hasil karein.');
        setIsVerifying(false);
        return;
      }
    }

    setIsVerifying(false);
    onContinue(trimmedName, trimmedKey);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 py-12">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <button
          id="back-to-landing-btn"
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Overview
        </button>

        <div className="rounded-2xl border border-[#1E2D24] bg-[#0D1410] p-6 sm:p-8 shadow-xl shadow-black/40 relative">
          {/* Header Icon */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Lock className="h-6 w-6" />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#23352B] bg-[#0A100D] px-2.5 py-1 text-[11px] font-medium text-slate-400">
              <Shield className="h-3.5 w-3.5 text-emerald-400" />
              <span>Restricted Access</span>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 uppercase tracking-tight">
            Candidate Verification
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
            Quiz start karne ke liye apna naam aur Sir Sami Gabol ka authorized passcode enter karein.
          </p>

          {user && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>
                Authenticated as: <strong>{user.email}</strong>
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {/* Student Full Name */}
            <div>
              <label
                htmlFor="student-name-input"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2"
              >
                Student Full Name <span className="text-emerald-400">*</span>
              </label>

              <div className="relative">
                <input
                  id="student-name-input"
                  name="studentName"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (nameError && e.target.value.trim().length >= 2) setNameError(null);
                  }}
                  placeholder="e.g. Muhammad Ali / Sarah Khan"
                  autoFocus
                  required
                  className={`w-full rounded-xl border bg-[#080D0A] pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-600 transition-all focus:outline-none focus:ring-2 ${
                    nameError
                      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30'
                      : 'border-[#22352B] focus:border-emerald-500 focus:ring-emerald-500/20'
                  }`}
                />
                <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              </div>

              {nameError && (
                <div role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{nameError}</span>
                </div>
              )}
            </div>

            {/* Secret Exam Access Key */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="exam-access-key-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Instructor Access Key <span className="text-emerald-400">*</span>
                </label>
                <span className="text-[10px] text-slate-500">Only by Sir Sami Gabol</span>
              </div>

              <div className="relative">
                <input
                  id="exam-access-key-input"
                  name="accessKey"
                  type={showKey ? 'text' : 'password'}
                  value={accessKey}
                  onChange={(e) => {
                    setAccessKey(e.target.value);
                    if (keyError) setKeyError(null);
                  }}
                  placeholder="Enter Secret Key..."
                  required
                  className={`w-full rounded-xl border bg-[#080D0A] pl-10 pr-11 py-3 text-sm font-mono text-slate-100 placeholder-slate-600 transition-all focus:outline-none focus:ring-2 ${
                    keyError
                      ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/30'
                      : 'border-[#22352B] focus:border-emerald-500 focus:ring-emerald-500/20'
                  }`}
                />
                <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-emerald-500/70" />

                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-3 p-1 text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                  title={showKey ? 'Hide Access Key' : 'Show Access Key'}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {keyError && (
                <div role="alert" className="mt-2 rounded-xl bg-rose-500/10 border border-rose-500/30 p-2.5 flex items-start gap-2 text-xs text-rose-300">
                  <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-rose-200 font-semibold">{keyError}</strong>
                    <span className="text-[11px] text-rose-400/90">Sir Sami Gabol se password lagwayein.</span>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3">
              <button
                id="submit-name-continue-btn"
                type="submit"
                disabled={isVerifying}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 px-4 text-sm font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/30 cursor-pointer disabled:opacity-70"
              >
                {isVerifying ? (
                  <span>Verifying Passcode...</span>
                ) : (
                  <>
                    <span>UNLOCK & START QUIZ</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Access Key Help Banner */}
          <div className="mt-6 pt-5 border-t border-[#16211B] flex items-center justify-between text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              <span>Protected Examination Portal</span>
            </div>
            <span className="font-mono text-emerald-500/80">Sami Gabol Assessment</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

