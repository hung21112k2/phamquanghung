<script setup>
import { ref, onMounted, watch } from 'vue'

const STORAGE_KEY = 'todo-app:v1'

const title = ref('')
const todos = ref([])

// 1) Khôi phục khi mở trang
onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    todos.value = raw ? JSON.parse(raw) : []
  } catch {
    todos.value = []
  }
})

// 2) Tự động lưu mỗi khi todos thay đổi
watch(
  todos,
  (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  },
  { deep: true },
)

function addTodo() {
  const t = title.value.trim()
  if (!t) return
  todos.value.push({ id: Date.now(), text: t })
  title.value = ''
}

function del(id) {
  todos.value = todos.value.filter((x) => x.id !== id)
}

function clearAll() {
  todos.value = []
}
</script>

<template>
  <section class="card">
    <h2 style="margin: 0 0 12px 0">Todo App</h2>

    <div style="display: flex; gap: 8px; margin-bottom: 12px">
      <input
        v-model="title"
        type="text"
        placeholder="Add your new todo"
        @keyup.enter="addTodo"
        class="input"
        style="flex: 1"
      />
      <button class="btn" @click="addTodo">Add</button>
    </div>

    <ul style="display: grid; gap: 8px; margin: 0; padding: 0; list-style: none">
      <li
        v-for="t in todos"
        :key="t.id"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          padding: 10px 12px;
        "
      >
        <span>{{ t.text }}</span>
        <button
          @click="del(t.id)"
          class="btn"
          style="background: linear-gradient(90deg, #fca5a5, #f87171)"
        >
          Delete
        </button>
      </li>
    </ul>

    <div style="margin-top: 12px; display: flex; justify-content: flex-end">
      <button
        class="btn"
        @click="clearAll"
        style="background: linear-gradient(90deg, #c084fc, #a78bfa)"
      >
        Clear All
      </button>
    </div>
  </section>
</template>

<style scoped>
.input {
  height: 44px;
  padding: 0 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  outline: none;
  transition: 0.2s;
}
.input:focus {
  border-color: var(--ring);
  box-shadow: 0 0 0 4px var(--ring);
}
.btn {
  height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(90deg, #60a5fa, #38bdf8);
  color: #0b1220;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}
.btn:hover {
  transform: translateY(-1px);
}
</style>
