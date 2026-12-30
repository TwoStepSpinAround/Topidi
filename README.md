# Topidi

Et online spil for to brødre, spillet sammen på afstand.

Spil her: https://twostepspinaround.github.io/Topidi/

## Sådan virker det
1. Log ind med Google (point gemmes på din bruger) eller spil som gæst.
2. Vælg spillernavn, avatar og farve.
3. Host et rum (du får en kode på 4 tegn) eller deltag i et åbent rum. Der må være lige så mange med, som I vil.
4. Hosten vælger et spil. Når spillet er slut, ses stillingen, og hosten vælger det næste.

## I rummet
- **3D-festø**: alle går rundt som figurer med deres emoji som hoved. Gå med WASD/piletaster (eller tryk på mobilen), dans med mellemrum. Hver portal er et spil. Hosten starter spillet ved at gå ind i portalen og trykke E.
- **Stemmechat**: "Gå med i stemmechat" øverst i rummet. Slå lyd fra med knappen eller M. Grøn ring = taler.
  3D og stemmer går direkte mellem jer via PeerJS (gratis, ingen opsætning). Spillene og pointene kører via Firebase.
  Kan to netværk ikke nå hinanden direkte, vises spilleren alligevel på øen via Firebase, men bevæger sig mere hakkende. Stemmechat kræver direkte forbindelse.
- **Spillerlisten**: lukker nogen siden, forsvinder de fra listen efter højst cirka halvandet minut. Kommer de tilbage, dukker de op igen.
- **Bror-bogen** (i lobbyen): jeres egne Minder-emner, tegneord, spørgsmål, "mest tilbøjelig til" og film. Blandes ind i spillene.

## Spil
Skrevet i sten · Minder · Bølgelængde · Imposter (mindst 3) · Filmaften · Scribble (tegn og gæt) · Tankelæser · Who's most likely to…

Når tiden er gået, sendes det, man har nået at skrive eller vælge, automatisk.
Inde i spillene giver en god runde omkring 100-200 point.
Når spillet er slut, lægges spilpointene direkte til den samlede stilling. Spil med mange runder giver derfor flere point.
"← Tilbage til lobbyen" stopper spillet for alle. Kun hosten har knappen, den kræver to tryk, og alle beholder de point, de har nået at få. "Forlad rummet helt" kræver en bekræftelse.

"Nulstil" ved siden af dine point (i lobbyen og i rummet) sætter dine gemte point til 0. De gemmes som `pointsBackup` på din bruger, så du kan få dem tilbage med "↩ Få … tilbage".

## Filer
- `index.html`, `css/style.css`: siden og udseendet
- `js/app.js`: login, avatar, lobby, rum og point
- `js/games/index.js`: listen over spil
- `js/games/hvem-skrev-det.js`: "Skrevet i sten"
- `js/games/faset.js`: fælles motor til spil i runder og faser (bruges af de nye spil)
- `js/games/indhold.js`: indbyggede emner, ord og spørgsmål
- `js/games/emoji-data.js`: alle emojis med danske søgeord til Filmaften (fra emojibase-data, MIT-licens)
- `js/games/ti-sekunder.js`, `skala.js`, `muldvarp.js`, `emoji-film.js`, `tegn.js`, `varm-stol.js`, `parlament.js`: de nye spil
- `js/rum3d.js`: 3D-festøen (teksturer i `assets/tex`, se CREDITS.md) · `js/net.js`: direkte forbindelse og stemmechat
- `js/config.js`: Firebase-indstillinger (tom = demo-tilstand)
- `firestore.rules`: sikkerhedsregler til Firebase-databasen

## Sådan laver man et nyt spil
Et spil er en fil i `js/games/` der eksporterer
`{ id, name, icon, description, help: { how: [trin], points }, minPlayers, setup(container, ctx) }`.
`help` vises på infoskærmen, før spillet starter.
`setup` returnerer `{ render(room), destroy() }`. Spillets tilstand ligger i `room.game`.
`ctx` giver: `me`, `isHost`, `players()`, `update(felter)`, `transact(fn)` og `finish(pointPrSpiller)` (kun host).
Tilføj spillet i `js/games/index.js` og filen på listen øverst i `index.html` (så alle altid får nyeste udgave).
Firebase kan ikke gemme lister inde i lister, så brug objekter i stedet.

## Opsætning af Firebase (én gang)
1. Gå til https://console.firebase.google.com og lav et projekt, fx "topidi" (Google Analytics kan slås fra).
2. **Authentication** → Kom i gang → Sign-in method → slå **Google** til, og slå også **Anonymous** til (bruges til "Spil som gæst").
3. **Authentication** → Settings → Authorized domains → tilføj `twostepspinaround.github.io`.
4. **Firestore Database** → Opret database (vælg fx `eur3` / Europa) → start i *production mode*.
5. **Firestore** → fanen Regler → indsæt indholdet af `firestore.rules` → Publicér.
6. Projektindstillinger (tandhjulet) → Dine apps → tilføj en **Web-app** (`</>`) → kopiér `firebaseConfig` ind i `js/config.js`.

Uden trin 6 kører spillet i demo-tilstand, hvor alt kun gemmes i din egen browser.
