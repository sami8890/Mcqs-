import React, { useEffect, useState, useRef } from 'react';
import { Clock, AlertTriangle, Lock, Volume2, VolumeX, Pause, Play, ShieldAlert, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VisualTimerProps {
  remainingSeconds: number;
  isLocked: boolean;
  isPaused?: boolean;
  totalSeconds?: number;
  onLock?: () => void;
  onOpenPauseDialog?: () => void;
}

export const VisualTimer: React.FC<VisualTimerProps> = ({
  remainingSeconds,
  isLocked,
  isPaused = false,
  totalSeconds = 150,
  onOpenPauseDialog,
}) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play subtle warning sound on critical seconds if sound is enabled
  useEffect(() => {
    if (!soundEnabled || isLocked || isPaused) return;

    if (remainingSeconds <= 5 && remainingSeconds > 0) {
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
          osc.type = remainingSeconds <= 3 ? 'sawtooth' : 'sine';
          osc.frequency.setValueAtTime(remainingSeconds <= 3 ? 880 : 440, audioContextRef.current.currentTime);
          gain.gain.setValueAtTime(0.05, audioContextRef.current.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(audioContextRef.current.destination);
          osc.start();
          osc.stop(audioContextRef.current.currentTime + 0.15);
        }
      } catch (e) {
        // AudioContext not allowed or supported
      }
    }
  }, [remainingSeconds, soundEnabled, isLocked, isPaused]);

  const percentage = Math.max(0, Math.min(100, (remainingSeconds / totalSeconds) * 100));
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine Urgency Colors
  let strokeColor = '#10B981'; // Emerald
  let glowColor = 'rgba(16, 185, 129, 0.3)';
  let badgeBg = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
  let statusText = 'Normal';

  if (isLocked) {
    strokeColor = '#F43F5E'; // Rose
    glowColor = 'rgba(244, 63, 94, 0.4)';
    badgeBg = 'bg-rose-500/10 border-rose-500/30 text-rose-400';
    statusText = 'LOCKED';
  } else if (isPaused) {
    strokeColor = '#F59E0B'; // Amber
    glowColor = 'rgba(245, 158, 11, 0.4)';
    badgeBg = 'bg-amber-500/15 border-amber-500/50 text-amber-300';
    statusText = 'PAUSED';
  } else if (remainingSeconds <= 10) {
    strokeColor = '#F43F5E'; // Rose
    glowColor = 'rgba(244, 63, 94, 0.5)';
    badgeBg = 'bg-rose-500/15 border-rose-500/60 text-rose-400 animate-pulse';
    statusText = 'CRITICAL';
  } else if (remainingSeconds <= 30) {
    strokeColor = '#F59E0B'; // Amber
    glowColor = 'rgba(245, 158, 11, 0.4)';
    badgeBg = 'bg-amber-500/10 border-amber-500/40 text-amber-400';
    statusText = 'WARNING';
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-2">
      {/* Main Visual Timer Card */}
      <div
        className={`relative flex items-center justify-between gap-4 rounded-2xl border p-3 sm:p-4 transition-all duration-300 ${
          isLocked
            ? 'border-rose-500/40 bg-[#140D10]/90 shadow-lg shadow-rose-950/20'
            : isPaused
            ? 'border-amber-500/50 bg-[#161208]/95 shadow-lg shadow-amber-950/30 ring-1 ring-amber-500/30'
            : remainingSeconds <= 10
            ? 'border-rose-500/60 bg-[#160A0E]/95 shadow-xl shadow-rose-950/40 ring-2 ring-rose-500/30'
            : remainingSeconds <= 30
            ? 'border-amber-500/40 bg-[#14110A]/90 shadow-md shadow-amber-950/20'
            : 'border-[#1E2E24] bg-[#0A110D]/90'
        }`}
      >
        {/* Left Side: Circular Radial Gauge */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 64 64">
              {/* Background Circle */}
              <circle
                cx="32"
                cy="32"
                r={radius}
                className="stroke-[#16221A]"
                strokeWidth="4.5"
                fill="transparent"
              />
              {/* Animated Progress Circle */}
              <circle
                cx="32"
                cy="32"
                r={radius}
                stroke={strokeColor}
                strokeWidth="4.5"
                strokeDasharray={circumference}
                strokeDashoffset={isLocked ? circumference : strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                style={{
                  transition: isPaused ? 'none' : 'stroke-dashoffset 1s linear, stroke 0.4s ease',
                  filter: `drop-shadow(0 0 6px ${glowColor})`,
                }}
              />
            </svg>

            {/* Inner Digits / Icon */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              {isLocked ? (
                <Lock className="h-5 w-5 text-rose-400" />
              ) : isPaused ? (
                <Pause className="h-5 w-5 text-amber-400" />
              ) : (
                <>
                  <span
                    className={`font-mono text-sm font-extrabold tracking-tight ${
                      remainingSeconds <= 10
                        ? 'text-rose-400 animate-pulse'
                        : remainingSeconds <= 30
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {remainingSeconds}s
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Time & State Information */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Question Clock
              </span>
              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded border uppercase tracking-wider ${badgeBg}`}>
                {statusText}
              </span>
            </div>

            <div className="mt-0.5 flex items-baseline gap-1.5">
              <span
                className={`font-mono text-xl sm:text-2xl font-black tracking-tight ${
                  isLocked
                    ? 'text-rose-400'
                    : isPaused
                    ? 'text-amber-300'
                    : remainingSeconds <= 10
                    ? 'text-rose-400'
                    : remainingSeconds <= 30
                    ? 'text-amber-400'
                    : 'text-slate-100'
                }`}
              >
                {formatTime(remainingSeconds)}
              </span>
              <span className="text-[10px] font-medium text-slate-500">/ 02:30 (150s)</span>
            </div>
          </div>
        </div>

        {/* Right Side: Sound Toggle & Stop/Pause Action */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
          {/* Stop / Pause Timer to Read Button (Secret Code Protected) */}
          {onOpenPauseDialog && !isLocked && (
            <button
              type="button"
              id="pause-timer-btn"
              onClick={onOpenPauseDialog}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer shadow-sm ${
                isPaused
                  ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 ring-1 ring-emerald-500/40'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/60'
              }`}
              title={isPaused ? 'Resume question timer' : 'Stop timer to read question (Requires Secret Code)'}
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400" />
                  <span>Resume Timer ▶</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-amber-400" />
                  <span>Stop / Pause (Code)</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
              soundEnabled
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-[#203126] bg-[#0E1511] text-slate-400 hover:text-slate-200'
            }`}
            title={soundEnabled ? 'Timer beeps enabled' : 'Click to enable warning sound'}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound ON' : 'Sound OFF'}</span>
          </button>
        </div>
      </div>

      {/* Paused Active Notice Banner */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-between gap-2.5 rounded-xl border border-amber-500/40 bg-amber-950/40 p-2.5 text-xs text-amber-200"
          >
            <div className="flex items-center gap-2 font-medium">
              <Pause className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                <strong>Reading Mode Active:</strong> Timer ruka hua hai. Question tasalli se read karein aur jab tayyar hon toh <strong>Resume</strong> karein.
              </span>
            </div>

            {onOpenPauseDialog && (
              <button
                type="button"
                onClick={onOpenPauseDialog}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-500 text-[#06120B] font-bold text-xs hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                Resume ▶
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Timer Warning Banner (Activates when < 15 seconds) */}
      <AnimatePresence>
        {!isLocked && !isPaused && remainingSeconds <= 15 && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -6 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={`flex items-center justify-between gap-2.5 rounded-xl border p-2.5 text-xs ${
              remainingSeconds <= 5
                ? 'border-rose-500/60 bg-rose-950/40 text-rose-200 shadow-md shadow-rose-950/50 ring-1 ring-rose-500/40 animate-pulse'
                : 'border-amber-500/40 bg-amber-950/30 text-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className={`h-4 w-4 shrink-0 ${remainingSeconds <= 5 ? 'text-rose-400' : 'text-amber-400'}`} />
              <span>
                {remainingSeconds <= 5 ? (
                  <strong className="text-rose-300 font-bold">
                    🔴 Critical! Sirf {remainingSeconds} second baqi hain — Foran answer chunein!
                  </strong>
                ) : (
                  <span>
                    ⚠️ <strong>Warning:</strong> Sirf {remainingSeconds} seconds baqi hain. 00:00 par question lock ho jayega.
                  </span>
                )}
              </span>
            </div>

            <div className="shrink-0 font-mono font-bold text-xs bg-black/40 px-2 py-0.5 rounded border border-white/10">
              {remainingSeconds}s
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
