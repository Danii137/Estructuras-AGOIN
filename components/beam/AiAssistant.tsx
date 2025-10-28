import React, { useState, useCallback } from 'react';
import { BeamInput, CalculationResult } from '../../types';
import { getCalculationExplanation } from '../../services/geminiService';

interface AiAssistantProps {
  inputs: BeamInput;
  result: CalculationResult;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ inputs, result }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGetExplanation = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setExplanation('');
    try {
      const response = await getCalculationExplanation(inputs, result);
      setExplanation(response);
    } catch (err) {
      setError('No se pudo obtener la explicación del asistente de IA.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputs, result]);
  
  // Basic markdown to HTML renderer
  const renderMarkdown = (text: string) => {
    let html = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italics
        .replace(/`([^`]+)`/g, '<code class="bg-slate-200 dark:bg-slate-700 px-1 rounded">$1</code>') // Inline code
        .replace(/(\d+\.\s.*)/g, '<li class="ml-4">$1</li>') // List items (simple version)
        .replace(/\n/g, '<br />'); // Newlines
    return { __html: html };
  };

  return (
    <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-8">
      <div className="text-center">
        <button
          onClick={handleGetExplanation}
          disabled={isLoading}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
        >
          {isLoading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Generando Explicación...
            </>
          ) : (
            <>
              <i className="fas fa-robot"></i>
              Explicación con IA (Gemini)
            </>
          )}
        </button>
      </div>

      {explanation && (
        <div className="mt-6 p-6 bg-white dark:bg-slate-800/80 rounded-lg shadow-inner prose prose-slate dark:prose-invert max-w-none">
          <div dangerouslySetInnerHTML={renderMarkdown(explanation)} />
        </div>
      )}
      {error && (
        <p className="mt-4 text-center text-red-500">{error}</p>
      )}
    </div>
  );
};

export default AiAssistant;
