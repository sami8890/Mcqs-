import React from 'react';
import { RotateCcw, ArrowRight, AlertCircle, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface SessionRecoveryPromptProps {
  savedStudentName: string;
  savedAnsweredCount: number;
  totalQuestions: number;
  onContinueSession: () => void;
  onDiscardSession: () => void;
}

export const SessionRecoveryPrompt: React.FC<SessionRecoveryPromptProps> = ({
  savedStudentName,
  savedAnsweredCount,
  totalQuestions,
  onContinueSession,
  onDiscardSession,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto mb-8 max-w-2xl rounded-2xl border border-emerald-500/30 bg-[#0C1610] p-4 sm:p-5 shadow-xl shadow-emerald-950/20"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <RotateCcw className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <span>Unfinished exam session found</span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                Auto-saved
              </span>
            </h4>
            <p className="mt-1 text-xs text-slate-400">
              Candidate <strong className="text-slate-200">{savedStudentName}</strong> has {savedAnsweredCount} of {totalQuestions} questions answered.
            </p>
          </div>
        </div>

        <div className="flex w-full sm:w-auto items-center gap-2">
          <button
            id="discard-session-btn"
            type="button"
            onClick={onDiscardSession}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#203126] bg-[#0E1511] px-3 py-2 text-xs font-semibold text-slate-400 hover:text-rose-300 hover:border-rose-500/40 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Discard</span>
          </button>

          <button
            id="continue-saved-session-btn"
            type="button"
            onClick={onContinueSession}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-[#06120B] shadow-md shadow-emerald-500/20 hover:bg-emerald-400 active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>CONTINUE EXAM</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
