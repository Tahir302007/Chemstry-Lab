import React from 'react';
import { LabItem } from '../types';
import { Sparkles, CheckCircle2, Flame, AlertTriangle } from 'lucide-react';

interface ReactionPanelProps {
  selectedItem: LabItem | null;
}

export const ReactionPanel: React.FC<ReactionPanelProps> = ({
  selectedItem,
}) => {
  if (!selectedItem) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-500 text-xs flex items-center justify-center h-full">
        Select a container on table to view live reaction status
      </div>
    );
  }

  const { reactionStage, activeReaction, reactionProgress } = selectedItem;

  const stageLabels: Record<string, { title: string; color: string }> = {
    IDLE: { title: 'IDLE / No Reaction Active', color: 'text-slate-500' },
    MIXING: { title: 'STAGE 1: Liquid Agitation & Mixing', color: 'text-cyan-400' },
    REACTION_DETECTED: {
      title: 'STAGE 2: Reaction Detected in Solution',
      color: 'text-sky-400',
    },
    REACTION_PROGRESS: {
      title: 'STAGE 3: Active Molecular Reaction',
      color: 'text-amber-400',
    },
    PRODUCT_FORMATION: {
      title: 'STAGE 4: Product & Phase Formation',
      color: 'text-purple-400',
    },
    REACTION_COMPLETED: {
      title: 'REACTION COMPLETED',
      color: 'text-emerald-400',
    },
  };

  const currentStageInfo =
    stageLabels[reactionStage] || stageLabels.IDLE;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col h-full shadow-lg gap-2.5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-cyan-400" /> Reaction Monitor
        </h2>
        <span className="text-[10px] font-mono text-slate-500">
          {selectedItem.name}
        </span>
      </div>

      {/* Stage Title */}
      <div className="flex items-center justify-between text-xs font-bold">
        <span className={currentStageInfo.color}>{currentStageInfo.title}</span>
        {reactionStage === 'REACTION_COMPLETED' && (
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        )}
      </div>

      {/* Progress Bar */}
      {reactionStage !== 'IDLE' && (
        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 rounded-full transition-all duration-300"
            style={{ width: `${Math.round(reactionProgress)}%` }}
          />
        </div>
      )}

      {/* Equation and Details */}
      {activeReaction ? (
        <div className="bg-slate-950/80 p-2.5 rounded-lg border border-slate-800/90 space-y-1.5 font-sans">
          <p className="text-xs font-bold text-cyan-300 font-mono">
            {activeReaction.equation}
          </p>

          <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-400">
            <div>
              <span className="text-slate-500">Type:</span>{' '}
              <span className="capitalize text-slate-200 font-medium">
                {activeReaction.type}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Thermal Output:</span>{' '}
              <span className="text-amber-400 font-semibold font-mono">
                +{activeReaction.effects.temperatureDelta}°C
              </span>
            </div>
            <div>
              <span className="text-slate-500">Precipitate:</span>{' '}
              <span className="text-slate-200 font-mono">
                {activeReaction.effects.precipitateFormula || 'None'}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Gas Evolved:</span>{' '}
              <span className="text-slate-200 font-mono">
                {activeReaction.effects.gasEvolved || 'None'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/60 text-[11px] text-slate-500">
          No chemical reaction trigger present in container contents.
        </div>
      )}
    </div>
  );
};
