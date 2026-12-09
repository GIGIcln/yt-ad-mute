// Twitch non ha "Salta": si muta soltanto
let wasAd = null;

function check() {
  const ad = !!document.querySelector('[data-a-target="video-player"] [data-a-target="video-ad-label"]');
  if (ad !== wasAd) {
    wasAd = ad;
    chrome.runtime.sendMessage({ ad });
  }
}

// MutationObserver e non solo timer: nelle schede in background i timer vengono rallentati
new MutationObserver(check).observe(document.documentElement, { subtree: true, childList: true });
setInterval(check, 1000);
check();
