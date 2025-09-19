import { createRouter, createWebHistory } from 'vue-router'
import WeatherView from '@/views/WeatherView.vue'
import TodoView from '@/views/TodoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/weather' },
    { path: '/weather', name: 'weather', component: WeatherView },
    { path: '/todo', name: 'todo', component: TodoView },
  ],
})

export default router
