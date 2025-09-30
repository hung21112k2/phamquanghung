<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center">
    <div class="absolute inset-0 bg-black/30" @click="emit('close')"></div>
    <div class="relative card w-[520px] max-w-[92vw] p-5">
      <h3 class="text-lg font-semibold mb-3">Tạo yêu cầu nghỉ</h3>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="text-xs text-slate-500">Loại nghỉ</label>
          <select v-model="form.type" class="mt-1 w-full rounded-md border p-2">
            <option value="annual">Nghỉ phép năm</option>
            <option value="sick">Nghỉ bệnh</option>
            <option value="unpaid">Nghỉ không lương</option>
          </select>
        </div>
        <div class="sm:col-span-1">
          <label class="text-xs text-slate-500">Nửa ngày?</label>
          <div class="mt-1 flex items-center gap-3">
            <input id="half" type="checkbox" v-model="form.isHalfDay">
            <label for="half" class="text-sm">Áp dụng nửa ngày</label>
          </div>
        </div>
        <div>
          <label class="text-xs text-slate-500">Ngày bắt đầu</label>
          <input type="date" v-model="form.startDate" class="mt-1 w-full rounded-md border p-2"/>
        </div>
        <div>
          <label class="text-xs text-slate-500">Ngày kết thúc</label>
          <input type="date" v-model="form.endDate" class="mt-1 w-full rounded-md border p-2" :disabled="form.isHalfDay"/>
        </div>
        <div v-if="form.isHalfDay" class="sm:col-span-2">
          <label class="text-xs text-slate-500">Buổi</label>
          <select v-model="form.halfWhen" class="mt-1 w-full rounded-md border p-2">
            <option value="morning">Sáng</option>
            <option value="afternoon">Chiều</option>
          </select>
        </div>
        <div class="sm:col-span-2">
          <label class="text-xs text-slate-500">Ghi chú</label>
          <textarea v-model="form.note" rows="3" class="mt-1 w-full rounded-md border p-2" placeholder="Lý do..."></textarea>
        </div>
      </div>

      <div class="mt-4 flex items-center justify-between text-sm">
        <p class="text-slate-500">Sẽ trừ: <span class="font-semibold text-rose-600">{{ estDays }} ngày</span></p>
        <div class="flex gap-2">
          <button class="px-3 py-2 rounded-md border" @click="emit('close')">Hủy</button>
          <button class="px-3 py-2 rounded-md bg-primary-600 text-white hover:bg-primary-700" @click="submit">Gửi yêu cầu</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'
import { calcDays } from '../services/api'

const props = defineProps({ open: Boolean, defaultDate: String })
const emit = defineEmits(['close','submit'])

const form = reactive({
  type: 'annual',
  startDate: props.defaultDate ?? new Date().toISOString().slice(0,10),
  endDate:   props.defaultDate ?? new Date().toISOString().slice(0,10),
  isHalfDay: false,
  halfWhen: 'morning',
  note: ''
})

watch(() => props.defaultDate, v => { if (v) form.startDate = form.endDate = v })

const estDays = computed(() => calcDays(form))

function submit(){
  const payload = { ...form }
  if (payload.isHalfDay || !payload.endDate) payload.endDate = payload.startDate
  emit('submit', payload)
}
</script>
