// Form input data (panjang, tumpuan, beban, dll)

import { useState } from 'react';

export default function BeamInputForm({ onCalculate }) {
  const [length, setLength] = useState(2);
  const [load, setLoad] = useState(1000);
  const [support, setSupport] = useState('simply-supported');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate({ length, load, support });
  };

  return (
    <form
      className="p-4 bg-white shadow rounded-lg space-y-3"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-bold">Beam Input</h2>
      <label className="block">
        Length (m):
        <input
          type="number"
          value={length}
          onChange={(e) => setLength(+e.target.value)}
          className="border p-1 rounded w-full"
        />
      </label>
      <label className="block">
        Load (N):
        <input
          type="number"
          value={load}
          onChange={(e) => setLoad(+e.target.value)}
          className="border p-1 rounded w-full"
        />
      </label>
      <label className="block">
        Support:
        <select
          value={support}
          onChange={(e) => setSupport(e.target.value)}
          className="border p-1 rounded w-full"
        >
          <option value="simply-supported">Simply Supported</option>
          <option value="fixed">Fixed</option>
        </select>
      </label>
      <button
        type="submit"
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Calculate
      </button>
    </form>
  );
}
