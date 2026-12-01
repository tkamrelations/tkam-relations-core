/**
 * Miriade-datan plottausmoduuli (käyttää Chart.js-kirjastoa CDN:n kautta)
 */

let charts = {};

export function renderPlots(jsonData) {
  const container = document.getElementById('plots-container');
  const errorMsg = document.getElementById('plots-error');
  
  if (!jsonData || !jsonData.data || !Array.isArray(jsonData.data) || jsonData.data.length === 0) {
    if (container) container.style.display = 'none';
    if (errorMsg) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = 'Ei dataa plotattavaksi. Suorita onnistunut haku ensin.';
    }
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
    let label = row.date || row.epoch || row.JD || `Päivä ${index + 1}`;
    labels.push(label);

    let lon = row.lon ?? row.Longitude ?? row.long ?? row.l ?? (Array.isArray(row) ? row[1] : 0);
    let lat = row.lat ?? row.Latitude ?? row.b ?? (Array.isArray(row) ? row[2] : 0);
    let dist = row.delta ?? row.distance ?? row.r ?? row.Dist ?? (Array.isArray(row) ? row[3] : 0);

    longitudes.push(Number(lon) || 0);
    latitudes.push(Number(lat) || 0);
    distances.push(Number(dist) || 0);
  });

  renderChart('chart-lon', 'Ekliptinen pituus', labels, longitudes, 'deg');
  renderChart('chart-lat', 'Ekliptinen leveys', labels, latitudes, 'deg');
  renderChart('chart-dist', 'Etäisyys', labels, distances, 'au');
}

function renderChart(canvasId, labelName, labels, dataValues, unit) {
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
      plugins: {
        legend: {
          labels: {
            font: { family: 'Georgia, serif', size: 12 }
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Päivämäärä / Aikaleima', font: { family: 'Georgia, serif', size: 11 } },
          ticks: { font: { family: 'Georgia, serif', size: 10 } }
        },
        y: {
          title: { display: true, text: `${labelName} [${unit}]`, font: { family: 'Georgia, serif', size: 11 } },
          ticks: { font: { family: 'Georgia, serif', size: 10 } }
        }
      }
    }
  });
}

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