
/*
  SITE CONFIGURATION
  Update these values before publishing.
*/
window.MOVIE_SET_CONFIG = {
  telegramUrl: "https://t.me/+42o--efXKqs3NGE1",

  // Optional Google Analytics 4 Measurement ID, e.g. G-XXXXXXXXXX.
  // Leave blank until you create a GA4 property and configure consent/privacy notices.
  googleAnalyticsId: ""
};

// Load Google Analytics only after a valid Measurement ID is configured.
(() => {
  const id = window.MOVIE_SET_CONFIG.googleAnalyticsId;
  if (!/^G-[A-Z0-9]+$/i.test(id || "")) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id);
})();
