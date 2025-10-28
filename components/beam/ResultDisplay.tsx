import React from 'react';
import { CalculationResult } from '../../types';

interface ResultDisplayProps {
  result: CalculationResult;
}

const CheckIcon: React.FC<{ checked: boolean }> = ({ checked }) => {
    const iconClass = checked ? 'fa-check-circle text-green-500' : 'fa-times-circle text-red-500';
    return <i className={`fas ${iconClass} mr-2`}></i>;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const { recommendedProfile, requiredWply, requiredIy, ulsCheck, slsCheck, error } = result;

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-slate-700 dark:text-slate-200">Resultados del Cálculo</h2>
      {error ? (
        <div className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-4 rounded-md" role="alert">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      ) : recommendedProfile ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-sky-100 dark:bg-sky-900/50 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300 mb-2">Perfil Óptimo Recomendado</h3>
            <p className="text-4xl font-extrabold text-sky-600 dark:text-sky-400">{recommendedProfile.name}</p>
             <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{`Masa: ${recommendedProfile.mass} kg/m`}</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300 mb-4">Verificaciones</h3>
            <ul className="space-y-3">
              <li className="flex justify-between items-center">
                <span className="font-medium"><CheckIcon checked={ulsCheck} /> Estado Límite Último (ELU)</span>
                <span className={`font-mono px-2 py-1 rounded text-sm ${ulsCheck ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300'}`}>
                  {recommendedProfile.Wply.toFixed(2)} ≥ {requiredWply.toFixed(2)} cm³
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="font-medium"><CheckIcon checked={slsCheck} /> Estado Límite de Servicio (ELS)</span>
                 <span className={`font-mono px-2 py-1 rounded text-sm ${slsCheck ? 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300'}`}>
                  {recommendedProfile.Iy.toFixed(2)} ≥ {requiredIy.toFixed(2)} cm⁴
                </span>
              </li>
            </ul>
          </div>
        </div>
      ) : (
         <div className="bg-yellow-100 dark:bg-yellow-900/50 border-l-4 border-yellow-500 text-yellow-700 dark:text-yellow-300 p-4 rounded-md" role="alert">
          <p className="font-bold">Información</p>
          <p>No se ha podido calcular un resultado. Por favor, verifique los datos de entrada.</p>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;
