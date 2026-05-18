import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// ── Service Worker (PWA) ──────────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        console.log('[PWA] Service worker зарегистрирован:', registration.scope);

        // Проверяем обновление SW при каждом запуске
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // Новая версия доступна — можно показать UI-уведомление
              console.log('[PWA] Доступно обновление приложения');
              // TODO: заменить на API — показывать toast "Обновление доступно, перезагрузите"
            }
          });
        });
      })
      .catch((error) => {
        console.error('[PWA] Ошибка регистрации service worker:', error);
      });
  });
}
