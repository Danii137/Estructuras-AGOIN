import { WindZone, ClimateZone, RoughnessCategory, UseCategoryKey, SurfaceColor, SurfaceOrientation, ConstructionLayer } from '../types';

// Tabla 3.3 - Presión dinámica del viento (qb)
export const windZones: { zone: WindZone, qb: number }[] = [
    { zone: 'A', qb: 0.42 },
    { zone: 'B', qb: 0.45 },
    { zone: 'C', qb: 0.52 },
];

// Tabla 3.4 - Coeficiente de exposición (ce)
export const roughnessCategories: { category: RoughnessCategory, description: string }[] = [
    { category: 'I', description: 'Borde del mar o de un lago' },
    { category: 'II', description: 'Terreno rural llano' },
    { category: 'III', description: 'Zona rural accidentada' },
    { category: 'IV', description: 'Zona urbana, industrial o forestal' },
    { category: 'V', description: 'Centro de grandes ciudades' },
];

export const exposureCoefficients: { [key in RoughnessCategory]: { [height: number]: number } } = {
    'I': { 5: 2.2, 10: 2.5, 20: 2.8, 50: 3.2, 100: 3.5 },
    'II': { 5: 1.9, 10: 2.2, 20: 2.5, 50: 2.9, 100: 3.2 },
    'III': { 5: 1.6, 10: 1.9, 20: 2.2, 50: 2.6, 100: 3.0 },
    'IV': { 5: 1.2, 10: 1.5, 20: 1.8, 50: 2.3, 100: 2.8 },
    'V': { 5: 0.9, 10: 1.1, 20: 1.4, 50: 2.0, 100: 2.5 },
};

// Tabla 3.5 - Coeficientes de presión y succión para edificios de pisos
export const pressureCoefficients: { h_d: number, cp: number, cs: number }[] = [
    { h_d: 5, cp: 0.8, cs: -0.6 },
    { h_d: 1, cp: 0.8, cs: -0.5 },
    { h_d: 0.25, cp: 0.7, cs: -0.3 },
];

// Tabla E.2 - Carga de nieve sobre terreno horizontal (sk)
export const snowLoadBase: { [key in ClimateZone]: { base: number, gradient: number } } = {
    'Z1': { base: 0.40, gradient: 0.0020 },
    'Z2': { base: 0.40, gradient: 0.0035 },
    'Z3': { base: 0.60, gradient: 0.0035 },
    'Z4': { base: 0.85, gradient: 0.0035 },
    'Z5': { base: 1.20, gradient: 0.0035 },
    'Z6': { base: 1.60, gradient: 0.0035 },
};

// Tabla 3.1 - Sobrecargas de uso
export const useLoads: { [key in UseCategoryKey]: { description: string; qk_uniform: number; qk_concentrated: number; } } = {
    'A': { description: 'Viviendas', qk_uniform: 2.0, qk_concentrated: 2.0 },
    'B': { description: 'Oficinas', qk_uniform: 2.0, qk_concentrated: 3.0 },
    'C1': { description: 'Zonas con mesas y sillas (escuelas, restaurantes)', qk_uniform: 2.0, qk_concentrated: 3.0 },
    'C2': { description: 'Zonas sin obstáculos (museos, salas de acceso)', qk_uniform: 3.0, qk_concentrated: 4.0 },
    'C3': { description: 'Zonas susceptibles de aglomeraciones', qk_uniform: 4.0, qk_concentrated: 4.0 },
    'C4': { description: 'Zonas con actividades físicas', qk_uniform: 4.0, qk_concentrated: 7.0 },
    'C5': { description: 'Zonas para grandes aglomeraciones (conciertos)', qk_uniform: 5.0, qk_concentrated: 4.0 },
    'D': { description: 'Comercios', qk_uniform: 4.0, qk_concentrated: 4.0 },
    'E': { description: 'Zonas de almacenamiento y actividades industriales', qk_uniform: 5.0, qk_concentrated: 7.0 },
    'F': { description: 'Garajes y aparcamientos (vehículos <= 30kN)', qk_uniform: 2.5, qk_concentrated: 10.0 },
    'G': { description: 'Cubiertas accesibles solo para conservación', qk_uniform: 1.0, qk_concentrated: 2.0 },
    'H': { description: 'Cubiertas inaccesibles (pendiente < 20º)', qk_uniform: 0.4, qk_concentrated: 0 },
};

// Tabla E.1 - Temperatura mínima del aire (Tmin)
export const minTemperatures: { [key in ClimateZone]: { base: number, gradient: number } } = {
    'Z1': { base: -4, gradient: -0.006 },
    'Z2': { base: -6, gradient: -0.006 },
    'Z3': { base: -8, gradient: -0.006 },
    'Z4': { base: -12, gradient: -0.006 },
    'Z5': { base: -16, gradient: -0.006 },
    'Z6': { base: -20, gradient: -0.006 },
};

// Tabla 3.7 - Incremento de temperatura por radiación solar
export const solarIncrements: { [key in SurfaceColor]: { [key in SurfaceOrientation]: number } } = {
    'muy_claro': { 'norte_este': 13, 'sur_oeste': 21 },
    'claro': { 'norte_este': 18, 'sur_oeste': 34 },
    'oscuro': { 'norte_este': 29, 'sur_oeste': 52 },
};

// Valor simplificado de Tmax de Figura E.1
export const TMAX_SIMPLIFIED = 38; // °C, valor conservador para la mayoría de España peninsular.
export const TREF_THERMAL = 10; // °C, temperatura de referencia

// Anejo C - Peso propio de elementos constructivos
export const permanentLoadLayers: { [category: string]: ConstructionLayer[] } = {
    'Forjados y Losas': [
        { name: 'Forjado unidireccional (20+5 cm)', weight: 3.0 },
        { name: 'Forjado unidireccional (25+5 cm)', weight: 3.5 },
        { name: 'Forjado de chapa colaborante (12+5 cm)', weight: 3.0 },
        { name: 'Losa maciza de hormigón armado (20 cm)', weight: 5.0 },
        { name: 'Losa maciza de hormigón armado (25 cm)', weight: 6.25 },
    ],
    'Cubiertas': [
        { name: 'Cubierta de teja cerámica sobre tablero', weight: 1.0 },
        { name: 'Cubierta de teja de hormigón sobre enlistonado', weight: 0.8 },
        { name: 'Cubierta de pizarra sobre enlistonado', weight: 0.6 },
        { name: 'Cubierta invertida, no transitable (protección grava)', weight: 1.8 },
        { name: 'Cubierta plana transitable, solado flotante', weight: 2.0 },
    ],
    'Pavimentos': [
        { name: 'Solado de terrazo + mortero', weight: 0.7 },
        { name: 'Solado de gres + mortero', weight: 0.5 },
        { name: 'Solado de mármol (2cm) + mortero', weight: 0.8 },
        { name: 'Parquet flotante', weight: 0.15 },
    ],
    'Tabiquería (carga equivalente)': [
        { name: 'Tabiquería de ladrillo hueco sencillo', weight: 1.0 },
        { name: 'Tabiquería de cartón-yeso (doble placa)', weight: 0.5 },
    ],
};