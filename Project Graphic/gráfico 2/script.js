Chart.register(ChartDataLabels);

const ctx = document.getElementById("graficoRosca");

new Chart(ctx, {
  type: "doughnut",
  data: {
    labels: ["Bug", "Melhoria"],
    datasets: [{
      data: [4, 5],
      backgroundColor: ["#f10606", "#02eb0e"],
      borderWidth: 2,
      borderColor: "#645b5b"
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "52%",
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 12,
          font: { size: 12 }
        }
      },
      datalabels: {
        display: true,
        color: "#d8c6c6",
        font: { weight: "bold" },
        formatter: (value) => {
          let total = 10; 
          let percentage = (value / total * 100).toFixed(0) + "%";
          return percentage;
        }
      }
    }
  }
});