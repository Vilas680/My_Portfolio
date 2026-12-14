import { useEffect, useRef } from "react";

// GA4 Measurement ID (looks like "G-XXXXXXXXXX"). Empty until it is set.
export const GA_MEASUREMENT_ID = "";

export function isAnalyticsEnabled() {
  return Boolean(GA_MEASUREMENT_ID);
}

export function trackEvent(name, params = {}) {
  if (!isAnalyticsEnabled() || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag("event", name, params);
}

// Fires "project_view" once, the first time the referenced card is on screen.
export function useProjectView(name) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isAnalyticsEnabled() || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trackEvent("project_view", { project: name });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [name]);

  return ref;
}