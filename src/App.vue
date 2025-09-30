<template>
  <div class="max-w-6xl mx-auto p-4 sm:p-6">
    <header class="mb-4">
      <h1 class="text-2xl sm:text-3xl font-bold text-primary-700">Day-Off – Bảng nghỉ phép</h1>
    </header>

    <section class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
      <StatCard title="Đã nghỉ trong tháng" :value="stats.daysTaken + ' ngày'" />
      <StatCard title="Số ngày phép còn lại" :value="stats.daysLeft + ' ngày'" />
      <StatCard title="Số giờ nghỉ còn lại" :value="stats.hoursLeft + ' giờ'" />
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="lg:col-span-2">
        <MonthCalendar
          :month="curMonth"
          :items="leaves"
          @pick="openCreate"
          @prev="prevMonth"
          @next="nextMonth"
        />
      </div>

      <div class="card p-4">
        <h3 class="font-semibold mb-3">Yêu cầu gần đây</h3>
        <ul class="space-y-2 max-h-[420px] overflow-auto">
          <li v-for="l in leavesSorted" :key="l.id" class="flex items-start justify-between gap-3">
            <div>
              <p class="font-medium">{{ rangeLabel(l) }}</p>
              <p class="text-xs text-slate-500">
                {{ typeLabel(l.type) }} •
                {{ l.isHalfDay ? 'Nửa ngày ('+l.halfWhen+')' : calcDays(l) + ' ngày' }}
              </p>
            </div>
            <span :class="badgeClass(l.status)">{{ l.status }}</span>
          </li>
        </ul>
        <div class="mt-3 text-right">
          <button class="px-3 py-2 rounded-md bg-primary-600 text-white" @click="openCreate()">
            + Tạo yêu cầu
          </button>
        </div>
      </div>
    </section>

    <LeaveModal
      :open="modalOpen"
      :defaultDate="pickedDate"
      @close="modalOpen=false"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import StatCard from './components/StatCard.vue'
import MonthCalendar from './components/MonthCalendar.vue'
import LeaveModal from './components/LeaveModal.vue'
import {
  fetchLeaves,
  fetchLeavesAll,   
  fetchStats,
  createLeave,
  calcDays
} from './services/api'
import { ym as toYm, addMonths } from './utils/date'

const curMonth = ref(new Date())
const pickedDate = ref('')
const modalOpen = ref(false)

const leaves = ref([])                     
const recent = ref([])                     
const stats = ref({ daysTaken: 0, daysLeft: 0, hoursLeft: 0 })

const ym = computed(() => toYm(curMonth.value))

const leavesSorted = computed(() => recent.value.slice(0, 10))

function prevMonth(){ curMonth.value = addMonths(curMonth.value, -1); load() }
function nextMonth(){ curMonth.value = addMonths(curMonth.value, +1); load() }

function openCreate(dateStr){
  if (dateStr) {
    pickedDate.value = dateStr
  } else {
    const m = curMonth.value
    const y = m.getFullYear()
    const mon = String(m.getMonth() + 1).padStart(2, '0')
    pickedDate.value = `${y}-${mon}-01`
  }
  modalOpen.value = true
}

function rangeLabel(l){
  return l.isHalfDay ? `${l.startDate} (nửa ngày)` : `${l.startDate} → ${l.endDate}`
}
function typeLabel(t){ return t==='annual'?'Nghỉ phép năm' : t==='sick'?'Nghỉ bệnh' : 'Nghỉ không lương' }
function badgeClass(st){
  return [
    'text-xs px-2 py-1 rounded-full capitalize',
    st==='approved' ? 'bg-emerald-100 text-emerald-700'
      : st==='pending' ? 'bg-amber-100 text-amber-700'
      : 'bg-rose-100 text-rose-700'
  ]
}

async function load(){
  leaves.value = await fetchLeaves(ym.value)   
  stats.value = await fetchStats(ym.value)
  recent.value = await fetchLeavesAll()        
}

async function handleSubmit(payload){
  await createLeave(payload)
  modalOpen.value = false
  const d = new Date(payload.startDate)
  curMonth.value = new Date(d.getFullYear(), d.getMonth(), 1)

  await load()
}

onMounted(load)
</script>

<style scoped>
.badge { @apply text-xs px-2 py-1 rounded-full }
</style>
