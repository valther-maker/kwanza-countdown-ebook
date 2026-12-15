import { canTrack } from "@/lib/consent";
import { checkoutCurrency, promoPriceKz } from "@/lib/pele-radiante";

const META_PIXEL_ID = "1913922019799570";

type MetaPixelFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: MetaPixelFunction;
    _fbq?: MetaPixelFunction;
  }
}

let initialized = false;
let revoked = false;
let lastPagePath: string | null = null;

function createQueue(): MetaPixelFunction {
  if (window.fbq) return window.fbq;

  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue?.push(args);
  }) as MetaPixelFunction;

  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  return fbq;
}

function loadMetaScript() {
  if (document.querySelector('script[data-pele-meta-pixel="true"]')) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.dataset["peleMetaPixel"] = "true";
  const firstScript = document.getElementsByTagName("script")[0];
  if (firstScript?.parentNode) firstScript.parentNode.insertBefore(script, firstScript);
  else document.head.append(script);
}

export async function syncMetaPixel(pagePath: string) {
  const permitted = await canTrack("advertising");
  const fbq = window.fbq;

  if (!permitted) {
    if (initialized && fbq) {
      fbq("consent", "revoke");
      revoked = true;
    }
    return;
  }

  const pixel = fbq ?? createQueue();
  if (!initialized) {
    pixel("set", "autoConfig", false, META_PIXEL_ID);
    pixel("init", META_PIXEL_ID, {}, { agent: "lovable" });
    initialized = true;
    loadMetaScript();
  } else if (revoked) {
    pixel("consent", "grant");
    revoked = false;
  }

  if (lastPagePath !== pagePath) {
    pixel("track", "PageView");
    lastPagePath = pagePath;
  }
}

/** Measures the visitor opening EscalePay, never a completed purchase. */
export async function trackMetaInitiateCheckout(): Promise<boolean> {
  if (!(await canTrack("advertising"))) return false;

  await syncMetaPixel(window.location.pathname);
  const pixel = window.fbq;
  if (!pixel || !initialized || revoked) return false;

  pixel("track", "InitiateCheckout", {
    value: promoPriceKz,
    currency: checkoutCurrency,
  });
  return true;
}