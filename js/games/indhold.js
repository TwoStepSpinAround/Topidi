// Indbygget indhold til spillene. Jeres egne ting fra Bror-bogen blandes ind.
export const EMNER = ["Mor og fars hus", "Jul hos mor og far", "Vores barndomsværelse", "Far på dansegulvet", "Mor når vi kommer sent hjem", "Den bedste fest vi har haft", "En søndag efter en vild nat i byen", "Pibe på kampdag", "Toche den aften han vinder et valg", "Dinkus næste filmplakat", "Dinku i klipperummet kl. 3 om natten", "Den perfekte bytur for os tre", "En familie-roadtrip", "Mors signaturret", "Brødrenes gruppechat", "Vores første festival", "Pibes ritual før en kamp", "Toches sejrstale", "Køkkenet til en hjemmefest kl. 2", "Vores familie om ti år", "Fars bedste joke", "Den værste frisure nogen af os har haft", "Familiebilen", "Mormors hus", "Vores første ferie i udlandet"];

export const ORD = ["diskokugle", "DJ", "dance-off", "efterfest", "kebab kl. 4", "tømmermænd", "konfetti", "karaoke", "polonaise", "frispark", "maraton", "gym-selfie", "proteinshake", "sixpack", "pokal", "dommer", "rødt kort", "stemmeboks", "valgplakat", "håndtryk", "talerstol", "Folketinget", "pressemøde", "mikrofon", "filmkamera", "klaptræ", "høretelefoner", "klaver", "popcorn", "instruktørstol", "ligning", "pi", "den røde løber", "farvits", "mors lasagne", "familiebilen", "juletræ", "fødselsdagskage", "Pibe", "Toche", "Dinku", "gruppeselfie", "solbriller om natten", "festivaltelt", "taxa hjem"];

export const SPØRGSMÅL = ["Hvilken sang sætter {n} på for at starte festen?", "Hvor ville {n} tage hen på drømmeferie?", "Hvad er {n}s signatur-dansemove?", "Hvad ville {n} bestille som sit sidste måltid?", "Hvilken bror irriterer {n} mest?", "Hvad er {n}s yndlingsfilm nogensinde?", "Hvad ville {n} gøre med en million?", "Hvem er {n}s største idol?", "Hvad er {n}s livret hos mor og far?", "Hvad er {n} i hemmelighed dårlig til?", "Hvad ville {n}s selvbiografi hedde?", "Hvad er {n}s faste drink i byen?", "Hvad er {n}s bedste minde med sine brødre?", "Hvilket job ville {n} have i et parallelt univers?", "Hvad er {n} mest stolt af i år?", "Hvad ville {n} gøre først som statsminister?", "I hvilken sport ville {n} vinde OL-guld?", "Hvad er {n}s mest spillede sang lige nu?"];

export const TILBØJELIG = ["blive statsminister", "danse på et bord først i aften", "græde til en film", "løbe et maraton uden at træne", "vinde en Oscar", "glemme mors fødselsdag", "stadig være til efterfest kl. 7", "starte en politisk diskussion juleaften", "gå viralt på internettet", "ende med at bo i udlandet", "få en tatovering han fortryder", "komme for sent til sit eget bryllup", "sige sit job op for at starte et band", "skrive i gruppechatten kl. 4 om natten", "vinde et væddemål mod de andre", "blive far først"];

export const HELLERE = [["Kun danse til ABBA resten af livet", "Aldrig danse igen"], ["Vinde Champions League", "Vinde en Oscar"], ["Være statsminister i et år", "Være rockstjerne i et år"], ["Feste på Ibiza hver sommer", "Stå på ski i Alperne hver vinter"], ["Spise mors mad for evigt", "Spise på en hvilken som helst restaurant for evigt"], ["Altid være DJ", "Altid være den der kører"], ["Kunne læse dine brødres tanker", "Have dine brødre kunne læse dine"], ["Opgive musik", "Opgive sport"], ["Genopleve din bedste bytur", "Se én dag ti år frem"], ["Have fars dansemoves", "Have mors sangstemme"]];

// Arenaen bruger stemmechatten, så udfordringerne kan høres.
export const UDFORDRINGER = [
  { t: "Freestyle-rap om en af dine brødre. 20 sekunder.", s: 25 },
  { t: "20 sekunders valgtale: hvorfor du er familiens yndlingssøn.", s: 25 },
  { t: "Film-trailer-stemme til \"Mor og fars hus: Filmen\".", s: 25 },
  { t: "Lav din bedste efterligning af far der fortæller en historie.", s: 25 },
  { t: "Syng omkvædet af den bedste festsang du kender.", s: 25 },
  { t: "Sælg den nærmeste ting som en TV-shop-vært.", s: 25 },
  { t: "Kommentér et VM-mål som en vild sportskommentator.", s: 20 },
  { t: "Flest armbøjninger på 30 sekunder. Tæl højt.", s: 30 },
  { t: "Sig \"Fem flade flødeboller på et fladt flødebollefad\" fem gange hurtigt.", s: 20 },
  { t: "Den bedste latter. Få de andre til at grine.", s: 15 },
  { t: "Beatbox i 15 sekunder.", s: 20 },
  { t: "Takketale efter at have vundet en Oscar.", s: 25 }];

export const STEDER = [
  { n: "Camp Nou, Barcelona", clue: "Pibes pilgrimsrejse: Barças hjemmebane", lat: 41.3809, lng: 2.1228 },
  { n: "Wembley Stadium, London", clue: "Fodboldens katedral med den store bue", lat: 51.556, lng: -0.2796 },
  { n: "Maracanã, Rio de Janeiro", clue: "Brasiliens mest berømte stadion", lat: -22.9122, lng: -43.2302 },
  { n: "Olympia, Grækenland", clue: "Hvor de første olympiske lege blev holdt", lat: 37.6383, lng: 21.63 },
  { n: "Capitol, Washington", clue: "Toches drømmekontor: kuplen hvor Kongressen mødes", lat: 38.8899, lng: -77.0091 },
  { n: "Palace of Westminster, London", clue: "Big Bens politiske hus", lat: 51.4995, lng: -0.1248 },
  { n: "Europa-Parlamentet, Bruxelles", clue: "Hvor 27 lande skændes om alt", lat: 50.8386, lng: 4.3755 },
  { n: "Christiansborg, København", clue: "Et slot der nu er Danmarks parlament", lat: 55.6761, lng: 12.58 },
  { n: "Abbey Road Studios, London", clue: "Dinkus fodgængerovergang fra et albumcover", lat: 51.532, lng: -0.1781 },
  { n: "Palais des Festivals, Cannes", clue: "Rød løber, palmer og Guldpalmen", lat: 43.5513, lng: 7.0174 },
  { n: "Hollywood-skiltet, Los Angeles", clue: "Ni hvide bogstaver på en bakke", lat: 34.1341, lng: -118.3215 },
  { n: "Operaen i Sydney", clue: "Et koncerthus formet som sejl", lat: -33.8568, lng: 151.2153 },
  { n: "Ibiza", clue: "Øen hvor sommeren aldrig sover", lat: 38.9067, lng: 1.4206 },
  { n: "Berghain, Berlin", clue: "Technoklubben med verdens hårdeste dør", lat: 52.5111, lng: 13.443 },
  { n: "Tomorrowland, Boom", clue: "Festivalen der ligner et eventyr", lat: 51.091, lng: 4.385 },
  { n: "Roskilde Festival", clue: "Festivalen med den orange scene", lat: 55.618, lng: 12.079 },
  { n: "Times Square, New York", clue: "Hvor kuglen falder nytårsaften", lat: 40.758, lng: -73.9855 },
  { n: "Mykonos", clue: "Græsk festø med vindmøller", lat: 37.4467, lng: 25.3289 }];
