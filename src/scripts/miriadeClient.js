import { MIRIADE_CONFIG } from '../config/miriadeConfig.js';

export function buildMiriadeUrl() {
  const url = new URL(MIRIADE_CONFIG.baseUrl);
  Object.entries(MIRIADE_CONFIG.params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  return url.toString();
}

export async function fetchMiriadeData() {
  const requestUrl = buildMiriadeUrl();
  const timestamp = new Date().toISOString();

  try {
    const response = await fetch(requestUrl);
    const status = response.status;
    const contentType = response.headers.get('content-type') || '';
    
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = { rawText: text };
    }

    const recordCount = data.data ? data.data.length : (Array.isArray(data) ? data.length : 0);

    return {
      success: response.ok && data.flag === 1,
      requestUrl,
      status,
      contentType,
      flag: data.flag ?? null,
      ticket: data.ticket ?? null,
      recordCount,
      rawJson: JSON.stringify(data, null, 2),
      error: (data.flag === 0 || data.flag === -1) ? (data.error || 'Virhe Miriade-vastauksessa') : null,
      timestamp
    };
  } catch (err) {
    return {
      success: false,
      requestUrl,
      status: 0,
      contentType: '',
      flag: null,
      ticket: null,
      recordCount: 0,
      rawJson: null,
      error: err.message || 'Verkkovirhe tai CORS-rajoitus',
      timestamp
    };
  }
}