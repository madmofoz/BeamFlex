// Layout Utama

import { useState } from 'react';
import BeamInputForm from './components/BeamInputForm';
import BeamVisualization from './components/BeamVisualization';
import ResultCard from './components/ResultCard';
import { calculateBeamDeflection } from './utils/beamCalculations';

export default function App() {
  const [result, setResult] = useState(null);
  const [input, setInput] = useState(null);

  const handleCalculate = (data) => {
    const { deltaMax, sigmaMax } = calculateBeamDeflection({
      ...data,
      young: 2.1e11, // E baja (Pa)
      inertia: 8.33e-6, // contoh I (m^4)
    });
    setResult({ deltaMax, sigmaMax });
    setInput(data);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-center">BeamFlex</h1>
      <BeamInputForm onCalculate={handleCalculate} />
      {result && (
        <>
          <ResultCard {...result} />
          <BeamVisualization length={input.length} deltaMax={result.deltaMax} />
        </>
      )}
    </div>
  );
}
