(() => {
  'use strict';

  const status = document.getElementById('offline-status');
  if (!window.isSecureContext || !['https:', 'http:'].includes(location.protocol)) {
    status.textContent = 'Offline setup requires HTTPS or localhost.';
    return;
  }

  const button = document.getElementById('install-app');
  const help = document.getElementById('install-app-help');
  const standalone = window.matchMedia('(display-mode: standalone)');
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(navigator.userAgent);
  let installed = standalone.matches || navigator.standalone === true;
  let installPrompt;

  if (isIOS) {
    help.textContent = 'In Safari, tap Share, then Add to Home Screen. If shown, turn on Open as Web App and tap Add.';
  } else if (isAndroid) {
    help.textContent = 'In Chrome, open the browser menu and choose Install. On some versions, this appears under Add to Home screen.';
  }

  function updateInstallButton() {
    button.hidden = installed || (!installPrompt && !help.textContent);
    if (button.hidden || installPrompt) help.hidden = true;
    if (!button.hidden && !installPrompt) {
      button.setAttribute('aria-controls', help.id);
      button.setAttribute('aria-expanded', String(!help.hidden));
    } else {
      button.removeAttribute('aria-controls');
      button.removeAttribute('aria-expanded');
    }
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    if (installed || isIOS) return;
    event.preventDefault();
    installPrompt = event;
    updateInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    installPrompt = undefined;
    updateInstallButton();
  });

  button.addEventListener('click', async () => {
    if (!installPrompt) {
      help.hidden = !help.hidden;
    } else {
      const prompt = installPrompt;
      button.disabled = true;
      try {
        const { outcome } = await prompt.prompt();
        installed = installed || outcome === 'accepted';
      } catch (error) {
        help.hidden = !help.textContent;
      } finally {
        installPrompt = undefined;
        button.disabled = false;
      }
    }
    updateInstallButton();
  });

  updateInstallButton();

  if (!('serviceWorker' in navigator)) {
    status.textContent = 'This browser does not support offline setup. You can still download the résumé.';
    return;
  }

  const save = document.getElementById('save-credentials');
  const resume = document.querySelector('a[download]').href;
  const optionalPDFs = [...new Set(Array.from(document.querySelectorAll('.cert__link, .record__link'), link => link.href))];
  const urls = [...optionalPDFs, ...Array.from(document.images, image => image.src)];
  let requestId = 0;

  // Some browsers bypass service workers for a direct download link.
  document.addEventListener('click', async event => {
    const link = event.target.closest?.('a[download]');
    if (!link || link.href !== resume || !navigator.serviceWorker.controller || event.defaultPrevented ||
        event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    try {
      const response = await fetch(link.href);
      if (!response.ok || !response.headers.get('content-type')?.startsWith('application/pdf')) throw new Error();
      const download = document.createElement('a');
      download.download = link.download;
      download.href = URL.createObjectURL(await response.blob());
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(download.href), 30000);
    } catch {
      const message = 'Résumé unavailable. Reconnect and try again.';
      status.textContent = message;
      const notice = document.getElementById('download-error');
      notice.textContent = message;
      setTimeout(() => { notice.textContent = ''; }, 6000);
    }
  });

  function prepareOfflineCopy(includePDFs = false) {
    const worker = navigator.serviceWorker.controller;
    if (!worker) return;
    const id = ++requestId;
    const channel = new MessageChannel();
    save.disabled = true;
    status.textContent = includePDFs ? 'Saving certificates and driving record…' : 'Checking offline access…';
    const timeout = setTimeout(() => finish({}), 30000);
    function finish(data) {
      clearTimeout(timeout);
      channel.port1.close();
      if (id !== requestId) return;
      save.disabled = false;
      if (!data.page) {
        status.textContent = 'Offline access could not be confirmed. Reconnect and reload to retry.';
        return;
      }
      save.hidden = data.count === optionalPDFs.length;
      const message = data.resume ? 'Portfolio and résumé saved offline.' : 'Portfolio saved. Résumé unavailable offline.';
      const count = data.count + ' of ' + optionalPDFs.length + ' additional PDFs saved.';
      status.textContent = message + ' ' + count + ' External links require internet access.';
    }
    channel.port1.onmessage = ({ data }) => finish(data);
    worker.postMessage({ type: 'PREPARE_PORTFOLIO', urls, includePDFs }, [channel.port2]);
  }

  save.addEventListener('click', () => prepareOfflineCopy(true));
  window.addEventListener('online', () => prepareOfflineCopy());
  let controller = navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (controller) location.reload();
    else {
      controller = navigator.serviceWorker.controller;
      prepareOfflineCopy();
    }
  });
  navigator.serviceWorker.register('service-worker.js', { scope: './', updateViaCache: 'none' })
    .then(() => navigator.serviceWorker.ready)
    .then(() => prepareOfflineCopy())
    .catch(() => {
      status.textContent = 'Offline setup is unavailable. You can still download the résumé while online.';
    });
})();
