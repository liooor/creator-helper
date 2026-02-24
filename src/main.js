import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'font-awesome/css/font-awesome.min.css'
import './assets/styles/global.css'

const app = createApp(App)
app.use(ElementPlus)
app.mount('#app')