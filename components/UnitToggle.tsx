import React from 'react';
import { System } from '../types';

interface UnitToggleProps {
  system: System;
  onToggle: (system: System) => void;
}

export const UnitToggle: React.FC<UnitToggleProps> = ({ system, onToggle }) => {
  return (
    <div className="flex justify-center mb-6 bg-[#e9e9eb] rounded-[9px] p-[2px] relative cursor-pointer h-9 select-none">
      {/* Animated Background */}
      <div
        className={`absolute top-[2px] bottom-[2px] w-[calc(50%-2px)] bg-white rounded-[7px] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.4,0.0,0.2,1)] ${
          system === 'metric' ? 'left-[2px]' : 'left-[calc(50%)]'
        }`}
      />

      {/* Metric Option */}
      <div
        onClick={() => onToggle('metric')}
        className={`flex-1 flex items-center justify-center z-10 text-[13px] font-medium transition-colors duration-300 ${
          system === 'metric' ? 'text-black font-semibold' : 'text-gray-500'
        }`}
      >
        Kg / cm
      </div>

      {/* Imperial Option */}
      <div
        onClick={() => onToggle('imperial')}
        className={`flex-1 flex items-center justify-center z-10 text-[13px] font-medium transition-colors duration-300 ${
          system === 'imperial' ? 'text-black font-semibold' : 'text-gray-500'
        }`}
      >
        Lb / pies
      </div>
    </div>
  );
};