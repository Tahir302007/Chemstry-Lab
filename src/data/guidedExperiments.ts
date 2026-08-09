import { GuidedExperiment } from '../types';

export const GUIDED_EXPERIMENTS: GuidedExperiment[] = [
  {
    id: 'exp_1',
    title: '1. Acid-Base Neutralization & Thermal Pulse',
    category: 'Thermochemistry',
    difficulty: 'Beginner',
    description: 'Mix Hydrochloric Acid (HCl) and Sodium Hydroxide (NaOH) to observe an exothermic neutralization reaction yielding salt water and heat.',
    steps: [
      'Drag a 250 mL Glass Beaker onto the laboratory workbench.',
      'From Chemical Inventory, add 50 mL Hydrochloric Acid (HCl).',
      'Attach a Thermometer probe to monitor baseline temperature (~25°C).',
      'Add 50 mL Sodium Hydroxide (NaOH) to the beaker.',
      'Click "Mix" or insert a Glass Stirring Rod to trigger the exothermic reaction.',
      'Observe the digital temperature display jump by ~8-12°C as neutral NaCl and H₂O form.'
    ],
    requiredEquipment: ['beaker', 'thermometer', 'stirringRod'],
    targetReactants: ['HCl', 'NaOH'],
    expectedEquation: 'HCl + NaOH → NaCl + H₂O'
  },
  {
    id: 'exp_2',
    title: '2. Copper Hydroxide Sky-Blue Precipitation',
    category: 'Inorganic Reactions',
    difficulty: 'Intermediate',
    description: 'Combine vibrant azure Copper(II) Sulfate solution with Sodium Hydroxide to precipitate insoluble Cu(OH)₂ particles that settle to the container bottom.',
    steps: [
      'Place a 250 mL Beaker or Test Tube on the lab bench.',
      'Pour 40 mL Copper(II) Sulfate (CuSO₄) into the container.',
      'Add 40 mL Sodium Hydroxide (NaOH).',
      'Click "Mix / Stir".',
      'Watch as sky-blue Cu(OH)₂ precipitate particles coalesce, swirl, and gradually accumulate as dense sediment at the bottom.'
    ],
    requiredEquipment: ['beaker', 'testTube'],
    targetReactants: ['CuSO4', 'NaOH'],
    expectedEquation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'
  },
  {
    id: 'exp_3',
    title: '3. Effervescent Acid-Carbonate Gas Evolution',
    category: 'Gas Chemistry',
    difficulty: 'Intermediate',
    description: 'React solid Calcium Carbonate (CaCO₃ chalk) with Hydrochloric Acid to synthesize carbon dioxide (CO₂) gas bubbles.',
    steps: [
      'Set up an Erlenmeyer Flask on the workbench.',
      'Add 30 mL Calcium Carbonate (CaCO₃).',
      'Pour 50 mL Hydrochloric Acid (HCl) into the flask.',
      'Observe vigorous effervescence, rising CO₂ gas bubbles, and surface foaming.'
    ],
    requiredEquipment: ['erlenmeyer'],
    targetReactants: ['CaCO3', 'HCl'],
    expectedEquation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑'
  },
  {
    id: 'exp_4',
    title: '4. Phenolphthalein Alkaline Indicator Switch',
    category: 'Analytical Chemistry',
    difficulty: 'Beginner',
    description: 'Demonstrate molecular color transitions by adding Phenolphthalein indicator to a base (NaOH), turning colorless liquid into vivid magenta pink.',
    steps: [
      'Place a Test Tube in the laboratory rack.',
      'Add 20 mL Hydrochloric Acid (HCl) or Water.',
      'Add 5 mL Phenolphthalein Indicator (remains colorless).',
      'Gradually introduce Sodium Hydroxide (NaOH) until alkalinity crosses pH 8.2.',
      'Watch the solution instantaneously shift into a brilliant magenta pink!'
    ],
    requiredEquipment: ['testTube', 'phMeter'],
    targetReactants: ['NaOH', 'C20H14O4'],
    expectedEquation: 'C₂₀H₁₄O₄ + 2OH⁻ → Pink Indicator Complex'
  },
  {
    id: 'exp_5',
    title: '5. Silver Chloride Milky Precipitate Test',
    category: 'Qualitative Analysis',
    difficulty: 'Advanced',
    description: 'Detect chloride ions in solution by mixing Silver Nitrate (AgNO₃) with Sodium Chloride (NaCl) to create milky white AgCl precipitate.',
    steps: [
      'Set up a Test Tube on the bench.',
      'Add 25 mL Silver Nitrate (AgNO₃).',
      'Add 25 mL Sodium Chloride (NaCl).',
      'Stir the mixture and observe white AgCl precipitate forming instantly.'
    ],
    requiredEquipment: ['testTube'],
    targetReactants: ['AgNO3', 'NaCl'],
    expectedEquation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃'
  },
  {
    id: 'exp_6',
    title: '6. Thermal Boiling & Vaporization under Bunsen Burner',
    category: 'Physical Chemistry',
    difficulty: 'Beginner',
    description: 'Position a Bunsen burner under a Round-Bottom Flask containing Water to study thermal escalation, bubble nucleation, and steam production.',
    steps: [
      'Drag a Round-Bottom Flask and a Bunsen Burner onto the workspace.',
      'Align the Bunsen Burner underneath the flask.',
      'Fill the flask with 100 mL Water (H₂O).',
      'Insert a Thermometer probe.',
      'Ignite the Bunsen Burner flame.',
      'Monitor temperature rise up to 100°C, observing boiling bubbles and rising steam mist.'
    ],
    requiredEquipment: ['roundBottom', 'bunsenBurner', 'thermometer'],
    targetReactants: ['H2O'],
    expectedEquation: 'H₂O(l) + Heat → H₂O(g)'
  }
];
