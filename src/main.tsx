/// <reference types="vite/client" />
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import './index.css';

// Manage Service Worker for PWA Installability & Safe Cross-Device Updates (never interrupt initial boot with auto-reloads)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Only auto-reload when the user explicitly clicked "Update Now"
      if ((window as any).__ARENA_USER_APPLIED_UPDATE__) {
        window.location.reload();
      }
    });

    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'SW_UPDATED') {
        window.dispatchEvent(new CustomEvent('arena-sw-update-ready', { detail: event.data }));
      }
    });

    navigator.serviceWorker
      .register('/sw.js?v=5', { scope: '/', updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});

        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            reg.update().catch(() => {});
          }
        });
      })
      .catch((err) => {
        console.warn('PWA Service Worker registration blip:', err);
      });
  });
}

const rootElement = document.getElementById('root');
if (rootElement) {
  try {
    createRoot(rootElement).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>,
    );
  } catch (err) {
    console.error('Fatal mount error:', err);
    rootElement.innerHTML =
      '<div style="min-height:100vh;background:#07080d;color:#f4f4f5;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:system-ui,sans-serif;"><div><h2 style="color:#f59e0b;margin:0 0 8px;">Movie Arena Recovery</h2><p style="color:#a1a1aa;font-size:13px;margin:0 0 16px;">Unable to start streaming interface. Clear local cache and reload.</p><button onclick="try{localStorage.clear();sessionStorage.clear();}catch(e){}location.reload();" style="background:#f59e0b;color:#000;border:none;padding:10px 20px;border-radius:10px;font-weight:700;cursor:pointer;">Reset Cache & Reload</button></div></div>';
  }
}
