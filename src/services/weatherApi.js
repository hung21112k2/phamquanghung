import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 10000,
})

/**
 * Lấy thời tiết hiện tại theo city name
 * @param {string} q City name (ví dụ "London", "Hanoi")
 * @param {string} units "metric" | "imperial"
 * @param {string} lang  mã ngôn ngữ (vi, en,...)
 */
export async function getCurrentByCity(q, units = 'metric', lang = 'en') {
  const params = {
    q,
    appid: import.meta.env.VITE_OWM_KEY,
    units,
    lang,
  }
  const { data } = await api.get('/weather', { params })
  return data
}

/**
 * Lấy theo toạ độ (geolocation)
 */
export async function getCurrentByCoord(lat, lon, units = 'metric', lang = 'en') {
  const params = {
    lat, lon,
    appid: import.meta.env.VITE_OWM_KEY,
    units,
    lang,
  }
  const { data } = await api.get('/weather', { params })
  return data
}
