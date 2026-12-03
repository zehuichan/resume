import { createApp } from 'vue'
import './styles.css'
import App from './app.vue'
import { createResumeRouter } from './router'

const router = createResumeRouter()
const app = createApp(App).use(router)

// 路由就绪后再挂载，挂载返回时第一页已经画好；这时才撤启动画面，中间不留空白
void router.isReady().then(() => {
  app.mount('#app')
  document.getElementById('startup')!.remove()
})
