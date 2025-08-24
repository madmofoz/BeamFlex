//Grafik lendutan (pakai Chart.js/D3.js)

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function BeamVisualization({ length, deltaMax }) {
  const points = Array.from({ length: 21 }, (_, i) => {
    let x = (i / 20) * length;
    // bentuk lendutan sederhana (parabola) → y = -4δ(x/L)(1 - x/L)
    let y = -4 * deltaMax * (x / length) * (1 - x / length);
    return { x, y };
  });

  const data = {
    labels: points.map((p) => p.x.toFixed(2)),
    datasets: [
      {
        label: 'Deflection (m)',
        data: points.map((p) => p.y),
        borderColor: 'blue',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h2 className="font-bold mb-2">Beam Deflection Shape</h2>
      <Line data={data} />
    </div>
  );
}
