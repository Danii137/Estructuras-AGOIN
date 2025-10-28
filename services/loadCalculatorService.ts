import { LoadCalculatorInputs, LoadCalculatorResults, RoughnessCategory, UseCategoryKey } from '../types';
import * as CTE from '../data/cteData';

function linearInterpolate(x: number, x1: number, y1: number, x2: number, y2: number): number {
    if (x <= x1) return y1;
    if (x >= x2) return y2;
    return y1 + (x - x1) * (y2 - y1) / (x2 - x1);
}

function getCe(roughness: RoughnessCategory, height: number): number {
    const coeffs = CTE.exposureCoefficients[roughness];
    const heights = Object.keys(coeffs).map(Number).sort((a, b) => a - b);
    
    if (height <= heights[0]) return coeffs[heights[0]];
    if (height >= heights[heights.length - 1]) return coeffs[heights[heights.length - 1]];

    for (let i = 0; i < heights.length - 1; i++) {
        if (height >= heights[i] && height <= heights[i+1]) {
            return linearInterpolate(height, heights[i], coeffs[heights[i]], heights[i+1], coeffs[heights[i+1]]);
        }
    }
    return 2.0; // Fallback
}

function getCp(h_d: number): { cp: number, cs: number } {
    const sortedPoints = [...CTE.pressureCoefficients].sort((a,b) => a.h_d - b.h_d);
    
    if (h_d <= sortedPoints[0].h_d) return { cp: sortedPoints[0].cp, cs: sortedPoints[0].cs };
    if (h_d >= sortedPoints[sortedPoints.length-1].h_d) return { cp: sortedPoints[sortedPoints.length-1].cp, cs: sortedPoints[sortedPoints.length-1].cs };

     for (let i = 0; i < sortedPoints.length - 1; i++) {
        if (h_d >= sortedPoints[i].h_d && h_d <= sortedPoints[i+1].h_d) {
             const cp = linearInterpolate(h_d, sortedPoints[i].h_d, sortedPoints[i].cp, sortedPoints[i+1].h_d, sortedPoints[i+1].cp);
             const cs = linearInterpolate(h_d, sortedPoints[i].h_d, sortedPoints[i].cs, sortedPoints[i+1].h_d, sortedPoints[i+1].cs);
             return { cp, cs };
        }
    }
    return { cp: 0.8, cs: -0.5 }; // Fallback
}


export const calculateAllLoads = (inputs: LoadCalculatorInputs): LoadCalculatorResults => {
    // Wind
    const qb = CTE.windZones.find(z => z.zone === inputs.windZone)?.qb ?? 0;
    const ce = getCe(inputs.roughness, inputs.windPointHeight);
    
    let cp_barlovento = 0;
    let cs_sotavento = 0;
    let qe_presion = 0;
    let qe_succion = 0;

    if (inputs.constructionType === 'pisos') {
        const h_d = inputs.buildingHeight / inputs.buildingDepth;
        const { cp, cs } = getCp(h_d);
        cp_barlovento = cp;
        cs_sotavento = cs;
        qe_presion = qb * ce * cp_barlovento;
        qe_succion = qb * ce * cs_sotavento;
    } else { // Nave
        cp_barlovento = inputs.windCpManual;
        qe_presion = qb * ce * cp_barlovento;
    }

    // Snow
    const snowZoneData = CTE.snowLoadBase[inputs.climateZone];
    const sk = inputs.altitude > 200 ? snowZoneData.base + snowZoneData.gradient * (inputs.altitude - 200) : snowZoneData.base;
    let mu = 1.0;
    if (inputs.hasSlidingImpediment) {
        mu = 1.0;
    } else {
        if (inputs.roofSlope <= 30) mu = 1.0;
        else if (inputs.roofSlope >= 60) mu = 0;
        else mu = linearInterpolate(inputs.roofSlope, 30, 1, 60, 0);
    }
    const qn = mu * sk;

    // Use Load
    const useLoad = CTE.useLoads[inputs.useCategory];
    let qk_uniform = useLoad.qk_uniform;
    if (inputs.isAccessArea && (inputs.useCategory === 'A' || inputs.useCategory === 'B')) {
        qk_uniform += 1.0;
    }
    // Note: Balcony linear load is not included in the main uniform load result here.
    
    // Use Load Reduction
    let factor = 1.0;
    if (inputs.reductionElement === 'horizontal' && inputs.tributaryArea > 10) {
        factor = Math.max(0.5, 0.6 + 4 / Math.sqrt(inputs.tributaryArea));
    } else if (inputs.reductionElement === 'vertical' && inputs.numFloors > 2) {
        if(inputs.isDifferentUsers) {
            factor = Math.max(0.7, (2 + (inputs.numFloors - 2)) / inputs.numFloors);
        }
    }
    const finalQk = qk_uniform * factor;
    
    // Thermal
    const tminData = CTE.minTemperatures[inputs.climateZone];
    const tmin = inputs.altitude > 200 ? tminData.base + tminData.gradient * (inputs.altitude - 200) : tminData.base;
    const tmax = CTE.TMAX_SIMPLIFIED;
    const solarIncrement = CTE.solarIncrements[inputs.surfaceColor][inputs.surfaceOrientation];
    const summerVariation = (tmax + solarIncrement) - CTE.TREF_THERMAL;
    const winterVariation = tmin - CTE.TREF_THERMAL;

    return {
        qb,
        ce,
        cp_barlovento,
        cs_sotavento,
        qe_presion,
        qe_succion,
        sk,
        mu,
        qn,
        useLoad: {
            qk_uniform: qk_uniform,
            qk_concentrated: useLoad.qk_concentrated,
            description: `${inputs.useCategory} - ${useLoad.description}`
        },
        reducedUseLoad: {
            factor,
            finalQk,
        },
        thermal: {
            tmax,
            tmin,
            solarIncrement,
            summerVariation,
            winterVariation
        }
    };
};
