const fetch = require('node-fetch');

module.exports = async (req, res) => {
  const API_KEY = process.env.OPENWEATHER_API_KEY;
  const q = (req.query && req.query.q) ? req.query.q : '';
  if (!q) return res.status(400).json({ error: 'Parameter q wajib diisi.' });

  if (!API_KEY) {
    return res.status(500).json({ error: 'API key belum dikonfigurasi di server.' });
  }

  try {
    const url = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    res.json((Array.isArray(data) ? data : []).map(item => ({
      name: item.name,
      state: item.state || '',
      country: item.country,
      lat: item.lat,
      lon: item.lon,
    })));
  } catch (err) {
    console.error('Error geocoding:', err && err.message);
    res.status(500).json({ error: 'Gagal mencari lokasi.' });
  }
};
