import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export const fetchCurrentWeather = async (city) => {
  try {
    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/weather',
      {
        params: {
          q: city,
          units: 'metric',
          appid: API_KEY,
        },
      }
    )
    return response.data
  } catch (error) {
    console.error('Error fetching current weather:', error)
    return null
  }
}

export const fetchHourlyForecast = async (lat, lon) => {
  try {
    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/forecast',
      {
        params: {
          lat,
          lon,
          units: 'metric',
          appid: API_KEY,
        },
      }
    )
    return response.data
  } catch (error) {
    console.error('Error fetching forecast:', error)
    return null
  }
}
