import React, { useState } from 'react';
import { User, ArrowRight, AlertCircle, ArrowLeft, Shield, KeyRound, Eye, EyeOff, Lock, CheckCircle2, HelpCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { validateAccessKey, PRIMARY_ACCESS_KEY } from '../../utils/accessKey';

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
  const [name, setName] = useState(initialName);
  const [accessKey, setAccessKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);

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

    // 2. Validate Access Key / Passcode
    const trimmedKey = accessKey.trim();
    if (!trimmedKey) {
      setKeyError('Quiz start karne ke liye Access Key lazmi hai.');
      hasError = true;
    } else if (!validateAccessKey(trimmedKey)) {
      setKeyError('Ghalat Access Key! Quiz start karne ke liye sahi Access Key enter karein.');
      hasError = true;
    } else {
      setKeyError(null);
    }

    if (hasError) return;

    // Optional server verification verification step
    setIsVerifying(true);
    try {
      const res = await fetch('/api/verify-access-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessKey: trimmedKey }),
      });

      if (!res.ok) {
        const data = await res.json();
        setKeyError(data.error || 'Ghalat Access Key! Sir Sami Gabol se valid key hasil karein.');
        setIsVerifying(false);
        return;
      }
    } catch {
      // Fallback to client validateAccessKey
      if (!validateAccessKey(trimmedKey)) {
        setKeyError('Ghalat Access Key! Sahi Access Key enter karein.');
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

            <button
              type="button"
              onClick={() => setShowHintModal(!showHintModal)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#23352B] bg-[#0A100D] px-2.5 py-1 text-[11px] font-medium text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Access Key Info</span>
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 uppercase tracking-tight">
            Candidate Verification & Access Gate
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
            Quiz start karne ke liye apna naam aur authorized <strong>Exam Access Key</strong> enter karein.
          </p>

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
                  Exam Access Key / Passcode <span className="text-emerald-400">*</span>
                </label>
                <span className="text-[10px] text-slate-500">Provided by Instructor</span>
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
                  placeholder="Enter Secret Access Key..."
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
                    <span className="text-[11px] text-rose-400/90">Sahi Access Key Sir Sami Gabol se hasil karein.</span>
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

        {/* Modal / Dialog showing the default instructor key for convenience */}
        <AnimatePresence>
          {showHintModal && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-4 rounded-2xl border border-emerald-500/30 bg-[#0E1A13] p-4 text-xs text-slate-300 shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 font-bold text-emerald-300">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span>Exam Passcode Key Instructions:</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHintModal(false)}
                  className="text-slate-400 hover:text-white text-xs font-mono"
                >
                  ✕ Close
                </button>
              </div>
              <p className="mt-1.5 text-slate-300">
                Har student ko quiz start karne se pehle official Access Key enter karna zaroori hai.
              </p>
              <div className="mt-2.5 flex items-center gap-2 bg-[#080D0A] p-2 rounded-xl border border-emerald-500/20">
                <span className="text-slate-400 font-mono text-[11px]">Primary Access Key:</span>
                <code className="px-2 py-0.5 rounded bg-emerald-500/20 font-mono font-bold text-emerald-300 text-xs border border-emerald-500/30 select-all">
                  {PRIMARY_ACCESS_KEY}
                </code>
                <button
                  type="button"
                  onClick={() => {
                    setAccessKey(PRIMARY_ACCESS_KEY);
                    setShowHintModal(false);
                  }}
                  className="ml-auto text-[10px] font-bold text-emerald-400 hover:underline cursor-pointer"
                >
                  Auto-Fill Key
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
