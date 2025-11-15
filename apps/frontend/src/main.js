import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// PrimeVue
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import 'primevue/resources/themes/saga-blue/theme.css'
import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

// Styles (SASS 7-1)
import './styles/main.scss'

// Stores
import { useUserStore } from './stores/user'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(PrimeVue)
app.use(ToastService)
app.use(ConfirmationService)

// Inicializar usuario simulado
const userStore = useUserStore()
userStore.initUser()

app.mount('#app')
