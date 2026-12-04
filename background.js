// riattiva l'audio solo se l'ha tolto l'estensione
async function unmute(tabId) {
  const { mutedInfo } = await chrome.tabs.get(tabId);
  if (mutedInfo.muted && mutedInfo.extensionId === chrome.runtime.id) {
    await chrome.tabs.update(tabId, { muted: false });
  }
}

chrome.runtime.onMessage.addListener(async ({ ad }, sender) => {
  if (!ad) return unmute(sender.tab.id);
  const { mutedInfo } = await chrome.tabs.get(sender.tab.id);
  if (!mutedInfo.muted) await chrome.tabs.update(sender.tab.id, { muted: true });
});

// se la pagina cambia durante un annuncio, il content script non fa in tempo ad avvisare
chrome.tabs.onUpdated.addListener((tabId, { status }) => {
  if (status === 'loading') return unmute(tabId);
});
