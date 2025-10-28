import { ProfileType, SteelProfile } from '../types';

// A selection of common European steel profiles (IPE, HEB, HEA, HEM, UPN)
// Properties from standard tables.
// A: Area (cm^2), mass (kg/m), h: height (mm), b: width (mm), tw: web thick (mm), tf: flange thick (mm)
// Iy: Moment of Inertia (cm^4), Wply: Plastic Section Modulus (cm^3)
export const steelProfiles: SteelProfile[] = [
  // IPE Profiles
  { name: 'IPE 100', type: ProfileType.IPE, mass: 8.1, A: 10.3, h: 100, b: 55, tw: 4.1, tf: 5.7, Iy: 171, Wply: 39.4 },
  { name: 'IPE 120', type: ProfileType.IPE, mass: 10.4, A: 13.2, h: 120, b: 64, tw: 4.4, tf: 6.3, Iy: 318, Wply: 59.9 },
  { name: 'IPE 140', type: ProfileType.IPE, mass: 12.9, A: 16.4, h: 140, b: 73, tw: 4.7, tf: 6.9, Iy: 541, Wply: 86.9 },
  { name: 'IPE 160', type: ProfileType.IPE, mass: 15.8, A: 20.1, h: 160, b: 82, tw: 5.0, tf: 7.4, Iy: 869, Wply: 121 },
  { name: 'IPE 180', type: ProfileType.IPE, mass: 18.8, A: 23.9, h: 180, b: 91, tw: 5.3, tf: 8.0, Iy: 1317, Wply: 161 },
  { name: 'IPE 200', type: ProfileType.IPE, mass: 22.4, A: 28.5, h: 200, b: 100, tw: 5.6, tf: 8.5, Iy: 1943, Wply: 214 },
  { name: 'IPE 220', type: ProfileType.IPE, mass: 26.2, A: 33.4, h: 220, b: 110, tw: 5.9, tf: 9.2, Iy: 2772, Wply: 279 },
  { name: 'IPE 240', type: ProfileType.IPE, mass: 30.7, A: 39.1, h: 240, b: 120, tw: 6.2, tf: 9.8, Iy: 3892, Wply: 367 },
  { name: 'IPE 270', type: ProfileType.IPE, mass: 36.1, A: 45.9, h: 270, b: 135, tw: 6.6, tf: 10.2, Iy: 5790, Wply: 484 },
  { name: 'IPE 300', type: ProfileType.IPE, mass: 42.2, A: 53.8, h: 300, b: 150, tw: 7.1, tf: 10.7, Iy: 8356, Wply: 628 },
  { name: 'IPE 330', type: ProfileType.IPE, mass: 49.1, A: 62.6, h: 330, b: 160, tw: 7.5, tf: 11.5, Iy: 11770, Wply: 804 },
  { name: 'IPE 360', type: ProfileType.IPE, mass: 57.1, A: 72.7, h: 360, b: 170, tw: 8.0, tf: 12.7, Iy: 16270, Wply: 1010 },
  { name: 'IPE 400', type: ProfileType.IPE, mass: 66.3, A: 84.5, h: 400, b: 180, tw: 8.6, tf: 13.5, Iy: 23130, Wply: 1310 },
  
  // HEB Profiles
  { name: 'HEB 100', type: ProfileType.HEB, mass: 20.4, A: 26.0, h: 100, b: 100, tw: 6.0, tf: 10.0, Iy: 450, Wply: 96.7 },
  { name: 'HEB 120', type: ProfileType.HEB, mass: 26.7, A: 34.0, h: 120, b: 120, tw: 6.5, tf: 11.0, Iy: 864, Wply: 156 },
  { name: 'HEB 140', type: ProfileType.HEB, mass: 33.7, A: 43.0, h: 140, b: 140, tw: 7.0, tf: 12.0, Iy: 1510, Wply: 236 },
  { name: 'HEB 160', type: ProfileType.HEB, mass: 42.6, A: 54.3, h: 160, b: 160, tw: 8.0, tf: 13.0, Iy: 2490, Wply: 342 },
  { name: 'HEB 180', type: ProfileType.HEB, mass: 51.2, A: 65.3, h: 180, b: 180, tw: 8.5, tf: 14.0, Iy: 3830, Wply: 462 },
  { name: 'HEB 200', type: ProfileType.HEB, mass: 61.3, A: 78.1, h: 200, b: 200, tw: 9.0, tf: 15.0, Iy: 5700, Wply: 628 },
  { name: 'HEB 220', type: ProfileType.HEB, mass: 71.5, A: 91.0, h: 220, b: 220, tw: 9.5, tf: 16.0, Iy: 8090, Wply: 814 },
  { name: 'HEB 240', type: ProfileType.HEB, mass: 83.2, A: 106, h: 240, b: 240, tw: 10.0, tf: 17.0, Iy: 11260, Wply: 1040 },
  { name: 'HEB 260', type: ProfileType.HEB, mass: 93.0, A: 118, h: 260, b: 260, tw: 10.0, tf: 17.5, Iy: 14920, Wply: 1260 },
  { name: 'HEB 300', type: ProfileType.HEB, mass: 117, A: 149, h: 300, b: 300, tw: 11.0, tf: 19.0, Iy: 25170, Wply: 1870 },

  // HEA Profiles
  { name: 'HEA 100', type: ProfileType.HEA, mass: 16.7, A: 21.2, h: 96, b: 100, tw: 5.0, tf: 8.0, Iy: 349, Wply: 82.8 },
  { name: 'HEA 120', type: ProfileType.HEA, mass: 19.9, A: 25.3, h: 114, b: 120, tw: 5.0, tf: 8.0, Iy: 606, Wply: 120 },
  { name: 'HEA 140', type: ProfileType.HEA, mass: 24.7, A: 31.4, h: 133, b: 140, tw: 5.5, tf: 8.5, Iy: 1030, Wply: 173 },
  { name: 'HEA 160', type: ProfileType.HEA, mass: 30.4, A: 38.8, h: 152, b: 160, tw: 6.0, tf: 9.0, Iy: 1670, Wply: 245 },
  { name: 'HEA 180', type: ProfileType.HEA, mass: 35.5, A: 45.3, h: 171, b: 180, tw: 6.0, tf: 9.5, Iy: 2510, Wply: 322 },
  { name: 'HEA 200', type: ProfileType.HEA, mass: 42.3, A: 53.8, h: 190, b: 200, tw: 6.5, tf: 10.0, Iy: 3690, Wply: 430 },

  // HEM Profiles
  { name: 'HEM 100', type: ProfileType.HEM, mass: 41.8, A: 53.2, h: 120, b: 106, tw: 12, tf: 20, Iy: 1030, Wply: 216 },
  { name: 'HEM 120', type: ProfileType.HEM, mass: 52.3, A: 66.6, h: 140, b: 126, tw: 12.5, tf: 21, Iy: 1850, Wply: 318 },
  { name: 'HEM 140', type: ProfileType.HEM, mass: 64.2, A: 81.8, h: 160, b: 146, tw: 13, tf: 22, Iy: 3070, Wply: 449 },
  { name: 'HEM 160', type: ProfileType.HEM, mass: 78.8, A: 100, h: 180, b: 166, tw: 14, tf: 23, Iy: 4920, Wply: 622 },
  { name: 'HEM 180', type: ProfileType.HEM, mass: 93.3, A: 119, h: 200, b: 186, tw: 14.5, tf: 24, Iy: 7330, Wply: 820 },
  { name: 'HEM 200', type: ProfileType.HEM, mass: 111, A: 141, h: 220, b: 206, tw: 15, tf: 25, Iy: 10600, Wply: 1080 },

  // UPN Profiles
  { name: 'UPN 100', type: ProfileType.UPN, mass: 10.6, A: 13.5, h: 100, b: 50, tw: 6.0, tf: 8.5, Iy: 205, Wply: 47.9 },
  { name: 'UPN 120', type: ProfileType.UPN, mass: 13.4, A: 17.0, h: 120, b: 55, tw: 7.0, tf: 9.0, Iy: 364, Wply: 69.2 },
  { name: 'UPN 140', type: ProfileType.UPN, mass: 16.0, A: 20.4, h: 140, b: 60, tw: 7.0, tf: 10.0, Iy: 589, Wply: 94.6 },
  { name: 'UPN 160', type: ProfileType.UPN, mass: 18.8, A: 24.0, h: 160, b: 65, tw: 7.5, tf: 10.5, Iy: 899, Wply: 126 },
  { name: 'UPN 180', type: ProfileType.UPN, mass: 22.0, A: 28.0, h: 180, b: 70, tw: 8.0, tf: 11.0, Iy: 1310, Wply: 162 },
  { name: 'UPN 200', type: ProfileType.UPN, mass: 25.3, A: 32.2, h: 200, b: 75, tw: 8.5, tf: 11.5, Iy: 1830, Wply: 203 },
  
  // Cold-Formed Steel Profiles (Conformado en Frío) - U Shape
  // Nota: Wply es una aproximación para fines de predimensionado.
  { name: 'U C.F. 100x50x2.5', type: ProfileType.CFS, mass: 4.5, A: 5.7, h: 100, b: 50, tw: 2.5, tf: 2.5, Iy: 80, Wply: 18 },
  { name: 'U C.F. 120x60x3', type: ProfileType.CFS, mass: 6.8, A: 8.7, h: 120, b: 60, tw: 3, tf: 3, Iy: 150, Wply: 30 },
  { name: 'U C.F. 150x70x4', type: ProfileType.CFS, mass: 10.5, A: 13.4, h: 150, b: 70, tw: 4, tf: 4, Iy: 350, Wply: 55 },
  { name: 'U C.F. 180x80x5', type: ProfileType.CFS, mass: 15.2, A: 19.4, h: 180, b: 80, tw: 5, tf: 5, Iy: 680, Wply: 88 },
  { name: 'U C.F. 200x80x5', type: ProfileType.CFS, mass: 16.5, A: 21.0, h: 200, b: 80, tw: 5, tf: 5, Iy: 920, Wply: 105 },
];