import React from 'react';
import { AlertTriangle, Send, X, Loader2, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SubmitDialogProps {
  isOpen: boolean;
  studentName: string;
  totalQuestions: number;
  answeredCount: number;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirmSubmit: () => void;
}

export const SubmitDialog: React.FC<SubmitDialogProps> = ({
  isOpen,
  studentName,
  totalQuestions,
  answeredCount,
  isSubmitting,
  onCancel,
  onConfirmSubmit,
}) => {
  if (!isOpen) return null;

  const unansweredCount = totalQuestions - answeredCount;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-dialog-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-lg rounded-2xl border border-[#1E3026] bg-[#0D1410] p-6 sm:p-7 shadow-2xl shadow-black/80"
        >
          {/* Top Title & Close */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="submit-dialog-title"
                  className="text-lg sm:text-xl font-bold text-slate-100 uppercase tracking-tight"
                >
                  Submit Final Exam?
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Official Skills Assessment • Sami Gabol
                </p>
              </div>
            </div>

            <button
              onClick={onCancel}
              disabled={isSubmitting}
              aria-label="Close dialog"
              className="rounded-lg p-1.5 text-slate-400 hover:text-slate-200 hover:bg-[#16211B] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Core Message */}
          <p className="mt-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Are you sure you want to submit your exam? You will not be able to change your answers after submission.
          </p>

          {/* Summary Box */}
          <div className="mt-5 rounded-xl border border-[#1A2820] bg-[#070C09] p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>Candidate Name:</span>
              <span className="font-bold text-slate-100">{studentName}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Total Questions:</span>
              <span className="font-mono text-slate-200 font-semibold">{totalQuestions}</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Answered:</span>
              <span className="font-mono text-emerald-400 font-bold">{answeredCount}</span>
            </div>
            {unansweredCount > 0 && (
              <div className="flex items-center justify-between text-amber-400 pt-2 border-t border-[#17231B]">
                <span className="flex items-center gap-1.5">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Unanswered:
                </span>
                <span className="font-mono font-bold">{unansweredCount} Questions</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              id="cancel-submit-dialog-btn"
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="w-full sm:w-auto rounded-xl border border-[#203126] bg-[#111A15] px-5 py-3 text-xs sm:text-sm font-semibold text-slate-300 hover:bg-[#16231D] hover:text-white transition-all cursor-pointer"
            >
              CANCEL
            </button>

            <button
              id="confirm-submit-exam-btn"
              type="button"
              onClick={onConfirmSubmit}
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-xs sm:text-sm font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Evaluating Answers...</span>
                </>
              ) : (
                <>
                  <span>SUBMIT EXAM</span>
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
