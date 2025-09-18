import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'

// >>> PrimeVue v4: dùng preset theme
import Aura from '@primevue/themes/aura'    // hoặc: import Lara from '@primevue/themes/lara'

import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

const app = createApp(App)

app.use(PrimeVue, {
  ripple: true,

  theme: {
    preset: Aura,           
    options: {

    }
  }
})

app.use(ToastService)
app.use(ConfirmationService)

app.mount('#app')
