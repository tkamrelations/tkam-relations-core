/**
 * Miriade-datan plottausmoduuli (Ekliptinen pituus ajan funktiona)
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

  if (!errorMsg || !container) return;

  // Tarkistetaan JSON-vastauksen perusrakenne
  if (!jsonData || typeof jsonData !== 'object') {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Virhe: Virheellinen tai tyhjä JSON-vastaus.';
    container.style.display = 'none';
    return;
  }

  // Tarkistetaan data-taulukon olemassaolo Miriaden vastauksessa
  const rows = jsonData.data || jsonData.ephemeris;
  if (!rows || !Array.isArray(rows) || rows.length === 0) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Virhe: Miriaden vastauksesta ei löytynyt "data"-taulukkoa.';
    container.style.display = 'none';
    return;
  }

  const labels = [];
  const longitudes = [];

  const sampleRow = rows[0];
  
  // Tunnistetaan aikaleiman kenttä dynaamisesti
  const timeKey = ['date', 'epoch', 'JD', 'time'].find(k => k in sampleRow);
  
  // Tunnistetaan ekliptisen pituuden kenttä dynaamisesti (ei oleteta yhtä tiettyä nimeä)
  const lonKey = ['long', 'lon', 'longitude', 'l'].find(k => k in sampleRow);

  if (!lonKey) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Virhe: Ekliptisen pituuden kenttää ei löytynyt Miriaden vastauksesta.';
    container.style.display = 'none';
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
    return;
  }

  // Käydään rivit läpi ilman nollakorvauksia
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    
    const timeVal = timeKey ? row[timeKey] : `Tietue ${i + 1}`;
    labels.push(timeVal);

    const lonVal = row[lonKey];
    if (lonVal === undefined || lonVal === null || isNaN(Number(lonVal))) {
      errorMsg.style.display = 'block';
      errorMsg.textContent = `Virhe: Virheellinen tai puuttuva ekliptisen pituuden arvo rivillä ${i + 1}.`;
      container.style.display = 'none';
      if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
      }
      return;
    }
    longitudes.push(Number(lonVal));
  }

  // Varmistetaan Chart.js-kirjaston saatavuus
  const canvas = document.getElementById('chart-lon');
  if (!canvas || typeof window.Chart === 'undefined') {
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Virhe: Chart.js-kirjastoa ei ole ladattu.';
    container.style.display = 'none';
    return;
  }

  errorMsg.style.display = 'none';
  container.style.display = 'block';

  const ctx = canvas.getContext('2d');
  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new window.Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Ekliptinen pituus (deg)',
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
        x: {
          title: { display: true, text: 'Aikaleima / Päivämäärä', font: { family: 'Georgia, serif', size: 11 } },
          ticks: { font: { size: 10 } }
        },
        y: {
          title: { display: true, text: 'Ekliptinen pituus [deg]', font: { family: 'Georgia, serif', size: 11 } },
          ticks: { font: { size: 10 } }
        }
      }
    }
  });
}