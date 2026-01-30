import React, { useMemo } from 'react';
import { HistoryEntry } from '../types';

interface HistoryChartProps {
  entries: HistoryEntry[];
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ entries }) => {
  // Sort by date ascending for the chart
  const data = useMemo(() => {
    return [...entries]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-10); // Show last 10 entries to keep it readable
  }, [entries]);

  if (data.length < 2) {
    return (
      <div className="h-40 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-400 text-sm">
        Datos insuficientes para el gráfico
      </div>
    );
  }

  const width = 100;
  const height = 50;
  const padding = 5;

  // Determine scales
  const bmIs = data.map(d => d.bmi);
  const minBMI = Math.min(...bmIs) - 1;
  const maxBMI = Math.max(...bmIs) + 1;
  const range = maxBMI - minBMI || 1; // avoid divide by zero

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
    const y = height - padding - ((d.bmi - minBMI) / range) * (height - 2 * padding);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="mb-6 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-gray-900 font-semibold mb-3 text-sm">Tendencia IMC (Últimos 10)</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible" style={{ maxHeight: '150px' }}>
        {/* Background Grid */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#f0f0f0" strokeWidth="0.5" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#f0f0f0" strokeWidth="0.5" />
        
        {/* The Line */}
        <polyline
          fill="none"
          stroke="#007aff"
          strokeWidth="1.5"
          points={points}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Points */}
        {data.map((d, i) => {
           const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
           const y = height - padding - ((d.bmi - minBMI) / range) * (height - 2 * padding);
           return (
             <circle 
                key={d.id} 
                cx={x} 
                cy={y} 
                r="1.5" 
                fill="white" 
                stroke="#007aff" 
                strokeWidth="1" 
             />
           );
        })}
      </svg>
    </div>
  );
};