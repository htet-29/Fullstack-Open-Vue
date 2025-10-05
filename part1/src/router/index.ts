import CourseInfo from '@/page/CourseInfo.vue'
import TheAnecdotes from '@/page/TheAnecdotes.vue'
import UniCafe from '@/page/UniCafe.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/info'},
    { path: '/info', component: CourseInfo },
    { path: '/cafe', component: UniCafe},
    { path: '/anecdotes', component: TheAnecdotes }
  ],
})

export default router
