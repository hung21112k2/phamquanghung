<template>
  <div class="mt-6 text-white">
    <h2 class="text-sm uppercase mb-3">Today's Weather Forecast...</h2>
    <div class="space-y-2">
      <div
        v-for="item in forecastList"
        :key="item.dt"
        class="flex justify-between items-center gap-2"
      >
        <div class="flex items-center gap-2">
          <Icon
            :icon="getWeatherIcon(item.weather[0].main)"
            class="text-white text-lg"
          />
          <span>{{ formatHour(item.dt_txt) }}</span>
        </div>
        <div>{{ item.weather[0].main }}</div>
        <div>{{ Math.round(item.main.temp) }}°</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { Icon } from '@iconify/vue'
import { fetchCurrentWeather, fetchHourlyForecast } from '../services/WeatherService'

const props = defineProps({ city: String })
const forecastList = ref([])

watchEffect(async () => {
  const current = await fetchCurrentWeather(props.city)
  if (current?.coord) {
    const forecast = await fetchHourlyForecast(current.coord.lat, current.coord.lon)
    if (forecast?.list) {
      forecastList.value = forecast.list.slice(0, 6)
    }
  }
})

const formatHour = (dateStr) => {
  return new Date(dateStr).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getWeatherIcon = (main) => {
  const iconMap = {
    Clear: 'fa-solid:sun',
    Rain: 'fa-solid:cloud-showers-heavy',
    Clouds: 'fa:cloud',
    Snow: 'fa-solid:snowflake',
    Thunderstorm: 'fa-solid:bolt',
  }
  return iconMap[main] || 'fa:question-circle'
}
</script>
