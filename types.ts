// --- Beam Calculator Types ---
export enum SteelGrade {
  S235 = 'S235',
  S275 = 'S275',
  S355 = 'S355',
}

export enum DeflectionLimit {
  L250 = 'L/250',
  L300 = 'L/300',
  L400 = 'L/400',
  L500 = 'L/500',
}

export enum ProfileType {
    IPE = 'IPE',
    HEB = 'HEB',
    HEA = 'HEA',
    HEM = 'HEM',
    UPN = 'UPN',
    CFS = 'Conformado en Frío',
}

export interface BeamInput {
  span: number;
  permanentLoad: number;
  variableLoad: number;
  steelGrade: SteelGrade;
  deflectionLimit: DeflectionLimit;
  profileType: ProfileType;
}

export interface SteelProfile {
  name: string;
  type: ProfileType;
  mass: number; // kg/m
  A: number; // cm2
  h: number; // mm
  b: number; // mm
  tw: number; // mm
  tf: number; // mm
  Iy: number; // cm4
  Wply: number; // cm3
}

export interface CalculationResult {
  inputs: BeamInput;
  requiredWply: number; // cm3
  requiredIy: number; // cm4
  recommendedProfile: SteelProfile | null;
  ulsCheck: boolean;
  slsCheck: boolean;
  error?: string;
}

// --- Load Calculator Types ---
export type WindZone = 'A' | 'B' | 'C';
export type ClimateZone = 'Z1' | 'Z2' | 'Z3' | 'Z4' | 'Z5' | 'Z6'; // Spain has 6 zones for snow
export type RoughnessCategory = 'I' | 'II' | 'III' | 'IV' | 'V';
export type ConstructionType = 'pisos' | 'nave';
export type UseCategoryKey = 'A' | 'B' | 'C1' | 'C2' | 'C3' | 'C4' | 'C5' | 'D' | 'E' | 'F' | 'G' | 'H';
export type SurfaceColor = 'muy_claro' | 'claro' | 'oscuro';
export type SurfaceOrientation = 'norte_este' | 'sur_oeste';

export interface ConstructionLayer {
  name: string;
  weight: number; // in kN/m²
  isCustom?: boolean;
}

export interface LoadCalculatorInputs {
  // Location
  windZone: WindZone;
  climateZone: ClimateZone;
  altitude: number;
  
  // Building
  buildingHeight: number;
  buildingDepth: number;
  roughness: RoughnessCategory;
  constructionType: ConstructionType;
  
  // Permanent Load
  selfWeight: number; // Gk
  
  // Use Load
  useCategory: UseCategoryKey;
  isAccessArea: boolean;
  isBalcony: boolean;
  reductionElement: 'horizontal' | 'vertical';
  tributaryArea: number;
  numFloors: number;
  isDifferentUsers: boolean;
  
  // Wind Load
  windPointHeight: number;
  windCpManual: number;

  // Snow Load
  roofSlope: number;
  hasSlidingImpediment: boolean;
  
  // Thermal Actions
  surfaceColor: SurfaceColor;
  surfaceOrientation: SurfaceOrientation;
  
  // Accidental Actions
  considerAccidental: boolean;
  accidentalType: 'impact' | 'fire';
}

export interface LoadCalculatorResults {
  qb: number;
  ce: number;
  cp_barlovento: number;
  cs_sotavento: number;
  qe_presion: number;
  qe_succion: number;
  
  sk: number;
  mu: number;
  qn: number;
  
  useLoad: {
    qk_uniform: number;
    qk_concentrated: number;
    description: string;
  };
  reducedUseLoad: {
    factor: number;
    finalQk: number;
  };

  thermal: {
      tmax: number; // Simplified for now
      tmin: number;
      solarIncrement: number;
      summerVariation: number;
      winterVariation: number;
  }
}