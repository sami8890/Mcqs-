import React from 'react';
import { RotateCcw, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResetDialogProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirmReset: () => void;
}

export const ResetDialog: React.FC<ResetDialogProps> = ({
  isOpen,
  onCancel,
  onConfirmReset,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-dialog-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-md rounded-2xl border border-rose-500/30 bg-[#0E1210] p-6 shadow-2xl"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 id="reset-dialog-title" className="text-lg font-bold text-slate-100 uppercase">
                Restart Exam?
              </h3>
            </div>
            <button
              onClick={onCancel}
              className="rounded-lg p-1.5 text-slate-400 hover:text-slate-200 hover:bg-[#16211B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Starting over will clear all your currently selected answers and return you to the home screen.
          </p>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              id="cancel-reset-exam-btn"
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-[#203126] bg-[#111A15] px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-[#16231D]"
            >
              Keep Exam
            </button>

            <button
              id="confirm-reset-exam-btn"
              type="button"
              onClick={onConfirmReset}
              className="rounded-xl bg-rose-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-rose-500/20 hover:bg-rose-600"
            >
              Yes, Restart
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
