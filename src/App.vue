<script setup>
import { ref, computed } from 'vue'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'

const STORAGE_KEY = 'todo-app:v1'
const title = ref('')
const todos = ref([])
const pending = computed(() => todos.value.length)

const toast = useToast()
const confirm = useConfirm()

try {
  const raw = localStorage.getItem(STORAGE_KEY)
  todos.value = raw ? JSON.parse(raw) : []
} catch { todos.value = [] }

const persist = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))

function addTodo () {
  const t = title.value.trim()
  if (!t) return
  todos.value.push({ id: Date.now(), text: t })
  title.value = ''
  persist()
  toast.add({ severity: 'success', summary: 'Added', detail: 'Todo added!', life: 1200 })
}
function removeTodo (id) { todos.value = todos.value.filter(x => x.id !== id); persist() }
function askRemove (id) {
  confirm.require({
    message: 'Delete this todo?',
    header: 'Confirmation',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: () => removeTodo(id)
  })
}
function clearAll () {
  if (!todos.value.length) return
  confirm.require({
    message: 'Clear all todos?',
    header: 'Confirmation',
    icon: 'pi pi-trash',
    acceptClass: 'p-button-warning',
    accept: () => { todos.value = []; persist() }
  })
}
</script>

<template>
  <div class="app-shell">
    <Toast />
    <ConfirmDialog />

    <Card class="todo-card">
      <template #title>
        <div class="title">Todo App</div>
      </template>

      <template #content>
        <!-- Input + Add -->
        <div class="row">
          <InputText
            v-model="title"
            class="input"
            placeholder="Add your new todo"
            @keyup.enter="addTodo"
          />
          <Button icon="pi pi-plus" label="Add" class="btn-add" @click="addTodo" />

        </div>

        <!-- List -->
        <div class="list">
          <div v-for="t in todos" :key="t.id" class="item">
            <span class="text">{{ t.text }}</span>
            <Button
              icon="pi pi-trash"
              class="btn-del"
              severity="danger"
              rounded
              @click="askRemove(t.id)"
            />
          </div>
        </div>

        <!-- Footer -->
        <div class="footer">
          <small class="muted">You have {{ pending }} pending tasks</small>
          <Button label="Clear All" class="btn-clear" severity="warning" @click="clearAll" />
        </div>
      </template>
    </Card>
  </div>
</template>

<style scoped>
/* Nền tối như ảnh Electron */
.app-shell{
  min-height: 100vh;
  background: #1f1f1f;
  display:flex; align-items:center; justify-content:center;
  padding: 48px 16px;
}

/* Card trắng, bo tròn lớn, bóng nhẹ */
.todo-card{
  width: 560px;
  max-width: 92vw;
  background:#ffffff;
  color:#111827;
  border-radius: 12px;
  box-shadow: 0 10px 24px rgba(0,0,0,.25);
  padding: 4px; /* Card của PrimeVue tự có padding nội bộ */
}

.title{
  font-size: 24px;
  font-weight: 600;
  padding-left: 8px;
}

/* Hàng input + nút Add */
.row{
  display:flex; gap:10px; margin-bottom:12px;
}
.input{
  flex:1;
}
/* Viền xanh cho Input như ảnh */
:deep(.p-inputtext){
  border-color:#22c55e;              /* xanh lá */
}
:deep(.p-inputtext:focus){
  border-color:#16a34a;
  box-shadow:0 0 0 0.15rem rgba(34,197,94,.25);
}

:deep(.btn-add){
  background:#facc15 !important;
  border-color:#facc15 !important;
  color:#000 !important;
  font-weight:600;
}

:deep(.btn-add:active),
:deep(.btn-add:focus),
:deep(.btn-add.p-button:enabled:active){
  background:#ca8a04 !important;   /* vàng nâu hơn */
  border-color:#ca8a04 !important;
  color:#000 !important;
}

:deep(.btn-add:hover){
  background:#eab308 !important;
  border-color:#eab308 !important;
}

:deep(.btn-add .p-button-icon){
  color:#000 !important;
}
/* Danh sách item */
.list{ display:flex; flex-direction:column; gap:10px; }

.item{
  display:flex; align-items:center; justify-content:space-between;
  background:#f3f4f6;                /* xám nhạt */
  border-radius:12px;
  padding:14px 16px;
}
.text{ color:#111827; }

/* Hiện nút thùng rác khi hover vào item */
.item:hover .btn-del {
  opacity: 1;
}

.btn-del {
  width:40px; height:40px;
  display:inline-flex; align-items:center; justify-content:center;
  border-radius:999px;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
}



/* Footer */
.footer{
  margin-top:14px;
  display:flex; align-items:center; justify-content:space-between;
}
.muted{ color:#6b7280; }

/* Nút Add xanh, Clear All cam */
.btn-add :deep(.p-button){
  background:#facc15;   /* vàng */
  border-color:#facc15;
  color:#000;           /* chữ đen cho dễ đọc */
  font-weight: 600;
}
.btn-add :deep(.p-button:hover){
  background:#eab308;   /* vàng đậm hơn khi hover */
  border-color:#eab308;
}

.btn-clear :deep(.p-button){ background:#f59e0b; border-color:#f59e0b; }
.btn-clear :deep(.p-button:hover){ background:#d97706; border-color:#d97706; }
</style>
