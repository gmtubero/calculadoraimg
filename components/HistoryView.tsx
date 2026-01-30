import React, { useState, useMemo } from 'react';
import { HistoryEntry } from '../types';
import { HistoryChart } from './HistoryChart';

interface HistoryViewProps {
  entries: HistoryEntry[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ entries, onRemove, onClear }) => {
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });
  }, [entries, sortOrder]);

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('es-ES', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryColor = (bmi: number) => {
     if (bmi < 18.5) return 'text-[#3498db]';
     if (bmi < 25) return 'text-[#34c759]';
     if (bmi < 30) return 'text-[#ff9500]';
     return 'text-[#ff3b30]';
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Historial</h2>
        <div className="flex gap-2">
            <button
                onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
                className="text-xs font-medium text-[#007aff] bg-blue-50 px-2 py-1 rounded"
            >
                {sortOrder === 'newest' ? 'Más Recientes' : 'Más Antiguos'}
            </button>
            {entries.length > 0 && (
                <button
                    onClick={() => {
                        if(confirm('¿Borrar todo el historial?')) onClear();
                    }}
                    className="text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded"
                >
                    Borrar
                </button>
            )}
        </div>
      </div>

      <HistoryChart entries={entries} />

      <div className="space-y-3">
        {sortedEntries.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No hay historial aún. Calcula tu IMC para guardar resultados.
          </div>
        ) : (
          sortedEntries.map((entry) => (
            <div key={entry.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <div className="text-xs text-gray-400 font-medium mb-1">{formatDate(entry.date)}</div>
                <div className="flex items-baseline gap-2">
                    <span className={`text-2xl font-bold ${getCategoryColor(entry.bmi)}`}>
                        {entry.bmi.toFixed(1).replace('.', ',')}
                    </span>
                    <span className="text-sm text-gray-600 font-medium">
                        {entry.category}
                    </span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                    {entry.weight} {entry.system === 'metric' ? 'kg' : 'lb'} • {entry.height} {entry.system === 'metric' ? 'cm' : 'pies'}
                </div>
              </div>
              <button
                onClick={() => onRemove(entry.id)}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                aria-label="Borrar entrada"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};