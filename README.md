# Fotohjälpen v2.9

Detta är källprojektet. Byggresultatet i `dist/` är den statiska webbplatsen som publiceras på GitHub Pages.

I v2.8 granskades Barn 1–50, Familjer 1–25 och Grupper 1–10 mot instruktionerna. I v2.9 har huvudbeskärningarna i de angivna mans- och kvinnobilderna rättats, och familjebilderna återställts så att de visas korrekt.

## Publicera

1. Kör `npm ci` och sedan `npm run build`.
2. Publicera innehållet i `dist/` till webbplatsens rot i GitHub Pages.
3. Öppna webbplatsen en gång med internetanslutning. Därefter kan appens kod och inbyggda posebilder användas offline.

`localStorage`-nyckeln `poseringsbibliotek-v1` är bevarad. Vid första start flyttas gamla inbäddade referensbilder till IndexedDB; originalet skrivs inte om förrän bildkopiorna är sparade. Säkerhetskopior exporterar bilder i det tidigare, portabla formatet.
