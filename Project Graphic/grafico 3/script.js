const dadosBrutos = [
  { tempo: 3.5, data: "2026-01-15" }, { tempo: 1.0, data: "2026-01-20" },
  { tempo: 5.0, data: "2026-02-10" }, { tempo: 2.0, data: "2026-02-15" },
  { tempo: 0.5, data: "2026-03-01" }, { tempo: 4.0, data: "2026-03-10" },
  { tempo: 1.5, data: "2026-03-15" }, { tempo: 2.0, data: "2026-04-01" },
  { tempo: 6.0, data: "2026-04-12" }, { tempo: 3.0, data: "2026-04-20" }
];

const horasPorMes = {};
dadosBrutos.forEach(item => {
  const mes = item.data.slice(0, 7);
  horasPorMes[mes] = (horasPorMes[mes] || 0) + item.tempo;
});

const meses = Object.keys(horasPorMes).sort();
const valores = meses.map(m => horasPorMes[m]);

const ctx = document.getElementById("GraficoTempo");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan/26", "Fev/26", "Mar/26", "Abr/26"],
    datasets: [{
      label: "Total de Horas Gastas",
      data: valores,
      borderColor: "#9335ff",
      backgroundColor: "#ff04ff26",
      fill: true,
      tension: 0.4,
      pointRadius: 5,
      pointBackgroundColor: "#1f1f1f",
      pointBorderWidth: 2,
      pointBorderColor: "#6718e6"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true }
    }
  }
});