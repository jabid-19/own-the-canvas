// Fades out the #boot overlay from index.html. React renders underneath it, so the page is fully
// laid out (fonts in, first route's lazy chunk loaded) by the time the overlay fades.
const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load('800 1em Fraunces'),
    document.fonts.load('400 1em "DM Sans"'),
    document.fonts.load('600 1em "DM Sans"'),
    document.fonts.load('500 1em "JetBrains Mono"'),
  ]),
  new Promise((r) => setTimeout(r, 2000)),
]).catch(() => {});

// Keep the loader up for one full enso cycle (2.4s since navigation start) so it reads as intentional, not a flicker.
const MIN_LOADER_MS = 2400;
const minDelay = new Promise((r) => setTimeout(r, Math.max(0, MIN_LOADER_MS - performance.now())));

let dismissed = false;
export function dismissBoot() {
  if (dismissed) return; // StrictMode runs effects twice
  dismissed = true;
  Promise.all([fontsReady, minDelay]).then(() => {
    const boot = document.getElementById("boot");
    if (!boot) return;
    boot.classList.add("out");
    // timeout, not transitionend: background tabs / reduced motion can skip the event
    setTimeout(() => boot.remove(), 600);
  });
}
