<template>
  <div class="bg-white/10 backdrop-blur-md p-6 w-full text-white space-y-4">
    <input
      v-model="inputCity"
      @keyup.enter="emitCity"
      placeholder="Search Location..."
      class="w-full p-2 rounded bg-white/20 placeholder-white text-white"
    />

    <div>
      <p class="uppercase text-sm mb-2">Weather Details...</p>
      <p class="font-bold">{{ weather?.weather?.[0]?.description?.toUpperCase() }}</p>
    </div>

    <ul class="space-y-2">
      <li class="flex justify-between"><span>Temp max</span><span>{{ weather?.main?.temp_max }}° 🌡️</span></li>
      <li class="flex justify-between"><span>Temp min</span><span>{{ weather?.main?.temp_min }}° ❄️</span></li>
      <li class="flex justify-between"><span>Humidity</span><span>{{ weather?.main?.humidity }}% 💧</span></li>
      <li class="flex justify-between"><span>Cloudy</span><span>{{ weather?.clouds?.all }}% ☁️</span></li>
      <li class="flex justify-between"><span>Wind</span><span>{{ weather?.wind?.speed }}km/h 🌬️</span></li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import { fetchCurrentWeather } from '../services/WeatherService'

const props = defineProps({ city: String })
const emit = defineEmits(['update:city'])

const inputCity = ref(props.city)
const weather = ref({})

watchEffect(async () => {
  const data = await fetchCurrentWeather(props.city)
  if (data) weather.value = data
})

function emitCity() {
  if (inputCity.value) emit('update:city', inputCity.value)
}
</script>
