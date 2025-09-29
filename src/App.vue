<template>
  <div :class="`relative bg-cover bg-center bg-no-repeat min-h-screen ${backgroundClass}`">
    <!-- overlay -->
    <div class="absolute inset-0 bg-black/40"></div>

    <!-- navigation -->
    <nav class="absolute top-4 left-4 z-50 space-x-2">
  <RouterLink
    to="/"
    class="px-4 py-2 bg-white/20 text-white font-semibold rounded hover:bg-white/30"
  >Weather</RouterLink>

  <RouterLink
    to="/todo"
    class="px-4 py-2 bg-white/20 text-white font-semibold rounded hover:bg-white/30"
  >Todo</RouterLink>
</nav>


    <!-- main content -->
    <div class="relative z-10">
      <RouterView />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const currentWeatherMain = ref('Clear') 

const route = useRoute()


const backgroundClass = computed(() => {
  const map = {
    Clear: "bg-[url('/images/clear.jpg')]",
    Rain: "bg-[url('/images/rain.jpg')]",
    Snow: "bg-[url('/images/snow.jpg')]",
    Clouds: "bg-[url('/images/clouds.jpg')]",
    Thunderstorm: "bg-[url('/images/thunderstorm.jpg')]",
  }

 
  if (route.path === '/todo') return map.Clear

  return map[currentWeatherMain.value] || "bg-[url('/images/default.jpg')]"
})
</script>
