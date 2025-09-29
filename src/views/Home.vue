<template>
  <div :class="`relative bg-cover bg-no-repeat bg-center h-screen ${backgroundClass}`">
    <div class="absolute inset-0 bg-black/40"></div>

    <div class="relative z-10 flex flex-col md:flex-row h-full">
      <div class="flex-1">
        <WeatherMain :city="selectedCity" />
      </div>
      <div class="w-full md:w-1/3 p-4">
        <WeatherSidebar
          :city="selectedCity"
          @update:city="selectedCity = $event"
          @update:main="updateWeatherMain"
        />
        <WeatherForecast :city="selectedCity" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import WeatherMain from '../components/WeatherMain.vue'
import WeatherSidebar from '../components/WeatherSidebar.vue'
import WeatherForecast from '../components/WeatherForecast.vue'

// Thành phố mặc định
const selectedCity = ref('Ha Noi')

// Thông tin thời tiết mới nhất để lấy `weather[0].main`
const currentWeatherMain = ref('')

// Nhận lại loại thời tiết từ Sidebar khi nó fetch xong
function updateWeatherMain(main) {
  currentWeatherMain.value = main
}

// Dynamic background class
const backgroundClass = computed(() => {
  const main = currentWeatherMain.value
  const map = {
  Clear: "bg-[url('/images/clear.jpg')]",
  Rain: "bg-[url('/images/rain.jpg')]",
  Snow: "bg-[url('/images/snow.jpg')]",
  Clouds: "bg-[url('/images/clouds.jpg')]",
  Thunderstorm: "bg-[url('/images/thunderstorm.jpg')]",
}

  return map[main] || "bg-[url('/images/default.jpg')]"
})
</script>
