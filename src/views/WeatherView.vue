<script setup>
import { ref, onMounted, computed } from 'vue'
import { getCurrentByCity, getCurrentByCoord } from '@/services/weatherApi'

const query = ref('')          // input search
const loading = ref(false)
const error = ref('')
const weather = ref(null)      // dữ liệu trả về từ OWM
const defaultCity = 'London'   // mặc định khi chưa bật geolocation

const city = computed(() => weather.value?.name ?? '')
const country = computed(() => weather.value?.sys?.country ?? '')
const temp = computed(() => Math.round(weather.value?.main?.temp ?? 0))
const desc = computed(() => weather.value?.weather?.[0]?.description ?? '')
const feels = computed(() => Math.round(weather.value?.main?.feels_like ?? 0))
const humidity = computed(() => weather.value?.main?.humidity ?? 0)
const wind = computed(() => Math.round((weather.value?.wind?.speed ?? 0) * 10) / 10)
const icon = computed(() => weather.value?.weather?.[0]?.icon ?? '01d')
const iconUrl = (code, scale = 2) => `https://openweathermap.org/img/wn/${code}@${scale}x.png`

async function loadByCity(name) {
  if (!name) return
  error.value = ''
  loading.value = true
  try {
    const data = await getCurrentByCity(name, 'metric', 'en')
    weather.value = data
  } catch (e) {
    weather.value = null
    error.value = e?.response?.status === 404
      ? 'City not found. Please try another name.'
      : 'Failed to fetch weather. Please try again.'
  } finally {
    loading.value = false
  }
}

async function loadByGeolocation() {
  if (!('geolocation' in navigator)) {
    await loadByCity(defaultCity)
    return
  }
  loading.value = true
  error.value = ''
  try {
    const pos = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 8000 })
    })
    const { latitude, longitude } = pos.coords
    const data = await getCurrentByCoord(latitude, longitude, 'metric', 'en')
    weather.value = data
  } catch {
    // nếu user chặn hoặc lỗi → fallback city
    await loadByCity(defaultCity)
  } finally {
    loading.value = false
  }
}

function onSubmit(e) {
  e.preventDefault()
  loadByCity(query.value.trim())
}

onMounted(() => {
  // lần đầu: thử geolocation, nếu fail → London
  loadByGeolocation()
})
</script>

<template>
  <section class="card">
    <!-- Headline -->
    <div class="hero">
      <div class="left">
        <h2 class="title">Weather</h2>
        <p class="subtitle">Search by city or use your current location.</p>
      </div>
      <form class="search" @submit="onSubmit">
        <input
          v-model="query"
          type="text"
          class="input"
          placeholder="Enter city name (e.g., Hanoi)"
          aria-label="City name"
        />
        <button class="btn" :disabled="loading">Search</button>
      </form>
    </div>

    <!-- States -->
    <div v-if="error" class="alert danger">{{ error }}</div>
    <div v-else-if="loading" class="loading">
      <div class="spinner" />
      <span>Loading weather...</span>
    </div>

    <!-- Weather card -->
    <div v-else-if="weather" class="weather">
      <div class="top">
        <div class="place">
          <h3 class="city">
            {{ city }}
            <span v-if="country" class="country">, {{ country }}</span>
          </h3>
          <div class="desc">{{ desc }}</div>
        </div>
        <img class="icon" :src="iconUrl(icon, 4)" :alt="desc" />
      </div>

      <div class="temp">
        <div class="now">
          <span class="value">{{ temp }}°</span>
          <span class="label">Current</span>
        </div>
        <div class="meta">
          <div class="kpi">
            <span class="k-label">Temperature</span>
            <span class="k-val">{{ feels }}°</span>
          </div>
          <div class="kpi">
            <span class="k-label">Humidity</span>
            <span class="k-val">{{ humidity }}%</span>
          </div>
          <div class="kpi">
            <span class="k-label">Wind</span>
            <span class="k-val">{{ wind }} m/s</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="placeholder">
      Type a city to see weather details.
    </div>
  </section>
</template>

<style scoped>
.hero { display:flex; gap:16px; align-items:end; justify-content:space-between; margin-bottom:16px; flex-wrap:wrap; }
.title { margin:0; font-size:28px; font-weight:700; letter-spacing:.2px; }
.subtitle { margin:6px 0 0; color: var(--muted); }
.search { display:flex; gap:8px; }
.input { width: 260px; max-width: 60vw; height: 44px; padding:0 12px; border-radius:12px; border:1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.06); color:#fff; outline:none; transition:.2s; }
.input:focus { border-color: var(--ring); box-shadow: 0 0 0 4px var(--ring); }
.btn { height:44px; padding:0 16px; border:0; border-radius:12px; background: linear-gradient(90deg, #60a5fa, #38bdf8); color:#0b1220; font-weight:700; cursor:pointer; transition:.2s; }
.btn:disabled { opacity:.6; cursor:not-allowed; }
.btn:hover:not(:disabled) { transform: translateY(-1px); }

.alert { padding:12px 14px; border-radius:12px; margin-top:10px; }
.danger { background: rgba(239,68,68,.12); border: 1px solid rgba(239,68,68,.35); color: #fecaca; }

.loading { display:flex; align-items:center; gap:10px; padding:20px; color:var(--muted); }
.spinner { width:18px; height:18px; border-radius:999px; border:3px solid rgba(255,255,255,.15); border-top-color:#fff; animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.weather { margin-top:8px; border-radius:20px; padding:18px; background: radial-gradient(800px 400px at 100% -50%, rgba(56,189,248,.25), rgba(96,165,250,.15) 30%, transparent 60%), linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03)); border:1px solid rgba(255,255,255,.12); }
.top { display:flex; align-items:center; justify-content:space-between; gap:14px; }
.city { margin:0; font-size:26px; font-weight:700; }
.country { color: #b3c1d1; font-weight:600; }
.desc { color: var(--muted); margin-top:6px; text-transform: capitalize; }
.icon { width:92px; height:92px; image-rendering: -webkit-optimize-contrast; }

.temp { display:grid; grid-template-columns: 1fr 1fr; gap:18px; align-items:center; margin-top:14px; }
.now { display:flex; align-items:end; gap:10px; }
.value { font-size:64px; font-weight:300; line-height:1; }
.label { color: var(--muted); margin-bottom:8px; }
.meta { display:flex; gap:12px; flex-wrap:wrap; }
.kpi { background: rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); border-radius:14px; padding:10px 12px; min-width:130px; }
.k-label { display:block; color: var(--muted); font-size:12px; }
.k-val { font-size:18px; font-weight:700; }

.placeholder { color: var(--muted); padding: 14px; }
</style>
