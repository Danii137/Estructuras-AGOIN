
import { BeamInput, CalculationResult, SteelGrade, SteelProfile } from '../types';
import { steelProfiles } from '../data/steelProfiles';

// Constants based on CTE
const E_MODULUS = 210000; // N/mm2
const GAMMA_G = 1.35;
const GAMMA_Q = 1.50;
const GAMMA_M0 = 1.0;

const STEEL_STRENGTH: { [key in SteelGrade]: number } = {
  [SteelGrade.S235]: 235, // N/mm2
  [SteelGrade.S275]: 275, // N/mm2
  [SteelGrade.S355]: 355, // N/mm2
};

export const calculateBeam = (inputs: BeamInput): CalculationResult => {
  const { span, permanentLoad, variableLoad, steelGrade, deflectionLimit, profileType } = inputs;

  // --- 1. ULS (Ultimate Limit State) Calculation ---
  const designLoad = GAMMA_G * permanentLoad + GAMMA_Q * variableLoad; // qd in kN/m
  const maxBendingMoment = (designLoad * Math.pow(span, 2)) / 8; // M_ed in kNm

  const fy = STEEL_STRENGTH[steelGrade]; // N/mm2
  
  // M_ed (kNm -> Nmm) = kNm * 10^6
  // fy (N/mm2)
  // Wpl,y,req (mm3) = (M_ed * 10^6 * GAMMA_M0) / fy
  // Wpl,y,req (cm3) = Wpl,y,req (mm3) / 1000
  const requiredWply_cm3 = (maxBendingMoment * 1e6 * GAMMA_M0) / (fy * 1000);

  // --- 2. SLS (Serviceability Limit State) Calculation ---
  const characteristicLoad = permanentLoad + variableLoad; // qs in kN/m
  const limitDenominator = parseInt(deflectionLimit.split('/')[1], 10);

  // I_req (mm4) >= (5 * qs * L^4 * limit_factor) / (384 * E)
  // qs (kN/m) is equivalent to (N/mm)
  // L (m) -> mm = L * 1000
  // E (N/mm2)
  // requiredIy (mm4) = (5 * qs * (span * 1000)^3 * limit_factor) / (384 * E)
  // Wait, formula is 5*qs*L^4, so it should be (span * 1000)^4 in the numerator
  // and we are looking for I, so it's (5 * q * L^4) / (384 * E * delta_max)
  // delta_max = L/limit
  // So I_req = (5 * qs * (span*1000)^4) / (384 * E * ((span*1000)/limit))
  // Which simplifies to I_req = (5 * qs * (span*1000)^3 * limit) / (384 * E)
  
  const requiredIy_mm4 = (5 * characteristicLoad * Math.pow(span * 1000, 3) * limitDenominator) / (384 * E_MODULUS);
  // requiredIy (cm4) = requiredIy (mm4) / 10^4
  const requiredIy_cm4 = requiredIy_mm4 / 10000;


  // --- 3. Profile Selection ---
  const suitableProfiles = steelProfiles
    .filter(profile => profile.type === profileType) // First, filter by selected type
    .filter(profile => profile.Wply >= requiredWply_cm3 && profile.Iy >= requiredIy_cm4);

  if (suitableProfiles.length === 0) {
    return {
      inputs,
      requiredWply: requiredWply_cm3,
      requiredIy: requiredIy_cm4,
      recommendedProfile: null,
      ulsCheck: false,
      slsCheck: false,
      error: `No se ha encontrado un perfil ${profileType} adecuado con los parámetros introducidos. Pruebe a cambiar el tipo de perfil, aumentar la calidad del acero o revisar las cargas.`
    };
  }

  // Sort by mass to find the most economical profile
  suitableProfiles.sort((a, b) => a.mass - b.mass);
  const recommendedProfile = suitableProfiles[0];

  return {
    inputs,
    requiredWply: requiredWply_cm3,
    requiredIy: requiredIy_cm4,
    recommendedProfile,
    ulsCheck: recommendedProfile.Wply >= requiredWply_cm3,
    slsCheck: recommendedProfile.Iy >= requiredIy_cm4,
  };
};