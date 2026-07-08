// Loaded lazily (not from index.html) so the ~330KB Cubism runtime is only
// fetched once a visitor actually scrolls the cat widget into view.
const SCRIPTS = [
  "/bongo-cat/js/live2dcubismcore.min.js",
  "/bongo-cat/js/live2d.min.js",
];

declare global {
  interface Window {
    __bongoCatScriptsLoaded?: Promise<void>;
  }
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
}

export function loadLive2DScripts(): Promise<void> {
  if (!window.__bongoCatScriptsLoaded) {
    // Cubism core must land before live2d.min.js, hence a chain not Promise.all.
    window.__bongoCatScriptsLoaded = SCRIPTS.reduce(
      (chain, src) => chain.then(() => loadScript(src)),
      Promise.resolve()
    );
  }
  return window.__bongoCatScriptsLoaded;
}
