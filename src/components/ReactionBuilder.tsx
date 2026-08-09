import React, { useState, useEffect } from 'react';
import { INITIAL_CHEMICALS } from '../data/chemicals';
import { Chemical, ChemicalReaction, LabItem } from '../types';
import { detectReactionFromFormulas } from '../utils/reactionEngine';
import { FlaskConical, Plus, Trash2, Play, Sparkles, AlertCircle } from 'lucide-react';

interface ReactionBuilderProps {
  selectedItem: LabItem | null;
  onTriggerReactionInContainer: (
    containerId: string,
    rxn: ChemicalReaction
  ) => void;
  onAddChemicalToContainer: (
    containerId: string,
    chem: Chemical,
    vol: number
  ) => void;
}

export const ReactionBuilder: React.FC<ReactionBuilderProps> = ({
  selectedItem,
  onTriggerReactionInContainer,
  onAddChemicalToContainer,
}) => {
  const [selectedReactants, setSelectedReactants] = useState<
    { chemical: Chemical; volumeMl: number }[]
  >([
    { chemical: INITIAL_CHEMICALS[1], volumeMl: 50 }, // HCl
    { chemical: INITIAL_CHEMICALS[2], volumeMl: 50 }, // NaOH
  ]);

  const [detectedRxn, setDetectedRxn] = useState<ChemicalReaction | null>(null);

  // Check detected reaction whenever selected reactants change
  useEffect(() => {
    const formulas = selectedReactants.map((r) => r.chemical.formula);
    const match = detectReactionFromFormulas(formulas);
    setDetectedRxn(match);
  }, [selectedReactants]);

  const handleAddReactantSlot = () => {
    if (selectedReactants.length >= 4) return;
    setSelectedReactants((prev) => [
      ...prev,
      { chemical: INITIAL_CHEMICALS[0], volumeMl: 30 },
    ]);
  };

  const handleRemoveReactantSlot = (index: number) => {
    if (selectedReactants.length <= 1) return;
    setSelectedReactants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSelectChemicalForSlot = (index: number, chemId: string) => {
    const matchedChem = INITIAL_CHEMICALS.find((c) => c.id === chemId);
    if (!matchedChem) return;

    setSelectedReactants((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], chemical: matchedChem };
      return next;
    });
  };

  const handleVolumeChange = (index: number, vol: number) => {
    setSelectedReactants((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], volumeMl: vol };
      return next;
    });
  };

  const handlePerformReaction = () => {
    if (!selectedItem) return;

    // First load reactants into the target container
    selectedReactants.forEach((item) => {
      onAddChemicalToContainer(selectedItem.id, item.chemical, item.volumeMl);
    });

    // Then trigger detected reaction animation
    if (detectedRxn) {
      setTimeout(() => {
        onTriggerReactionInContainer(selectedItem.id, detectedRxn);
      }, 300);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col h-full shadow-lg gap-3">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-1.5">
          <FlaskConical className="w-4 h-4 text-cyan-400" /> Reaction Builder
        </h2>
        <span className="text-[10px] text-slate-500 font-mono">
          Interactive Synthesis
        </span>
      </div>

      {/* Reactants Slots */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-slate-300">
          Selected Reactants:
        </label>

        {selectedReactants.map((slot, idx) => (
          <div
            key={idx}
            className="flex items-center gap-1.5 bg-slate-950 p-2 rounded-lg border border-slate-800"
          >
            {/* Chemical Dropdown */}
            <select
              value={slot.chemical.id}
              onChange={(e) => handleSelectChemicalForSlot(idx, e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
            >
              {INITIAL_CHEMICALS.map((chem) => (
                <option key={chem.id} value={chem.id}>
                  {chem.name} ({chem.formattedFormula})
                </option>
              ))}
            </select>

            {/* Volume */}
            <input
              type="number"
              min={10}
              max={150}
              value={slot.volumeMl}
              onChange={(e) => handleVolumeChange(idx, Number(e.target.value))}
              className="w-16 bg-slate-900 border border-slate-800 rounded px-1.5 py-1 text-xs font-mono text-cyan-300 text-center focus:outline-none"
            />
            <span className="text-[10px] text-slate-500 font-mono">mL</span>

            {/* Delete slot */}
            {selectedReactants.length > 1 && (
              <button
                onClick={() => handleRemoveReactantSlot(idx)}
                className="p-1 hover:bg-rose-500/20 text-slate-500 hover:text-rose-400 rounded transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}

        {selectedReactants.length < 4 && (
          <button
            onClick={handleAddReactantSlot}
            className="w-full py-1.5 border border-dashed border-slate-700 hover:border-cyan-500/50 rounded-lg text-slate-400 hover:text-cyan-300 text-xs font-medium flex items-center justify-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Reactant
          </button>
        )}
      </div>

      {/* Detection Banner */}
      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/90 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
          <span>Reaction Detection Status:</span>
          {detectedRxn ? (
            <span className="text-emerald-400 font-mono flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Reaction Detected
            </span>
          ) : (
            <span className="text-amber-400 font-mono flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> No Known Reaction
            </span>
          )}
        </div>

        {detectedRxn ? (
          <div className="space-y-1 font-sans">
            <p className="text-xs font-bold text-cyan-300 font-mono">
              {detectedRxn.equation}
            </p>
            <p className="text-[11px] text-slate-300">
              <strong className="text-slate-400">Type:</strong>{' '}
              <span className="capitalize">{detectedRxn.type}</span>
            </p>
            <p className="text-[10px] text-slate-400">
              <strong className="text-slate-500">Expected Effects:</strong>{' '}
              {detectedRxn.effects.temperatureDelta > 0 &&
                `Temp +${detectedRxn.effects.temperatureDelta}°C, `}
              {detectedRxn.effects.precipitateColor && 'Precipitate formation, '}
              {detectedRxn.effects.gasEvolved && 'Gas effervescence, '}
              Mixing color change.
            </p>
          </div>
        ) : (
          <p className="text-[11px] text-slate-500">
            Reaction not available in current simulation database. (The substances will blend physically).
          </p>
        )}
      </div>

      {/* Perform Reaction Button */}
      <button
        disabled={!selectedItem}
        onClick={handlePerformReaction}
        className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
          selectedItem
            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-cyan-500/20'
            : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-800'
        }`}
      >
        <Play className="w-4 h-4 fill-slate-950" />
        <span>
          {selectedItem
            ? `Perform Reaction in ${selectedItem.name}`
            : 'Select a Container on Table First'}
        </span>
      </button>
    </div>
  );
};
