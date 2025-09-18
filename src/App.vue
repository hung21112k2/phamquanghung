<script setup>
import { ref, watch, onMounted } from 'vue'

const STORAGE_KEY = 'todo-app:v1'
const title = ref('')
const todos = ref([])


onMounted(() => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try { todos.value = JSON.parse(raw) || [] }
    catch { todos.value = [] }
  }
})


watch(
  todos,
  (val) => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)),
  { deep: true }
)

function addTodo() {
  const t = title.value.trim()
  if (!t) return
  todos.value.push({ id: Date.now(), text: t })
  title.value = ''
}

function deleteTodo(id) {
  todos.value = todos.value.filter(todo => todo.id !== id)
}

function clearAll() {
  todos.value = []
}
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
        <button class="add" @click="addTodo">+</button>
      </div>

      <ul class="list">
        <li v-for="todo in todos" :key="todo.id" class="item">
          <span>{{ todo.text }}</span>
          <button class="delete" @click="deleteTodo(todo.id)">🗑</button>
        </li>
      </ul>

      <div class="footer">
        <p>You have {{ todos.length }} pending tasks</p>
        <button class="clear" @click="clearAll" v-if="todos.length">Clear All</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Toàn bộ màn hình */
:global(body) {
  margin: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to bottom, #4facfe, #00f2fe);
  font-family: 'Poppins', sans-serif;
}

.container {
  min-height: 100vh;            /* chiếm full chiều cao màn hình */
  display: flex;
  align-items: center;          /* căn giữa theo chiều dọc */
  justify-content: center;      /* căn giữa theo chiều ngang */
  padding: 16px;                /* tránh dính mép trên thiết bị nhỏ */
  box-sizing: border-box;
}

.card {
  max-width: 360px;
  width: 100%;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0px 6px 20px rgba(0,0,0,0.15);
  text-align: center;
}

h2 {
  margin-bottom: 20px;
  font-weight: 600;
  color: #333;
}

.input-row {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.input-row input {
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
}

.input-row button.add {
  background: #800080;
  color: white;
  border: none;
  width: 42px;
  height: 42px;
  font-size: 22px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f4f4f4;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  font-size: 14px;
  position: relative; 
}

button.delete {
  background: red;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  padding: 8px 10px;
  font-size: 14px;
  display: none; 
}


.item:hover button.delete {
  display: inline-block;
}

.footer {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

button.clear {
  background: #800080;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
</style>
