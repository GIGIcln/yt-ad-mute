const SKIP = '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern';
let wasAd = null;

function check() {
  const ad = !!document.querySelector('#movie_player.ad-showing');
  if (ad !== wasAd) {
    wasAd = ad;
    chrome.runtime.sendMessage({ ad });
  }
  const button = ad && document.querySelector(SKIP);
  // offsetParent è null finché il pulsante è nascosto
  if (button && button.offsetParent) {
    button.click();
    // YouTube può ignorare i click da script: si porta anche l'annuncio alla fine
    const video = document.querySelector('#movie_player video');
    if (video && Number.isFinite(video.duration)) video.currentTime = video.duration;
  }
}

// MutationObserver e non solo timer: nelle schede in background i timer vengono rallentati
new MutationObserver(check).observe(document.documentElement, {
  subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style']
});
setInterval(check, 1000);
check();
