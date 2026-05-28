const ctx = document.getElementById("GraficoVS");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["Jan/26", "Fev/26", "Mar/14"],
    datasets: [
      {
        label: "Bug",
        data: [2, 3,1],
        borderColor: "#801f1f",
        backgroundColor: "#ef444418",
        fill: true,
        tension: 0.4,
        pointRadius: 4
      },
      {
        label: "Melhoria",
        data: [1, 2, 1],
        borderColor: "#121491",
        backgroundColor: "#6366f118",
        fill: true,
        tension: 0.4,
        pointRadius: 4
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "left"
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: { 
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  }
});