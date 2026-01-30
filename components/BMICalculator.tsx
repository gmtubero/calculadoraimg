import React, { useState } from 'react';
import { CalculatorView } from './CalculatorView';
import { HistoryView } from './HistoryView';
import { useBMIHistory } from '../hooks/useBMIHistory';
import { System } from '../types';

export const BMICalculator: React.FC = () => {
  const [activeView, setActiveView] = useState<'calculator' | 'history'>('calculator');
  const { entries, addEntry, removeEntry, clearHistory } = useBMIHistory();

  const handleSaveEntry = (data: { bmi: number; category: string; weight: number; height: number; system: System }) => {
    addEntry({
      date: new Date().toISOString(),
      ...data
    });
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[22px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] w-full max-w-[420px] mx-auto transition-all duration-300 min-h-[600px] flex flex-col">
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-[#2c3e50] text-[1.4rem] font-bold mb-4">Asistente IMC</h1>
        
        {/* Main Navigation Segmented Control */}
        <div className="flex bg-gray-100 p-1 rounded-xl w-full max-w-[240px]">
            <button
                onClick={() => setActiveView('calculator')}
                className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    activeView === 'calculator' 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
            >
                Calculadora
            </button>
            <button
                onClick={() => setActiveView('history')}
                className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                    activeView === 'history' 
                    ? 'bg-white text-black shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
            >
                Historial
            </button>
        </div>
      </div>

      <div className="flex-1 relative">
        {activeView === 'calculator' ? (
          <CalculatorView onSave={handleSaveEntry} />
        ) : (
          <HistoryView 
            entries={entries} 
            onRemove={removeEntry} 
            onClear={clearHistory} 
          />
        )}
      </div>
    </div>
  );
};