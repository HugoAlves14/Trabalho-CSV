Chart.register(ChartDataLabels);

const ctx = document.getElementById("GraficoEmpilhado");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Jan/26", "Fev/26", "Mar/26", "Abr/26"],
        datasets: [
            {
                label: "Bug",
                data: [67, 10],
                backgroundColor: "#000000",
                borderRadius: 6,
                borderSkipped: false
            },
            {
                label: "Melhoria",
                data: [67],
                backgroundColor: "#12b974",
                borderRadius: 6,
                borderSkipped: false
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: { stacked: true, grid: { display: false } },
            y: { stacked: true, beginAtZero: true }
        },
        plugins: {
            datalabels: {
                display: (ctx) => ctx.dataset.data[ctx.dataIndex] > 0,
                color: "#ffffff",
                font: { weight: "bold" }
            }
        }
    }
});