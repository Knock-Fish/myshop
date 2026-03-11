import { createApp } from 'vue'
import { initRouter } from "@/router/index"
import { initStore } from "@/stores/index"
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import "@styles/reset.scss"
import "@styles/el-ui.scss"
import App from './App.vue'
import SvgIcon from '@/components/svg-icon/index.vue';
const app = createApp(App)
initRouter(app)
initStore(app)
app.component('SvgIcon', SvgIcon);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(ElementPlus)
app.mount('#app')
