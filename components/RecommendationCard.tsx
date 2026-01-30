import React from 'react';
import { Recommendation } from '../types';

interface RecommendationCardProps {
  data: Recommendation;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ data }) => {
  return (
    <div className="bg-[#f2f2f7] p-5 rounded-2xl text-left mt-6 animate-fade-in-up">
      <span className="font-bold block mb-2 text-black text-lg">
        {data.title}
      </span>
      <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
        {data.text}
      </p>
      <a
        href={data.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-white font-semibold py-3 rounded-xl transition-opacity hover:opacity-90 active:scale-[0.98] transform duration-150"
        style={{ backgroundColor: data.color }}
      >
        Ver Recetas
      </a>
    </div>
  );
};