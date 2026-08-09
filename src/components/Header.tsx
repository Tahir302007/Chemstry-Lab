import React from 'react';
import {
  FlaskConical,
  Shield,
  ShieldCheck,
  History,
  BookOpen,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface HeaderProps {
  safetyGoggles: boolean;
  onToggleSafetyGoggles: () => void;
  onResetLaboratory: () => void;
  onOpenHistory: () => void;
  onOpenGuided: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  safetyGoggles,
  onToggleSafetyGoggles,
  onResetLaboratory,
  onOpenHistory,
  onOpenGuided,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <header className="bg-slate-950/90 border-b border-cyan-500/20 px-4 py-3 backdrop-blur-md sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 text-slate-100 shadow-lg">
      {/* App Identity */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <FlaskConical className="w-6 h-6 text-slate-950" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-white font-sans">
              ChemLab
            </h1>
            <span className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full">
              Virtual Lab v2.5
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Interactive Frontend Chemistry Simulation & Reaction Engine
          </p>
        </div>
      </div>

      {/* Header Controls */}
      <div className="flex items-center flex-wrap gap-2">
        {/* Safety Goggles Toggle */}
        <button
          onClick={onToggleSafetyGoggles}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            safetyGoggles
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-sm shadow-emerald-500/10'
              : 'bg-amber-500/15 border-amber-500/40 text-amber-300 animate-pulse'
          }`}
          title="Toggle Virtual Safety Goggles Mode"
        >
          {safetyGoggles ? (
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          ) : (
            <Shield className="w-4 h-4 text-amber-400" />
          )}
          <span>{safetyGoggles ? 'Safety Goggles On' : 'Goggles Off!'}</span>
        </button>

        {/* Guided Experiments Modal Toggle */}
        <button
          onClick={onOpenGuided}
          className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-cyan-300 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
        >
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span className="hidden md:inline">Guided Labs</span>
        </button>

        {/* Experiment History */}
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
        >
          <History className="w-4 h-4 text-slate-400" />
          <span className="hidden md:inline">History</span>
        </button>

        {/* Audio Sound Toggle */}
        <button
          onClick={onToggleSound}
          className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 rounded-lg text-xs transition-colors"
          title="Toggle Sound Effects"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-cyan-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Reset Laboratory Button */}
        <button
          onClick={onResetLaboratory}
          className="flex items-center gap-1.5 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
          title="Clear workbench and reset laboratory"
        >
          <RotateCcw className="w-4 h-4 text-rose-400" />
          <span>Reset Lab</span>
        </button>
      </div>
    </header>
  );
};
