<script setup>
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'todo-app:v1'
const title = ref('')
const todos = ref([])

// Khôi phục khi mở trang
onMounted(() => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return
  try { todos.value = JSON.parse(raw) || [] } catch { todos.value = [] }
})

// Tự động lưu mỗi khi danh sách thay đổi
watch(
  todos,
  (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)),
  { deep: true }
)

function addTodo () {
  const t = title.value.trim()
  if (!t) return
  todos.value.push({ id: Date.now(), text: t })
  title.value = ''
}
function del(id) { todos.value = todos.value.filter(x => x.id !== id) }
function clearAll() { todos.value = [] }
</script>


<template>
  
  <div class="min-h-screen bg-neutral-900 grid place-items-center p-4">
 
    <div class="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6">
      <h1 class="text-2xl font-semibold tracking-tight mb-4 text-center">
  Todo App
</h1>


      <div class="flex gap-2">
        <input
          v-model="title"
          type="text"
          placeholder="Add your new todo"
          @keyup.enter="addTodo"
          class="flex-1 h-11 px-4 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-800"
        />
        <button
          @click="addTodo"
          class="h-11 px-5 rounded-xl bg-neutral-900 text-white font-medium hover:opacity-90 active:opacity-80"
          title="Add"
        >
          Add
        </button>
      </div>

      <ul class="mt-5 space-y-2">
        <li v-for="t in todos" :key="t.id"
            class="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3">
          <span class="text-[15px]">{{ t.text }}</span>
          <button
            @click="del(t.id)"
            class="size-9 grid place-items-center rounded-lg hover:bg-neutral-100"
            title="Delete"
            aria-label="Delete"
          >
            
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-5 h-5">
              <path fill="currentColor"
                d="M9 3h6a1 1 0 0 1 1 1v2h4v2h-1v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8H3V6h4V4a1 1 0 0 1 1-1m2 3h2V5h-2zm-3 4h2v9H8zm5 0h2v9h-2z"/>
            </svg>
          </button>
        </li>
      </ul>

      <div class="mt-4 flex justify-between">
        <span class="text-sm text-neutral-500">Total: {{ todos.length }}</span>
        <button
          @click="clearAll"
          class="text-sm text-red-600 hover:underline"
        >Clear all</button>
      </div>
    </div>
  </div>
</template>
