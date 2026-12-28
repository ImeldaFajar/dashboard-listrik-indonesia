const fmt = (n, d = 1) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const { tahun, total, sumber } = DATA.indonesia;
const akhir = tahun.length - 1;

// Kartu ringkasan
const batuBara = sumber['Batu bara'][akhir] / total[akhir] * 100;
const terbarukan = DATA.asean.find(d => d.negara === 'Indonesia').porsi_terbarukan_persen;
document.getElementById('kpi').innerHTML = [
  [`${fmt(total[akhir])} TWh`, `Total produksi listrik ${tahun[akhir]}`],
  [`${fmt(batuBara)}%`, `Porsi batu bara ${tahun[akhir]}`],
  [`${fmt(terbarukan)}%`, `Porsi energi terbarukan ${tahun[akhir]}`]
].map(([nilai, label]) => `<div><strong>${nilai}</strong><span>${label}</span></div>`).join('');

Chart.defaults.color = '#5c5b57';
Chart.defaults.font.family = 'system-ui, sans-serif';
Chart.defaults.maintainAspectRatio = false;
const grid = { color: '#e9e8e4' };
const judulSumbu = text => ({ display: true, text });

// 1. Line chart: tren
new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: tahun,
    datasets: [
      { label: 'Total produksi', data: total, borderColor: '#2a78d6', backgroundColor: '#2a78d6' },
      { label: 'Dari batu bara', data: sumber['Batu bara'], borderColor: '#eb6834', backgroundColor: '#eb6834' }
    ]
  },
  options: {
    interaction: { mode: 'index', intersect: false },
    elements: { line: { borderWidth: 2 }, point: { radius: 2, hoverRadius: 5 } },
    plugins: { tooltip: { callbacks: { label: c => `${c.dataset.label}: ${fmt(c.parsed.y)} TWh` } } },
    scales: {
      x: { title: judulSumbu('Tahun'), grid: { display: false } },
      y: { beginAtZero: true, title: judulSumbu('Produksi (TWh)'), grid }
    }
  }
});

// 2. Pie chart: komposisi
const namaSumber = Object.keys(sumber);
const porsi = namaSumber.map(n => sumber[n][akhir] / total[akhir] * 100);
const warna = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#4a3aa7'];
new Chart(document.getElementById('pieChart'), {
  type: 'pie',
  data: {
    labels: namaSumber.map((n, i) => `${n} (${fmt(porsi[i])}%)`),
    datasets: [{ data: porsi, backgroundColor: warna, borderColor: '#fcfcfb', borderWidth: 2 }]
  },
  options: {
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12 } },
      tooltip: { callbacks: { label: c => ` ${fmt(sumber[namaSumber[c.dataIndex]][akhir])} TWh` } }
    }
  }
});

// 3. Bar chart: perbandingan antar negara
const labelNilai = {
  id: 'labelNilai',
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    ctx.save();
    ctx.fillStyle = '#1a1a19';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    chart.getDatasetMeta(0).data.forEach((bar, i) => {
      ctx.fillText(fmt(chart.data.datasets[0].data[i]), bar.x + 6, bar.y);
    });
    ctx.restore();
  }
};
new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: DATA.asean.map(d => d.negara),
    datasets: [{
      label: 'Produksi listrik',
      data: DATA.asean.map(d => d.produksi_twh),
      backgroundColor: DATA.asean.map(d => d.negara === 'Indonesia' ? '#2a78d6' : '#a9a8a2'),
      borderRadius: 4
    }]
  },
  options: {
    indexAxis: 'y',
    layout: { padding: { right: 40 } },
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: c => `${fmt(c.parsed.x)} TWh` } }
    },
    scales: {
      x: { beginAtZero: true, title: judulSumbu('Produksi (TWh)'), grid },
      y: { title: judulSumbu('Negara'), grid: { display: false } }
    }
  },
  plugins: [labelNilai]
});
