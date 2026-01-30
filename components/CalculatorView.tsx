import React, { useState, useEffect, useCallback } from 'react';
import { System, BMIData, Recommendation } from '../types';
import { UnitToggle } from './UnitToggle';
import { Gauge } from './Gauge';
import { RecommendationCard } from './RecommendationCard';

const RECOMMENDATIONS: Record<string, Omit<Recommendation, 'color' | 'category'>> = {
  underweight: {
    title: "💡 Ganar Masa Muscular",
    text: "Necesitas un superávit calórico de calidad. Enfócate en proteínas y grasas saludables.",
    url: "https://www.google.com/search?q=recetas+saludables+para+ganar+peso+muscular"
  },
  healthy: {
    title: "✅ Mantener Salud",
    text: "Tu peso es ideal. Sigue con una dieta balanceada rica en vegetales y proteínas.",
    url: "https://www.google.com/search?q=recetas+balanceadas+y+saludables+semanales"
  },
  overweight: {
    title: "⚖️ Controlar Peso",
    text: "Reduce carbohidratos simples. Usa el horno o airfryer y aumenta el consumo de agua.",
    url: "https://www.google.com/search?q=recetas+bajas+en+calorias+y+saciantes"
  },
  obesity: {
    title: "❤️ Cuidar Salud",
    text: "Prioriza verduras verdes y evita azúcar. Intenta reducir porciones gradualmente.",
    url: "https://www.google.com/search?q=recetas+hipocaloricas+saludables+con+verduras"
  }
};

const COLORS = {
  underweight: '#3498db',
  healthy: '#34c759',
  overweight: '#ff9500',
  obesity: '#ff3b30',
};

interface CalculatorViewProps {
    onSave: (data: { bmi: number, category: string, weight: number, height: number, system: System }) => void;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({ onSave }) => {
  const [system, setSystem] = useState<System>('metric');
  const [weightStr, setWeightStr] = useState('');
  const [heightStr, setHeightStr] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('m');
  const [result, setResult] = useState<BMIData | null>(null);
  const [saved, setSaved] = useState(false);

  // Helper to safely parse localized numbers (handling comma vs dot)
  const parseInput = (val: string): number => {
    if (!val) return 0;
    const cleanVal = val.replace(/,/g, '.');
    return parseFloat(cleanVal);
  };

  const calculateBMI = useCallback(() => {
    const w = parseInput(weightStr);
    const h = parseInput(heightStr);
    setSaved(false); // Reset save state on change

    if (!w || !h || w <= 0 || h <= 0) {
      setResult(null);
      return;
    }

    let bmi = 0;
    if (system === 'metric') {
      bmi = w / Math.pow(h / 100, 2);
    } else {
      const heightInInches = h * 12;
      bmi = (703 * w) / Math.pow(heightInInches, 2);
    }

    if (bmi > 0 && bmi < 100) {
      let category = '';
      let color = '';
      let recBase;

      if (bmi < 18.5) {
        category = 'Bajo Peso';
        color = COLORS.underweight;
        recBase = RECOMMENDATIONS.underweight;
      } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Peso Saludable';
        color = COLORS.healthy;
        recBase = RECOMMENDATIONS.healthy;
      } else if (bmi >= 25 && bmi < 30) {
        category = 'Sobrepeso';
        color = COLORS.overweight;
        recBase = RECOMMENDATIONS.overweight;
      } else {
        category = 'Obesidad';
        color = COLORS.obesity;
        recBase = RECOMMENDATIONS.obesity;
      }

      setResult({
        value: bmi,
        category,
        color,
        recommendation: {
          ...recBase,
          color,
          category
        }
      });
    } else {
      setResult(null);
    }
  }, [weightStr, heightStr, system]);

  useEffect(() => {
    calculateBMI();
  }, [calculateBMI]);

  const handleSystemToggle = (newSystem: System) => {
    if (newSystem !== system) {
      setSystem(newSystem);
      setWeightStr('');
      setHeightStr('');
      setResult(null);
    }
  };

  const handleSave = () => {
    if (result) {
        const w = parseInput(weightStr);
        const h = parseInput(heightStr);
        onSave({
            bmi: result.value,
            category: result.category,
            weight: w,
            height: h,
            system
        });
        setSaved(true);
        // Hide saved message after 2s
        setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="animate-fade-in">
      <UnitToggle system={system} onToggle={handleSystemToggle} />

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="block mb-1.5 ml-1 font-medium text-[0.9rem] text-[#8e8e93]">Edad</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="30"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full h-[50px] px-4 border border-[#c7c7cc] rounded-xl text-[17px] bg-white text-black focus:border-[#007aff] focus:outline-none focus:ring-1 focus:ring-[#007aff] transition-colors"
          />
        </div>
        <div className="flex-1">
          <label className="block mb-1.5 ml-1 font-medium text-[0.9rem] text-[#8e8e93]">Género</label>
          <div className="relative">
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full h-[50px] px-4 border border-[#c7c7cc] rounded-xl text-[17px] bg-white text-black appearance-none focus:border-[#007aff] focus:outline-none focus:ring-1 focus:ring-[#007aff] transition-colors"
            >
              <option value="m">Hombre</option>
              <option value="f">Mujer</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-1">
        <div className="flex-1">
          <label className="block mb-1.5 ml-1 font-medium text-[0.9rem] text-[#8e8e93]">
            Peso {system === 'metric' ? '(kg)' : '(lb)'}
          </label>
          <input
            type="text"
            inputMode="decimal"
            placeholder={system === 'metric' ? 'Ej: 75.5' : 'Ej: 160'}
            value={weightStr}
            onChange={(e) => setWeightStr(e.target.value)}
            className="w-full h-[50px] px-4 border border-[#c7c7cc] rounded-xl text-[17px] bg-white text-black focus:border-[#007aff] focus:outline-none focus:ring-1 focus:ring-[#007aff] transition-colors"
          />
        </div>
        <div className="flex-1">
          <label className="block mb-1.5 ml-1 font-medium text-[0.9rem] text-[#8e8e93]">
            Altura {system === 'metric' ? '(cm)' : '(pies)'}
          </label>
          <input
            type="text"
            inputMode="decimal"
            placeholder={system === 'metric' ? 'Ej: 175' : 'Ej: 5.9'}
            value={heightStr}
            onChange={(e) => setHeightStr(e.target.value)}
            className="w-full h-[50px] px-4 border border-[#c7c7cc] rounded-xl text-[17px] bg-white text-black focus:border-[#007aff] focus:outline-none focus:ring-1 focus:ring-[#007aff] transition-colors"
          />
        </div>
      </div>
      
      <div className="h-5"></div>

      <div 
        className={`transition-all duration-500 ease-in-out transform ${
          result ? 'opacity-100 translate-y-0 blur-0' : 'opacity-30 blur-[4px] pointer-events-none'
        }`}
      >
        <div className="text-center relative">
          <div 
            className="text-[4rem] font-[800] leading-none tracking-tighter mb-1.5 transition-colors duration-300"
            style={{ color: result ? result.color : '#000' }}
          >
            {result ? result.value.toFixed(1).replace('.', ',') : '0,0'}
          </div>
          <div 
            className="text-[1.1rem] font-[600] uppercase tracking-wide mb-6 transition-colors duration-300"
            style={{ color: result ? result.color : '#999' }}
          >
            {result ? result.category : '---'}
          </div>

          {/* Save Button */}
          {result && (
              <div className="mb-6 flex justify-center">
                  <button 
                    onClick={handleSave}
                    disabled={saved}
                    className={`
                        flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 transform active:scale-95
                        ${saved 
                            ? 'bg-green-100 text-green-700 cursor-default' 
                            : 'bg-black text-white shadow-lg hover:bg-gray-800'
                        }
                    `}
                  >
                    {saved ? (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            Guardado
                        </>
                    ) : (
                        <>
                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                             Guardar Resultado
                        </>
                    )}
                  </button>
              </div>
          )}

        </div>

        <Gauge bmi={result ? result.value : 0} />

        {result && <RecommendationCard data={result.recommendation} />}
      </div>
    </div>
  );
};