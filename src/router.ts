import { createRouter, createWebHashHistory, type RouterHistory, type RouterScrollBehavior } from 'vue-router'
import OnlinePage from './pages/online-page.vue'
import ResumePage from './pages/resume-page.vue'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
  }
}

/**
 * 栏目的固定链接是 `#/#<栏目>`。首次打开时路由先就绪、页面后挂载，
 * 等下一帧再找节点，否则找不到要滚到的栏目。
 */
export const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (savedPosition) return savedPosition
  if (!to.hash) return { top: 0 }
  return new Promise((resolve) => requestAnimationFrame(() => resolve({ el: to.hash, top: 16 })))
}

export function createResumeRouter(history: RouterHistory = createWebHashHistory(import.meta.env.BASE_URL)) {
  const router = createRouter({
    history,
    scrollBehavior,
    routes: [
      { path: '/', component: ResumePage, meta: { title: '陈泽辉 · 前端负责人' } },
      { path: '/online', component: OnlinePage, meta: { title: '陈泽辉 · 线上版' } },
      { path: '/:pathMatch(.*)*', redirect: '/' }
    ]
  })
  router.afterEach((to) => {
    document.title = to.meta.title
  })
  return router
}
