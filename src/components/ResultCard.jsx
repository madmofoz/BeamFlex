//Menampilkan hasil (defleksi max, tegangan max)

export default function ResultCard({ deltaMax, sigmaMax }) {
  // Konversi satuan agar lebih mudah dibaca
  // 1. Defleksi: dari meter (m) ke milimeter (mm) -> dikali 1000
  const deltaInMm = deltaMax * 1000;

  // 2. Tegangan: dari Pascal (Pa) ke Megapascal (MPa) -> dibagi 1,000,000 (1e6)
  const sigmaInMpa = sigmaMax / 1e6;

  return (
    <div className="p-4 bg-green-100 rounded-lg shadow">
      <h2 className="text-lg font-bold mb-2">Results 📊</h2>
      <div className="space-y-1">
        <p>
          Maximum Deflection:
          <span className="font-semibold text-lg ml-2">
            {deltaInMm.toFixed(3)} mm
          </span>
        </p>
        <p>
          Maximum Stress:
          <span className="font-semibold text-lg ml-2">
            {sigmaInMpa.toFixed(3)} MPa
          </span>
        </p>
      </div>
    </div>
  );
}
