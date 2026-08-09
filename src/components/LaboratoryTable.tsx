import React, { useRef } from 'react';
import { LabItem, PourState } from '../types';
import { BeakerSVG } from './glassware/BeakerSVG';
import { TestTubeSVG } from './glassware/TestTubeSVG';
import { ErlenmeyerSVG } from './glassware/ErlenmeyerSVG';
import { RoundBottomSVG } from './glassware/RoundBottomSVG';
import { CylinderSVG } from './glassware/CylinderSVG';
import { PipetteSVG } from './glassware/PipetteSVG';
import { BurnerSVG } from './glassware/BurnerSVG';
import { PHMeterSVG } from './glassware/PHMeterSVG';
import { ThermometerSVG } from './glassware/ThermometerSVG';
import { DigitalScaleSVG } from './glassware/DigitalScaleSVG';
import { PouringStreamSVG } from './glassware/PouringStreamSVG';
import { Trash2, Flame, RefreshCw, Pipette as PipetteIcon } from 'lucide-react';

interface LaboratoryTableProps {
  labItems: LabItem[];
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  pourState: PourState;
  onPour: (sourceId: string, targetId: string) => void;
  onToggleHeating: (id: string) => void;
  onToggleStirring: (id: string) => void;
  onEmptyContainer: (id: string) => void;
  onDeleteEquipment: (id: string) => void;
  safetyGoggles: boolean;
}

export const LaboratoryTable: React.FC<LaboratoryTableProps> = ({
  labItems,
  selectedItemId,
  onSelectItem,
  onUpdatePosition,
  pourState,
  onPour,
  onToggleHeating,
  onToggleStirring,
  onEmptyContainer,
  onDeleteEquipment,
  safetyGoggles,
}) => {
  const benchRef = useRef<HTMLDivElement>(null);
  const draggingIdRef = useRef<string | null>(null);
  const dragOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handlePointerDown = (
    e: React.PointerEvent,
    id: string,
    currentX: number,
    currentY: number
  ) => {
    e.stopPropagation();
    onSelectItem(id);
    draggingIdRef.current = id;
    dragOffsetRef.current = {
      x: e.clientX - currentX,
      y: e.clientY - currentY,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingIdRef.current || !benchRef.current) return;
    const benchRect = benchRef.current.getBoundingClientRect();
    const newX = Math.max(
      20,
      Math.min(benchRect.width - 160, e.clientX - dragOffsetRef.current.x)
    );
    const newY = Math.max(
      20,
      Math.min(benchRect.height - 180, e.clientY - dragOffsetRef.current.y)
    );
    onUpdatePosition(draggingIdRef.current, newX, newY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (draggingIdRef.current) {
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore capture release error if unheld
      }
      draggingIdRef.current = null;
    }
  };

  const renderEquipmentGraphic = (item: LabItem) => {
    const isSelected = item.id === selectedItemId;

    switch (item.type) {
      case 'beaker':
        return <BeakerSVG item={item} isSelected={isSelected} />;
      case 'testTube':
        return <TestTubeSVG item={item} isSelected={isSelected} />;
      case 'erlenmeyer':
        return <ErlenmeyerSVG item={item} isSelected={isSelected} />;
      case 'roundBottom':
        return <RoundBottomSVG item={item} isSelected={isSelected} />;
      case 'measuringCylinder':
        return <CylinderSVG item={item} isSelected={isSelected} />;
      case 'pipette':
        return <PipetteSVG item={item} isSelected={isSelected} />;
      case 'bunsenBurner':
        return (
          <BurnerSVG
            item={item}
            isSelected={isSelected}
            onToggleFlame={() => onToggleHeating(item.id)}
          />
        );
      case 'phMeter':
        return <PHMeterSVG item={item} isSelected={isSelected} />;
      case 'thermometer':
        return <ThermometerSVG item={item} isSelected={isSelected} />;
      case 'digitalScale':
        return <DigitalScaleSVG item={item} isSelected={isSelected} />;
      default:
        return <BeakerSVG item={item} isSelected={isSelected} />;
    }
  };

  const sourceItem = labItems.find((i) => i.id === pourState.sourceId);
  const targetItem = labItems.find((i) => i.id === pourState.targetId);

  return (
    <div
      ref={benchRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative w-full h-[520px] lg:h-[620px] bg-slate-950 rounded-2xl border border-cyan-500/20 overflow-hidden shadow-2xl select-none"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 20%, rgba(14, 165, 233, 0.08) 0%, transparent 60%),
          linear-gradient(to right, rgba(30, 41, 59, 0.3) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(30, 41, 59, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 32px 32px, 32px 32px',
      }}
    >
      {/* Workbench Wooden & Slate Surface Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent border-t border-slate-800/80 pointer-events-none" />

      {/* Safety Goggles Tint Overlay */}
      {safetyGoggles && (
        <div className="absolute inset-0 border-[6px] border-emerald-500/10 pointer-events-none rounded-2xl shadow-[inset_0_0_30px_rgba(16,185,129,0.05)]" />
      )}

      {/* Empty State Help Text */}
      {labItems.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-2">
          <p className="text-sm font-medium">Laboratory Workbench Empty</p>
          <p className="text-xs text-slate-600">
            Select equipment from the left panel to place on table
          </p>
        </div>
      )}

      {/* Liquid Pouring Stream Animation Overlay */}
      {pourState.active && sourceItem && targetItem && (
        <PouringStreamSVG
          sourcePos={{ x: sourceItem.x, y: sourceItem.y }}
          targetPos={{ x: targetItem.x, y: targetItem.y }}
          liquidColor={sourceItem.currentLiquidColor}
        />
      )}

      {/* Render Equipment Items on Bench */}
      {labItems.map((item) => {
        const isSelected = item.id === selectedItemId;

        return (
          <div
            key={item.id}
            onPointerDown={(e) => handlePointerDown(e, item.id, item.x, item.y)}
            style={{
              transform: `translate3d(${item.x}px, ${item.y}px, 0)`,
            }}
            className={`absolute top-0 left-0 touch-none group ${
              isSelected ? 'z-20' : 'z-10'
            }`}
          >
            {/* Equipment Graphic */}
            <div className="relative">{renderEquipmentGraphic(item)}</div>

            {/* Quick Floating Action Toolbar for Selected Item */}
            {isSelected && (
              <div
                className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-slate-900/95 border border-cyan-500/40 p-1 rounded-lg shadow-xl backdrop-blur-md z-30"
                onPointerDown={(e) => e.stopPropagation()}
              >
                {/* Heat Toggle */}
                {['beaker', 'erlenmeyer', 'roundBottom', 'testTube'].includes(
                  item.type
                ) && (
                  <button
                    onClick={() => onToggleHeating(item.id)}
                    className={`p-1.5 rounded hover:bg-slate-800 text-xs ${
                      item.isHeating ? 'text-amber-400 bg-amber-500/20' : 'text-slate-400'
                    }`}
                    title="Toggle Bunsen Heating"
                  >
                    <Flame className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Stir Toggle */}
                <button
                  onClick={() => onToggleStirring(item.id)}
                  className={`p-1.5 rounded hover:bg-slate-800 text-xs ${
                    item.isStirring ? 'text-cyan-400 bg-cyan-500/20' : 'text-slate-400'
                  }`}
                  title="Stir Contents"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${item.isStirring ? 'animate-spin' : ''}`} />
                </button>

                {/* Pour into another container */}
                {labItems.length > 1 && item.contents.length > 0 && (
                  <button
                    onClick={() => {
                      const target = labItems.find((i) => i.id !== item.id);
                      if (target) onPour(item.id, target.id);
                    }}
                    className="p-1.5 rounded hover:bg-slate-800 text-slate-300 text-xs"
                    title="Pour into secondary container"
                  >
                    <PipetteIcon className="w-3.5 h-3.5 text-cyan-400" />
                  </button>
                )}

                {/* Empty Container */}
                {item.contents.length > 0 && (
                  <button
                    onClick={() => onEmptyContainer(item.id)}
                    className="p-1.5 rounded hover:bg-slate-800 text-amber-400 text-xs"
                    title="Empty Container"
                  >
                    Empty
                  </button>
                )}

                {/* Delete Equipment */}
                <button
                  onClick={() => onDeleteEquipment(item.id)}
                  className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400 text-xs"
                  title="Remove Equipment"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
