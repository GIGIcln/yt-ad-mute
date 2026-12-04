# YT Ad Mute & Skip

*[English version](README.md)*

Piccola estensione per browser Chromium (Manifest V3) che muta la scheda mentre su YouTube c'è una pubblicità, la salta appena compare il pulsante "Salta" e poi riattiva l'audio. La scheda non deve essere in primo piano.

## Funzioni

- Muta la scheda quando parte un annuncio.
- Quando compare "Salta", lo preme e porta anche il video dell'annuncio alla fine.
- Riattiva l'audio a fine annuncio, solo se era stata l'estensione a toglierlo. Una scheda mutata da te resta mutata.
- Nessuna opzione, nessuna raccolta dati, nessuna richiesta di rete, nessuna voce `permissions` nel manifest.

## Installazione

1. Clona o scarica il repository.
2. Apri `chrome://extensions`.
3. Attiva **Modalità sviluppatore**.
4. Premi **Carica estensione non pacchettizzata** e scegli la cartella del repository.
5. Ricarica le schede YouTube già aperte.

Il browser carica l'estensione da quella cartella: non spostarla e non cancellarla. Per aggiornare, scarica le modifiche, premi l'icona di ricarica sull'estensione e ricarica le schede YouTube.

## Come funziona

| File | Ruolo |
|---|---|
| `manifest.json` | Dichiara il service worker e il content script per `https://www.youtube.com/*`. |
| `content.js` | Riconosce gli annunci dalla classe `ad-showing` su `#movie_player`, avvisa lo script di background e salta. Lavora con un `MutationObserver`, con un timer di un secondo come riserva, perché nelle schede in background i timer vengono rallentati. |
| `background.js` | Muta e riattiva la scheda con `chrome.tabs.update`, cosa che un content script non può fare. `mutedInfo.extensionId` indica se è stata l'estensione a mutarla. |

L'annuncio viene anche portato alla fine perché YouTube può ignorare un click generato da uno script.

## Compatibilità

Usata con Growser (basato su Chromium). Altri browser Chromium dovrebbero funzionare, ma non sono stati provati.

## Limiti

- Solo `www.youtube.com`: niente YouTube Music, player incorporati o `m.youtube.com`.
- Gli annunci senza "Salta" vengono mutati ma non saltati.
- Dipende dai nomi delle classi di YouTube (`ad-showing`, `ytp-skip-ad-button`, `ytp-ad-skip-button`, `ytp-ad-skip-button-modern`). Se cambiano, smette di funzionare.
- Nelle schede in background lo skip può arrivare con un po' di ritardo.

## Risoluzione dei problemi

- **Non succede niente:** ricarica l'estensione e poi la scheda YouTube. Controlla gli errori in `chrome://extensions`.
- **Muta ma non salta:** clic destro su "Salta", **Ispeziona**, e confronta la classe con la costante `SKIP` in `content.js`.

## Avvertenza

Progetto personale, non affiliato a YouTube o Google. Saltare automaticamente le pubblicità può violare i Termini di servizio di YouTube: usala a tuo rischio.

## Licenza

[MIT](LICENSE)
