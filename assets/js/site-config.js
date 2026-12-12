window.MOVIE_SET_CONFIG = {
  telegramUrl: "https://t.me/+42o--efXKqs3NGE1",
  
  //PROMO URL
  promoUrl: "https://www.profitableratecpmnetwork.com/k68fnue91?key=d80635dfdf3d00ca95b19ea4efd9a39c",
  
  googleAnalyticsId: ""
};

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
