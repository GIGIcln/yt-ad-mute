# YT Ad Mute & Skip

*[English version](README.md)*

Piccola estensione per browser Chromium (Manifest V3) che muta la scheda mentre su YouTube c'è una pubblicità, la salta appena compare il pulsante "Salta" e poi riattiva l'audio. La scheda non deve essere in primo piano.

Muta la scheda anche durante le pubblicità di Twitch (`www.twitch.tv`). Twitch non ha il pulsante "Salta": lì l'estensione muta e riattiva l'audio, basta.

## Funzioni

- Muta la scheda quando parte un annuncio.
- Quando compare "Salta", lo preme e porta anche il video dell'annuncio alla fine.
- Su Twitch muta la scheda durante lo stacco pubblicitario e riattiva l'audio alla fine. Nessuno skip.
- Riattiva l'audio a fine annuncio, solo se era stata l'estensione a toglierlo. Una scheda mutata da te resta mutata.
- Nessuna opzione, nessuna raccolta dati, nessuna richiesta di rete, nessuna voce `permissions` nel manifest.

## Installazione

1. Clona o scarica il repository.
2. Apri `chrome://extensions`.
3. Attiva **Modalità sviluppatore**.
4. Premi **Carica estensione non pacchettizzata** e scegli la cartella del repository.
5. Ricarica le schede YouTube e Twitch già aperte.

Il browser carica l'estensione da quella cartella: non spostarla e non cancellarla. Per aggiornare, scarica le modifiche, premi l'icona di ricarica sull'estensione e ricarica le schede YouTube e Twitch.

## Come funziona

| File | Ruolo |
|---|---|
| `manifest.json` | Dichiara il service worker e i content script: `content.js` per `https://www.youtube.com/*`, `twitch.js` per `https://www.twitch.tv/*`. |
| `content.js` | Riconosce gli annunci dalla classe `ad-showing` su `#movie_player`, avvisa lo script di background e salta. Lavora con un `MutationObserver`, con un timer di un secondo come riserva, perché nelle schede in background i timer vengono rallentati. |
| `twitch.js` | Riconosce gli annunci Twitch da `[data-a-target="video-ad-label"]` dentro `[data-a-target="video-player"]` e avvisa lo script di background. Stesso approccio: `MutationObserver` più timer di un secondo. Solo mute. |
| `background.js` | Muta e riattiva la scheda con `chrome.tabs.update`, cosa che un content script non può fare. `mutedInfo.extensionId` indica se è stata l'estensione a mutarla. |

L'annuncio viene anche portato alla fine perché YouTube può ignorare un click generato da uno script.

## Compatibilità

Usata con Growser (basato su Chromium). Altri browser Chromium dovrebbero funzionare, ma non sono stati provati.

## Limiti

- Solo `www.youtube.com` e `www.twitch.tv`: niente YouTube Music, player incorporati, `m.youtube.com` o sottodomini Twitch (per esempio `player.twitch.tv`, `clips.twitch.tv`).
- Gli annunci Twitch non si possono saltare: l'intera scheda resta mutata fino alla fine dello stacco.
- Gli annunci senza "Salta" vengono mutati ma non saltati.
- Dipende dai nomi delle classi di YouTube (`ad-showing`, `ytp-skip-ad-button`, `ytp-ad-skip-button`, `ytp-ad-skip-button-modern`) e, su Twitch, dagli attributi `data-a-target="video-player"` e `data-a-target="video-ad-label"`. Se cambiano, smette di funzionare.
- Nelle schede in background lo skip può arrivare con un po' di ritardo.

## Risoluzione dei problemi

- **Non succede niente:** ricarica l'estensione e poi la scheda YouTube o Twitch. Controlla gli errori in `chrome://extensions`.
- **Annuncio Twitch non mutato:** ispeziona il testo dello stacco pubblicitario nel player e controlla che il suo `data-a-target` sia ancora `video-ad-label` (vedi `twitch.js`).
- **Muta ma non salta (YouTube):** clic destro su "Salta", **Ispeziona**, e confronta la classe con la costante `SKIP` in `content.js`.

## Avvertenza

Progetto personale, non affiliato a YouTube, Google o Twitch. Saltare automaticamente le pubblicità può violare i Termini di servizio di YouTube: usala a tuo rischio.

## Licenza

[MIT](LICENSE)
