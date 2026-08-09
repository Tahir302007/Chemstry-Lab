import React, { useState } from 'react';
import { useLaboratory } from './hooks/useLaboratory';
import { useExperimentHistory } from './hooks/useExperimentHistory';
import { Header } from './components/Header';
import { LaboratoryTable } from './components/LaboratoryTable';
import { EquipmentPanel } from './components/EquipmentPanel';
import { ChemicalPanel } from './components/ChemicalPanel';
import { ReactionBuilder } from './components/ReactionBuilder';
import { ReactionPanel } from './components/ReactionPanel';
import { Inspector } from './components/Inspector';
import { ExperimentHistoryModal } from './components/ExperimentHistoryModal';
import { GuidedExperimentsModal } from './components/GuidedExperimentsModal';
import { SafetySystem } from './components/SafetySystem';
import {
  Beaker,
  FlaskConical,
  TestTube,
  Sparkles,
  Info,
  Layers,
} from 'lucide-react';

export default function App() {
  const {
    labItems,
    selectedItemId,
    selectedItem,
    setSelectedItemId,
    customChemicals,
    safetyGoggles,
    setSafetyGoggles,
    pourState,
    addEquipmentToBench,
    updateItemPosition,
    addChemicalToContainer,
    triggerReaction,
    pourLiquid,
    toggleHeating,
    toggleStirring,
    emptyContainer,
    deleteEquipment,
    resetLaboratory,
    addCustomChemical,
  } = useLaboratory();

  const { history, removeRecord, clearHistory } = useExperimentHistory();

  const [activeSideTab, setActiveSideTab] = useState<
    'equipment' | 'chemicals' | 'builder' | 'inspector'
  >('equipment');

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isGuidedOpen, setIsGuidedOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation Bar */}
      <Header
        safetyGoggles={safetyGoggles}
        onToggleSafetyGoggles={() => setSafetyGoggles(!safetyGoggles)}
        onResetLaboratory={resetLaboratory}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenGuided={() => setIsGuidedOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 p-3 md:p-5 max-w-[1700px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column (Equipment & Chemical Panels) - 3 cols on desktop */}
        <div className="lg:col-span-3 flex flex-col gap-3 order-2 lg:order-1">
          {/* Mobile Tab Switcher */}
          <div className="flex lg:hidden bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400">
            <button
              onClick={() => setActiveSideTab('equipment')}
              className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 ${
                activeSideTab === 'equipment'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : ''
              }`}
            >
              <Beaker className="w-3.5 h-3.5" /> Equipment
            </button>
            <button
              onClick={() => setActiveSideTab('chemicals')}
              className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 ${
                activeSideTab === 'chemicals'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : ''
              }`}
            >
              <TestTube className="w-3.5 h-3.5" /> Chemicals
            </button>
            <button
              onClick={() => setActiveSideTab('builder')}
              className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 ${
                activeSideTab === 'builder'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : ''
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" /> Builder
            </button>
            <button
              onClick={() => setActiveSideTab('inspector')}
              className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1 ${
                activeSideTab === 'inspector'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : ''
              }`}
            >
              <Info className="w-3.5 h-3.5" /> Inspector
            </button>
          </div>

          {/* Desktop Panels */}
          <div className="hidden lg:flex flex-col gap-3">
            <EquipmentPanel onAddEquipment={addEquipmentToBench} />
            <ChemicalPanel
              customChemicals={customChemicals}
              selectedItem={selectedItem}
              onAddChemicalToContainer={addChemicalToContainer}
              onAddCustomChemical={addCustomChemical}
            />
          </div>

          {/* Mobile Active Tab Content */}
          <div className="block lg:hidden">
            {activeSideTab === 'equipment' && (
              <EquipmentPanel onAddEquipment={addEquipmentToBench} />
            )}
            {activeSideTab === 'chemicals' && (
              <ChemicalPanel
                customChemicals={customChemicals}
                selectedItem={selectedItem}
                onAddChemicalToContainer={addChemicalToContainer}
                onAddCustomChemical={addCustomChemical}
              />
            )}
            {activeSideTab === 'builder' && (
              <ReactionBuilder
                selectedItem={selectedItem}
                onTriggerReactionInContainer={triggerReaction}
                onAddChemicalToContainer={addChemicalToContainer}
              />
            )}
            {activeSideTab === 'inspector' && (
              <Inspector
                selectedItem={selectedItem}
                allLabItems={labItems}
                onPour={pourLiquid}
                onToggleHeating={toggleHeating}
                onToggleStirring={toggleStirring}
                onEmptyContainer={emptyContainer}
                onDeleteEquipment={deleteEquipment}
              />
            )}
          </div>
        </div>

        {/* Center Workbench (Laboratory Bench) - 6 cols on desktop */}
        <div className="lg:col-span-6 flex flex-col gap-3 order-1 lg:order-2">
          {/* Main Workbench */}
          <LaboratoryTable
            labItems={labItems}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onUpdatePosition={updateItemPosition}
            pourState={pourState}
            onPour={pourLiquid}
            onToggleHeating={toggleHeating}
            onToggleStirring={toggleStirring}
            onEmptyContainer={emptyContainer}
            onDeleteEquipment={deleteEquipment}
            safetyGoggles={safetyGoggles}
          />

          {/* Safety System Bar */}
          <SafetySystem
            safetyGoggles={safetyGoggles}
            onToggleSafetyGoggles={() => setSafetyGoggles(!safetyGoggles)}
            onResetLaboratory={resetLaboratory}
          />
        </div>

        {/* Right Column (Reaction Builder, Monitor & Inspector) - 3 cols on desktop */}
        <div className="lg:col-span-3 hidden lg:flex flex-col gap-3 order-3">
          <ReactionBuilder
            selectedItem={selectedItem}
            onTriggerReactionInContainer={triggerReaction}
            onAddChemicalToContainer={addChemicalToContainer}
          />

          <ReactionPanel selectedItem={selectedItem} />

          <Inspector
            selectedItem={selectedItem}
            allLabItems={labItems}
            onPour={pourLiquid}
            onToggleHeating={toggleHeating}
            onToggleStirring={toggleStirring}
            onEmptyContainer={emptyContainer}
            onDeleteEquipment={deleteEquipment}
          />
        </div>
      </main>

      {/* History Log Modal */}
      <ExperimentHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onRemoveRecord={removeRecord}
        onClearHistory={clearHistory}
      />

      {/* Guided Experiments Modal */}
      <GuidedExperimentsModal
        isOpen={isGuidedOpen}
        onClose={() => setIsGuidedOpen(false)}
        onResetLaboratory={resetLaboratory}
        onAddEquipmentToBench={addEquipmentToBench}
        onAddChemicalToContainer={addChemicalToContainer}
        labItemsCount={labItems.length}
      />
    </div>
  );
}
