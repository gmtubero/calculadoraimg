import React from 'react';

interface GaugeProps {
  bmi: number;
}

export const Gauge: React.FC<GaugeProps> = ({ bmi }) => {
  // BMI scale usually ranges from ~15 to ~40 for this visualization
  const minScale = 15;
  const maxScale = 40;
  
  let percentage = ((bmi - minScale) / (maxScale - minScale)) * 100;
  percentage = Math.max(0, Math.min(100, percentage));

  return (
    <div className="relative h-3.5 rounded-full mt-4 mb-6 overflow-hidden w-full">
      {/* Gradient Background representing categories */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: `linear-gradient(to right, 
            #3498db 0%, #3498db 18.5%, 
            #34c759 18.5%, #34c759 25%, 
            #ff9500 25%, #ff9500 30%, 
            #ff3b30 30%, #ff3b30 100%)`
        }}
      />
      
      {/* Marker */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-black border border-white shadow-md transform -translate-x-1/2 transition-all duration-500 cubic-bezier(0.2, 0.8, 0.2, 1)"
        style={{ left: `${percentage}%` }}
      />
    </div>
  );
};