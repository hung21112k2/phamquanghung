<template>
  <div class="h-full relative text-white">
    <div class="absolute bottom-10 left-10">
      <h1 class="text-[120px] font-extrabold leading-none tracking-tight">
        {{ weather?.main?.temp ? Math.round(weather.main.temp) : '--' }}°
      </h1>
      <div class="text-4xl font-semibold">{{ weather?.name || '...' }}</div>
      <div class="text-base mt-1 text-gray-300">{{ localTime }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { fetchCurrentWeather } from '../services/WeatherService'

const props = defineProps({
  city: String
})

const weather = ref({})
const localTime = ref('')

watchEffect(async () => {
  const data = await fetchCurrentWeather(props.city)
  if (data) {
    weather.value = data
    localTime.value = new Date().toLocaleString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  }
})
</script>
