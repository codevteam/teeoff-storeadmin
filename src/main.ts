import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router';
import './assets/teeoff/tokens.css';
import './styles.css';
import './teeoff-ui.css';

createApp(App).use(router).mount('#app');
