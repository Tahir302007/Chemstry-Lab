import React from 'react';
import { Shield, ShieldCheck, Trash2, AlertTriangle, RefreshCw } from 'lucide-react';

interface SafetySystemProps {
  safetyGoggles: boolean;
  onToggleSafetyGoggles: () => void;
  onResetLaboratory: () => void;
}

export const SafetySystem: React.FC<SafetySystemProps> = ({
  safetyGoggles,
  onToggleSafetyGoggles,
  onResetLaboratory,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col md:flex-row items-center justify-between gap-3 shadow-lg">
      <div className="flex items-center gap-3">
        <div
          className={`p-2.5 rounded-xl border ${
            safetyGoggles
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}
        >
          {safetyGoggles ? (
            <ShieldCheck className="w-5 h-5" />
          ) : (
            <Shield className="w-5 h-5 animate-pulse" />
          )}
        </div>

        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs font-bold text-slate-200">
              Virtual Lab Safety Protocol
            </p>
            <span
              className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                safetyGoggles
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-amber-500/20 text-amber-300'
              }`}
            >
              {safetyGoggles ? 'PPO Compliant' : 'Warning'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            {safetyGoggles
              ? 'Virtual eye protection active. All chemical hazards contained.'
              : 'Virtual safety goggles off. Put goggles on before handling corrosive acids.'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        <button
          onClick={onToggleSafetyGoggles}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg text-slate-200 border border-slate-700 transition-colors"
        >
          {safetyGoggles ? 'Take Off Goggles' : 'Put On Goggles'}
        </button>

        <button
          onClick={onResetLaboratory}
          className="px-3 py-1.5 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
          <span>Emergency Reset</span>
        </button>
      </div>
    </div>
  );
};
