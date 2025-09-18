<script setup>
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'todo-app:v1'
const title = ref('')
const todos = ref([])

onMounted(() => {
  const raw = window.api?.store?.get(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try { todos.value = JSON.parse(raw) || [] } catch { todos.value = [] }
  }
})


watch(
  todos,
  (val) => {
    const json = JSON.stringify(val)
    if (window.api?.store?.set) window.api.store.set(STORAGE_KEY, json)
    else localStorage.setItem(STORAGE_KEY, json)
  },
  { deep: true }
)

function addTodo() {
  const t = title.value.trim()
  if (!t) return
  todos.value.push({ id: Date.now(), text: t })
  title.value = ''
}
function deleteTodo(id) { todos.value = todos.value.filter(x => x.id !== id) }
function clearAll() { todos.value = [] }
</script>

<template>
  <div class="container">
    <div class="card">
      <h2>Todo App</h2>

      <div class="input-row">
        <input
          v-model="title"
          type="text"
          placeholder="Add your new todo"
          @keyup.enter="addTodo"
        />
        <button class="add" @click="addTodo" title="Add">+</button>
      </div>

      <ul class="list">
        <li v-for="todo in todos" :key="todo.id" class="item">
          <span>{{ todo.text }}</span>
          <button class="delete" @click="deleteTodo(todo.id)">🗑</button>
        </li>
      </ul>

      <div class="footer">
        <p>You have {{ todos.length }} pending task(s)</p>
        <button class="clear" @click="clearAll" v-if="todos.length">Clear All</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
:global(body){margin:0;height:100vh;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(135deg,#7b2ff7,#7b2ff7 30%,#7b2ff7 30%,#9f5afd);font-family:'Poppins',sans-serif}
.card{max-width:520px;width:100%;padding:28px;background:#fff;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.15);text-align:center}
h2{margin:4px 0 18px;font-weight:700;color:#222}
.input-row {
  display: flex;
  align-items: center; 
  gap: 10px;
  margin-bottom: 18px;
}

.input-row input{flex:1;padding:12px 14px;border:1px solid #e5e7eb;border-radius:10px;font-size:14px;outline:none}
.input-row .add {
  width: 48px;
  height: 48px; 
  border: none;
  border-radius: 12px;
  background: #7f56d9;
  color: #fff;
  font-size: 22px;
  cursor: pointer;
  display: flex; 
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 3px #f5e8ff;
}
.list{list-style:none;padding:0;margin:0;text-align:left}
.item{display:flex;justify-content:space-between;align-items:center;background:#f7f7fb;padding:12px 14px;margin-bottom:12px;border-radius:12px}
.delete {
  background: #e11d48;
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  padding: 8px 10px;
  display: none; 
}

.item:hover .delete {
  display: inline-block;
}

.footer{margin-top:16px;display:flex;justify-content:space-between;align-items:center;font-size:14px}
.clear{width:100%;margin-top:14px;background:linear-gradient(90deg,#7b2ff7,#a855f7);color:#fff;border:none;padding:14px;border-radius:14px;font-size:16px;cursor:pointer}
</style>
