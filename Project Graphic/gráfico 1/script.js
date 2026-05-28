function contar(array) {
  const mapa = {};
  array.forEach(valor => {
    if (valor) mapa[valor] = (mapa[valor] || 0) + 1;
  });
  return Object.entries(mapa).sort((a, b) => b[1] - a[1]);
}

const dadosBrutos = [
  "Leitura CNPJ/CPF", "Impostos", "Erro OCR", "Valor monetario", "Mapeamento",
  "Leitura CNPJ/CPF", "Impostos", "Mapeamento", "Erro OCR", "Valor monetario",
  "Leitura CNPJ/CPF", "Erro OCR"
];

const contagem = contar(dadosBrutos);
const ctx = document.getElementById("graficoCategorias");

new Chart(ctx, {
  type: "bar",
  data: {
    labels: contagem.map(c => c),
    datasets: [{
      label: "Quantidade",
      data: contagem.map(c => c[1]),
      backgroundColor: "#235ad1",
      borderRadius: 10,
      borderSkipped: false
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true }
    }
  }
});