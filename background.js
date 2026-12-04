chrome.runtime.onMessage.addListener(async ({ ad }, sender) => {
  const tab = await chrome.tabs.get(sender.tab.id);
  const { muted, extensionId } = tab.mutedInfo;
  if (ad && !muted) await chrome.tabs.update(tab.id, { muted: true });
  // riattiva l'audio solo se l'ha tolto l'estensione
  else if (!ad && muted && extensionId === chrome.runtime.id) {
    await chrome.tabs.update(tab.id, { muted: false });
  }
});
