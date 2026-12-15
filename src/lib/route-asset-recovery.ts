let installed = false;

// A deployment can remove a route chunk still referenced by an open tab.
// Reload once to obtain the current build, and allow real errors to surface
// if the reload does not resolve the problem.
export function installRouteAssetRecovery() {
  if (typeof window === "undefined" || installed) return;
  installed = true;

  window.addEventListener("vite:preloadError", (event) => {
    if (!navigator.onLine) return;

    try {
      const key = "polaris-route-asset-reload";
      const previous = Number(window.sessionStorage.getItem(key) || 0);
      const now = Date.now();
      if (now - previous < 60_000) return;
      window.sessionStorage.setItem(key, String(now));
      event.preventDefault();
      window.location.reload();
    } catch {
      // Storage may be unavailable. Let the normal error boundary handle it.
    }
  });
}
