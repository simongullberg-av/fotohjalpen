# Fotohjälpen v2.8

Detta är källprojektet. Byggresultatet i `dist/` är den statiska webbplatsen som publiceras på GitHub Pages.

I v2.8 har Barn 1–50 och Familjer 1–25 granskats mot instruktionerna. Felmatchade bilder i Barn och Familjer har uppdaterats; Grupper 1–10 behåller sina bilder eftersom de redan matchar texterna.

## Publicera

1. Kör `npm ci` och sedan `npm run build`.
2. Publicera innehållet i `dist/` till webbplatsens rot i GitHub Pages.
3. Öppna webbplatsen en gång med internetanslutning. Därefter kan appens kod och inbyggda posebilder användas offline.

`localStorage`-nyckeln `poseringsbibliotek-v1` är bevarad. Vid första start flyttas gamla inbäddade referensbilder till IndexedDB; originalet skrivs inte om förrän bildkopiorna är sparade. Säkerhetskopior exporterar bilder i det tidigare, portabla formatet.
