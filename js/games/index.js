// Alle spil platformen kender. Tilføj et nyt spil med én import + én linje i GAMES.
//
// Et spil er et modul med:
//   export default { id, name, icon, description, minPlayers, setup(container, ctx) }
// setup() returnerer { render(room), destroy() }.
// ctx = { code, me, isHost, players(), book(), update(fields), transact(fn), finish(pointsByUid) }
// Spil i runder og faser kan bygges med makeGame() fra ./faset.js.
import hvemSkrevDet from "./hvem-skrev-det.js";
import hvornaar from "./hvornaar.js";
import tiSekunder from "./ti-sekunder.js";
import atlas from "./atlas.js";
import tegn from "./tegn.js";
import varmStol from "./varm-stol.js";
import { parlament, arena } from "./afstemning.js";
import klikKamp from "./klik-kamp.js";

export const GAMES = [
  hvemSkrevDet,
  hvornaar,
  tiSekunder,
  atlas,
  tegn,
  varmStol,
  parlament,
  arena,
  klikKamp,
];
