<template>
  <div class="card p-4">
    <div class="flex items-center justify-between mb-3">
      <button class="px-3 py-1 rounded-md bg-white border hover:bg-slate-50" @click="$emit('prev')">← Tháng trước</button>
      <h3 class="font-semibold">{{ title }}</h3>
      <button class="px-3 py-1 rounded-md bg-white border hover:bg-slate-50" @click="$emit('next')">Tháng sau →</button>
    </div>

    <div class="grid grid-cols-7 text-center text-[12px] text-slate-500">
      <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div class="text-rose-600">Sat</div><div class="text-rose-600">Sun</div>
    </div>

    <div class="mt-2 grid grid-cols-7 gap-1">
      <button v-for="cell in cells" :key="cell.key"
        class="aspect-square rounded-lg border text-sm flex items-center justify-center relative"
        :class="[
          cell.inMonth ? 'bg-white hover:bg-rose-50' : 'bg-slate-50 text-slate-400',
          hasApproved(cell.dateStr) ? 'ring-2 ring-primary-500' : '',
          hasPending(cell.dateStr) ? 'after:content-[] after:absolute after:bottom-1 after:w-1.5 after:h-1.5 after:rounded-full after:bg-amber-500' : '',
        ]"
        @click="$emit('pick', cell.dateStr)">
        {{ cell.day }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  month: { type: Date, required: true },
  items: { type: Array, default: () => [] },
})

const title = computed(() =>
  props.month.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })
)

const first = computed(() => new Date(props.month.getFullYear(), props.month.getMonth(), 1))
const startIdx = computed(() => (first.value.getDay() + 6) % 7) // Mon=0
const daysInMonth = computed(() =>
  new Date(props.month.getFullYear(), props.month.getMonth() + 1, 0).getDate()
)


function ymdLocal(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const cells = computed(() => {
  const arr = []
  const total = Math.ceil((startIdx.value + daysInMonth.value) / 7) * 7
  for (let i = 0; i < total; i++) {
    const dayNum = i - startIdx.value + 1
    const dateObj = new Date(props.month.getFullYear(), props.month.getMonth(), dayNum)
    const inMonth = dateObj.getMonth() === props.month.getMonth()
    const ymd = ymdLocal(dateObj)
    arr.push({
      key: `${i}-${ymd}`,
      inMonth,
      day: dateObj.getDate(),
      dateStr: ymd,
    })
  }
  return arr
})

function hasApproved(ymd) {
  return props.items.some(l => l.status === 'approved' && inRange(ymd, l.startDate, l.endDate))
}
function hasPending(ymd) {
  return props.items.some(l => l.status === 'pending' && inRange(ymd, l.startDate, l.endDate))
}
function inRange(d, s, e) {
  const end = e || s
  return d >= s && d <= end
}
</script>

<style scoped>
button:focus { outline: none }
</style>
