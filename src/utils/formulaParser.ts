import { INITIAL_CHEMICALS } from '../data/chemicals';
import { Chemical } from '../types';

/**
 * Converts numbers in chemical formulas to Unicode subscript digits.
 * e.g., "CuSO4" -> "CuSO₄", "H2O" -> "H₂O", "CH3COOH" -> "CH₃COOH"
 */
export function formatFormulaSubscripts(formula: string): string {
  if (!formula) return '';
  const subscriptMap: Record<string, string> = {
    '0': '₀',
    '1': '₁',
    '2': '₂',
    '3': '₃',
    '4': '₄',
    '5': '₅',
    '6': '₆',
    '7': '₇',
    '8': '₈',
    '9': '₉',
  };

  // Convert digits that immediately follow element symbols or parentheses into subscripts
  return formula.replace(/(?<=[A-Za-z\)])\d+/g, (match) => {
    return match
      .split('')
      .map((digit) => subscriptMap[digit] || digit)
      .join('');
  });
}

/**
 * Validates whether a string looks like a valid chemical formula format.
 * Basic regex check for element symbols (e.g., H, He, Li, Be, C, N, O, Na, Mg, Al, Si, P, S, Cl, K, Ca, Fe, Cu, Ag, etc.)
 */
export function validateFormulaFormat(formula: string): boolean {
  if (!formula || formula.trim().length === 0) return false;
  const cleaned = formula.trim().replace(/\s+/g, '');
  // Regex matches uppercase followed by optional lowercase letters, numbers, and parentheses
  const formulaRegex = /^([A-Z][a-z]?\d*|\([A-Z][a-z]?\d*\)\d*)+$/;
  return formulaRegex.test(cleaned);
}

/**
 * Searches local chemical inventory for a matching formula or name.
 */
export function searchChemicalByFormula(
  inputFormula: string,
  customChemicalsList: Chemical[] = []
): { found: boolean; chemical: Chemical | null; message: string } {
  const normalizedInput = inputFormula.trim().toLowerCase().replace(/[\s₀₁₂₃₄₅₆₇₈₉]/g, '');
  
  const allChemicals = [...INITIAL_CHEMICALS, ...customChemicalsList];

  const match = allChemicals.find((chem) => {
    const rawForm = chem.formula.toLowerCase().replace(/\s+/g, '');
    const cleanForm = chem.formattedFormula.toLowerCase().replace(/[\s₀₁₂₃₄₅₆₇₈₉]/g, '');
    const nameMatch = chem.name.toLowerCase().includes(normalizedInput);
    return rawForm === normalizedInput || cleanForm === normalizedInput || nameMatch;
  });

  if (match) {
    return {
      found: true,
      chemical: match,
      message: `Chemical identified: ${match.name} (${match.formattedFormula})`,
    };
  }

  return {
    found: false,
    chemical: null,
    message: 'Chemical database does not contain this substance.',
  };
}
