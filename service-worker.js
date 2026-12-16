'use strict';

const APP_ROOT = self.registration.scope;
const absolute = path => new URL(path, APP_ROOT).href;
const HOME = absolute('index.html');
const RESUME = absolute('assets/resume.pdf');
const CERTIFICATES = absolute('assets/Files/Certification%20pdfs/');
const DRIVING_RECORD = absolute('assets/automobile-interest/Dealership%20visits%20and%20Test%20Drive%20Record.pdf');
const CACHE_PREFIX = `chetan-resume:${APP_ROOT}:`;
// Change the release whenever HTML, CSS, scripts, images or documents change.
const CACHE_NAME = `${CACHE_PREFIX}2026-12-16.1`;
const CORE_FILES = [
  'index.html', 'css/style.css', 'js/script.js', 'js/pwa.js', 'manifest.webmanifest',
  'assets/fonts/inter.woff2', 'assets/fonts/plus-jakarta-sans.woff2',
  'assets/icons/app-icon-192.png', 'assets/icons/app-icon-512.png', 'assets/icons/apple-touch-icon.png',
  'assets/web/portrait-400.webp', 'assets/web/portrait-800.webp'
].map(absolute);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_FILES.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function isOptionalPDF(url) {
  return url === DRIVING_RECORD || (url.startsWith(CERTIFICATES) && url.endsWith('.pdf'));
}

function isImage(url) {
  return ['web/', 'company-logos/', 'certification-logos/'].some(path =>
    url.startsWith(absolute('assets/' + path)) && /\.(webp|jpg)$/.test(url));
}

async function save(cache, url) {
  if (await cache.match(url)) return true;
  const response = await fetch(url, { cache: 'reload', redirect: 'error' });
  const type = response.headers.get('Content-Type') || '';
  if (response.status !== 200 || !type.startsWith(isImage(url) ? 'image/' : 'application/pdf')) return false;
  await cache.put(url, response);
  return true;
}

// The résumé and small display images are automatic. Other PDFs are opt-in.
self.addEventListener('message', event => {
  const { type, urls } = event.data || {};
  if (type !== 'PREPARE_PORTFOLIO' || !Array.isArray(urls)) return;
  const port = event.ports[0];
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      const assets = [...new Set(urls)].filter(url => typeof url === 'string' && url === absolute(url));
      const optionalPDFs = assets.filter(isOptionalPDF);
      const images = assets.filter(isImage);
      const requested = [RESUME, ...images, ...(event.data.includePDFs ? optionalPDFs : [])];
      await Promise.allSettled(requested.map(url => save(cache, url)));
      const saved = await Promise.all(optionalPDFs.map(url => cache.match(url)));
      const shell = await Promise.all(CORE_FILES.map(url => cache.match(url)));
      port?.postMessage({
        page: shell.every(Boolean),
        resume: Boolean(await cache.match(RESUME)),
        count: saved.filter(Boolean).length
      });
    } catch {
      port?.postMessage({ page: false });
    }
  })());
});

async function withRange(request, response) {
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('range')?.trim() ?? '');
  // A server may ignore a malformed or multipart range and send the full body.
  if (response.status !== 200 || !range || (!range[1] && !range[2])) return response;

  const file = await response.blob();
  const start = range[1] ? Number(range[1]) : Math.max(file.size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), file.size - 1) : file.size - 1;
  if (start > end) return new Response(null, {
    status: 416, headers: { 'Content-Range': `bytes */${file.size}`, 'Accept-Ranges': 'bytes' }
  });
  return new Response(file.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': file.type,
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${file.size}`,
      'Content-Length': String(end - start + 1)
    }
  });
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  const isHome = request.mode === 'navigate' && (path === APP_ROOT || path === HOME);
  const key = isHome ? HOME : path;
  const pdf = key === RESUME || isOptionalPDF(key);
  if (!pdf && !CORE_FILES.includes(key) && !isImage(key)) return;

  event.respondWith((async () => {
    // Use one coherent release, even on a poor connection.
    const cached = await caches.match(key, { cacheName: CACHE_NAME }).catch(() => undefined);
    try {
      const response = cached || await fetch(request);
      if (pdf && response.status === 404) {
        return new Response('This document is unavailable. Go back to the portfolio to contact Chetan.', { status: 404 });
      }
      return pdf ? withRange(request, response) : response;
    } catch {
      return new Response('This file is not saved offline. Reconnect and try again.', { status: 503 });
    }
  })());
});
