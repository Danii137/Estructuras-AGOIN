import React, { useState, useMemo, useEffect } from 'react';
import Accordion from '../components/loads/Accordion';
import LayeredLoadBuilder from '../components/loads/LayeredLoadBuilder';
import { LoadCalculatorInputs, LoadCalculatorResults, UseCategoryKey } from '../types';
import * as CTE from '../data/cteData';
import * as Service from '../services/loadCalculatorService';

const LoadCalculatorApp: React.FC = () => {
    const [inputs, setInputs] = useState<LoadCalculatorInputs>({
        windZone: 'B',
        climateZone: 'Z1',
        altitude: 500,
        buildingHeight: 15,
        buildingDepth: 20,
        roughness: 'IV',
        constructionType: 'pisos',
        selfWeight: 5,
        useCategory: 'A',
        isAccessArea: false,
        isBalcony: false,
        reductionElement: 'horizontal',
        tributaryArea: 30,
        numFloors: 1,
        isDifferentUsers: true,
        windPointHeight: 15,
        windCpManual: 0.8,
        roofSlope: 20,
        hasSlidingImpediment: false,
        surfaceColor: 'claro',
        surfaceOrientation: 'sur_oeste',
        considerAccidental: false,
        accidentalType: 'impact',
    });

    const [reportVisible, setReportVisible] = useState(false);
    const [snowZoneSuggestion, setSnowZoneSuggestion] = useState<string>('');

    useEffect(() => {
        const alt = inputs.altitude;
        if (alt < 400) {
            setSnowZoneSuggestion('Zonas probables: Z1, Z2. Verifique el mapa del CTE.');
        } else if (alt < 800) {
            setSnowZoneSuggestion('Zonas probables: Z2, Z3, Z4. Verifique el mapa del CTE.');
        } else if (alt < 1500) {
            setSnowZoneSuggestion('Zonas probables: Z4, Z5. Verifique el mapa del CTE.');
        } else {
            setSnowZoneSuggestion('Zonas probables: Z5, Z6. Verifique el mapa del CTE.');
        }
    }, [inputs.altitude]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setInputs(prev => ({...prev, [name]: checked}));
        } else {
            const isNumeric = ['altitude', 'buildingHeight', 'buildingDepth', 'tributaryArea', 'numFloors', 'windPointHeight', 'windCpManual', 'roofSlope'].includes(name);
            setInputs(prev => ({ ...prev, [name]: isNumeric ? parseFloat(value) : value }));
        }
    };
    
    const handleSelfWeightChange = (newWeight: number) => {
        setInputs(prev => ({...prev, selfWeight: newWeight}));
    };

    const results = useMemo<LoadCalculatorResults>(() => Service.calculateAllLoads(inputs), [inputs]);

    const renderReport = () => (
        <div className="bg-slate-50 dark:bg-slate-900/50 p-8 space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-center text-slate-700 dark:text-slate-200">Informe de Cargas Estructurales (CTE DB SE-AE)</h2>
            
            <div>
                <h3 className="font-bold text-lg text-sky-600 dark:text-sky-400 border-b pb-2 mb-2">Datos Generales</h3>
                <p><strong>Ubicación:</strong> Zona Eólica {inputs.windZone}, Zona Climática {inputs.climateZone}, Altitud {inputs.altitude} m</p>
                <p><strong>Edificio:</strong> Entorno {inputs.roughness}, Altura Analizada {inputs.windPointHeight} m</p>
            </div>
            
            <h3 className="font-bold text-lg text-sky-600 dark:text-sky-400 border-b pb-2 mb-2">Resumen de Acciones</h3>
            
            <div>
                <h4 className="font-semibold text-slate-600 dark:text-slate-300">1. Acciones Permanentes</h4>
                <p><strong>Peso Propio (Gk):</strong> {inputs.selfWeight.toFixed(2)} kN/m²</p>
            </div>

            <div>
                <h4 className="font-semibold text-slate-600 dark:text-slate-300">2. Acciones Variables</h4>
                <ul className="list-disc list-inside space-y-2 pl-2">
                    <li><strong>Sobrecarga de Uso (Qk):</strong>
                        <p className="pl-4">Categoría de Uso: {results.useLoad.description}</p>
                        <p className="pl-4">Carga Uniforme: {results.useLoad.qk_uniform.toFixed(2)} kN/m², Carga Concentrada: {results.useLoad.qk_concentrated.toFixed(2)} kN</p>
                        <p className="pl-4">Coeficiente de Reducción: {results.reducedUseLoad.factor.toFixed(2)}</p>
                        <p className="pl-4 font-semibold">Carga Uniforme Reducida: {results.reducedUseLoad.finalQk.toFixed(2)} kN/m²</p>
                    </li>
                    <li><strong>Acción del Viento (Qe):</strong>
                        <p className="pl-4">Presión Dinámica (qb): {results.qb.toFixed(2)} kN/m²</p>
                        <p className="pl-4">Coeficiente de Exposición (ce): {results.ce.toFixed(2)}</p>
                        {inputs.constructionType === 'pisos' ? (
                            <>
                                <p className="pl-4">Coeficiente de Presión (cp, barlovento): {results.cp_barlovento.toFixed(2)}</p>
                                <p className="pl-4">Coeficiente de Succión (cs, sotavento): {results.cs_sotavento.toFixed(2)}</p>
                                <p className="pl-4 font-semibold">Presión (qe): {results.qe_presion.toFixed(2)} kN/m², Succión (qe): {results.qe_succion.toFixed(2)} kN/m²</p>
                            </>
                        ) : (
                             <p className="pl-4 font-semibold">Presión Estática (qe): {results.qe_presion.toFixed(2)} kN/m² (con cp manual)</p>
                        )}
                    </li>
                    <li><strong>Carga de Nieve (Qn):</strong>
                        <p className="pl-4">Carga base (sk): {results.sk.toFixed(2)} kN/m²</p>
                        <p className="pl-4">Coeficiente de Forma (µ): {results.mu.toFixed(2)}</p>
                        <p className="pl-4 font-semibold">Carga de Nieve sobre Cubierta (qn): {results.qn.toFixed(2)} kN/m²</p>
                    </li>
                    <li><strong>Acción Térmica:</strong>
                        <p className="pl-4">Variación en Verano: +{results.thermal.summerVariation.toFixed(1)} ºC</p>
                        <p className="pl-4">Variación en Invierno: {results.thermal.winterVariation.toFixed(1)} ºC</p>
                    </li>
                </ul>
            </div>
            
            {inputs.considerAccidental && (
                 <div>
                    <h4 className="font-semibold text-slate-600 dark:text-slate-300">3. Acciones Accidentales</h4>
                    {inputs.accidentalType === 'impact' && (
                        <p><strong>Impacto de Vehículo (no simultáneo):</strong> Fuerza Paralela: 50 kN, Fuerza Perpendicular: 25 kN</p>
                    )}
                    {inputs.accidentalType === 'fire' && (
                        <p><strong>Cargas de Bomberos (no simultáneas):</strong> Acción Superficial: 20 kN/m² (en 3x8 m), Acción Local: 100 kN (en círculo Ø20 cm)</p>
                    )}
                </div>
            )}
            
            <div className="text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
                <p><strong>Nota:</strong> Este informe no calcula acciones sísmicas (NCSR), pretensado (EHE-08), ni acciones sobre aparatos elevadores, puentes grúa, silos o tanques.</p>
                <p className="mt-2">*Este informe ha sido generado como una herramienta de ayuda y no sustituye el juicio de un ingeniero cualificado. Los valores se basan en el DB SE-AE (2009).*</p>
            </div>
            <button onClick={() => setReportVisible(false)} className="w-full mt-4 bg-slate-500 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg">Cerrar Informe</button>
        </div>
    );

    const renderForm = () => (
        <div className="p-8">
            <header className="text-center mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-200">Calculadora de Cargas CTE</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Determinación de acciones en la edificación según DB SE-AE.</p>
            </header>
            <Accordion title="1. Datos de Localización y Edificio">
                <div className="grid md:grid-cols-2 gap-4">
                    <SelectGroup label="Zona Eólica" name="windZone" value={inputs.windZone} onChange={handleInputChange} options={CTE.windZones.map(z => ({value: z.zone, label: `Zona ${z.zone}`}))} />
                    <div>
                        <SelectGroup label="Zona Climática (Nieve)" name="climateZone" value={inputs.climateZone} onChange={handleInputChange} options={Object.keys(CTE.snowLoadBase).map(z => ({value: z, label: `Zona ${z.replace('Z','')}`}))} />
                        {snowZoneSuggestion && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic">{snowZoneSuggestion}</p>
                        )}
                    </div>
                    <InputGroup label="Altitud (msnm)" name="altitude" type="number" value={inputs.altitude} onChange={handleInputChange} unit="m" />
                    <SelectGroup label="Grado de Aspereza" name="roughness" value={inputs.roughness} onChange={handleInputChange} options={CTE.roughnessCategories.map(r => ({value: r.category, label: `${r.category} - ${r.description}`}))} />
                    <InputGroup label="Altura total edificio (h)" name="buildingHeight" type="number" value={inputs.buildingHeight} onChange={handleInputChange} unit="m" />
                    <InputGroup label="Fondo edificio (d)" name="buildingDepth" type="number" value={inputs.buildingDepth} onChange={handleInputChange} unit="m" />
                    <SelectGroup label="Tipo de Construcción" name="constructionType" value={inputs.constructionType} onChange={handleInputChange} options={[{value: 'pisos', label: 'Edificio de pisos'}, {value: 'nave', label: 'Nave/Construcción diáfana'}]} />
                </div>
            </Accordion>
            <Accordion title="2. Acciones Permanentes (Peso Propio)">
                <LayeredLoadBuilder value={inputs.selfWeight} onChange={handleSelfWeightChange} />
            </Accordion>
            <Accordion title="3. Acciones Variables (Sobrecargas de Uso)">
                 <SelectGroup label="Categoría de Uso" name="useCategory" value={inputs.useCategory} onChange={handleInputChange} options={Object.entries(CTE.useLoads).map(([key, val])=> ({value: key, label: `${key} - ${val.description}`}))}/>
                 <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" name="isAccessArea" checked={inputs.isAccessArea} onChange={handleInputChange} className="h-4 w-4 rounded" /> Zona de acceso (Cat. A, B)
                        </label>
                        <label className="flex items-center gap-2 mt-2">
                            <input type="checkbox" name="isBalcony" checked={inputs.isBalcony} onChange={handleInputChange} className="h-4 w-4 rounded" /> Balcón volado
                        </label>
                    </div>
                    <div>
                        <SelectGroup label="Reducción para elemento" name="reductionElement" value={inputs.reductionElement} onChange={handleInputChange} options={[{value: 'horizontal', label: 'Horizontal'}, {value: 'vertical', label: 'Vertical'}]} />
                        {inputs.reductionElement === 'horizontal' ? 
                            <InputGroup label="Área tributaria" name="tributaryArea" type="number" value={inputs.tributaryArea} onChange={handleInputChange} unit="m²" /> :
                            <>
                                <InputGroup label="Nº de plantas" name="numFloors" type="number" value={inputs.numFloors} onChange={handleInputChange} unit="plantas" />
                                <label className="flex items-center gap-2 mt-2 text-sm">
                                    <input type="checkbox" name="isDifferentUsers" checked={inputs.isDifferentUsers} onChange={handleInputChange} className="h-4 w-4 rounded" /> Plantas de diferentes usuarios
                                </label>
                            </>
                        }
                    </div>
                 </div>
            </Accordion>
            <Accordion title="4. Acciones Variables (Viento)">
                <InputGroup label="Altura del punto considerado (z)" name="windPointHeight" type="number" value={inputs.windPointHeight} onChange={handleInputChange} unit="m" />
                {inputs.constructionType === 'nave' &&
                    <InputGroup label="Coeficiente eólico manual (cp)" name="windCpManual" type="number" value={inputs.windCpManual} onChange={handleInputChange} unit="" tooltip="Para naves, introduzca el 'cp' según las tablas D.3 a D.13 del CTE." />
                }
            </Accordion>
            <Accordion title="5. Acciones Variables (Nieve)">
                 <InputGroup label="Inclinación de cubierta" name="roofSlope" type="number" value={inputs.roofSlope} onChange={handleInputChange} unit="°" />
                 <label className="flex items-center gap-2 mt-2">
                    <input type="checkbox" name="hasSlidingImpediment" checked={inputs.hasSlidingImpediment} onChange={handleInputChange} className="h-4 w-4 rounded" /> Con impedimento al deslizamiento
                </label>
            </Accordion>
            <Accordion title="6. Acciones Variables (Térmicas)">
                 <SelectGroup label="Color de la superficie" name="surfaceColor" value={inputs.surfaceColor} onChange={handleInputChange} options={[{value: 'muy_claro', label: 'Muy claro'}, {value: 'claro', label: 'Claro'}, {value: 'oscuro', label: 'Oscuro'}]} />
                 <SelectGroup label="Orientación" name="surfaceOrientation" value={inputs.surfaceOrientation} onChange={handleInputChange} options={[{value: 'norte_este', label: 'Norte/Este'}, {value: 'sur_oeste', label: 'Sur/Oeste'}]} />
            </Accordion>
            <Accordion title="7. Acciones Accidentales">
                 <label className="flex items-center gap-2">
                    <input type="checkbox" name="considerAccidental" checked={inputs.considerAccidental} onChange={handleInputChange} className="h-4 w-4 rounded" /> Considerar acciones accidentales
                </label>
                {inputs.considerAccidental &&
                    <SelectGroup label="Tipo de acción accidental" name="accidentalType" value={inputs.accidentalType} onChange={handleInputChange} options={[{value: 'impact', label: 'Impacto de vehículo'}, {value: 'fire', label: 'Actuación de bomberos'}]} />
                }
            </Accordion>
            <div className="flex justify-center mt-8">
                <button onClick={() => setReportVisible(true)} className="w-full md:w-1/2 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition-transform duration-300 ease-in-out hover:scale-105 flex items-center justify-center gap-2">
                    <i className="fas fa-file-alt"></i>
                    Generar Informe de Cargas
                </button>
            </div>
        </div>
    );

    return reportVisible ? renderReport() : renderForm();
};

// Helper components for the form
const InputGroup: React.FC<{ label: string; name: string; type: string; value: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; unit: string; tooltip?: string }> = ({ label, name, type, value, onChange, unit, tooltip }) => (
    <div className="flex flex-col">
        <label htmlFor={name} className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm flex items-center gap-1">{label}
         {tooltip && <i className="fas fa-info-circle text-xs text-slate-400" title={tooltip}></i>}
        </label>
        <div className="flex">
            <input type={type} name={name} value={value} onChange={onChange} className="w-full p-2 bg-slate-100 dark:bg-slate-700 border-l border-t border-b border-slate-300 dark:border-slate-600 rounded-l-md focus:outline-none focus:ring-2 focus:ring-sky-500" step="any" min="0" />
            <span className="inline-flex items-center px-3 rounded-r-md border-r border-t border-b border-slate-300 dark:border-slate-600 bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-300 text-sm">{unit}</span>
        </div>
    </div>
);

const SelectGroup: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; options: { value: string; label: string }[] }> = ({ label, name, value, onChange, options }) => (
    <div className="flex flex-col">
        <label htmlFor={name} className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm">{label}</label>
        <select name={name} value={value} onChange={onChange} className="w-full p-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500">
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);


export default LoadCalculatorApp;