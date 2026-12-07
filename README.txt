Fotohjälpen v2.4 – GitHub Pages

Packa upp zip-filen och lägg innehållet (index.html, assets/, pose-art/, manifest.webmanifest, sw.js och appikonen) i webbplatsens publicerade rotmapp i GitHub-repot.

Öppna webbplatsen en gång med internetanslutning så att service workern kan spara appen och posebilderna för offlinebruk. GitHub Pages levereras via HTTPS, vilket krävs för service worker.

Appdata använder fortfarande localStorage-nyckeln poseringsbibliotek-v1. Befintliga bilder migreras till IndexedDB efter att kopiorna har sparats. Säkerhetskopior kan fortfarande importeras i det tidigare formatet och innehåller bilderna.
