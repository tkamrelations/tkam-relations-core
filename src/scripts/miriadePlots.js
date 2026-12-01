/**
 * Miriade-datan plottausmoduuli (käyttää Chart.js-kirjastoa)
 */

let charts = {};

export function clearPlots() {
  const container = document.getElementById('plots-container');
  const errorMsg = document.getElementById('plots-error');
  if (container) container.style.display = 'none';
  if (errorMsg) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Ei aktiivista dataa. Suorita Miriade-haku nähdäksesi kuvaajat.';
  }
  Object.keys(charts).forEach(id => {
    if (charts[id]) {
      charts[id].destroy();
      delete charts[id];
    }
  });
}

export function renderPlots(jsonData) {
  const container = document.getElementById('plots-container');
  const errorMsg = document.getElementById('plots-error');
  
  if (!jsonData || !jsonData.data || !Array.isArray(jsonData.data) || jsonData.data.length === 0) {
    clearPlots();
    return;
  }

  if (errorMsg) errorMsg.style.display = 'none';
  if (container) container.style.display = 'grid';

  const rows = jsonData.data;
  const labels = [];
  const longitudes = [];
  const latitudes = [];
  const distances = [];

  rows.forEach((row, index) => {
    labels.push(row.date || row.epoch || `Päivä ${index + 1}`);
    longitudes.push(Number(row.lon ?? row.Longitude ?? row.long ?? row.l ?? (Array.isArray(row) ? row[1] : 0)) || 0);
    latitudes.push(Number(row.lat ?? row.Latitude ?? row.b ?? (Array.isArray(row) ? row[2] : 0)) || 0);
    distances.push(Number(row.delta ?? row.distance ?? row.r ?? row.Dist ?? (Array.isArray(row) ? row[3] : 0)) || 0);
  });

  renderSingleChart('chart-lon', 'Ekliptinen pituus', labels, longitudes, 'deg');
  renderSingleChart('chart-lat', 'Ekliptinen leveys', labels, latitudes, 'deg');
  renderSingleChart('chart-dist', 'Etäisyys', labels, distances, 'au');
}

function renderSingleChart(canvasId, labelName, labels, dataValues, unit) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === 'undefined') return;
  const ctx = canvas.getContext('2d');

  if (charts[canvasId]) {
    charts[canvasId].destroy();
  }

  charts[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: `${labelName} (${unit})`,
        data: dataValues,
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