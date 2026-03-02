const fetch = require('node-fetch');

module.exports = async (req, res) => {
  const API_KEY = process.env.OPENWEATHER_API_KEY;
  const { city, lat, lon } = req.query || {};

  if (!city && !(lat && lon)) {
    return res.status(400).json({ error: 'Parameter "city" atau koordinat (lat+lon) wajib disertakan.' });
  }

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
    console.error('Error fetching weather:', err && err.message);
    res.status(500).json({ error: 'Gagal mengambil data cuaca. Coba lagi.' });
  }
};
