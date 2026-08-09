import { useState, useCallback, useEffect, useRef } from 'react';
import {
  LabItem,
  EquipmentType,
  Chemical,
  PourState,
  ChemicalReaction,
} from '../types';
import { INITIAL_CHEMICALS } from '../data/chemicals';
import { detectReaction } from '../utils/reactionEngine';
import { blendLiquidColors, calculateMixturePH } from '../utils/chemistryUtils';
import { useExperimentHistory } from './useExperimentHistory';

export function useLaboratory() {
  const [labItems, setLabItems] = useState<LabItem[]>([
    {
      id: 'beaker_1',
      type: 'beaker',
      name: 'Glass Beaker (250 mL)',
      x: 220,
      y: 280,
      capacityMl: 250,
      contents: [],
      temperature: 25.0,
      isHeating: false,
      isStirring: false,
      stirAngle: 0,
      reactionStage: 'IDLE',
      activeReaction: null,
      reactionProgress: 0,
      precipitateAmount: 0,
      gasAmount: 0,
      currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
    },
    {
      id: 'flask_1',
      type: 'erlenmeyer',
      name: 'Erlenmeyer Flask (250 mL)',
      x: 520,
      y: 280,
      capacityMl: 250,
      contents: [],
      temperature: 25.0,
      isHeating: false,
      isStirring: false,
      stirAngle: 0,
      reactionStage: 'IDLE',
      activeReaction: null,
      reactionProgress: 0,
      precipitateAmount: 0,
      gasAmount: 0,
      currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
    },
  ]);

  const [selectedItemId, setSelectedItemId] = useState<string | null>('beaker_1');
  const [customChemicals, setCustomChemicals] = useState<Chemical[]>([]);
  const [safetyGoggles, setSafetyGoggles] = useState<boolean>(true);
  const [pourState, setPourState] = useState<PourState>({
    sourceId: '',
    targetId: '',
    volumeMl: 0,
    active: false,
  });

  const { addRecord } = useExperimentHistory();
  const animationFrameRef = useRef<number | null>(null);

  // Add Equipment to Lab Workbench
  const addEquipmentToBench = useCallback(
    (type: EquipmentType, customX?: number, customY?: number) => {
      const id = `${type}_${Date.now()}`;
      const name =
        type === 'beaker'
          ? 'Glass Beaker (250 mL)'
          : type === 'testTube'
          ? 'Test Tube (50 mL)'
          : type === 'erlenmeyer'
          ? 'Erlenmeyer Flask (250 mL)'
          : type === 'roundBottom'
          ? 'Round-Bottom Flask (500 mL)'
          : type === 'measuringCylinder'
          ? 'Graduated Cylinder (100 mL)'
          : type === 'pipette'
          ? 'Precision Pipette'
          : type === 'bunsenBurner'
          ? 'Bunsen Burner'
          : type === 'thermometer'
          ? 'Digital Thermometer'
          : type === 'phMeter'
          ? 'pH Meter Probe'
          : type === 'digitalScale'
          ? 'Analytical Scale'
          : 'Glass Stirring Rod';

      const capacity =
        type === 'testTube'
          ? 50
          : type === 'measuringCylinder'
          ? 100
          : type === 'roundBottom'
          ? 500
          : type === 'pipette'
          ? 10
          : 250;

      // Calculate staggered placement coordinates
      const itemCount = labItems.length;
      const x = customX ?? 150 + (itemCount % 4) * 180;
      const y = customY ?? 280 + Math.floor(itemCount / 4) * 60;

      const newItem: LabItem = {
        id,
        type,
        name,
        x,
        y,
        capacityMl: capacity,
        contents: [],
        temperature: 25.0,
        isHeating: false,
        isStirring: false,
        stirAngle: 0,
        reactionStage: 'IDLE',
        activeReaction: null,
        reactionProgress: 0,
        precipitateAmount: 0,
        gasAmount: 0,
        currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
      };

      setLabItems((prev) => [...prev, newItem]);
      setSelectedItemId(id);
    },
    [labItems.length]
  );

  // Move item on Workbench
  const updateItemPosition = useCallback((id: string, x: number, y: number) => {
    setLabItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, x, y } : item))
    );
  }, []);

  // Add Chemical to Container
  const addChemicalToContainer = useCallback(
    (containerId: string, chemical: Chemical, volumeMl: number = 30) => {
      setLabItems((prev) =>
        prev.map((item) => {
          if (item.id !== containerId) return item;

          const currentTotalVol = item.contents.reduce(
            (acc, c) => acc + c.volumeMl,
            0
          );
          const availableCapacity = item.capacityMl - currentTotalVol;

          if (availableCapacity <= 0) return item; // Container full

          const addedVol = Math.min(volumeMl, availableCapacity);
          const existingIdx = item.contents.findIndex(
            (c) => c.formula.toUpperCase() === chemical.formula.toUpperCase()
          );

          let newContents = [...item.contents];
          if (existingIdx >= 0) {
            newContents[existingIdx] = {
              ...newContents[existingIdx],
              volumeMl: newContents[existingIdx].volumeMl + addedVol,
            };
          } else {
            newContents.push({
              chemicalId: chemical.id,
              formula: chemical.formula,
              formattedFormula: chemical.formattedFormula,
              name: chemical.name,
              volumeMl: addedVol,
              moles: (addedVol / 1000) * chemical.concentration,
              color: chemical.color,
              pH: chemical.pH,
            });
          }

          const newLiquidColor = blendLiquidColors(newContents);
          const detectedRxn = detectReaction(newContents);

          return {
            ...item,
            contents: newContents,
            currentLiquidColor: newLiquidColor,
            activeReaction: detectedRxn,
            reactionStage: detectedRxn ? 'REACTION_DETECTED' : item.reactionStage,
          };
        })
      );
    },
    []
  );

  // Start Reaction Execution Machine
  const triggerReaction = useCallback(
    (containerId: string, customRxn?: ChemicalReaction | null) => {
      setLabItems((prev) =>
        prev.map((item) => {
          if (item.id !== containerId) return item;

          const reactionToRun = customRxn || item.activeReaction;
          if (!reactionToRun) return item;

          return {
            ...item,
            activeReaction: reactionToRun,
            reactionStage: 'MIXING',
            reactionProgress: 0,
            isStirring: true,
          };
        })
      );
    },
    []
  );

  // Pour liquid between containers
  const pourLiquid = useCallback(
    (sourceId: string, targetId: string, volumeMl: number = 30) => {
      const source = labItems.find((i) => i.id === sourceId);
      const target = labItems.find((i) => i.id === targetId);

      if (!source || !target || source.contents.length === 0) return;

      const sourceVol = source.contents.reduce((acc, c) => acc + c.volumeMl, 0);
      const transferVol = Math.min(volumeMl, sourceVol);
      if (transferVol <= 0) return;

      setPourState({ sourceId, targetId, volumeMl: transferVol, active: true });

      setTimeout(() => {
        setLabItems((prev) =>
          prev.map((item) => {
            if (item.id === sourceId) {
              const ratio = Math.max(0, (sourceVol - transferVol) / sourceVol);
              const updatedContents = item.contents.map((c) => ({
                ...c,
                volumeMl: c.volumeMl * ratio,
              }));
              return {
                ...item,
                contents: updatedContents.filter((c) => c.volumeMl > 0.5),
                currentLiquidColor: blendLiquidColors(updatedContents),
              };
            }

            if (item.id === targetId) {
              // Distribute transfer volume proportionally from source contents
              const newContents = [...item.contents];
              source.contents.forEach((sc) => {
                const addVol = (sc.volumeMl / sourceVol) * transferVol;
                const matchIdx = newContents.findIndex(
                  (tc) => tc.formula.toUpperCase() === sc.formula.toUpperCase()
                );
                if (matchIdx >= 0) {
                  newContents[matchIdx].volumeMl += addVol;
                } else {
                  newContents.push({ ...sc, volumeMl: addVol });
                }
              });

              const newLiquidColor = blendLiquidColors(newContents);
              const detectedRxn = detectReaction(newContents);

              return {
                ...item,
                contents: newContents,
                currentLiquidColor: newLiquidColor,
                activeReaction: detectedRxn,
                reactionStage: detectedRxn
                  ? 'REACTION_DETECTED'
                  : item.reactionStage,
              };
            }

            return item;
          })
        );

        setPourState({ sourceId: '', targetId: '', volumeMl: 0, active: false });
      }, 1200);
    },
    [labItems]
  );

  // Toggle heating on/off
  const toggleHeating = useCallback((itemId: string) => {
    setLabItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isHeating: !item.isHeating } : item
      )
    );
  }, []);

  // Stir container
  const toggleStirring = useCallback((itemId: string) => {
    setLabItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isStirring: !item.isStirring } : item
      )
    );
  }, []);

  // Empty container
  const emptyContainer = useCallback((itemId: string) => {
    setLabItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        return {
          ...item,
          contents: [],
          temperature: 25.0,
          reactionStage: 'IDLE',
          activeReaction: null,
          reactionProgress: 0,
          precipitateAmount: 0,
          gasAmount: 0,
          currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
        };
      })
    );
  }, []);

  // Delete equipment from workbench
  const deleteEquipment = useCallback((itemId: string) => {
    setLabItems((prev) => prev.filter((item) => item.id !== itemId));
    setSelectedItemId((prev) => (prev === itemId ? null : prev));
  }, []);

  // Reset complete laboratory
  const resetLaboratory = useCallback(() => {
    setLabItems([
      {
        id: 'beaker_1',
        type: 'beaker',
        name: 'Glass Beaker (250 mL)',
        x: 220,
        y: 280,
        capacityMl: 250,
        contents: [],
        temperature: 25.0,
        isHeating: false,
        isStirring: false,
        stirAngle: 0,
        reactionStage: 'IDLE',
        activeReaction: null,
        reactionProgress: 0,
        precipitateAmount: 0,
        gasAmount: 0,
        currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
      },
      {
        id: 'flask_1',
        type: 'erlenmeyer',
        name: 'Erlenmeyer Flask (250 mL)',
        x: 520,
        y: 280,
        capacityMl: 250,
        contents: [],
        temperature: 25.0,
        isHeating: false,
        isStirring: false,
        stirAngle: 0,
        reactionStage: 'IDLE',
        activeReaction: null,
        reactionProgress: 0,
        precipitateAmount: 0,
        gasAmount: 0,
        currentLiquidColor: 'rgba(210, 240, 255, 0.15)',
      },
    ]);
    setSelectedItemId('beaker_1');
  }, []);

  // Add custom user chemical to DB
  const addCustomChemical = useCallback((chemical: Chemical) => {
    setCustomChemicals((prev) => [...prev, chemical]);
  }, []);

  // Continuous physics animation loop (Heating + Reaction progress states)
  useEffect(() => {
    let lastTime = performance.now();

    const tick = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setLabItems((prevItems) =>
        prevItems.map((item) => {
          let updatedItem = { ...item };
          let changed = false;

          // 1. Heating simulation
          if (item.isHeating && item.temperature < 100) {
            updatedItem.temperature = Math.min(100, item.temperature + 12 * dt);
            changed = true;
          } else if (!item.isHeating && item.temperature > 25.0) {
            updatedItem.temperature = Math.max(25.0, item.temperature - 3 * dt);
            changed = true;
          }

          // 2. Reaction State Machine steps
          if (item.reactionStage !== 'IDLE' && item.activeReaction) {
            changed = true;
            const rxn = item.activeReaction;

            if (item.reactionStage === 'MIXING') {
              updatedItem.reactionProgress += 25 * dt;
              if (updatedItem.reactionProgress >= 100) {
                updatedItem.reactionStage = 'REACTION_PROGRESS';
                updatedItem.reactionProgress = 0;
              }
            } else if (item.reactionStage === 'REACTION_PROGRESS') {
              updatedItem.reactionProgress += 30 * dt;

              // Temperature shift during progress
              if (rxn.effects.temperatureDelta) {
                updatedItem.temperature = Math.min(
                  100,
                  updatedItem.temperature +
                    (rxn.effects.temperatureDelta / 3) * dt
                );
              }

              if (updatedItem.reactionProgress >= 100) {
                updatedItem.reactionStage = 'PRODUCT_FORMATION';
                updatedItem.reactionProgress = 0;
              }
            } else if (item.reactionStage === 'PRODUCT_FORMATION') {
              updatedItem.reactionProgress += 35 * dt;

              // Precipitate or gas evolution appearance
              if (rxn.effects.precipitateColor) {
                updatedItem.precipitateAmount = Math.min(
                  100,
                  updatedItem.precipitateAmount + 40 * dt
                );
              }
              if (rxn.effects.gasEvolved) {
                updatedItem.gasAmount = Math.min(100, updatedItem.gasAmount + 50 * dt);
              }

              // Apply color transition
              updatedItem.currentLiquidColor = rxn.effects.resultingColor;

              if (updatedItem.reactionProgress >= 100) {
                updatedItem.reactionStage = 'REACTION_COMPLETED';
                updatedItem.isStirring = false;

                // Record history
                addRecord({
                  reactants: rxn.reactants,
                  products: rxn.products,
                  equation: rxn.equation,
                  reactionType: rxn.type,
                  resultSummary: `${rxn.name} completed successfully. Resulting pH: ${rxn.effects.pHResult}.`,
                  temperatureChange: rxn.effects.temperatureDelta,
                });
              }
            }
          }

          return changed ? updatedItem : item;
        })
      );

      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [addRecord]);

  const selectedItem = labItems.find((i) => i.id === selectedItemId) || null;

  return {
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
  };
}
