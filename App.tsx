import React from 'react';
import { BMICalculator } from './components/BMICalculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#f2f2f7]">
      <BMICalculator />
    </div>
  );
};

export default App;