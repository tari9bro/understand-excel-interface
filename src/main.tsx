import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register PWA Service Worker with automatic updates for offline capability
registerSW({
  immediate: true,
  onRegistered(r) {
    if (r) {
      console.log('PWA Service Worker registered successfully for offline caching');
    }
  },
  onRegisterError(error) {
    console.warn('PWA registration:', error);
  },
});

createRoot(document.getElementById('root')!).render(<App />);

