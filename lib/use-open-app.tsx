type UseOpenAppProps = {
  appleStoreUrl: string;
  androidPlayUrl: string;
  androidPackage: string;
  webUrl: string;
  /** Custom scheme URL for iOS, e.g. spendwise://invite?token=abc */
  scheme: string;
};

const IOS_FALLBACK_MS = 1500;

export default function useOpenApp({
  appleStoreUrl,
  androidPlayUrl,
  androidPackage,
  webUrl,
  scheme,
}: UseOpenAppProps) {
  const openSpendWise = () => {
    const ua = navigator.userAgent;
    const isIOS =
      /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);

    // Desktop: nothing to open, stay on the web page.
    if (!isIOS && !isAndroid) {
      window.location.href = webUrl;
      return;
    }

    // Android: an intent:// URL opens the app if installed (it matches the
    // https intent-filter in the manifest) and otherwise goes to Play Store.
    // The browser handles the fallback itself, so no timers are needed.
    if (isAndroid) {
      const url = new URL(webUrl);
      const fallback = encodeURIComponent(androidPlayUrl);
      window.location.href =
        `intent://${url.host}${url.pathname}${url.search}` +
        `#Intent;scheme=${url.protocol.replace(":", "")};` +
        `package=${androidPackage};` +
        `S.browser_fallback_url=${fallback};end`;
      return;
    }

    // iOS: try the custom scheme, then fall back to the App Store if the
    // page never went into the background (i.e. the app did not open).
    let appOpened = false;
    const startedAt = Date.now();

    const onHidden = () => {
      if (document.hidden) {
        appOpened = true;
        cleanup();
      }
    };

    const cleanup = () => {
      document.removeEventListener("visibilitychange", onHidden);
      window.removeEventListener("pagehide", onHidden);
      window.removeEventListener("blur", onHidden);
      window.clearTimeout(timer);
    };

    document.addEventListener("visibilitychange", onHidden);
    window.addEventListener("pagehide", onHidden);
    window.addEventListener("blur", onHidden);

    const timer = window.setTimeout(() => {
      cleanup();
      // If the timer fired very late, the user was away in the app.
      const tookTooLong = Date.now() - startedAt > IOS_FALLBACK_MS + 600;
      if (!appOpened && !tookTooLong && appleStoreUrl) {
        window.location.href = appleStoreUrl;
      }
    }, IOS_FALLBACK_MS);

    window.location.href = scheme;
  };

  return { openSpendWise };
}
