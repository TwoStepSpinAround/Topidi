# Topidi

Et online spil for to brødre, spillet sammen på afstand.

Spil her: https://twostepspinaround.github.io/Topidi/

## Sådan virker det
1. Log ind med Google (point gemmes på din bruger) eller spil som gæst.
2. Vælg spillernavn, avatar og farve.
3. Host et rum (du får en kode på 4 tegn) eller deltag i et åbent rum. Der må være lige så mange med, som I vil.
4. Hosten vælger et spil. Når spillet er slut, ses stillingen, og hosten vælger det næste.

## Filer
- `index.html`, `css/style.css`: siden og udseendet
- `js/app.js`: login, avatar, lobby, rum og point
- `js/games/index.js`: listen over spil
- `js/games/hvem-skrev-det.js`: "Hvem skrev det?"
- `js/games/klik-kamp.js`: et lille test-spil
- `js/config.js`: Firebase-indstillinger (tom = demo-tilstand)
- `firestore.rules`: sikkerhedsregler til Firebase-databasen

## Sådan laver man et nyt spil
Et spil er en fil i `js/games/` der eksporterer
`{ id, name, icon, description, minPlayers, setup(container, ctx) }`.
`setup` returnerer `{ render(room), destroy() }`. Spillets tilstand ligger i `room.game`.
`ctx` giver: `me`, `isHost`, `players()`, `update(felter)`, `transact(fn)` og `finish(pointPrSpiller)` (kun host).
Tilføj spillet i `js/games/index.js`.

## Opsætning af Firebase (én gang)
1. Gå til https://console.firebase.google.com og lav et projekt, fx "topidi" (Google Analytics kan slås fra).
2. **Authentication** → Kom i gang → Sign-in method → slå **Google** til, og slå også **Anonymous** til (bruges til "Spil som gæst").
3. **Authentication** → Settings → Authorized domains → tilføj `twostepspinaround.github.io`.
4. **Firestore Database** → Opret database (vælg fx `eur3` / Europa) → start i *production mode*.
5. **Firestore** → fanen Regler → indsæt indholdet af `firestore.rules` → Publicér.
6. Projektindstillinger (tandhjulet) → Dine apps → tilføj en **Web-app** (`</>`) → kopiér `firebaseConfig` ind i `js/config.js`.

Uden trin 6 kører spillet i demo-tilstand, hvor alt kun gemmes i din egen browser.
