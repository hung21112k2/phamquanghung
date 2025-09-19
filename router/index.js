import { createRouter, createWebHistory } from 'vue-router'
import WeatherView from '@/views/WeatherView.vue'

// Placeholder Todo (bạn có thể thay bằng Todo thực tế của bạn)
const TodoView = () => import('@/views/TodoView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/weather' },
    { path: '/weather', name: 'weather', component: WeatherView },
    { path: '/todo', name: 'todo', component: TodoView },
    { path: '/:pathMatch(.*)*', redirect: '/weather' },
  ],
})

export default router
