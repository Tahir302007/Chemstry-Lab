import React, { useState } from 'react';
import { GUIDED_EXPERIMENTS } from '../data/guidedExperiments';
import { GuidedExperiment, EquipmentType, Chemical } from '../types';
import { INITIAL_CHEMICALS } from '../data/chemicals';
import { X, BookOpen, Play, CheckCircle2, ChevronRight } from 'lucide-react';

interface GuidedExperimentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetLaboratory: () => void;
  onAddEquipmentToBench: (type: EquipmentType, x?: number, y?: number) => void;
  onAddChemicalToContainer: (
    containerId: string,
    chem: Chemical,
    vol: number
  ) => void;
  labItemsCount: number;
}

export const GuidedExperimentsModal: React.FC<GuidedExperimentsModalProps> = ({
  isOpen,
  onClose,
  onResetLaboratory,
  onAddEquipmentToBench,
  onAddChemicalToContainer,
}) => {
  const [selectedExp, setSelectedExp] = useState<GuidedExperiment>(
    GUIDED_EXPERIMENTS[0]
  );

  if (!isOpen) return null;

  const handleSetupExperimentOnBench = () => {
    onResetLaboratory();

    setTimeout(() => {
      // Add primary container
      const primaryEquipment = selectedExp.requiredEquipment[0] || 'beaker';
      onAddEquipmentToBench(primaryEquipment, 220, 260);

      // Add secondary equipment if required
      if (selectedExp.requiredEquipment.length > 1) {
        selectedExp.requiredEquipment.slice(1).forEach((eq, idx) => {
          onAddEquipmentToBench(eq, 460 + idx * 160, 260);
        });
      }

      onClose();
    }, 150);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Guided Laboratory Experiments
              </h2>
              <p className="text-xs text-slate-400">
                Interactive step-by-step chemical reaction tutorials
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 flex-1 overflow-hidden">
          {/* Experiments List */}
          <div className="p-3 border-r border-slate-800 overflow-y-auto space-y-1.5 bg-slate-950/50">
            {GUIDED_EXPERIMENTS.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setSelectedExp(exp)}
                className={`w-full text-left p-2.5 rounded-xl border transition-all text-xs font-semibold ${
                  selectedExp.id === exp.id
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-sm'
                    : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-cyan-400 font-mono">
                    {exp.category}
                  </span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                      exp.difficulty === 'Beginner'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : exp.difficulty === 'Intermediate'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {exp.difficulty}
                  </span>
                </div>
                <p className="mt-1 font-bold line-clamp-1">{exp.title}</p>
              </button>
            ))}
          </div>

          {/* Experiment Details */}
          <div className="md:col-span-2 p-5 overflow-y-auto space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div>
                <span className="text-xs text-cyan-400 font-mono uppercase tracking-wider font-bold">
                  {selectedExp.category}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {selectedExp.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {selectedExp.description}
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                  Target Equation
                </span>
                <p className="text-sm font-bold text-cyan-300 font-mono mt-0.5">
                  {selectedExp.expectedEquation}
                </p>
              </div>

              {/* Step by Step Instructions */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200">
                  Step-by-Step Procedure:
                </label>
                <div className="space-y-1.5">
                  {selectedExp.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/60 p-2 rounded-lg border border-slate-800"
                    >
                      <span className="w-4 h-4 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Launch Guided Experiment Button */}
            <button
              onClick={handleSetupExperimentOnBench}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Setup {selectedExp.title} on Workbench</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
