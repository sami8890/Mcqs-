import React, { useState } from 'react';
import { Pause, Play, Lock, KeyRound, Eye, EyeOff, AlertCircle, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { validateAccessKey } from '../../utils/accessKey';

interface TimerPauseDialogProps {
  isOpen: boolean;
  isPaused: boolean;
  onClose: () => void;
  onTogglePause: (pause: boolean) => void;
}

export const TimerPauseDialog: React.FC<TimerPauseDialogProps> = ({
  isOpen,
  isPaused,
  onClose,
  onTogglePause,
}) => {
  const [secretCode, setSecretCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = secretCode.trim();

    if (!trimmed) {
      setErrorMessage('Timer rokne ke liye Secret Code darj karein.');
      return;
    }

    if (!validateAccessKey(trimmed)) {
      setErrorMessage('Ghalat Secret Code! Sirf Sir Sami Gabol ka authorized code chalega.');
      return;
    }

    // Successfully authorized
    setErrorMessage(null);
    setSecretCode('');
    onTogglePause(!isPaused);
    onClose();
  };

  const handleQuickResume = () => {
    onTogglePause(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Dialog Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-md rounded-2xl border border-[#22352A] bg-[#0C1410] p-5 sm:p-6 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-dialog-title"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#142018] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header Icon & Title */}
          <div className="flex items-center gap-3 pb-3 border-b border-[#18261E]">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isPaused
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            }`}>
              {isPaused ? <Play className="h-5 w-5 fill-emerald-400" /> : <Pause className="h-5 w-5" />}
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-3 w-3" />
                <span>Instructor Protected Control</span>
              </div>
              <h2 id="pause-dialog-title" className="text-base sm:text-lg font-bold text-slate-100">
                {isPaused ? 'Resume Question Timer' : 'Stop / Pause Timer to Read'}
              </h2>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-300 leading-relaxed">
            {isPaused
              ? 'Timer is waqt roka gaya hai taake question read kiya ja sake. Exam jari rakhne ke liye resume karein.'
              : 'Question ko aaram se parhne ke liye timer ko pause karne ke liye Instructor Secret Code darj karein.'}
          </p>

          {isPaused ? (
            /* Direct Resume action if already paused */
            <div className="mt-5 space-y-3">
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300 flex items-center gap-2.5">
                <Pause className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Timer currently <strong>PAUSED</strong>. Candidate question read kar raha hai.</span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#203126] bg-[#0E1511] text-xs font-semibold text-slate-300 hover:text-white hover:bg-[#15231B] transition-colors cursor-pointer"
                >
                  Keep Paused
                </button>
                <button
                  type="button"
                  onClick={handleQuickResume}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-[#06120B]" />
                  <span>Resume Timer ▶</span>
                </button>
              </div>
            </div>
          ) : (
            /* Password required to PAUSE */
            <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="pause-secret-code"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                >
                  Enter Secret Code <span className="text-emerald-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="pause-secret-code"
                    name="secretCode"
                    type={showCode ? 'text' : 'password'}
                    value={secretCode}
                    onChange={(e) => {
                      setSecretCode(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Enter Instructor Secret Code..."
                    autoFocus
                    required
                    className={`w-full rounded-xl border bg-[#080D0A] pl-10 pr-11 py-2.5 text-sm font-mono text-slate-100 placeholder-slate-600 transition-all focus:outline-none focus:ring-2 ${
                      errorMessage
                        ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-[#1E2E24] focus:border-emerald-500 focus:ring-emerald-500/20'
                    }`}
                  />
                  <KeyRound className="absolute left-3.5 top-3 h-4 w-4 text-emerald-500/70" />
                  <button
                    type="button"
                    onClick={() => setShowCode(!showCode)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    title={showCode ? 'Hide code' : 'Show code'}
                  >
                    {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {errorMessage && (
                  <div className="mt-2 flex items-start gap-2 rounded-lg bg-rose-500/10 border border-rose-500/30 p-2.5 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2 border-t border-[#18261E]">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#203126] bg-[#0E1511] text-xs font-semibold text-slate-300 hover:text-white hover:bg-[#15231B] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="confirm-pause-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-[#140D05] shadow-md shadow-amber-500/20 hover:bg-amber-400 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <Pause className="h-4 w-4" />
                  <span>Pause Timer (Stop)</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
