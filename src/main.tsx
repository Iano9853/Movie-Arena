/// <reference types="vite/client" />
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import './index.css';

// Clean up temporary cache-bust query param left by forced update reloads
if (typeof window !== 'undefined') {
  try {
    const cleanUrl = new URL(window.location.href);
    if (cleanUrl.searchParams.has('_arena_v')) {
      cleanUrl.searchParams.delete('_arena_v');
      window.history.replaceState(window.history.state, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
    }
  } catch {
    // Ignore restricted history API
  }
}

// Manage Service Worker for PWA Installability & Safe Cross-Device Updates (register immediately without waiting for window.load)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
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

  const existingPromise = (window as any).__arenaSwRegPromise as Promise<ServiceWorkerRegistration> | null | undefined;
  const regPromise =
    existingPromise && typeof existingPromise.then === 'function'
      ? existingPromise
      : navigator.serviceWorker.register('/sw.js?v=18', { scope: '/', updateViaCache: 'none' });

  (window as any).__arenaSwRegPromise = regPromise
    .then((reg) => {
      if (!reg) return null;

      // Notify immediately if a newer service worker is already waiting from a previous session
      if (reg.waiting && navigator.serviceWorker.controller) {
        window.dispatchEvent(new CustomEvent('arena-sw-update-ready', { detail: { cacheVersion: 'sw-waiting' } }));
      }

      reg.addEventListener('updatefound', () => {
        const installing = reg.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            window.dispatchEvent(new CustomEvent('arena-sw-update-ready', { detail: { cacheVersion: 'sw-update' } }));
          }
        });
      });

      const triggerUpdateCheck = () => {
        reg.update().catch(() => {});
      };

      triggerUpdateCheck();
      window.setInterval(triggerUpdateCheck, 300000);
      window.addEventListener('online', triggerUpdateCheck);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          triggerUpdateCheck();
        }
      });
      return reg;
    })
    .catch((err) => {
      console.warn('PWA Service Worker registration blip:', err);
      return null;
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
    rootElement.textContent = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'min-h-screen bg-[#07080d] text-zinc-100 flex items-center justify-center p-6 text-center font-sans';

    const card = document.createElement('div');
    const heading = document.createElement('h2');
    heading.className = 'text-sky-500 font-bold text-lg mb-2';
    heading.textContent = 'Movie Arena Recovery';

    const msg = document.createElement('p');
    msg.className = 'text-zinc-400 text-xs mb-4';
    msg.textContent = 'Unable to start streaming interface. Clear local cache and reload.';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bg-sky-500 text-black font-bold px-5 py-2.5 rounded-xl cursor-pointer';
    btn.textContent = 'Reset Cache & Reload';
    btn.addEventListener('click', () => {
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch {
        // Ignore storage restrictions
      }
      window.location.reload();
    });

    card.append(heading, msg, btn);
    wrapper.appendChild(card);
    rootElement.appendChild(wrapper);
  }
}
