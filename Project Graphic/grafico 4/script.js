Chart.register(ChartDataLabels);

const dadosBrutos = [
    { cat: "Leitura CNPJ/CPF", t: 3.5 }, { cat: "Impostos", t: 1.0 },
    { cat: "Erro OCR", t: 5.0 }, { cat: "Valor monetario", t: 2.0 },
    { cat: "Mapeamento", t: 0.5 }, { cat: "Leitura CNPJ/CPF", t: 4.0 },
    { cat: "Impostos", t: 1.5 }, { cat: "Mapeamento", t: 2.0 },
    { cat: "Erro OCR", t: 6.0 }, { cat: "Valor monetario", t: 3.0 }
];

const porCat = {};
dadosBrutos.forEach(item => {
    if (!porCat[item.cat]) porCat[item.cat] = { soma: 0, qtd: 0 };
    porCat[item.cat].soma += item.t;
    porCat[item.cat].qtd++;
});

const cats = Object.entries(porCat)
    .map(([nome, d]) => ({ nome, media: d.soma / d.qtd }))
    .sort((a, b) => b.media - a.media);

const ctx = document.getElementById("GraficoHorizontal");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: cats.map(c => c.nome),
        datasets: [{
            data: cats.map(c => c.media.toFixed(2)),
            backgroundColor: "#e7b203", 
            borderRadius: 1,
            borderSkipped: false
        }]
    },
    options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            datalabels: {
                display: true,
                anchor: "end",
                align: "right",
                offset: 10,
                formatter: (value) => value + "h"
            }
        },
        scales: {
            x: { beginAtZero: true, grid: { color: "#695c5c" } },
            y: { grid: { display: false } }
        }
    }
});