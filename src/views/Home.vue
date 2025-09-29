<template>
  <div class="relative bg-cover bg-center bg-no-repeat h-screen bg-[url('/images/snow-bg.jpg')]">
    <div class="absolute inset-0 bg-black/40"></div>
    <div class="relative z-10 flex flex-col md:flex-row h-full">
      <div class="flex-1">
        <WeatherMain :city="selectedCity" />
      </div>
      <div class="w-full md:w-1/3 p-4">
        <WeatherSidebar :city="selectedCity" @update:city="selectedCity = $event" />
        <WeatherForecast :city="selectedCity" />
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import WeatherMain from '../components/WeatherMain.vue'
import WeatherSidebar from '../components/WeatherSidebar.vue'
import WeatherForecast from '../components/WeatherForecast.vue'

const selectedCity = ref('London')
</script>
