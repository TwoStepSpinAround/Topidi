// Alle spil platformen kender. Tilføj et nyt spil med én import + én linje i GAMES.
//
// Et spil er et modul med:
//   export default { id, name, icon, description, minPlayers, setup(container, ctx) }
// setup() returnerer { render(room), destroy() }.
// ctx = { code, me, isHost, players(), update(fields), transact(fn), finish(pointsByUid) }
import hvemSkrevDet from "./hvem-skrev-det.js";
import hvornaar from "./hvornaar.js";
import klikKamp from "./klik-kamp.js";

export const GAMES = [
  hvemSkrevDet,
  hvornaar,
  klikKamp,
];
