import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// Ao recarregar (F5), garante início sempre no topo da Home sem restaurar seção/hash anterior
if (typeof window !== 'undefined') {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'
  }
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search)
  }
  window.scrollTo(0, 0)
}

// Inicialização da aplicação Vue 3
const app = createApp(App)

// Registro dos plugins da aplicação
app.use(router)

// Montagem no elemento do DOM (#app)
app.mount('#app')