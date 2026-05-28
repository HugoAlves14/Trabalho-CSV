let instanciaGrafico = null;

function mudarGrafico(tipo) {
  const ctx = document.getElementById("NaoSobraNADA");

  if (instanciaGrafico) {
    instanciaGrafico.destroy();
  }

  instanciaGrafico = new Chart(ctx, {
    type: tipo,
    data: {
      labels: ["presença", "Ausência"],
      datasets: [{
        label: "%",
        data: [80, 20],
        backgroundColor: ["#18d862", "#e41212"],
        borderRadius: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: tipo === "doughnut",
          position: "left"
        }
      }
    }
  });
}