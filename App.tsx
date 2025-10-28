import React, { useState } from 'react';
import BeamCalculatorApp from './apps/BeamCalculatorApp';
import LoadCalculatorApp from './apps/LoadCalculatorApp';

type AppType = 'beam' | 'loads';

const App: React.FC = () => {
  const [activeApp, setActiveApp] = useState<AppType>('beam');

  const renderActiveApp = () => {
    switch (activeApp) {
      case 'beam':
        return <BeamCalculatorApp />;
      case 'loads':
        return <LoadCalculatorApp />;
      default:
        return <BeamCalculatorApp />;
    }
  };

  const TabButton: React.FC<{ appType: AppType; label: string; icon: string }> = ({ appType, label, icon }) => (
    <button
      onClick={() => setActiveApp(appType)}
      className={`flex-1 py-3 px-4 text-center font-semibold rounded-t-lg transition-colors duration-300 flex items-center justify-center gap-2 ${
        activeApp === appType
          ? 'bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-600'
      }`}
    >
      <i className={`fas ${icon}`}></i>
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-slate-100 dark:bg-slate-900 font-sans">
      <main className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-sky-600 dark:text-sky-400">Herramientas de Cálculo Estructural</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Según el Código Técnico de la Edificación (CTE)</p>
        </header>

        <div className="flex">
          <TabButton appType="beam" label="Predimensionado de Vigas" icon="fa-ruler-combined" />
          <TabButton appType="loads" label="Calculadora de Cargas" icon="fa-wind" />
        </div>
        
        <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-b-2xl overflow-hidden">
          {renderActiveApp()}
        </div>

        <footer className="text-center mt-8 text-sm text-slate-500 dark:text-slate-400">
            <p>Herramienta de ayuda. Los resultados deben ser verificados por un ingeniero cualificado.</p>
            <p>&copy; {new Date().getFullYear()} - Creado por un Ingeniero Frontend experto en Gemini.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
