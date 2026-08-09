export type ChemicalState = 'liquid' | 'aqueous' | 'solid' | 'gas';

export type HazardClass = 'corrosive' | 'toxic' | 'flammable' | 'irritant' | 'oxidizer' | 'safe';

export interface Chemical {
  id: string;
  name: string;
  formula: string; // Standard formula, e.g. "HCl" or "CuSO4"
  formattedFormula: string; // Formatted formula with subscripts, e.g. "CuSO₄"
  state: ChemicalState;
  color: string; // CSS hex or rgba string for visual rendering
  density: number; // g/mL, default ~1.0
  pH: number; // pH value (0 to 14)
  concentration: number; // Molar concentration (M), default 1.0
  description: string;
  hazardClass: HazardClass;
  isCustom?: boolean;
}

export type EquipmentType = 
  | 'beaker' 
  | 'testTube' 
  | 'erlenmeyer' 
  | 'roundBottom' 
  | 'measuringCylinder' 
  | 'pipette' 
  | 'bunsenBurner' 
  | 'thermometer' 
  | 'phMeter' 
  | 'digitalScale' 
  | 'stirringRod';

export interface ContainerChemicalItem {
  chemicalId: string;
  formula: string;
  formattedFormula: string;
  name: string;
  volumeMl: number; // Volume added in mL
  moles: number; // Calculated moles
  color: string;
  pH: number;
}

export type ReactionStage = 
  | 'IDLE' 
  | 'MIXING' 
  | 'REACTION_DETECTED' 
  | 'REACTION_PROGRESS' 
  | 'PRODUCT_FORMATION' 
  | 'REACTION_COMPLETED';

export type ReactionType = 
  | 'neutralization' 
  | 'precipitation' 
  | 'gas_evolution' 
  | 'decomposition' 
  | 'redox' 
  | 'indicator_color_change';

export interface ReactionEffects {
  temperatureDelta: number; // Temperature change in °C
  resultingColor: string; // Final liquid color
  precipitateColor?: string; // Color of precipitate solid if formed
  precipitateFormula?: string;
  gasEvolved?: string; // Name/Formula of gas produced
  pHResult: number;
  indicatorColor?: string;
  foam?: boolean;
  smoke?: boolean;
}

export interface ChemicalReaction {
  id: string;
  name: string;
  reactants: string[]; // Formulas e.g. ["HCl", "NaOH"]
  products: string[]; // Formulas e.g. ["NaCl", "H2O"]
  type: ReactionType;
  equation: string; // Standard balanced equation e.g. "HCl + NaOH → NaCl + H₂O"
  effects: ReactionEffects;
  requiredMinTemp?: number; // Minimum temperature needed to trigger reaction
}

export interface LabItem {
  id: string;
  type: EquipmentType;
  name: string;
  x: number; // Canvas / bench relative X coordinate
  y: number; // Canvas / bench relative Y coordinate
  capacityMl: number; // Capacity limit in mL
  contents: ContainerChemicalItem[];
  temperature: number; // Temperature in °C, default 25°C
  isHeating: boolean;
  isStirring: boolean;
  stirAngle: number;
  
  // Reaction simulation state
  reactionStage: ReactionStage;
  activeReaction: ChemicalReaction | null;
  reactionProgress: number; // 0 to 100
  precipitateAmount: number; // 0 to 100 visual sediment
  gasAmount: number; // 0 to 100 bubble density
  currentLiquidColor: string;
  
  // Equipment attachment links
  attachedToId?: string; // e.g. Bunsen burner placed under an Erlenmeyer flask
  isOnScale?: boolean;
}

export interface ExperimentRecord {
  id: string;
  timestamp: string;
  reactants: string[];
  products: string[];
  equation: string;
  reactionType: ReactionType;
  resultSummary: string;
  temperatureChange: number;
}

export interface GuidedExperiment {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  steps: string[];
  requiredEquipment: EquipmentType[];
  targetReactants: string[];
  expectedEquation: string;
}

export interface PourState {
  sourceId: string;
  targetId: string;
  volumeMl: number;
  active: boolean;
}
