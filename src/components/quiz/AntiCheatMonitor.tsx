import React, { useEffect, useState, useRef } from 'react';
import { AlertTriangle, ShieldAlert, EyeOff, XOctagon, Volume2, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AntiCheatMonitorProps {
  studentName: string;
  isActive: boolean;
  onViolationStrike?: (strikesCount: number, reason: string) => void;
}

export const AntiCheatMonitor: React.FC<AntiCheatMonitorProps> = ({
  studentName,
  isActive,
  onViolationStrike,
}) => {
  const [strikes, setStrikes] = useState<number>(0);
  const [showWarningModal, setShowWarningModal] = useState<boolean>(false);
  const [currentViolationReason, setCurrentViolationReason] = useState<string>('');
  const [lastViolationTime, setLastViolationTime] = useState<string>('');

  const lastBlurTimestampRef = useRef<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play an ominous warning beep on strike
  const playAlertSound = () => {
    try {
      if (!audioContextRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          audioContextRef.current = new AudioContextClass();
        }
      }
      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      if (audioContextRef.current) {
        const osc = audioContextRef.current.createOscillator();
        const gain = audioContextRef.current.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, audioContextRef.current.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, audioContextRef.current.currentTime + 0.35);
        gain.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(audioContextRef.current.destination);
        osc.start();
        osc.stop(audioContextRef.current.currentTime + 0.35);
      }
    } catch {
      // Audio not permitted
    }
  };

  const handleTriggerStrike = (reason: string) => {
    if (!isActive) return;

    const now = Date.now();
    // Debounce to prevent multiple strikes on rapid tab flickers within 2.5 seconds
    if (now - lastBlurTimestampRef.current < 2500) {
      return;
    }
    lastBlurTimestampRef.current = now;

    setStrikes((prev) => {
      const nextStrikes = prev + 1;
      setCurrentViolationReason(reason);
      setLastViolationTime(new Date().toLocaleTimeString());
      setShowWarningModal(true);
      playAlertSound();
      if (onViolationStrike) {
        onViolationStrike(nextStrikes, reason);
      }
      return nextStrikes;
    });
  };

  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        handleTriggerStrike('Tab switch detected (Candidate switched away from the exam portal window).');
      }
    };

    const handleWindowBlur = () => {
      // Trigger if window lost active focus
      handleTriggerStrike('Window unfocused (Candidate moved outside exam screen).');
    };

    // Listen for tab switch and blur events
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isActive]);

  return (
    <>
      {/* Discreet Live Anti-Cheat Indicator in header/view */}
      <div className="flex items-center gap-2 rounded-xl border border-[#1F2E25] bg-[#0A120E] px-3 py-1.5 text-[11px] font-medium text-slate-400">
        <Shield className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
        <span className="hidden sm:inline">Anti-Cheat Active</span>
        {strikes > 0 && (
          <span className="flex items-center gap-1 font-mono font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/30">
            <AlertTriangle className="h-3 w-3" /> {strikes} {strikes === 1 ? 'Strike' : 'Strikes'}
          </span>
        )}
      </div>

      {/* Urgent Anti-Cheat Modal Popup on Tab Switch */}
      <AnimatePresence>
        {showWarningModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-md rounded-3xl border border-rose-500/60 bg-[#140A0D] p-6 sm:p-7 shadow-2xl shadow-rose-950/50 text-slate-100 relative"
            >
              {/* Header Icon */}
              <div className="flex items-center justify-between pb-4 border-b border-rose-500/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/20 border border-rose-500/50 text-rose-400">
                  <ShieldAlert className="h-7 w-7 animate-bounce" />
                </div>

                <div className="rounded-full bg-rose-500/20 border border-rose-500/50 px-3 py-1 text-xs font-mono font-bold text-rose-300">
                  STRIKE {strikes} / 3
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-xl font-extrabold text-rose-200 tracking-tight flex items-center gap-2">
                  <XOctagon className="h-5 w-5 text-rose-400" />
                  Anti-Cheat Warning!
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  <strong>{studentName}</strong>, aapne exam portal ka tab/window switch kiya hai.
                </p>

                {/* Roman Urdu Strict Warning Card */}
                <div className="mt-3 rounded-2xl bg-rose-950/40 border border-rose-500/40 p-3.5 text-xs text-rose-200 space-y-1.5">
                  <p className="font-semibold text-rose-100">
                    ⚠️ <strong>Strict Rule:</strong> Exam ke dauran doosra tab kholna ya screen chorna mana hai.
                  </p>
                  <p className="text-[11px] text-rose-300/80">
                    Yeh strike aapke official audit log me record ho gayi hai ({lastViolationTime}).
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowWarningModal(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 py-3 px-4 text-sm font-bold text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <span>MAIN SAMJH GAYA / RETURN TO EXAM</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
