<template>
  <div class="bg-white/10 backdrop-blur-md p-6 w-full text-white space-y-4">
    <!-- Search Box with icon -->
    <div class="flex">
      <input
        v-model="inputCity"
        @keyup.enter="emitCity"
        placeholder="Search Location..."
        class="w-full p-2 rounded-l bg-white/20 placeholder-white text-white"
      />
      <button
        @click="emitCity"
        class="bg-white/20 px-3 rounded-r hover:bg-white/30"
      >
        <Icon icon="fa:search" class="text-white text-lg" />
      </button>
    </div>

    <!-- Weather Info -->
    <div>
      <p class="uppercase text-sm mb-2">Weather Details...</p>
      <p class="font-bold">
        {{ weather?.weather?.[0]?.description?.toUpperCase() }}
      </p>
    </div>

    <!-- Weather Stats -->
    <ul class="space-y-2">
      <li class="flex justify-between items-center">
        <span>Temp max</span>
        <span class="flex items-center gap-1">
          {{ weather?.main?.temp_max }}°
          <Icon icon="fa-solid:temperature-high" />
        </span>
      </li>

      <li class="flex justify-between items-center">
        <span>Temp min</span>
        <span class="flex items-center gap-1">
          {{ weather?.main?.temp_min }}°
          <Icon icon="fa-solid:snowflake" />
        </span>
      </li>

      <li class="flex justify-between items-center">
        <span>Humidity</span>
        <span class="flex items-center gap-1">
          {{ weather?.main?.humidity }}%
          <Icon icon="fa:tint" />
        </span>
      </li>

      <li class="flex justify-between items-center">
        <span>Cloudy</span>
        <span class="flex items-center gap-1">
          {{ weather?.clouds?.all }}%
          <Icon icon="fa:cloud" />
        </span>
      </li>

      <li class="flex justify-between items-center">
        <span>Wind</span>
        <span class="flex items-center gap-1">
          {{ weather?.wind?.speed }}km/h
          <Icon icon="fa-solid:wind" />
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watchEffect } from "vue"
import { Icon } from "@iconify/vue"
import { fetchCurrentWeather } from "../services/WeatherService"

const props = defineProps({ city: String })
const emit = defineEmits(["update:city", "update:main"])

const inputCity = ref(props.city)
const weather = ref({})

watchEffect(async () => {
  const data = await fetchCurrentWeather(props.city)
  if (data) {
    weather.value = data
    emit("update:main", data.weather?.[0]?.main || "")
  }
})

function emitCity() {
  if (inputCity.value) {
    emit("update:city", inputCity.value)
  }
}
</script>
