import { REACTION_DATABASE } from '../data/reactions';
import { ChemicalReaction, ContainerChemicalItem } from '../types';

/**
 * Checks if container contents match any reaction in REACTION_DATABASE regardless of order.
 * e.g., ["HCl", "NaOH"] matches ["NaOH", "HCl"]
 */
export function detectReaction(
  contents: ContainerChemicalItem[]
): ChemicalReaction | null {
  if (!contents || contents.length < 2) return null;

  // Extract unique formula list present in container
  const presentFormulas = Array.from(
    new Set(contents.map((item) => item.formula.trim().toUpperCase()))
  );

  for (const rxn of REACTION_DATABASE) {
    const reactantFormulas = rxn.reactants.map((r) => r.trim().toUpperCase());

    // Check if ALL reaction reactants are present in container
    const allReactantsPresent = reactantFormulas.every((r) =>
      presentFormulas.includes(r)
    );

    if (allReactantsPresent) {
      return rxn;
    }
  }

  return null;
}

/**
 * Evaluates custom user reaction string like "HCl + NaOH" or "CuSO4 + NaOH"
 */
export function detectReactionFromFormulas(
  formulas: string[]
): ChemicalReaction | null {
  if (!formulas || formulas.length < 2) return null;

  const normalizedInput = formulas.map((f) => f.trim().toUpperCase());

  for (const rxn of REACTION_DATABASE) {
    const reactantFormulas = rxn.reactants.map((r) => r.trim().toUpperCase());

    const isMatch =
      reactantFormulas.length === normalizedInput.length &&
      reactantFormulas.every((r) => normalizedInput.includes(r));

    if (isMatch) {
      return rxn;
    }
  }

  return null;
}
