export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  windspeed: number;
  weathercode: number;
}

const getJson = async (url: string) => {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Tidak bisa terhubung. Periksa koneksi internet.');
  }
  if (!res.ok) throw new Error('Server cuaca sedang bermasalah. Coba lagi.');
  return res.json();
};

export const fetchWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  // 1. Cari koordinat kota
  const geoData = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName.trim())}&count=1&language=id&format=json`
  );
  const location = geoData.results?.[0];
  if (!location) throw new Error('Kota tidak ditemukan.');

  // 2. Ambil cuaca berdasarkan koordinat
  const weatherData = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,wind_speed_10m`
  );

  return {
    city: location.name,
    country: location.country || '',
    temperature: weatherData.current.temperature_2m,
    windspeed: weatherData.current.wind_speed_10m,
    weathercode: weatherData.current.weather_code,
  };
};
