import React from 'react';
import { ExperimentRecord } from '../types';
import { X, Trash2, History, CheckCircle2 } from 'lucide-react';

interface ExperimentHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: ExperimentRecord[];
  onRemoveRecord: (id: string) => void;
  onClearHistory: () => void;
}

export const ExperimentHistoryModal: React.FC<ExperimentHistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onRemoveRecord,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Experiment Log & History
              </h2>
              <p className="text-xs text-slate-400">
                Local persistent storage of performed chemistry simulations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-xs text-rose-400 hover:text-rose-300 font-medium px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <p className="text-sm">No experiments recorded yet.</p>
              <p className="text-xs text-slate-600">
                Mix chemicals or run custom reactions to populate your logbook!
              </p>
            </div>
          ) : (
            history.map((record) => (
              <div
                key={record.id}
                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan-400 font-bold">
                    {record.timestamp}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {record.reactionType}
                    </span>
                    <button
                      onClick={() => onRemoveRecord(record.id)}
                      className="text-slate-600 hover:text-rose-400 p-1 transition-colors"
                      title="Delete log entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="font-mono text-sm font-bold text-slate-100 bg-slate-900/80 p-2 rounded border border-slate-800">
                  {record.equation}
                </div>

                <div className="flex items-start gap-1.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p>{record.resultSummary}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
