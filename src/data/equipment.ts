import { EquipmentType } from '../types';

export interface EquipmentDefinition {
  type: EquipmentType;
  name: string;
  defaultCapacityMl: number;
  description: string;
  category: 'container' | 'transfer' | 'heating' | 'measurement' | 'tool';
  iconName: string; // Lucide icon reference or SVG render key
}

export const EQUIPMENT_LIST: EquipmentDefinition[] = [
  {
    type: 'beaker',
    name: 'Glass Beaker',
    defaultCapacityMl: 250,
    description: 'Standard cylindrical glass vessel with flat bottom and pouring spout.',
    category: 'container',
    iconName: 'Beaker',
  },
  {
    type: 'testTube',
    name: 'Test Tube',
    defaultCapacityMl: 50,
    description: 'Finger-like clear glass tube for small-scale chemical reactions.',
    category: 'container',
    iconName: 'TestTube',
  },
  {
    type: 'erlenmeyer',
    name: 'Erlenmeyer Flask',
    defaultCapacityMl: 250,
    description: 'Conical flask with narrow neck, ideal for swirling solutions without spilling.',
    category: 'container',
    iconName: 'FlaskConical',
  },
  {
    type: 'roundBottom',
    name: 'Round-Bottom Flask',
    defaultCapacityMl: 500,
    description: 'Spherical flask designed for uniform heating across the glass bulb.',
    category: 'container',
    iconName: 'FlaskRound',
  },
  {
    type: 'measuringCylinder',
    name: 'Graduated Cylinder',
    defaultCapacityMl: 100,
    description: 'Tall narrow cylinder with precise volumetric markings.',
    category: 'container',
    iconName: 'BarChart2',
  },
  {
    type: 'pipette',
    name: 'Precision Pipette',
    defaultCapacityMl: 10,
    description: 'Volumetric dropper for aspirating and dispensing precise fluid doses.',
    category: 'transfer',
    iconName: 'Pipette',
  },
  {
    type: 'bunsenBurner',
    name: 'Bunsen Burner',
    defaultCapacityMl: 0,
    description: 'Gas burner producing single open flame used for thermal experiments.',
    category: 'heating',
    iconName: 'Flame',
  },
  {
    type: 'thermometer',
    name: 'Digital / Glass Thermometer',
    defaultCapacityMl: 0,
    description: 'Thermal probe for monitoring fluid reaction temperatures in real time.',
    category: 'measurement',
    iconName: 'Thermometer',
  },
  {
    type: 'phMeter',
    name: 'Digital pH Meter & Probe',
    defaultCapacityMl: 0,
    description: 'Electrochemical sensor displaying accurate liquid acidity/alkalinity pH levels.',
    category: 'measurement',
    iconName: 'Gauge',
  },
  {
    type: 'digitalScale',
    name: 'Analytical Digital Scale',
    defaultCapacityMl: 0,
    description: 'Precision electronic balance for measuring total mass of containers and chemicals.',
    category: 'measurement',
    iconName: 'Scale',
  },
  {
    type: 'stirringRod',
    name: 'Glass Stirring Rod',
    defaultCapacityMl: 0,
    description: 'Solid glass rod used to manually agitate liquids and promote rapid mixing.',
    category: 'tool',
    iconName: 'Sparkles',
  },
];
