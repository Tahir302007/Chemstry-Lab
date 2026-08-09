import React, { useState } from 'react';
import { EQUIPMENT_LIST } from '../data/equipment';
import { EquipmentType } from '../types';
import {
  Beaker,
  TestTube,
  FlaskConical,
  FlaskRound,
  BarChart2,
  Pipette,
  Flame,
  Thermometer,
  Gauge,
  Scale,
  Sparkles,
  Plus,
} from 'lucide-react';

interface EquipmentPanelProps {
  onAddEquipment: (type: EquipmentType) => void;
}

export const EquipmentPanel: React.FC<EquipmentPanelProps> = ({
  onAddEquipment,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Beaker':
        return <Beaker className="w-5 h-5 text-cyan-400" />;
      case 'TestTube':
        return <TestTube className="w-5 h-5 text-sky-400" />;
      case 'FlaskConical':
        return <FlaskConical className="w-5 h-5 text-teal-400" />;
      case 'FlaskRound':
        return <FlaskRound className="w-5 h-5 text-blue-400" />;
      case 'BarChart2':
        return <BarChart2 className="w-5 h-5 text-indigo-400" />;
      case 'Pipette':
        return <Pipette className="w-5 h-5 text-emerald-400" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-amber-400" />;
      case 'Thermometer':
        return <Thermometer className="w-5 h-5 text-rose-400" />;
      case 'Gauge':
        return <Gauge className="w-5 h-5 text-emerald-400" />;
      case 'Scale':
        return <Scale className="w-5 h-5 text-purple-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  const filteredEquipment =
    categoryFilter === 'all'
      ? EQUIPMENT_LIST
      : EQUIPMENT_LIST.filter((item) => item.category === categoryFilter);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-slate-100 flex flex-col h-full shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
          Equipment Rack
        </h2>
        <span className="text-[10px] text-slate-500">
          {EQUIPMENT_LIST.length} Apparatus
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 mb-2 scrollbar-none text-[11px]">
        {['all', 'container', 'transfer', 'heating', 'measurement'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-2 py-1 rounded-md capitalize font-medium whitespace-nowrap transition-colors ${
              categoryFilter === cat
                ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-300'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-2 gap-2 overflow-y-auto max-h-[380px] pr-1">
        {filteredEquipment.map((eq) => (
          <button
            key={eq.type}
            onClick={() => onAddEquipment(eq.type)}
            className="group relative flex flex-col items-center justify-between p-2.5 bg-slate-950/70 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/50 rounded-lg text-left transition-all text-slate-200"
          >
            <div className="flex items-center justify-between w-full">
              <div className="p-1.5 rounded-md bg-slate-900 border border-slate-800 group-hover:border-cyan-500/30">
                {getIcon(eq.iconName)}
              </div>
              <Plus className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            </div>

            <div className="w-full mt-2">
              <p className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 line-clamp-1">
                {eq.name}
              </p>
              {eq.defaultCapacityMl > 0 && (
                <p className="text-[10px] text-slate-500 font-mono">
                  Cap: {eq.defaultCapacityMl} mL
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
