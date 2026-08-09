import { ChemicalReaction } from '../types';

export const REACTION_DATABASE: ChemicalReaction[] = [
  {
    id: 'rxn_hcl_naoh',
    name: 'Acid-Base Neutralization',
    reactants: ['HCl', 'NaOH'],
    products: ['NaCl', 'H2O'],
    type: 'neutralization',
    equation: 'HCl + NaOH → NaCl + H₂O',
    effects: {
      temperatureDelta: 8.5, // Exothermic +8.5°C
      resultingColor: 'rgba(230, 245, 255, 0.3)', // Clear liquid
      pHResult: 7.0,
      foam: false,
      smoke: false,
    },
  },
  {
    id: 'rxn_cuso4_naoh',
    name: 'Copper(II) Hydroxide Precipitation',
    reactants: ['CuSO4', 'NaOH'],
    products: ['Cu(OH)2', 'Na2SO4'],
    type: 'precipitation',
    equation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',
    effects: {
      temperatureDelta: 2.0,
      resultingColor: 'rgba(173, 216, 230, 0.45)', // Pale blue supernatant
      precipitateColor: 'rgba(0, 191, 255, 0.9)', // Vibrant blue copper hydroxide precipitate
      precipitateFormula: 'Cu(OH)₂',
      pHResult: 8.5,
    },
  },
  {
    id: 'rxn_agno3_nacl',
    name: 'Silver Chloride White Precipitation',
    reactants: ['AgNO3', 'NaCl'],
    products: ['AgCl', 'NaNO3'],
    type: 'precipitation',
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    effects: {
      temperatureDelta: 1.0,
      resultingColor: 'rgba(240, 248, 255, 0.3)',
      precipitateColor: 'rgba(255, 255, 255, 0.95)', // Milky white precipitate
      precipitateFormula: 'AgCl',
      pHResult: 6.8,
    },
  },
  {
    id: 'rxn_fecl3_naoh',
    name: 'Iron(III) Hydroxide Gelatinous Precipitation',
    reactants: ['FeCl3', 'NaOH'],
    products: ['Fe(OH)3', 'NaCl'],
    type: 'precipitation',
    equation: 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl',
    effects: {
      temperatureDelta: 3.5,
      resultingColor: 'rgba(240, 230, 210, 0.4)',
      precipitateColor: 'rgba(160, 82, 45, 0.95)', // Rust brown reddish precipitate
      precipitateFormula: 'Fe(OH)₃',
      pHResult: 8.0,
    },
  },
  {
    id: 'rxn_caco3_hcl',
    name: 'Calcium Carbonate Acid Effervescence',
    reactants: ['CaCO3', 'HCl'],
    products: ['CaCl2', 'H2O', 'CO2'],
    type: 'gas_evolution',
    equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
    effects: {
      temperatureDelta: 4.0,
      resultingColor: 'rgba(230, 245, 250, 0.35)', // Dissolves chalk to clear
      gasEvolved: 'CO₂ Gas',
      pHResult: 5.5,
      foam: true,
      smoke: true,
    },
  },
  {
    id: 'rxn_h2o2_decomp',
    name: 'Hydrogen Peroxide Catalytic Decomposition',
    reactants: ['H2O2', 'FeCl3'],
    products: ['H2O', 'O2', 'FeCl3'],
    type: 'decomposition',
    equation: '2H₂O₂ (FeCl₃ catalyst) → 2H₂O + O₂↑',
    effects: {
      temperatureDelta: 15.0, // Highly exothermic
      resultingColor: 'rgba(218, 112, 21, 0.3)',
      gasEvolved: 'O₂ Oxygen Gas',
      pHResult: 6.0,
      foam: true,
      smoke: true,
    },
  },
  {
    id: 'rxn_indicator_pink',
    name: 'Phenolphthalein Base Indicator Color Change',
    reactants: ['NaOH', 'C20H14O4'],
    products: ['C20H12O4(2-)'],
    type: 'indicator_color_change',
    equation: 'C₂₀H₁₄O₄ + 2OH⁻ → Pink Indicator Complex',
    effects: {
      temperatureDelta: 0.0,
      resultingColor: 'rgba(255, 20, 147, 0.85)', // Vibrant deep magenta pink
      pHResult: 12.0,
    },
  },
  {
    id: 'rxn_ch3cooh_naoh',
    name: 'Acetic Acid + Sodium Hydroxide Neutralization',
    reactants: ['CH3COOH', 'NaOH'],
    products: ['CH3COONa', 'H2O'],
    type: 'neutralization',
    equation: 'CH₃COOH + NaOH → CH₃COONa + H₂O',
    effects: {
      temperatureDelta: 5.0,
      resultingColor: 'rgba(240, 250, 255, 0.3)',
      pHResult: 8.2,
    },
  },
  {
    id: 'rxn_bacl2_cuso4',
    name: 'Barium Sulfate Heavy Precipitation',
    reactants: ['BaCl2', 'CuSO4'],
    products: ['BaSO4', 'CuCl2'],
    type: 'precipitation',
    equation: 'BaCl₂ + CuSO₄ → BaSO₄↓ + CuCl₂',
    effects: {
      temperatureDelta: 1.5,
      resultingColor: 'rgba(135, 206, 235, 0.4)', // Pale blue supernatant
      precipitateColor: 'rgba(255, 255, 255, 0.98)', // Heavy dense white BaSO4 precipitate
      precipitateFormula: 'BaSO₄',
      pHResult: 6.0,
    },
  },
  {
    id: 'rxn_na2co3_hcl',
    name: 'Sodium Carbonate Carbon Dioxide Gas Evolution',
    reactants: ['Na2CO3', 'HCl'],
    products: ['NaCl', 'H2O', 'CO2'],
    type: 'gas_evolution',
    equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑',
    effects: {
      temperatureDelta: 3.0,
      resultingColor: 'rgba(235, 245, 255, 0.3)',
      gasEvolved: 'CO₂ Carbon Dioxide',
      pHResult: 6.5,
      foam: true,
    },
  },
  {
    id: 'rxn_h2so4_naoh',
    name: 'Sulfuric Acid Exothermic Neutralization',
    reactants: ['H2SO4', 'NaOH'],
    products: ['Na2SO4', 'H2O'],
    type: 'neutralization',
    equation: 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O',
    effects: {
      temperatureDelta: 18.0, // High thermal output
      resultingColor: 'rgba(230, 245, 255, 0.3)',
      pHResult: 7.0,
      smoke: true,
    },
  },
  {
    id: 'rxn_cuso4_nh3',
    name: 'Tetraamminecopper(II) Complex Deep Blue Formation',
    reactants: ['CuSO4', 'NH3'],
    products: ['[Cu(NH3)4]SO4'],
    type: 'redox',
    equation: 'CuSO₄ + 4NH₃ → [Cu(NH₃)₄]SO₄',
    effects: {
      temperatureDelta: 4.0,
      resultingColor: 'rgba(0, 0, 139, 0.9)', // Royal deep sapphire dark blue
      pHResult: 10.5,
    },
  }
];
