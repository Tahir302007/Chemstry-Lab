import { ContainerChemicalItem } from '../types';

/**
 * Parses RGBA string e.g. "rgba(30, 144, 255, 0.75)" into numeric components [r, g, b, a]
 */
export function parseRGBA(rgbaStr: string): [number, number, number, number] {
  if (!rgbaStr) return [210, 240, 255, 0.25];
  
  if (rgbaStr.startsWith('rgb')) {
    const matches = rgbaStr.match(/[\d.]+/g);
    if (matches && matches.length >= 3) {
      const r = parseFloat(matches[0]);
      const g = parseFloat(matches[1]);
      const b = parseFloat(matches[2]);
      const a = matches.length >= 4 ? parseFloat(matches[3]) : 1.0;
      return [r, g, b, a];
    }
  } else if (rgbaStr.startsWith('#')) {
    let hex = rgbaStr.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    if (hex.length === 6) {
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return [r, g, b, 0.8];
    }
  }
  return [210, 240, 255, 0.25];
}

/**
 * Blend multiple chemical RGBA colors based on volume weighting
 */
export function blendLiquidColors(contents: ContainerChemicalItem[]): string {
  if (!contents || contents.length === 0) {
    return 'rgba(210, 240, 255, 0.15)'; // Default water liquid tint
  }

  const totalVol = contents.reduce((acc, curr) => acc + curr.volumeMl, 0);
  if (totalVol === 0) return 'rgba(210, 240, 255, 0.15)';

  let totalR = 0;
  let totalG = 0;
  let totalB = 0;
  let totalA = 0;

  for (const item of contents) {
    const weight = item.volumeMl / totalVol;
    const [r, g, b, a] = parseRGBA(item.color);
    totalR += r * weight;
    totalG += g * weight;
    totalB += b * weight;
    totalA += a * weight;
  }

  // Ensure minimum opacity for visual contrast
  const finalA = Math.max(0.3, Math.min(1.0, totalA));
  return `rgba(${Math.round(totalR)}, ${Math.round(totalG)}, ${Math.round(totalB)}, ${finalA.toFixed(2)})`;
}

/**
 * Calculates resultant pH of a mixture based on volume weighted logarithmic acid/base components
 */
export function calculateMixturePH(contents: ContainerChemicalItem[]): number {
  if (!contents || contents.length === 0) return 7.0;

  const totalVol = contents.reduce((acc, item) => acc + item.volumeMl, 0);
  if (totalVol === 0) return 7.0;

  // Simple volumetric pH weighted approximation for educational display
  let weightedPHSum = 0;
  for (const item of contents) {
    weightedPHSum += item.pH * item.volumeMl;
  }

  const avgPH = weightedPHSum / totalVol;
  return Math.max(0, Math.min(14, Math.round(avgPH * 10) / 10));
}

/**
 * Returns descriptive pH scale category and color
 */
export function getPHCategory(pH: number): { label: string; color: string } {
  if (pH < 3.0) return { label: 'Strong Acid', color: '#ef4444' };
  if (pH < 6.0) return { label: 'Acidic', color: '#f97316' };
  if (pH >= 6.0 && pH <= 8.0) return { label: 'Neutral', color: '#10b981' };
  if (pH <= 11.0) return { label: 'Basic / Alkaline', color: '#3b82f6' };
  return { label: 'Strong Base', color: '#8b5cf6' };
}

/**
 * Calculates total mass in grams for scale reading
 * Glassware tare weight + liquid mass (vol * density ~1.0g/mL)
 */
export function calculateTotalMassGrams(
  containerType: string,
  totalVolumeMl: number
): number {
  const containerTareWeights: Record<string, number> = {
    beaker: 120.5,
    testTube: 25.0,
    erlenmeyer: 145.0,
    roundBottom: 180.0,
    measuringCylinder: 95.0,
  };

  const tare = containerTareWeights[containerType] || 100.0;
  const liquidMass = totalVolumeMl * 1.02; // Average liquid density
  return Math.round((tare + liquidMass) * 10) / 10;
}
