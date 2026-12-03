import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './app.vue'
import OnlinePage from './pages/online-page.vue'
import ResumePage from './pages/resume-page.vue'
import './style.css'

declare module 'vue-router' {
  interface RouteMeta {
    title: string
  }
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: ResumePage, meta: { title: '陈泽辉 · 前端负责人' } },
    { path: '/online', component: OnlinePage, meta: { title: '陈泽辉 · 线上版' } },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  // 栏目链接是 `#/#<栏目 id>`。首次打开时页面在路由就绪后才挂载，等下一帧再找栏目
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (!to.hash) return { top: 0 }
    return new Promise((resolve) => requestAnimationFrame(() => resolve({ el: to.hash, top: 16 })))
  }
})

router.afterEach((to) => {
  document.title = to.meta.title
})

// `use(router)` 触发第一次导航，`isReady` 才会完成；就绪后再挂载，挂载返回时第一页已经画好，这时撤掉启动画面
const app = createApp(App).use(router)
void router.isReady().then(() => {
  app.mount('#app')
  document.getElementById('startup')!.remove()
})
