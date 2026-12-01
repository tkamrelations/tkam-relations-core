/**
 * Yksinkertaistettu Miriade-datan plottausmoduuli (testaa vain ekliptistä pituutta)
 */
let chartInstance = null;

export function clearPlots() {
  const container = document.getElementById('plots-container');
  const errorMsg = document.getElementById('plots-error');
  if (container) container.style.display = 'none';
  if (errorMsg) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Ei aktiivista dataa. Suorita Miriade-haku nähdäksesi kuvaajan.';
  }
  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }
}

export function renderPlots(jsonData) {
  const container = document.getElementById('plots-container');
  const errorMsg = document.getElementById('plots-error');
  
  if (!jsonData || !jsonData.data || !Array.isArray(jsonData.data) || jsonData.data.length === 0) {
    clearPlots();
    return;
  }

  if (errorMsg) errorMsg.style.display = 'none';
  if (container) container.style.display = 'block';

  const rows = jsonData.data;
  const labels = [];
  const longitudes = [];

  // Rajataan ja poimitaan vain tarvittava data (ekliptinen pituus)
  rows.forEach((row, index) => {
    labels.push(row.date || row.epoch || `Päivä ${index + 1}`);
    const lon = row.lon ?? row.Longitude ?? row.long ?? row.l ?? (Array.isArray(row) ? row[1] : 0);
    longitudes.push(Number(lon) || 0);
  });

  const canvas = document.getElementById('chart-lon');
  if (!canvas || typeof Chart === 'undefined') return;
  const ctx = canvas.getContext('2d');

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Ekliptinen pituus (deg) [Testi]',
        data: longitudes,
        borderColor: '#111',
        backgroundColor: 'rgba(17, 17, 17, 0.08)',
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#111',
        tension: 0.1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { ticks: { font: { size: 10 } } },
        y: { ticks: { font: { size: 10 } } }
      }
    }
  });
}