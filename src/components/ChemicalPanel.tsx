import React, { useState } from 'react';
import { INITIAL_CHEMICALS } from '../data/chemicals';
import { Chemical, LabItem } from '../types';
import {
  formatFormulaSubscripts,
  validateFormulaFormat,
  searchChemicalByFormula,
} from '../utils/formulaParser';
import { Search, Plus, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ChemicalPanelProps {
  customChemicals: Chemical[];
  selectedItem: LabItem | null;
  onAddChemicalToContainer: (
    containerId: string,
    chemical: Chemical,
    volumeMl: number
  ) => void;
  onAddCustomChemical: (chemical: Chemical) => void;
}

export const ChemicalPanel: React.FC<ChemicalPanelProps> = ({
  customChemicals,
  selectedItem,
  onAddChemicalToContainer,
  onAddCustomChemical,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addVolume, setAddVolume] = useState<number>(30);
  const [formulaInput, setFormulaInput] = useState('');
  const [formulaResult, setFormulaResult] = useState<{
    status: 'idle' | 'success' | 'error';
    message: string;
    chemical: Chemical | null;
  }>({ status: 'idle', message: '', chemical: null });

  const allChemicals = [...INITIAL_CHEMICALS, ...customChemicals];

  const filteredChemicals = allChemicals.filter((chem) => {
    const q = searchQuery.toLowerCase();
    return (
      chem.name.toLowerCase().includes(q) ||
      chem.formula.toLowerCase().includes(q) ||
      chem.formattedFormula.toLowerCase().includes(q)
    );
  });

  const handleValidateCustomFormula = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formulaInput.trim()) return;

    if (!validateFormulaFormat(formulaInput)) {
      setFormulaResult({
        status: 'error',
        message: 'Invalid formula syntax. Example valid formats: HCl, NaOH, CuSO4.',
        chemical: null,
      });
      return;
    }

    const searchRes = searchChemicalByFormula(formulaInput, customChemicals);

    if (searchRes.found && searchRes.chemical) {
      setFormulaResult({
        status: 'success',
        message: `Chemical found: ${searchRes.chemical.name} (${searchRes.chemical.formattedFormula})`,
        chemical: searchRes.chemical,
      });
    } else {
      setFormulaResult({
        status: 'error',
        message: 'Chemical database does not contain this substance.',
        chemical: null,
      });
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col h-full shadow-lg gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
          Chemical Inventory
        </h2>
        <span className="text-[10px] text-slate-500">
          {allChemicals.length} Substances
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name or formula (HCl, NaOH)..."
          className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none"
        />
      </div>

      {/* Custom Formula Input Section */}
      <div className="bg-slate-950/80 border border-slate-800/90 rounded-lg p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" /> Custom Formula Input
          </span>
          <span className="text-[10px] text-slate-500 font-mono">
            {formatFormulaSubscripts(formulaInput) || 'e.g. CuSO4'}
          </span>
        </div>

        <form onSubmit={handleValidateCustomFormula} className="flex gap-1.5">
          <input
            type="text"
            value={formulaInput}
            onChange={(e) => {
              setFormulaInput(e.target.value);
              setFormulaResult({ status: 'idle', message: '', chemical: null });
            }}
            placeholder="Type formula (e.g. HCl, NaOH)"
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-500/50 rounded px-2 py-1 text-xs font-mono text-cyan-300 placeholder-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded transition-colors"
          >
            Verify
          </button>
        </form>

        {/* Verification Result Message */}
        {formulaResult.status !== 'idle' && (
          <div
            className={`p-2 rounded text-[11px] flex items-start gap-1.5 font-sans border ${
              formulaResult.status === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {formulaResult.status === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p>{formulaResult.message}</p>
              {formulaResult.chemical && selectedItem && (
                <button
                  onClick={() =>
                    onAddChemicalToContainer(
                      selectedItem.id,
                      formulaResult.chemical!,
                      addVolume
                    )
                  }
                  className="mt-1.5 bg-emerald-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded hover:bg-emerald-400 transition-colors"
                >
                  Add {addVolume} mL to {selectedItem.name}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Volume Dosage Selector */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800">
        <span>Dose Volume:</span>
        <div className="flex items-center gap-1 font-mono">
          {[10, 25, 50, 100].map((vol) => (
            <button
              key={vol}
              onClick={() => setAddVolume(vol)}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                addVolume === vol
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {vol}mL
            </button>
          ))}
        </div>
      </div>

      {/* Chemical Cards List */}
      <div className="space-y-1.5 overflow-y-auto max-h-[320px] pr-1">
        {filteredChemicals.map((chem) => (
          <div
            key={chem.id}
            className="p-2 bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-lg flex items-center justify-between gap-2 transition-colors"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-8 rounded border border-white/20 shrink-0 shadow-sm"
                style={{ backgroundColor: chem.color }}
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-slate-200">{chem.name}</p>
                  <span className="font-mono text-[11px] text-cyan-400 font-semibold">
                    {chem.formattedFormula}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500">
                  pH: {chem.pH} • {chem.state}
                </p>
              </div>
            </div>

            <button
              disabled={!selectedItem}
              onClick={() => {
                if (selectedItem) {
                  onAddChemicalToContainer(selectedItem.id, chem, addVolume);
                }
              }}
              className={`p-1.5 rounded text-xs font-medium flex items-center gap-1 transition-colors ${
                selectedItem
                  ? 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40'
                  : 'bg-slate-800 text-slate-600 border border-slate-800 cursor-not-allowed'
              }`}
              title={
                selectedItem
                  ? `Add ${addVolume}mL to ${selectedItem.name}`
                  : 'Select a container on table first'
              }
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">Add</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
