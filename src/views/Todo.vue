<template>
  <div class="min-h-screen flex items-center justify-center">
    <div
      class="backdrop-blur-md bg-white/10 rounded-xl shadow-lg p-6 w-[300px] space-y-4 text-white"
    >
      <!-- Header -->
      <h2
        class="text-2xl font-bold text-center flex items-center justify-center gap-2"
      >
        <Icon icon="mdi:check-bold" class="text-sky-400" /> Todo App
      </h2>

      <!-- Input để thêm mới -->
      <div class="flex">
        <input
          v-model="newTodo"
          @keyup.enter="addTodo"
          type="text"
          placeholder="Add new todo"
          class="flex-1 bg-white/80 text-black border-none rounded-l px-2 py-1 focus:outline-none placeholder:text-gray-700"
        />
        <button
          @click="addTodo"
          class="bg-sky-500 text-white px-3 py-1 rounded-r hover:bg-sky-600 flex items-center justify-center"
        >
          <Icon icon="fa:plus" />
        </button>
      </div>

      <!-- Danh sách todo -->
      <div
        v-for="(item, index) in todos"
        :key="index"
        class="bg-white/80 text-black px-3 py-2 flex justify-between items-center rounded"
      >
        <!-- Đang edit -->
        <template v-if="editingIndex === index">
          <input
            v-model="editingText"
            class="flex-1 bg-white text-black px-2 py-1 rounded border border-gray-300 mr-2"
          />
          <div class="flex gap-1">
            <button
              @click="saveEdit(index)"
              class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              title="Save"
            >
              <Icon icon="fa:check" />
            </button>
            <button
              @click="cancelEdit"
              class="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500"
              title="Cancel"
            >
              <Icon icon="fa-solid:times" />
            </button>
          </div>
        </template>

        <!-- Xem bình thường -->
        <template v-else>
          <span class="flex-1">{{ item }}</span>
          <div class="flex gap-1">
            <button
              @click="startEdit(index)"
              class="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
              title="Edit"
            >
              <Icon icon="fa-solid:pen" />
            </button>
            <button
              @click="removeTodo(index)"
              class="bg-red-500 text-white px-2 py-1 rounded flex items-center justify-center transition duration-150 ease-in-out hover:scale-110 active:scale-125"
              title="Delete"
            >
              <Icon icon="fa:trash" class="text-base" />
            </button>
          </div>
        </template>
      </div>

      <!-- Footer -->
      <div class="text-sm text-white flex justify-between items-center">
        <span>You have {{ todos.length }} pending tasks</span>
        <button
          @click="clearAll"
          class="bg-sky-500 text-white text-sm px-3 py-1 rounded hover:bg-sky-600 flex items-center gap-1"
        >
          <Icon icon="fa:trash" /> Clear All
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from "vue"
import { Icon } from "@iconify/vue"

// States
const newTodo = ref("")
const todos = ref([])
const editingIndex = ref(null)
const editingText = ref("")

// Add
function addTodo() {
  if (newTodo.value.trim()) {
    todos.value.push(newTodo.value.trim())
    newTodo.value = ""
  }
}

// Edit
function startEdit(index) {
  editingIndex.value = index
  editingText.value = todos.value[index]
}

function saveEdit(index) {
  if (editingText.value.trim()) {
    todos.value[index] = editingText.value.trim()
    editingIndex.value = null
    editingText.value = ""
  }
}

function cancelEdit() {
  editingIndex.value = null
  editingText.value = ""
}

// Remove
function removeTodo(index) {
  todos.value.splice(index, 1)
}

// Clear All
function clearAll() {
  todos.value = []
}

// Persist LocalStorage
onMounted(() => {
  const saved = localStorage.getItem("todos")
  if (saved) todos.value = JSON.parse(saved)
})

watch(
  todos,
  (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos))
  },
  { deep: true }
)
</script>
