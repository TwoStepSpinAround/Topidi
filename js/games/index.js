// Alle spil platformen kender. Tilføj et nyt spil med én import + én linje i GAMES.
//
// Et spil er et modul med:
//   export default { id, name, icon, description, minPlayers, setup(container, ctx) }
// setup() returnerer { render(room), destroy() }.
// ctx = { code, me, isHost, players(), book(), update(fields), transact(fn), finish(pointsByUid) }
// Spil i runder og faser kan bygges med makeGame() fra ./faset.js.
import hvemSkrevDet from "./hvem-skrev-det.js";
import tiSekunder from "./ti-sekunder.js";
import skala from "./skala.js";
import muldvarp from "./muldvarp.js";
import emojiFilm from "./emoji-film.js";
import tegn from "./tegn.js";
import varmStol from "./varm-stol.js";
import parlament from "./parlament.js";

export const GAMES = [
  hvemSkrevDet,
  tiSekunder,
  skala,
  muldvarp,
  emojiFilm,
  tegn,
  varmStol,
  parlament,
];
