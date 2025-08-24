// Rumus perhitungan defleksi & tegangan

// Centered Load
export function calculateBeamDeflection({
  length,
  load,
  young,
  inertia,
  support,
}) {
  let deltaMax = 0;
  let sigmaMax = 0;

  if (support === 'simply-supported') {
    // contoh: defleksi max = (P*L^3) / (48*E*I)
    deltaMax = (load * Math.pow(length, 3)) / (48 * young * inertia);
    // tegangan lentur max = (M*c) / I → M = P*L/4
    let M = (load * length) / 4;
    let c = 0.05; // jarak ke serat terluar (contoh)
    sigmaMax = (M * c) / inertia;
  }

  return { deltaMax, sigmaMax };
}
