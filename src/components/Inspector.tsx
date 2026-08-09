import React from 'react';
import { LabItem } from '../types';
import { calculateMixturePH, getPHCategory } from '../utils/chemistryUtils';
import {
  Gauge,
  Thermometer,
  Flame,
  RefreshCw,
  Trash2,
  Droplet,
  Info,
} from 'lucide-react';

interface InspectorProps {
  selectedItem: LabItem | null;
  allLabItems: LabItem[];
  onPour: (sourceId: string, targetId: string) => void;
  onToggleHeating: (id: string) => void;
  onToggleStirring: (id: string) => void;
  onEmptyContainer: (id: string) => void;
  onDeleteEquipment: (id: string) => void;
}

export const Inspector: React.FC<InspectorProps> = ({
  selectedItem,
  allLabItems,
  onPour,
  onToggleHeating,
  onToggleStirring,
  onEmptyContainer,
  onDeleteEquipment,
}) => {
  if (!selectedItem) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-500 text-xs flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <Info className="w-5 h-5 text-slate-600" />
          <p>Click any apparatus or container on the workbench to inspect</p>
        </div>
      </div>
    );
  }

  const totalVol = selectedItem.contents.reduce((acc, c) => acc + c.volumeMl, 0);
  const ph = calculateMixturePH(selectedItem.contents);
  const phCategory = getPHCategory(ph);

  const fillPercent = Math.min(100, Math.round((totalVol / selectedItem.capacityMl) * 100));

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col h-full shadow-lg gap-3">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center gap-1.5">
          <Info className="w-4 h-4 text-cyan-400" /> Apparatus Inspector
        </h2>
        <span className="text-[10px] text-slate-500 font-mono">
          ID: {selectedItem.id}
        </span>
      </div>

      {/* Item Overview */}
      <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-slate-200">{selectedItem.name}</p>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
            {selectedItem.capacityMl} mL Max
          </span>
        </div>

        {/* Volume Fill Meter Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>Current Volume:</span>
            <span className="text-cyan-300 font-bold">
              {Math.round(totalVol)} / {selectedItem.capacityMl} mL ({fillPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-500 rounded-full transition-all duration-300"
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        {/* Key Indicators (Temp + pH) */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-slate-900 p-2 rounded border border-slate-800 flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500">Temperature</p>
              <p className="text-xs font-bold text-amber-300 font-mono">
                {Math.round(selectedItem.temperature)}°C
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-2 rounded border border-slate-800 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500">pH Level</p>
              <p className="text-xs font-bold text-emerald-300 font-mono">
                {ph.toFixed(1)}{' '}
                <span className="text-[9px] font-normal text-slate-400">
                  ({phCategory.label})
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contents Breakdown */}
      <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[160px] pr-1">
        <label className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
          <Droplet className="w-3.5 h-3.5 text-cyan-400" /> Container Contents:
        </label>

        {selectedItem.contents.length === 0 ? (
          <p className="text-xs text-slate-600 italic p-2 bg-slate-950/50 rounded border border-slate-800/50">
            Container is currently empty.
          </p>
        ) : (
          <div className="space-y-1">
            {selectedItem.contents.map((c, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-1.5 bg-slate-950 rounded border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-white/20"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="font-semibold text-slate-300">{c.name}</span>
                  <span className="font-mono text-[11px] text-cyan-400">
                    ({c.formattedFormula})
                  </span>
                </div>
                <span className="font-mono text-slate-400 text-[11px]">
                  {Math.round(c.volumeMl)} mL
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-slate-800">
        {/* Pour Action */}
        {allLabItems.length > 1 && totalVol > 0 && (
          <button
            onClick={() => {
              const otherTarget = allLabItems.find((i) => i.id !== selectedItem.id);
              if (otherTarget) onPour(selectedItem.id, otherTarget.id);
            }}
            className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
          >
            <Droplet className="w-3.5 h-3.5 text-cyan-400" /> Pour
          </button>
        )}

        {/* Heat Toggle */}
        <button
          onClick={() => onToggleHeating(selectedItem.id)}
          className={`py-1.5 px-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors border ${
            selectedItem.isHeating
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          {selectedItem.isHeating ? 'Heating ON' : 'Heat'}
        </button>

        {/* Stir Toggle */}
        <button
          onClick={() => onToggleStirring(selectedItem.id)}
          className={`py-1.5 px-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors border ${
            selectedItem.isStirring
              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
          }`}
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-cyan-400 ${
              selectedItem.isStirring ? 'animate-spin' : ''
            }`}
          />
          {selectedItem.isStirring ? 'Stirring...' : 'Stir'}
        </button>

        {/* Empty */}
        <button
          disabled={totalVol === 0}
          onClick={() => onEmptyContainer(selectedItem.id)}
          className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-amber-300 text-xs font-semibold rounded-lg transition-colors"
        >
          Empty
        </button>

        {/* Delete */}
        <button
          onClick={() => onDeleteEquipment(selectedItem.id)}
          className="col-span-2 py-1.5 px-2 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete Apparatus
        </button>
      </div>
    </div>
  );
};
