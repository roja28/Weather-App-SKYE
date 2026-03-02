require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

app.use(cors());
app.use(express.json());

// Serve static files (frontend)
// serve static assets; the original template used a `public` directory
// but in this repo the HTML lives at the project root.  falling back to
// __dirname makes the server work without moving files, while still
// honoring `public` if you create it later.
app.use(express.static(path.join(__dirname)));

// ─── API Route: Get weather by city ───────────────────────────────────────────
app.get('/api/weather', async (req, res) => {
  const { city, lat, lon } = req.query;

  // allow either a city string or a pair of coordinates; otherwise complain
  if (!city && !(lat && lon)) {
    return res.status(400).json({ error: 'Parameter "city" atau koordinat (lat+lon) wajib disertakan.' });
  }

  // note: the example file contains a dummy key, so we only treat the
  // absence of a value as an error.  users must create a *.env* file and
  // put their real key there (see README).
  if (!API_KEY) {
    return res.status(500).json({ error: 'API key belum dikonfigurasi di server.' });
  }

  try {
    let url;
    if (lat && lon) {
      url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    } else {
      url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    }
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      return res.status(404).json({ error: data.message || 'Kota tidak ditemukan.' });
    }

    // Kirim hanya data yang dibutuhkan frontend (bersih & aman)
    res.json({
      city: data.name,
      country: data.sys.country,
      coord: data.coord,
      temp: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      temp_min: Math.round(data.main.temp_min),
      temp_max: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      weather_id: data.weather[0].id,
      description: data.weather[0].description,
      wind_speed: data.wind.speed,
      visibility: data.visibility,
      clouds: data.clouds.all,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
    });

  } catch (err) {
    console.error('Error fetching weather:', err.message);
    res.status(500).json({ error: 'Gagal mengambil data cuaca. Coba lagi.' });
  }
});

// ─── Geocoding/search endpoint used by the frontend to offer choices ────────
// The OWM direct geocoding API returns up to 5 matching locations (name, state,
// country, lat, lon).  The client will display them in a dropdown so the user
// can pick the precise place they meant.
app.get('/api/geo', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Parameter q wajib diisi.' });

  if (!API_KEY) {
    return res.status(500).json({ error: 'API key belum dikonfigurasi di server.' });
  }

  try {
    const url = `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    // data is an array of { name, lat, lon, country, state? }
    res.json(data.map(item => ({
      name: item.name,
      state: item.state || '',
      country: item.country,
      lat: item.lat,
      lon: item.lon,
    })));
  } catch (err) {
    console.error('Error geocoding:', err.message);
    res.status(500).json({ error: 'Gagal mencari lokasi.' });
  }
});

// ─── Fallback ke index.html (untuk SPA) ───────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ SKYE server running at http://localhost:${PORT}`);
  // warn only if the variable is completely missing; the actual key is
  // never logged so we honour the secrecy of the value.
  if (!API_KEY) {
    console.warn('⚠️  Peringatan: OPENWEATHER_API_KEY belum diset di file .env');
  }
});
