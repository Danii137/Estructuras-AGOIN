import React, { useState } from 'react';
import { BeamInput, CalculationResult, SteelGrade, DeflectionLimit, ProfileType } from '../types';
import { calculateBeam } from '../services/beamCalculator';
import InputGroup from '../components/beam/InputGroup';
import SelectGroup from '../components/beam/SelectGroup';
import ResultDisplay from '../components/beam/ResultDisplay';
import AiAssistant from '../components/beam/AiAssistant';

const BeamCalculatorApp: React.FC = () => {
  const [inputs, setInputs] = useState<BeamInput>({
    span: 5,
    permanentLoad: 10,
    variableLoad: 15,
    steelGrade: SteelGrade.S275,
    deflectionLimit: DeflectionLimit.L300,
    profileType: ProfileType.IPE,
  });
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: name === 'steelGrade' || name === 'deflectionLimit' || name === 'profileType' ? value : parseFloat(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate a brief calculation delay for better UX
    setTimeout(() => {
      const calculationResult = calculateBeam(inputs);
      setResult(calculationResult);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="p-8">
        <header className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-200">Predimensionado de Vigas de Acero</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Herramienta para el ELU y ELS de vigas biapoyadas.</p>
        </header>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <InputGroup
            label="Longitud de la viga (L)"
            name="span"
            value={inputs.span}
            onChange={handleInputChange}
            unit="m"
            icon="fas fa-ruler-horizontal"
            />
            <InputGroup
            label="Carga Permanente (Gk)"
            name="permanentLoad"
            value={inputs.permanentLoad}
            onChange={handleInputChange}
            unit="kN/m"
            icon="fas fa-weight-hanging"
            />
            <InputGroup
            label="Carga Variable (Qk)"
            name="variableLoad"
            value={inputs.variableLoad}
            onChange={handleInputChange}
            unit="kN/m"
            icon="fas fa-users"
            />
            <SelectGroup
            label="Calidad del Acero"
            name="steelGrade"
            value={inputs.steelGrade}
            onChange={handleInputChange}
            options={Object.values(SteelGrade).map(grade => ({ value: grade, label: grade }))}
            icon="fas fa-industry"
            />
             <SelectGroup
            label="Tipo de Perfil"
            name="profileType"
            value={inputs.profileType}
            onChange={handleInputChange}
            options={Object.values(ProfileType).map(type => ({ value: type, label: type }))}
            icon="fas fa-shapes"
            />
            <SelectGroup
            label="Límite de Flecha"
            name="deflectionLimit"
            value={inputs.deflectionLimit}
            onChange={handleInputChange}
            options={Object.values(DeflectionLimit).map(limit => ({ value: limit, label: limit.replace('L', 'L/') }))}
            icon="fas fa-arrow-down"
            />
            <div className="md:col-span-2 flex justify-center">
                <button type="submit" disabled={isLoading} className="w-full md:w-1/2 mt-4 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {isLoading ? (
                    <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Calculando...
                    </>
                ) : (
                    <>
                    <i className="fas fa-calculator"></i>
                    Calcular Perfil
                    </>
                )}
                </button>
            </div>
        </form>
      
      {result && (
        <div className="bg-slate-50 dark:bg-slate-900/50 p-8 -m-8 mt-0 border-t border-slate-200 dark:border-slate-700">
          <ResultDisplay result={result} />
          <AiAssistant inputs={inputs} result={result} />
        </div>
      )}
    </div>
  );
};

export default BeamCalculatorApp;