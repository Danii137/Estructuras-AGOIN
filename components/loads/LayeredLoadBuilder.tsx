import React, { useState, useEffect, useCallback } from 'react';
import { ConstructionLayer } from '../../types';
import * as CTE from '../../data/cteData';

interface LayeredLoadBuilderProps {
  value: number;
  onChange: (newTotal: number) => void;
}

const LayeredLoadBuilder: React.FC<LayeredLoadBuilderProps> = ({ value, onChange }) => {
  const categories = ['Personalizado', ...Object.keys(CTE.permanentLoadLayers)];
  const [addedLayers, setAddedLayers] = useState<ConstructionLayer[]>([]);
  
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[1]);
  const [selectedLayerName, setSelectedLayerName] = useState<string>('');

  const [customName, setCustomName] = useState<string>('');
  const [customWeight, setCustomWeight] = useState<number>(0);

  useEffect(() => {
    // Initialize with the value from props, if it's the first render and layers are empty
    if (value > 0 && addedLayers.length === 0) {
      setAddedLayers([{ name: 'Carga base inicial', weight: value, isCustom: true }]);
    }
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount

  useEffect(() => {
    const total = addedLayers.reduce((sum, layer) => sum + layer.weight, 0);
    onChange(total);
  }, [addedLayers, onChange]);
  
  useEffect(() => {
    if (selectedCategory !== 'Personalizado') {
      setSelectedLayerName(CTE.permanentLoadLayers[selectedCategory][0].name);
    }
  }, [selectedCategory]);

  const handleAddLayer = () => {
    if (selectedCategory === 'Personalizado') {
        if (customName && customWeight > 0) {
            setAddedLayers([...addedLayers, { name: customName, weight: customWeight, isCustom: true }]);
            setCustomName('');
            setCustomWeight(0);
        }
    } else {
        const layerData = CTE.permanentLoadLayers[selectedCategory].find(l => l.name === selectedLayerName);
        if (layerData) {
            setAddedLayers([...addedLayers, layerData]);
        }
    }
  };

  const handleRemoveLayer = (indexToRemove: number) => {
    setAddedLayers(addedLayers.filter((_, index) => index !== indexToRemove));
  };
  
  const totalWeight = addedLayers.reduce((sum, layer) => sum + layer.weight, 0);

  return (
    <div className="space-y-4">
      {/* --- Layer Selection --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
        <div className="md:col-span-1">
             <label className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm block">Categoría</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full p-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
        </div>

        {selectedCategory === 'Personalizado' ? (
            <div className="md:col-span-2 grid grid-cols-2 gap-2">
                 <div>
                    <label className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm block">Descripción</label>
                    <input type="text" value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="Ej: Falso techo" className="w-full p-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md" />
                 </div>
                 <div>
                    <label className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm block">Peso (kN/m²)</label>
                    <input type="number" value={customWeight} onChange={(e) => setCustomWeight(parseFloat(e.target.value))} step="0.01" min="0" className="w-full p-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md" />
                 </div>
            </div>
        ) : (
            <div className="md:col-span-2">
                 <label className="mb-1 font-semibold text-slate-600 dark:text-slate-300 text-sm block">Elemento Constructivo</label>
                <select value={selectedLayerName} onChange={e => setSelectedLayerName(e.target.value)} className="w-full p-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md">
                    {CTE.permanentLoadLayers[selectedCategory]?.map(layer => <option key={layer.name} value={layer.name}>{layer.name}</option>)}
                </select>
            </div>
        )}
        
        <div className="md:col-span-3 flex justify-end">
            <button type="button" onClick={handleAddLayer} className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-4 rounded-md transition-colors flex items-center gap-2">
                <i className="fas fa-plus-circle"></i>Añadir Capa
            </button>
        </div>
      </div>

      {/* --- Added Layers List --- */}
      <div>
        <h4 className="font-semibold text-slate-600 dark:text-slate-300 mb-2">Capas Añadidas:</h4>
        {addedLayers.length > 0 ? (
          <ul className="space-y-2">
            {addedLayers.map((layer, index) => (
              <li key={index} className="flex justify-between items-center p-2 bg-slate-100 dark:bg-slate-700 rounded-md">
                <span>{layer.name}</span>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm px-2 py-1 bg-white dark:bg-slate-600 rounded">{layer.weight.toFixed(2)} kN/m²</span>
                  <button type="button" onClick={() => handleRemoveLayer(index)} className="text-red-500 hover:text-red-700">
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No hay capas añadidas. Seleccione y añada elementos para calcular el peso propio.</p>
        )}
      </div>

      {/* --- Total Weight Display --- */}
      <div className="text-right p-4 bg-slate-200 dark:bg-slate-900/50 rounded-lg">
        <span className="font-bold text-lg text-slate-700 dark:text-slate-200">Peso Propio Total (Gk): </span>
        <span className="font-extrabold text-2xl text-sky-600 dark:text-sky-400">{totalWeight.toFixed(2)} kN/m²</span>
      </div>
    </div>
  );
};

export default LayeredLoadBuilder;
