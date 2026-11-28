export function waitForPageReady(timeout = 6000) {
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const windowLoaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
  const timeoutReady = new Promise((resolve) => window.setTimeout(resolve, timeout));
  return Promise.race([Promise.all([fontsReady, windowLoaded]), timeoutReady]);
}

export function revealWhenReady(element, callback) {
  waitForPageReady().then(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (element) element.classList.add('gone');
        if (callback) callback();
      });
    });
  });
}
