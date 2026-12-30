// Alle emojis med danske og engelske navne og søgeord, delt op i kategorier. Lavet ud fra emojibase-data 18.0.0 (MIT-licens, Miles Johnson).
// Hver linje er: emoji|udgave med hudfarve (~ er pladsen til farven, tom hvis den ikke findes)|navn, søgeord|engelsk navn, søgeord
const G = [];
G.push({ icon: "😀", name: "Smileys og følelser", raw: `😀||grinende ansigt, ansigt, glad, smilende ansigt, smiley|grinning face, cheerful, cheery, face, grin, grinning, happy, laugh, nice, smile, smiling, teeth
😃||grinende ansigt med store øjne, ansigt, glad, grin, smiler, smiley, store øjne, åben mund|grinning face with big eyes, awesome, big, eyes, face, grin, grinning, happy, mouth, open, smile, smiling, teeth, yay
😄||grinende ansigt med smilende øjne, ansigt, glad, smil, smiley, smileøjne|grinning face with smiling eyes, eye, eyes, face, grin, grinning, happy, laugh, lol, mouth, open, smile, smiling
😁||strålende ansigt med smilende øjne, ansigt, glad, grin, grinende, smilende øjne, smiley, strålende, tandsmil, tænder|beaming face with smiling eyes, beaming, eye, eyes, face, grin, grinning, happy, nice, smile, smiling, teeth
😆||grinende ansigt med lukkede øjne, ansigt, glad, grin, grinende, grineren, hahaha, lol, lukkede øjne, morsomt, sjovt, smil, stort smil, åben mund|grinning squinting face, closed, eyes, face, grinning, haha, hahaha, happy, laugh, lol, mouth, open, rofl, smile, smiling, squinting
😅||grinende ansigt med sveddråbe, ansigt, grine, lettet, smilende ansigt med åben mund og koldsved, stress, stresset, sved, åben mund|grinning face with sweat, cold, dejected, excited, face, grinning, mouth, nervous, open, smile, smiling, stress, stressed, sweat
🤣||ruller rundt på gulvet af grin, ansigt, griner, græder af grin, gulv, hahaha, hylende morsomt, ler, lol, morsomt, ruller, sjovt|rolling on the floor laughing, crying, face, floor, funny, haha, happy, hehe, hilarious, joy, laugh, lmao, lol, rofl, roflmao, rolling, tear
😂||ansigt med glædestårer, ansigt, glad, glæde, grineren, græder af grin, haha, hahaha, hylende morsomt, lol, morsomt, sjov, tårer|face with tears of joy, crying, face, feels, funny, haha, happy, hehe, hilarious, joy, laugh, lmao, lol, rofl, roflmao, tear
🙂||let smilende ansigt, ansigt, smil|slightly smiling face, face, happy, slightly, smile, smiling
🙃||omvendt ansigt, ansigt, omvendt, på hovedet|upside-down face, face, hehe, smile, upside-down
🫠||smeltende ansigt, flov, flydende, forsvinde, haha, lol, opløse, pinlig, pinlig berørt, pinligt, sarkasme, sarkastisk, smelte, smelter, varm, varme|melting face, disappear, dissolve, embarrassed, face, haha, heat, hot, liquid, lol, melt, melting, sarcasm, sarcastic
😉||blinkende ansigt, ansigt, ansigt der blinker, blink, blink med øjet, flirt|winking face, face, flirt, heartbreaker, sexy, slide, tease, wink, winking, winks
😊||smilende ansigt og øjne, ansigt, smil med smileøjne, smileøjne|smiling face with smiling eyes, blush, eye, eyes, face, glad, satisfied, smile, smiling
😇||smilende ansigt med glorie, engel, glorie, smil, uskyldig|smiling face with halo, angel, angelic, angels, blessed, face, fairy, fairytale, fantasy, halo, happy, innocent, peaceful, smile, smiling, spirit, tale
🥰||smilende ansigt med tre hjerter, ansigt, elsker, forelsket, forgude, kærlighed, være lun på|smiling face with hearts, 3, adore, crush, face, heart, hearts, ily, love, romance, smile, smiling, you
😍||smilende ansigt med hjerteøjne, ansigt, forelsket, hjerter, hjerteøjne, kærlighed|smiling face with heart-eyes, 143, bae, eye, face, feels, heart-eyes, hearts, ily, kisses, love, romance, romantic, smile, xoxo
🤩||benovet, ansigt, fantastisk, leende, stjerne, øjne|star-struck, excited, eyes, face, grinning, smile, star, starry-eyed, wow
😘||kyssende ansigt, ansigt, sender kys|face blowing a kiss, adorbs, bae, blowing, face, flirt, heart, ily, kiss, love, lover, miss, muah, romantic, smooch, xoxo, you
😗||kysseansigt, ansigt, kys, kysser|kissing face, 143, date, dating, face, flirt, ily, kiss, love, smooch, smooches, xoxo, you
☺️||smilende ansigt, afslappet, smil, tilpas|smiling face, face, happy, outlined, relaxed, smile, smiling
😚||kysseansigt med lukkede øjne, ansigt, kys, lukkede øjne|kissing face with closed eyes, 143, bae, blush, closed, date, dating, eye, eyes, face, flirt, ily, kisses, kissing, smooches, xoxo
😙||kysseansigt med smilende øjne, ansigt, kys, smilende øjne|kissing face with smiling eyes, 143, closed, date, dating, eye, eyes, face, flirt, ily, kiss, kisses, kissing, love, night, smile, smiling
🥲||smilende ansigt med tåre, glad, lettet, rørt, smilende, smiley, stolt, taknemmelig, tåre|smiling face with tear, face, glad, grateful, happy, joy, pain, proud, relieved, smile, smiley, smiling, tear, touched
😋||nydende ansigt, ansigt, god mad, lækkert, mæt, smil, sulten|face savoring food, delicious, eat, face, food, full, hungry, savor, smile, smiling, tasty, um, yum, yummy
😛||ansigt med tungen ude, ansigt, række tunge|face with tongue, awesome, cool, face, nice, party, stuck-out, sweet, tongue
😜||ansigt med tungen ude og blinkende øje, blink, blinke, drille, række tunge|winking face with tongue, crazy, epic, eye, face, funny, joke, loopy, nutty, party, stuck-out, tongue, wacky, weirdo, wink, winking, yolo
🤪||skørt ansigt, ansigt, fjoget, fjollet, lille, stort, øje|zany face, crazy, eye, eyes, face, goofy, large, small, zany
😝||ansigt med tungen ude og sammenknebne øjne, ansigt, rækker tunge|squinting face with tongue, closed, eye, eyes, face, gross, horrible, omg, squinting, stuck-out, taste, tongue, whatever, yolo
🤑||ansigt med dollartegn, ansigt, mund, penge|money-mouth face, face, money, money-mouth, mouth, paid
🤗||krammende ansigt, ansigt, knus, knuser, kram, kramme|smiling face with open hands, face, hands, hug, hugging, open, smiling
🤭||ansigt med hånd over munden, ansigt, fnis, hihi, overrasket, ups|face with hand over mouth, face, giggle, giggling, hand, mouth, oops, realization, secret, shock, sudden, surprise, whoops
🫢||ansigt med åbne øjne og hånden over munden, bange, chok, forbavset, forbløffet, gisp, omg, overraskelse, pinlig, stille, utroligt, ærefrygt|face with open eyes and hand over mouth, amazement, awe, disbelief, embarrass, eyes, face, gasp, hand, mouth, omg, open, over, quiet, scared, shock, surprise
🫣||ansigt, der smugkigger, angst, ansigt, bange, fascineret, flov, gemme, genert, kigge frem, kigge ud, pinlig, skjule, smugkigger, stirre|face with peeking eye, captivated, embarrass, eye, face, hide, hiding, peek, peeking, peep, scared, shy, stare
🤫||tyssende ansigt, ansigt, shh, stille, tysse|shushing face, face, quiet, shh, shush, shushing
🤔||tænkende ansigt, ansigt, hmm, spekulerer, tanker, tænkende, tænker|thinking face, chin, consider, face, hmm, ponder, pondering, thinking, wondering
🫡||ansigt, der gør honnør, ansigt, der gør honnør, gøre honnør, held og lykke, hilsen, honnør, ja, ja frue, ja frøken, ja hr, javel frue, javel frøken, javel hr, militær, ok, respekt, solskin|saluting face, ok, face, good, luck, ma’am, respect, salute, saluting, sir, troops, yes
🤐||ansigt med lynlåsmund, ansigt, hemmelighed, lynlås, mund, mund lukket, siger intet, stille, tavs|zipper-mouth face, face, keep, mouth, quiet, secret, shut, zip, zipper, zipper-mouth
🤨||ansigt med løftet øjenbryn, ansigt, elevatorblik, hmm, hævet øjenbryn, løftede øjenbryn, mistro, overrasket, skepsis, skeptisk|face with raised eyebrow, disapproval, disbelief, distrust, emoji, eyebrow, face, hmm, mild, raised, skeptic, skeptical, skepticism, surprise, what
😐||neutralt ansigt, ansigt, ikke sjovt, ingen kommentar, pokeransigt, udtryksløst, uimponeret|neutral face, awkward, blank, deadpan, expressionless, face, fine, jealous, meh, neutral, oh, shade, straight, unamused, unhappy, unimpressed, whatever
😑||udtryksløst ansigt, ansigt, ikke glad, ingen kommentar, nej, pokeransigt, uimponeret, whatever, wtf|expressionless face, awkward, dead, expressionless, face, fine, inexpressive, jealous, meh, not, oh, omg, straight, uh, unhappy, unimpressed, whatever
😶||ansigt uden mund, ansigt, mund, stille, tavs|face without mouth, awkward, blank, expressionless, face, mouth, mouthless, mute, quiet, secret, silence, silent, speechless
🫥||stiplet linje ansigt, deprimeret, forsvinde, gemme, introvert, lige meget, ligeglad, skjule, skjult, tja, usynlig, whatever|dotted line face, depressed, disappear, dotted, face, hidden, hide, introvert, invisible, line, meh, whatever, wtv
😶‍🌫️||ansigt i sky, fraværende, hovedet i skyerne, tåget, ukoncentreret|face in clouds, absentminded, clouds, face, fog, head
😏||ansigt med smørret grin, ansigt, smørret|smirking face, boss, dapper, face, flirt, homie, kidding, leer, shade, slick, sly, smirk, smug, snicker, suave, suspicious, swag
😒||uimponeret ansigt, ansigt, ikke glad, sur, uimponeret, whatever|unamused face, ..., bored, face, fine, jealous, jel, jelly, pissed, smh, ugh, uhh, unamused, unhappy, weird, whatever
🙄||ansigt med rullende øjne, ansigt, det hvide ud af øjnene, okay så, rullende, øjne|face with rolling eyes, eyeroll, eyes, face, rolling, shade, ugh, whatever
😬||sammenbidt ansigt, ansigt, lave grimasse|grimacing face, awk, awkward, dentist, face, grimace, grimacing, grinning, smile, smiling
😮‍💨||udåndende ansigt, ansigt, ekshalerende, fløjt, hvisken, lettelse, pift, pyha, smiley, udmattet, udånding, ånde ud|face exhaling, blow, blowing, exhale, exhaling, exhausted, face, gasp, groan, relief, sigh, smiley, smoke, whisper, whistle
🤥||løgneransigt, ansigt, lang næse, lyver, løgn, pinocchio|lying face, face, liar, lie, lying, pinocchio
🫨||rystende ansigt, ansigt, chok, jordskælv, omg, overraskelse, panik, ryster, skør, vibrer, vibrerer, wow|shaking face, crazy, daze, earthquake, face, omg, panic, shaking, shock, surprise, vibrate, whoa, wow
😌||lettet ansigt, ansigt, fred, lettelse, ro|relieved face, calm, face, peace, relief, relieved, zen
😔||eftertænksomt ansigt, ansigt, eftertænksom, nedslået|pensive face, awful, bored, dejected, died, disappointed, face, losing, lost, pensive, sad, sucks
😪||søvnigt ansigt, ansigt, dyb søvn, græder, ked af det, træt|sleepy face, crying, face, good, night, sad, sleep, sleeping, sleepy, tired
🤤||savlende ansigt, ansigt, savl, savler|drooling face, drooling, face
😴||sovende ansigt, ansigt, godnat, sengetid, sove, søvn, søvnig, træt, zzz|sleeping face, bed, bedtime, face, good, goodnight, nap, night, sleep, sleeping, tired, whatever, yawn, zzz
😷||ansigt med mundbind, doktor, forkølet, læge, maske, mundbind, syg|face with medical mask, cold, dentist, dermatologist, doctor, dr, face, germs, mask, medical, medicine, sick
🤒||ansigt med termometer, ansigt, syg, termometer|face with thermometer, face, ill, sick, thermometer
🤕||ansigt med bandage, ansigt, bandage, skade, smerte|face with head-bandage, bandage, face, head-bandage, hurt, injury, ouch
🤢||ansigt med kvalme, bræk, kaste op, kvalme, opkast, syg|nauseated face, face, gross, nasty, nauseated, sick, vomit
🤮||ansigt, der kaster op, ad, bræk, brække sig, kaste op, knække sig, opkast, ulækkert|face vomiting, barf, ew, face, gross, puke, sick, spew, throw, up, vomit, vomiting
🤧||nysende ansigt, forkølet, lommetørklæde, nys, nyser, prosit, pudser næse, syg, sygdom|sneezing face, face, fever, flu, gesundheit, sick, sneeze, sneezing
🥵||svedende ansigt, feber, hedeslag, rød i hovedet, svede, varm|hot face, dying, face, feverish, heat, hot, panting, red-faced, stroke, sweating, tongue
🥶||frysende ansigt, blåfrossen, forfrysning, fryse, istap, kold|cold face, blue, blue-faced, cold, face, freezing, frostbite, icicles, subzero, teeth
🥴||ørt ansigt, beruset, bølget mund, fuld, småfuld, svimmel, uens øjne|woozy face, dizzy, drunk, eyes, face, intoxicated, mouth, tipsy, uneven, wavy, woozy
😵||svimmelt ansigt, ansigt, svimmel, ør|face with crossed-out eyes, crossed-out, dead, dizzy, eyes, face, feels, knocked, out, sick, tired
😵‍💫||ansigt med spiraløjne, hypnose, hypnotiseret, problemer, spiral, svimmel|face with spiral eyes, confused, dizzy, eyes, face, hypnotized, omg, smiley, spiral, trouble, whoa, woah, woozy
🤯||hoved, der eksploderer, chokeret, eksploderer, hoved, no way, overrasket, what|exploding head, blown, explode, exploding, head, mind, mindblown, no, shocked, way
🤠||ansigt med cowboyhat, ansigt, cowboy, cowboyhat, cowgirl, hat|cowboy hat face, cowboy, cowgirl, face, hat
🥳||festansigt, fejring, fest, fødselsdag, hat, hurra, højt humør, nytår, tillykke, truthorn|partying face, bday, birthday, celebrate, celebration, excited, face, happy, hat, hooray, horn, party, partying
🥸||maske, ansigt, briller, maskeret, moustache, næse, overskæg, spion, udklædning, øjenbryn|disguised face, disguise, eyebrow, face, glasses, incognito, moustache, mustache, nose, person, spy, tache, tash
😎||smilende ansigt med solbriller, cool, sej, smil med solbriller, solbriller|smiling face with sunglasses, awesome, beach, bright, bro, chilling, cool, face, rad, relaxed, shades, slay, smile, style, sunglasses, swag, win
🤓||nørdansigt, ansigt, briller, ekspert, fjollet, intelligent, klog, nørd, smiley, talentfuld|nerd face, brainy, clever, expert, face, geek, gifted, glasses, intelligent, nerd, smart
🧐||ansigt med monokel, gammeldags, monokel, rig, skeptisk|face with monocle, classy, face, fancy, monocle, rich, stuffy, wealthy
😕||forvirret ansigt, ansigt, ikke sikker, undskyld, utilfreds|confused face, befuddled, confused, confusing, dunno, face, frown, hm, meh, not, sad, sorry, sure
🫤||ansigt med skrå mund, forvirret, frustreret, ligeglad, nåh, skeptisk, skrå, skuffet, tja, tvivl, uimponeret, usikker|face with diagonal mouth, confused, confusion, diagonal, disappointed, doubt, doubtful, face, frustrated, frustration, meh, mouth, skeptical, unsure, whatever, wtv
😟||bekymret ansigt, ansigt, bekymret, bekymring, trist|worried face, anxious, butterflies, face, nerves, nervous, sad, stress, stressed, surprised, worried, worry
🙁||lidt trist ansigt, ansigt, ked af det, trist|slightly frowning face, face, frown, frowning, sad, slightly
☹️||trist ansigt, ansigt, ked af det, sur, trist|frowning face, face, frown, frowning, sad
😮||ansigt med åben mund, ansigt, chokeret, måbe, overrasket, ubegribeligt, utroligt, wow, åben mund|face with open mouth, believe, face, forgot, mouth, omg, open, shocked, surprised, sympathy, unbelievable, unreal, whoa, wow, you
😯||tavst ansigt, ansigt, forbavset, overrasket, stille ansigt|hushed face, epic, face, hushed, omg, stunned, surprised, whoa, woah
😲||overrasket ansigt, chokeret, omg, wow, åh nej|astonished face, astonished, cost, face, no, omg, shocked, totally, way
😳||rødmende ansigt, omtumlet, røde kinder, rødme, ør|flushed face, amazed, awkward, crazy, dazed, dead, disbelief, embarrassed, face, flushed, geez, heat, hot, impressed, jeez, what, wow
🥺||bønfaldende ansigt, ansigt, barmhjertighed, bede, hundeøjne, trygle|pleading face, begging, big, eyes, face, mercy, not, pleading, please, pretty, puppy, sad, why
🥹||ansigt, der holder tårer tilbage, beundre, flov, følelser, glædestårer, græde, modstå, nårh, pinligt, stolt, taknemmelig, trist, tårer|face holding back tears, admiration, aww, back, cry, embarrassed, face, feelings, grateful, gratitude, holding, joy, please, proud, resist, sad, tears
😦||måbende ansigt med åben mund, ansigt, overrasket, åben mund|frowning face with open mouth, caught, face, frown, frowning, guard, mouth, open, scared, scary, surprise, what, wow
😧||forpint ansigt, ansigt, lider, overrasket, smerte, utilfreds|anguished face, anguished, face, forgot, scared, scary, stressed, surprise, unhappy, what, wow
😨||bange ansigt, ansigt, bekymret, frygt, åh nej|fearful face, afraid, anxious, blame, face, fear, fearful, scared, worried
😰||ansigt med åben mund og koldsved, blå i ansigtet, koldsved, åben mund|anxious face with sweat, anxious, blue, cold, eek, face, mouth, nervous, open, rushed, scared, sweat, yikes
😥||skuffet men lettet ansigt, ansigt, ked, lettet, nervøs, puha, skuffet, skuffet men lettet, tæt på|sad but relieved face, anxious, call, close, complicated, disappointed, face, not, relieved, sad, sweat, time, whew
😢||grædende ansigt, ansigt, ked af det, tårer|crying face, awful, cry, crying, face, feels, miss, sad, tear, triste, unhappy
😭||stortudende ansigt, græde, hulke, stortude, ulykkelig|loudly crying face, bawling, cry, crying, face, loudly, sad, sob, tear, tears, unhappy
😱||skrigende ansigt, angst, skriget|face screaming in fear, epic, face, fear, fearful, munch, scared, scream, screamer, screaming, shocked, surprised, woah
😖||forbistret ansigt, ansigt, forbandet, forvirret, frustreret, ked af det, vred|confounded face, annoyed, confounded, confused, cringe, distraught, face, feels, frustrated, mad, sad
😣||stædigt ansigt, ansigt, hovedpine, koncentration, udholdenhed|persevering face, concentrate, concentration, face, focus, headache, persevere, persevering
😞||skuffet ansigt, ansigt, ked af det, trist|disappointed face, awful, blame, dejected, disappointed, face, fail, losing, sad, unhappy
😓||ansigt med koldsved, ansigt, bange, ked, nervøs|downcast face with sweat, close, cold, downcast, face, feels, headache, nervous, sad, scared, sweat, yikes
😩||udmattet ansigt, ansigt, græde, nej, trist, udkørt, udmattet, ulykkelig|weary face, crying, face, fail, feels, hungry, mad, nooo, sad, sleepy, tired, unhappy, weary
😫||træt ansigt, ansigt, fortvivlet, gabe, nyse|tired face, cost, face, feels, nap, sad, sneeze, tired
🥱||gabende ansigt, ansigt, gab, godnat, i seng, kedeligt, søvnig, træt, uinteresseret, zz, zzz, zzzz|yawning face, bedtime, bored, face, goodnight, nap, night, sleep, sleepy, tired, whatever, yawn, yawning, zzz
😤||fnysende ansigt, hånligt ansigt, jeg vandt, rasende, sur, vred|face with steam from nose, anger, angry, face, feels, fume, fuming, furious, fury, mad, nose, steam, triumph, unhappy, won
😡||surt ansigt, rasende, rød, vred, vredt ansigt|enraged face, anger, angry, enraged, face, feels, mad, maddening, pouting, rage, red, shade, unhappy, upset
😠||vredt ansigt, ansigt, vred|angry face, anger, angry, blame, face, feels, frustrated, mad, maddening, rage, shade, unhappy, upset
🤬||ansigt med symboler på munden, ansigt, bande, bandeord, svovle|face with symbols on mouth, censor, cursing, cussing, face, mad, mouth, pissed, swearing, symbols
😈||glad lilla djævel, djævel, fantasi, griner, lilla djævel, smil, smilende djævel|smiling face with horns, demon, devil, evil, face, fairy, fairytale, fantasy, horns, purple, shade, smile, smiling, tale
👿||sur lilla djævel, djævel, dæmon, horn, sur|angry face with horns, angry, demon, devil, evil, face, fairy, fairytale, fantasy, horns, imp, mischievous, purple, shade, tale
💀||kranium, dødningehoved, kranie|skull, body, dead, death, face, fairy, fairytale, i’m, lmao, monster, tale, yolo
☠️||kranium og korslagte knogler, død, dødningehoved, korslagte knogler, kranie, kranium, monster|skull and crossbones, bone, crossbones, dead, death, face, monster, skull
💩||bæ, bunke bæ, dynge lort, lort|pile of poo, bs, comic, doo, dung, face, fml, monster, pile, poo, poop, smelly, smh, stink, stinks, stinky, turd
🤡||klovneansigt, ansigt, klovn|clown face, clown, face
👹||uhyre, djævel, maske, monster, trold|ogre, creature, devil, face, fairy, fairytale, fantasy, mask, monster, scary, tale
👺||ånd, ansigt, maske, monster, vred|goblin, angry, creature, face, fairy, fairytale, fantasy, mask, mean, monster, tale
👻||spøgelse, ansigt, eventyr, fantasi, farlig, fjollet, gespenst, halloween, monster, væsen|ghost, boo, creature, excited, face, fairy, fairytale, fantasy, halloween, haunting, monster, scary, silly, tale
👽||rumvæsen, alien, ufo|alien, creature, extraterrestrial, face, fairy, fairytale, fantasy, monster, space, tale, ufo
👾||alien-monster, alien, monster, rummet, rumvæsen, ufo|alien monster, alien, creature, extraterrestrial, face, fairy, fairytale, fantasy, game, gamer, games, monster, pixelated, space, tale, ufo
🤖||robot, ansigt, monster, robotansigt|robot, face, monster
😺||smilende kat, dyr, glad kat|grinning cat, animal, cat, face, grinning, mouth, open, smile, smiling
😸||grinende kat, dyr, kat|grinning cat with smiling eyes, animal, cat, eye, eyes, face, grin, grinning, smile, smiling
😹||kat med glædestårer, græder af grin, kat|cat with tears of joy, animal, cat, face, joy, laugh, laughing, lol, tear, tears
😻||glad kat med hjerteøjne, kat smiler|smiling cat with heart-eyes, animal, cat, eye, face, heart, heart-eyes, love, smile, smiling
😼||kat med ironisk smil, dyr, ironisk kat|cat with wry smile, animal, cat, face, ironic, smile, wry
😽||kyssende kat, dyr, kat, kysser|kissing cat, animal, cat, closed, eye, eyes, face, kiss, kissing
🙀||overrasket kat, chokeret kat, dyr, kat|weary cat, animal, cat, face, oh, surprised, weary
😿||grædende kat, kat græder|crying cat, animal, cat, cry, crying, face, sad, tear
😾||sur kat, dyr, kattehoved, surmulende kat|pouting cat, animal, cat, face, pouting
🙈||ikke se, abe, dyr, glemt, hemmelighed, pinlig, skjule, tre vise aber|see-no-evil monkey, embarrassed, evil, face, forbidden, forgot, gesture, hide, monkey, no, omg, prohibited, scared, secret, smh, watch
🙉||ikke høre, abe, dyr, hemmelighed, lytter ikke, tre vise aber|hear-no-evil monkey, animal, ears, evil, face, forbidden, gesture, hear, listen, monkey, no, not, prohibited, secret, shh, tmi
🙊||ikke tale, abe, dyr, hemmelighed, tre vise aber|speak-no-evil monkey, animal, evil, face, forbidden, gesture, monkey, no, not, oops, prohibited, quiet, secret, speak, stealth
💌||kærlighedsbrev, brev med hjerte, kærestebrev|love letter, heart, letter, love, mail, romance, valentine
💘||hjerte med pil, amor, følelser, hjerte, kærlighed|heart with arrow, 143, adorbs, arrow, cupid, date, emotion, heart, ily, love, romance, valentine
💝||hjerte med bånd, bånd, følelser, hjerte, kærlighed, romantik|heart with ribbon, 143, anniversary, emotion, heart, ily, kisses, ribbon, valentine, xoxo
💖||hjerte med stjerner, funkle, følelser, kærlighed|sparkling heart, 143, emotion, excited, good, heart, ily, kisses, morning, night, sparkle, sparkling, xoxo
💗||voksende hjerte, følelser, hjerte, kærlighed, nervøs|growing heart, 143, emotion, excited, growing, heart, heartpulse, ily, kisses, muah, nervous, pulse, xoxo
💓||bankende hjerte, hjerte, kærlighed, romantik|beating heart, 143, beating, cardio, emotion, heart, heartbeat, ily, love, pulsating, pulse
💞||roterende hjerter, følelser, hjerter, kærlighed|revolving hearts, 143, adorbs, anniversary, emotion, heart, hearts, revolving
💕||to hjerter, kærlighed, romantik|two hearts, 143, anniversary, date, dating, emotion, heart, hearts, ily, kisses, love, loving, two, xoxo
💟||hjertedekoration, hjerte, lilla hjerte|heart decoration, 143, decoration, emotion, heart, hearth, purple, white
❣️||hjerte som udråbstegn, hjerte, tegnsætning, udråbstegn|heart exclamation, bang, exclamation, heart, heavy, mark, punctuation
💔||knust hjerte, hjerte, itu, ked af det, knust, kærlighed, ulykkelig|broken heart, break, broken, crushed, emotion, heart, heartbroken, lonely, sad
❤️‍🔥||brændende hjerte, brændende kærlighed, hjerte med ild i, ild, kærlighed, passion|heart on fire, burn, fire, heart, love, lust, sacred
❤️‍🩹||helende hjerte, bedring, hjerte, plaster, plaster på hjerte, rask, sundere|mending heart, healthier, heart, improving, mending, recovering, recuperating, well
❤️||rødt hjerte, følelse, hjerte, kærlighed|red heart, emotion, heart, love, red
🩷||lyserødt hjerte, elsker, følelse, hjerte, kærlighed, lyserød, nuttet, pink, synes om, særligt, sødt|pink heart, 143, adorable, cute, emotion, heart, ily, like, love, pink, special, sweet
🧡||orange hjerte, følelser, hjerte, orange|orange heart, 143, heart, orange
💛||gult hjerte, følelser, gul, hjerte|yellow heart, 143, cardiac, emotion, heart, ily, love, yellow
💚||grønt hjerte, følelser, grøn, hjerte|green heart, 143, emotion, green, heart, ily, love, romantic
💙||blåt hjerte, blå, følelser, hjerte|blue heart, 143, blue, emotion, heart, ily, love, romance
🩵||lyseblåt hjerte, cyan, elsker, følelse, grønblå, himmelblå, hjerte, lyseblå, nuttet, særligt|light blue heart, 143, blue, cute, cyan, emotion, heart, ily, light, like, love, sky, special, teal
💜||violet hjerte, følelser, hjerte, violet|purple heart, 143, bestest, emotion, heart, ily, love, purple
🤎||brunt hjerte, brun, hjerte|brown heart, 143, brown, heart
🖤||sort hjerte, hjerte, ondskab, ondt, sort|black heart, black, evil, heart, wicked
🩶||gråt hjerte, elsker, følelse, gråt, hjerte, skifer, særligt, sølv|grey heart, 143, emotion, gray, grey, heart, ily, love, silver, slate, special
🤍||hvidt hjerte, hjerte, hvid|white heart, 143, heart, white
💋||læbeaftryk, kys, læber, romantik, sexy|kiss mark, dating, emotion, heart, kiss, kissing, lips, mark, romance, sexy
💯||100 point, 100, alle rigtige, hundrede, perfekt, point, rigtigt|hundred points, 100, true, a+, agree, clearly, definitely, faithful, fleek, full, hundred, keep, perfect, point, score, truth, yup
💢||vrede, følelse, tegn for vrede|anger symbol, anger, angry, comic, mad, symbol, upset
💥||kollision, bombe, eksplosion, følelser, kollisionstegn|collision, bomb, boom, collide, comic, explode
💫||svimmel, følelser, se stjerner, stjerneskud|dizzy, comic, shining, shooting, star, stars
💦||sveddråber, dråber, følelser, sved, vanddråber|sweat droplets, comic, drip, droplet, droplets, drops, splashing, squirt, sweat, water, wet, work, workout
💨||smutter, er løbet, følelser, løber væk, røg, sky|dashing away, away, cloud, comic, dash, dashing, fart, fast, go, gone, gotta, running, smoke
🕳️||hul, sort|hole
💬||taleboble, tale|speech balloon, balloon, bubble, comic, dialog, message, sms, speech, talk, text, typing
👁️‍🗨️||øje i taleboble, se, taleboble, vidne, øje|eye in speech bubble, balloon, bubble, eye, speech, witness
🗨️||taleboble til venstre, dialog, snak, tale|left speech bubble, balloon, bubble, dialog, left, speech
🗯️||vred taleboble til højre, ballon, boble, udråb, vred|right anger bubble, anger, angry, balloon, bubble, mad, right
💭||tankeboble, tanke|thought balloon, balloon, bubble, cartoon, cloud, comic, daydream, decisions, dream, idea, invent, invention, realize, think, thoughts, wonder
💤||søvnig, følelse, godnat, kedeligt, sengetid, snorke, sove, søvn, træt, zzz|zzz, comic, good, goodnight, night, sleep, sleeping, sleepy, tired, zzz` });
G.push({ icon: "👋", name: "Mennesker og krop", raw: `👋|👋~|vinker, farvel, hallo, hej, hilsen, hånd, vi ses, vink|waving hand, bye, cya, g2g, greetings, gtg, hand, hello, hey, hi, later, outtie, ttfn, ttyl, wave, yo, you
🤚|🤚~|løftet håndryg, bagside af hånd, hånd, håndryg, løftet hånd|raised back of hand, back, backhand, hand, raised
🖐️|🖐~|hånd med spredte fingre, finger, hånd, krop, spredte, stop|hand with fingers splayed, finger, fingers, hand, raised, splayed, stop
✋|✋~|løftet hånd, high five, hånd, hævet hånd, krop, stop|raised hand, 5, five, hand, high, raised, stop
🖖|🖖~|vulcan-hilsen, finger, hånd, krop, spock, vulcan|vulcan salute, vulcan, finger, hand, hands, salute
🫱|🫱~|hånd til højre, give hånd, holde, hånd, håndtryk, højre, nå, række ud, rækkevidde|rightwards hand, hand, handshake, hold, reach, right, rightward, rightwards, shake
🫲|🫲~|hånd til venstre, give hånd, holde, hånd, håndtryk, nå, række ud, rækkevidde, venstre|leftwards hand, hand, handshake, hold, left, leftward, leftwards, reach, shake
🫳|🫳~|håndflade nedad, afslå, afvise, genne væk, hånd, samle op, tabe, tabt, tag op, tage op|palm down hand, dismiss, down, drop, dropped, hand, palm, pick, shoo, up
🫴|🫴~|håndflade opad, fortæl mig, holde, hånd, kom, lokke, løfte, tilbud, tilbyde, ved ikke|palm up hand, beckon, catch, come, hand, hold, know, lift, me, offer, palm, tell
🫷|🫷~|hånd skubber mod venstre, afslå, blokere, highfive, hånd, mod venstre, nægte, skubbe, stop, vent|leftwards pushing hand, block, five, halt, hand, high, hold, leftward, leftwards, pause, push, pushing, refuse, slap, stop, wait
🫸|🫸~|hånd skubber mod højre, afslå, blokere, highfive, hånd, mod højre, nægte, skubbe, stop, vent|rightwards pushing hand, block, five, halt, hand, high, hold, pause, push, pushing, refuse, rightward, rightwards, slap, stop, wait
👌|👌~|ok-tegn, OK, OK-håndtegn, aftale, fino, forstået, godt, i orden, okay, perfekt, super|ok hand, ok, awesome, bet, dope, fleek, fosho, got, gotcha, hand, legit, okay, pinch, rad, sure, sweet, three
🤌|🤌~|samlede fingre, fingre, gestus, håndtegn, kom nu, sammenknebne, sarkastisk, udspørge|pinched fingers, fingers, gesture, hand, hold, huh, interrogation, patience, pinched, relax, sarcastic, ugh, what, zip
🤏|🤏~|lidt vist med tommel- og pegefinger, en smule, fingre, hånd, lidt, lille smule, mængde, nive, pegefinger, tommelfinger|pinching hand, amount, bit, fingers, hand, little, pinching, small, sort
✌️|✌~|v-tegn, fred, sejr, yeah|victory hand, hand, peace, v, victory
🤞|🤞~|krydsede fingre, finger, held og lykke, håb, hånd, krop, krydser fingre|crossed fingers, cross, crossed, finger, fingers, hand, luck
🫰|🫰~|krydset pegefinger og tommelfinger, <3, dyrt, elsker, hjerte, hånd, knips, kærlighed, penge|hand with index finger and thumb crossed, <3, crossed, expensive, finger, hand, heart, index, love, money, snap, thumb
🤟|🤟~|elsker dig-gestus, elsker dig, hånd, håndtegn, tre fingre|love-you gesture, ily, fingers, gesture, hand, love, love-you, three, you
🤘|🤘~|djævletegn, finger, fingre, heavy metal, horn, hånd, metal, rock|sign of the horns, finger, hand, horns, rock-on, sign
🤙|🤙~|ring til mig-hånd, hånd, krop, opringning, ringer, telefonhånd|call me hand, shaka, call, hand, hang, loose, me
👈|👈~|peger mod venstre, finger, finger peger til venstre, pegefinger, peger til venstre|backhand index pointing left, backhand, finger, hand, index, left, point, pointing
👉|👉~|peger mod højre, finger, finger peger til højre, pegefinger, peger til højre|backhand index pointing right, backhand, finger, hand, index, point, pointing, right
👆|👆~|peger opad, finger, finger peger op, pegefinger, peger op|backhand index pointing up, backhand, finger, hand, index, point, pointing, up
🖕|🖕~|langefinger, finger, fuck, hånd, krop|middle finger, finger, hand, middle
👇|👇~|peger nedad, finger, finger peger ned, pegefinger, peger ned|backhand index pointing down, backhand, down, finger, hand, index, point, pointing
☝️|☝~|rækker finger op, finger, hånd, krop, op, pege, pegefinger|index pointing up, finger, hand, index, point, pointing, this, up
🫵|🫵~|peger på seeren, dig, finger, hånd, pege, pegefinger, peger|index pointing at the viewer, at, finger, hand, index, pointing, poke, viewer, you
👍|👍~|tommelfinger op, forstået, godt, håndtegn, ja, ok, okay, super, thumbs up, yes|thumbs up, +1, good, hand, like, thumb, up, yes
👎|👎~|tommelfinger ned, dårligt, håndtegn, ikke okay, nedstemt, nej|thumbs down, -1, bad, dislike, down, good, hand, no, nope, thumb, thumbs
✊|✊~|løftet knytnæve, hånd, knytnæve, knyttet, slå, solidaritet|raised fist, clenched, fist, hand, punch, raised, solidarity
👊|👊~|knytnæve, hånd, knyttet hånd|oncoming fist, absolutely, agree, boom, bro, bruh, bump, clenched, correct, fist, hand, knuckle, oncoming, pound, punch, rock, ttyl
🤛|🤛~|venstrevendt knytnæve, hånd, hånd knyttet mod venstre, knytnæve, knyttet hånd, venstre, venstrevendt|left-facing fist, fist, left-facing, leftwards
🤜|🤜~|højrevendt knytnæve, hånd, hånd knyttet mod højre, højre, højrevendt, knytnæve, knyttet hånd|right-facing fist, fist, right-facing, rightwards
👏|👏~|klappende hænder, applaus, bifald, klap, klapper, klapsalve|clapping hands, applause, approval, awesome, clap, congrats, congratulations, excited, good, great, hand, homie, job, nice, prayed, well, yay
🙌|🙌~|løftede hænder, begge hænder oppe, hurra, hænderne over hovedet, juhu|raising hands, celebration, gesture, hand, hands, hooray, praise, raised, raising
🫶|🫶~|hjertehænder, <3, elsker, elsker dig, elsker jer, hjerte, hænder, kærlighed|heart hands, <3, hands, heart, love, you
👐|👐~|åbne hænder, håndtegn, åbne hænder-tegn|open hands, hand, hands, hug, jazz, open, swerve
🤲|🤲~|håndflader samlet og løftet, bede, bøn, ønske|palms up together, cupped, dua, hands, palms, pray, prayer, together, up, wish
🤝|🤝~|håndtryk, aftale, enighed, hilsen, hænder, mødes|handshake, agreement, deal, hand, meeting, shake
🙏|🙏~|foldede hænder, bede, bøn, high five, namaste, namasté, tak|folded hands, appreciate, ask, beg, blessed, bow, cmon, five, folded, gesture, hand, high, please, pray, thanks, thx
✍️|✍~|skrivende hånd, hånd, skrive|writing hand, hand, write, writing
💅|💅~|neglelak, hånd, kosmetik, manicure, negle|nail polish, bored, care, cosmetics, done, makeup, manicure, nail, polish, whatever
🤳|🤳~|selfie, arm, foto, kamera, mobiltelefon, tager selfies, telefon|selfie, camera, phone
💪|💪~|armmuskler, biceps, bodybuilder, bodybuilding, flex, muskel, stærk, vægtløfter|flexed biceps, arm, beast, bench, biceps, bodybuilder, bro, curls, flex, gains, gym, jacked, muscle, press, ripped, strong, weightlift
🦾||mekanisk arm, handicap, protese|mechanical arm, accessibility, arm, mechanical, prosthetic
🦿||mekanisk ben, handicap, protese|mechanical leg, accessibility, leg, mechanical, prosthetic
🦵|🦵~|ben, halte, humpe, knæ, sparke|leg, bent, foot, kick, knee, limb
🦶|🦶~|fod, ankel, sparke, trampe|foot, ankle, feet, kick, stomp
👂|👂~|øre, høre, krop, lyd, lytte|ear, body, ears, hear, hearing, listen, listening, sound
🦻|🦻~|øre med høreapparat, høreapparat, tilgængelighed|ear with hearing aid, accessibility, aid, ear, hard, hearing
👃|👃~|næse, ansigt, dufte, krop, lugte|nose, body, noses, nosey, odor, smell, smells
🧠||hjerne, intelligent|brain, intelligent, smart
🫀||hjerte, anatomi, blodomløb, hjerteklap, hjertekule, hjerteslag, organ, puls, rigtigt hjerte, rød|anatomical heart, anatomical, beat, cardiology, heart, heartbeat, organ, pulse, real, red
🫁||lunger, indånding, krop, organ, respiration, trække vejret, udånding, vejrtrækning, ånde, åndedræt|lungs, breath, breathe, exhalation, inhalation, lung, organ, respiration
🦷||tand, tandlæge|tooth, dentist, pearly, teeth, white
🦴||knogle, hund, kødben, skelet|bone, bones, dog, skeleton, wishbone
👀||øjne, ansigt, se|eyes, body, eye, face, googly, look, looking, omg, peep, see, seeing
👁️||øje, krop|eye, 1, body, one
👅||tunge, krop, slikke, smage|tongue, body, lick, slurp
👄||mund, krop, kys, læber, læbestift|mouth, beauty, body, kiss, kissing, lips, lipstick
🫦||bider i læben, angst, bange, bekymret, bekymring, bide, flirt, kys, læbe, læbestift, nervøs, sexet, utryg|biting lip, anxious, bite, biting, fear, flirt, flirting, kiss, lip, lipstick, nervous, sexy, uncomfortable, worried, worry
👶|👶~|baby, barn, dreng, menneske, nyfødt|baby, babies, children, goo, infant, newborn, pregnant, young
🧒|🧒~|barn, ungt menneske|child, bright-eyed, grandchild, kid, young, younger
👦|👦~|dreng, barn, menneske, person, ung|boy, bright-eyed, child, grandson, kid, son, young, younger
👧|👧~|pige, barn, menneske, person, ung|girl, virgo, bright-eyed, child, daughter, granddaughter, kid, young, younger, zodiac
🧑|🧑~|voksen, person|person, adult
👱|👱~|blond person, ansigt, blond, hår, lyshåret, menneske, person|person: blond hair, blond, blond-haired, human, person
👨|👨~|mand, menneske, person|man, adult, bro
🧔|🧔~|person med skæg, fuldskæg, mand, mand med skæg, person, skæg|person: beard, beard, bearded, person, whiskers
🧔‍♂️|🧔~‍♂️|mand med skæg, fuldskæg, mand, skæg|man: beard, beard, bearded, man, whiskers
🧔‍♀️|🧔~‍♀️|kvinde med skæg, fuldskæg, kvinde, skæg|woman: beard, beard, bearded, whiskers, woman
👨‍🦰|👨~‍🦰|mand: rødt hår, mand, menneske, person, rødt hår|man: red hair, adult, bro, man, red hair
👨‍🦱|👨~‍🦱|mand: krøllet hår, krøllet hår, mand, menneske, person|man: curly hair, adult, bro, curly hair, man
👨‍🦳|👨~‍🦳|mand: hvidt hår, hvidt hår, mand, menneske, person|man: white hair, adult, bro, man, white hair
👨‍🦲|👨~‍🦲|mand: skaldet, mand, menneske, person, skaldet|man: bald, adult, bald, bro, man
👩|👩~|kvinde, menneske, person|woman, adult, lady
👩‍🦰|👩~‍🦰|kvinde: rødt hår, kvinde, menneske, person, rødt hår|woman: red hair, adult, lady, red hair, woman
🧑‍🦰|🧑~‍🦰|voksen: rødt hår, person, rødt hår, voksen|person: red hair, adult, person, red hair
👩‍🦱|👩~‍🦱|kvinde: krøllet hår, krøllet hår, kvinde, menneske, person|woman: curly hair, adult, curly hair, lady, woman
🧑‍🦱|🧑~‍🦱|voksen: krøllet hår, krøllet hår, person, voksen|person: curly hair, adult, curly hair, person
👩‍🦳|👩~‍🦳|kvinde: hvidt hår, hvidt hår, kvinde, menneske, person|woman: white hair, adult, lady, white hair, woman
🧑‍🦳|🧑~‍🦳|voksen: hvidt hår, hvidt hår, person, voksen|person: white hair, adult, person, white hair
👩‍🦲|👩~‍🦲|kvinde: skaldet, kvinde, menneske, person, skaldet|woman: bald, adult, bald, lady, woman
🧑‍🦲|🧑~‍🦲|voksen: skaldet, person, skaldet, voksen|person: bald, adult, bald, person
👱‍♀️|👱~‍♀️|blond kvinde, blondine, kvinde, lyshåret|woman: blond hair, blond, blond-haired, blonde, hair, woman
👱‍♂️|👱~‍♂️|blond mand, blond, lyshåret, mand|man: blond hair, blond, blond-haired, hair, man
🧓|🧓~|ældre menneske, gammel person, voksen|older person, adult, elderly, grandparent, old, person, wise
👴|👴~|gammel mand, mand, menneske|old man, adult, bald, elderly, gramps, grandfather, grandpa, man, old, wise
👵|👵~|gammel kvinde, bedstemor, farmor, kvinde, menneske, mormor|old woman, adult, elderly, grandma, grandmother, granny, lady, old, wise, woman
🙍|🙍~|Utilfreds person, alvorlig, frustreret, gestus, irriteret, mut, oprørt, pande, rynke, skuffet, udtryk, utilfreds|person frowning, annoyed, disappointed, disgruntled, disturbed, frown, frowning, frustrated, gesture, irritated, person, upset
🙍‍♂️|🙍~‍♂️|Utilfreds mand, alvorlig, mand, mand med alvorlig mine, panderynken, utilfreds|man frowning, annoyed, disappointed, disgruntled, disturbed, frown, frowning, frustrated, gesture, irritated, man, upset
🙍‍♀️|🙍~‍♀️|Utilfreds kvinde, kvinde, kvinde med alvorlig mine, panderynken, utilfreds|woman frowning, annoyed, disappointed, disgruntled, disturbed, frown, frowning, frustrated, gesture, irritated, upset, woman
🙎|🙎~|surmulende person, gestus, grimasse, klynke, nedtrykt, oprørt, rynke panden, skuffet, skule, surmule|person pouting, disappointed, downtrodden, frown, grimace, person, pouting, scowl, sulk, upset, whine
🙎‍♂️|🙎~‍♂️|surmulende mand, mand, sur, surmule, utilfreds|man pouting, disappointed, downtrodden, frown, grimace, man, pouting, scowl, sulk, upset, whine
🙎‍♀️|🙎~‍♀️|surmulende kvinde, kvinde, sur, surmule, utilfreds|woman pouting, disappointed, downtrodden, frown, grimace, pouting, scowl, sulk, upset, whine, woman
🙅|🙅~|signalerer nej, aldrig i livet, bevægelse, ekskludere, forbudt, forbyde, hånd, nej, niks, udelukke|person gesturing no, no, forbidden, gesture, hand, not, person, prohibit
🙅‍♂️|🙅~‍♂️|mand signalerer nej, forbudt, gestus, ikke i orden, mand, nej|man gesturing no, no, forbidden, gesture, hand, man, not, prohibit
🙅‍♀️|🙅~‍♀️|kvinde signalerer nej, forbudt, gestus, ikke i orden, kvinde, nej|woman gesturing no, no, forbidden, gesture, hand, not, prohibit, woman
🙆|🙆~|signalerer ok, allright, ansigt, bevægelse, gestus, hånd, ok, okay, person er ok, person signalerer ok, træning, øvelse|person gesturing ok, ok, exercise, gesture, gesturing, hand, omg, person
🙆‍♂️|🙆~‍♂️|mand signalerer ok, gestus, i orden, mand, mand er ok, ok, okay, person signalerer ok, signalerer ok|man gesturing ok, ok, exercise, gesture, gesturing, hand, man, omg
🙆‍♀️|🙆~‍♀️|kvinde signalerer ok, alt i orden, gestus, i orden, kvinde, ok, okay, person signalerer, signalerer ok, tilladt|woman gesturing ok, ok, exercise, gesture, gesturing, hand, omg, woman
💁|💁~|person vender håndfladen op, fræk, hjælp, info, information, kaster håret tilbage, kaster med håret, ligeglad, oplysninger, sarkasme, sarkastisk, seriøst, sladder, sladre|person tipping hand, fetch, flick, flip, gossip, hand, person, sarcasm, sarcastic, sassy, seriously, tipping, whatever
💁‍♂️|💁~‍♂️|mand vender håndfladen op, flabet, hjælp, information, mand|man tipping hand, fetch, flick, flip, gossip, hand, man, sarcasm, sarcastic, sassy, seriously, tipping, whatever
💁‍♀️|💁~‍♀️|kvinde vender håndfladen op, flabet, hjælp, håndflade, information, kvinde|woman tipping hand, fetch, flick, flip, gossip, hand, sarcasm, sarcastic, sassy, seriously, tipping, whatever, woman
🙋|🙋~|person med løftet hånd, fingeren oppe, hej, hilsen, hånd, i vejret, kvinde, løftet hånd, mand, person, spørgsmål, svare, vælg mig|person raising hand, gesture, hand, here, know, me, person, pick, question, raise, raising
🙋‍♂️|🙋~‍♂️|mand med løftet hånd, gestus, hej, hilsen, løftet hånd, mand, person|man raising hand, gesture, hand, here, know, man, me, pick, question, raise, raising
🙋‍♀️|🙋~‍♀️|kvinde med løftet hånd, gestus, hej, hilsen, kvinde, løftet hånd|woman raising hand, gesture, hand, here, know, me, pick, question, raise, raising, woman
🧏|🧏~|døv person, døv, handicap, høre, tilgængelighed, øre|deaf person, accessibility, deaf, ear, gesture, hear, person
🧏‍♂️|🧏~‍♂️|døv mand, døv, mand|deaf man, accessibility, deaf, ear, gesture, hear, man
🧏‍♀️|🧏~‍♀️|døv kvinde, døv, kvinde|deaf woman, accessibility, deaf, ear, gesture, hear, woman
🙇|🙇~|person bukker dybt, bevægelse, bukkende person, bukker, fortrudt, fortryder, gestus, meditation, meditere, synd, synd for, tigger, tilgiv, tilgive, undskyld|person bowing, apology, ask, beg, bow, bowing, favor, forgive, gesture, meditate, meditation, person, pity, regret, sorry
🙇‍♂️|🙇~‍♂️|mand bukker dybt, buk, mand, undskyld, undskyldning|man bowing, apology, ask, beg, bow, bowing, favor, forgive, gesture, man, meditate, meditation, pity, regret, sorry
🙇‍♀️|🙇~‍♀️|kvinde bukker dybt, buk, kvinde, meditation, undskyld, undskyldning|woman bowing, apology, ask, beg, bow, bowing, favor, forgive, gesture, meditate, meditation, pity, regret, sorry, woman
🤦|🤦~|slå sig for panden, ansigt, chok, dumt, facepalm, hånd, ikke igen, irritation, irriteret, omg, person, ryster på hovedet, skepsis, slår sig for panden, åh nej|person facepalming, again, bewilder, disbelief, exasperation, facepalm, no, not, oh, omg, person, shock, smh
🤦‍♂️|🤦~‍♂️|mand slår sig for panden, chok, facepalm, græmmes, håndflade, ikke igen, irritation, irriteret, mand, omg, skepsis, skuffelse, åh nej|man facepalming, again, bewilder, disbelief, exasperation, facepalm, man, no, not, oh, omg, shock, smh
🤦‍♀️|🤦~‍♀️|kvinde slår sig for panden, chok, facepalm, græmmes, håndflade, irriteret, kvinde, nej, omg, panden, skepsis, skuffelse|woman facepalming, again, bewilder, disbelief, exasperation, facepalm, no, not, oh, omg, shock, smh, woman
🤷|🤷~|trækker på skuldrene, anelse, ingen, ligeglad, ligegyldigt, muligvis, måske, pas, person, skuldre, tvivl, uvidende|person shrugging, doubt, dunno, guess, idk, ignorance, indifference, knows, maybe, person, shrug, shrugging, whatever, who
🤷‍♂️|🤷~‍♂️|mand trækker på skuldrene, anelse, ingen, ligeglad, ligegyldighed, mand, muligvis, måske, pas, skuldre, tvivl, uvidende|man shrugging, doubt, dunno, guess, idk, ignorance, indifference, knows, man, maybe, shrug, shrugging, whatever, who
🤷‍♀️|🤷~‍♀️|kvinde trækker på skuldrene, aner det ikke, ingen anelse, jeg ved ikke, kvinde, lige meget, ligeglad, ligegyldighed, muligvis, måske, pas, skuldre, tvivl, uvidende, uvidenhed, ved ikke|woman shrugging, doubt, dunno, guess, idk, ignorance, indifference, knows, maybe, shrug, shrugging, whatever, who, woman
🧑‍⚕️|🧑~‍⚕️|sundhedspersonale, doktor, læge, specialist, sundhed, sundhedsvæsenet, sygeplejerske, terapeut|health worker, doctor, health, healthcare, nurse, therapist, worker
👨‍⚕️|👨~‍⚕️|mandlig sundhedsperson, kittel, læge, mand, sygeplejerske|man health worker, doctor, health, healthcare, man, nurse, therapist, worker
👩‍⚕️|👩~‍⚕️|kvindelig sundhedsperson, kittel, kvinde, læge, sygeplejerske|woman health worker, doctor, health, healthcare, nurse, therapist, woman, worker
🧑‍🎓|🧑~‍🎓|studerende, dimittend, kandidat, student|student, graduate
👨‍🎓|👨~‍🎓|mandlig studerende, dimittend, eksamenshat, mand, studerende|man student, graduate, man, student
👩‍🎓|👩~‍🎓|kvindelig studerende, dimittend, eksamen, eksamenshat, kvinde, studerende|woman student, graduate, student, woman
🧑‍🏫|🧑~‍🏫|lærer, instruktor, lektor, professor, skolelærer, underviser|teacher, instructor, lecturer, professor
👨‍🏫|👨~‍🏫|mandlig lærer, lærer, mand, professor, underviser|man teacher, instructor, lecturer, man, professor, teacher
👩‍🏫|👩~‍🏫|kvindelig lærer, kvinde, lærerinde, professor, underviser|woman teacher, instructor, lecturer, professor, teacher, woman
🧑‍⚖️|🧑~‍⚖️|dommer, domstol, retfærdighed|judge, justice, law, scales
👨‍⚖️|👨~‍⚖️|mandlig dommer, jura, lov, mand, retfærdighed|man judge, judge, justice, law, man, scales
👩‍⚖️|👩~‍⚖️|kvindelig dommer, jura, kvinde, lov, retfærdighed|woman judge, judge, justice, law, scales, woman
🧑‍🌾|🧑~‍🌾|bonde, bondemand, gartner, gårdejer, landmand|farmer, gardener, rancher
👨‍🌾|👨~‍🌾|landmand, bonde, bondemand, gartner, mand|man farmer, farmer, gardener, man, rancher
👩‍🌾|👩~‍🌾|kvindelig landmand, bonde, gartner, kvinde, landmand|woman farmer, farmer, gardener, rancher, woman
🧑‍🍳|🧑~‍🍳|kok, køkkenchef|cook, chef
👨‍🍳|👨~‍🍳|mandlig kok, kok, madlavning, mand, stegepande|man cook, chef, cook, man
👩‍🍳|👩~‍🍳|kvindelig kok, kok, kvinde, madlavning, stegepande|woman cook, chef, cook, woman
🧑‍🔧|🧑~‍🔧|mekaniker, elektriker, håndværker, skruenøgle, vvs-tekniker, vvs’er|mechanic, electrician, plumber, tradesperson
👨‍🔧|👨~‍🔧|mandlig mekaniker, håndværker, mand, mekaniker, skruenøgle, værktøj|man mechanic, electrician, man, mechanic, plumber, tradesperson
👩‍🔧|👩~‍🔧|kvindelig mekaniker, håndværker, kvinde, mekaniker, skruenøgle, værktøj|woman mechanic, electrician, mechanic, plumber, tradesperson, woman
🧑‍🏭|🧑~‍🏭|fabriksarbejder, arbejder, fabrik, industri, samlebånd|factory worker, assembly, factory, industrial, worker
👨‍🏭|👨~‍🏭|mandlig fabriksarbejder, arbejder, fabrik, industri, mand|man factory worker, assembly, factory, industrial, man, worker
👩‍🏭|👩~‍🏭|kvindelig fabriksarbejder, arbejder, fabrik, industri, kvinde|woman factory worker, assembly, factory, industrial, woman, worker
🧑‍💼|🧑~‍💼|kontoransat, arkitekt, business, forretningsmand, funktionær, kontor, kontormedarbejder|office worker, architect, business, manager, office, white-collar, worker
👨‍💼|👨~‍💼|mandlig kontoransat, business, jakkesæt, kontor, kontormand, mappe|man office worker, architect, business, man, manager, office, white-collar, worker
👩‍💼|👩~‍💼|kvindelig kontoransat, business, kontor, kvinde, mappe|woman office worker, architect, business, manager, office, white-collar, woman, worker
🧑‍🔬|🧑~‍🔬|forsker, biolog, fysiker, ingeniør, kemiker, naturvidenskabsmand, videnskabsmand|scientist, biologist, chemist, engineer, mathematician, physicist
👨‍🔬|👨~‍🔬|mandlig forsker, forsker, naturvidenskab, naturvidenskabsmand, videnskab, videnskabsmand|man scientist, biologist, chemist, engineer, man, mathematician, physicist, scientist
👩‍🔬|👩~‍🔬|kvindelig forsker, kvinde, naturvidenskab, videnskab, videnskabsmand|woman scientist, biologist, chemist, engineer, mathematician, physicist, scientist, woman
🧑‍💻|🧑~‍💻|it-medarbejder, koder, opfinder, programmør, software, teknolog, udvikler|technologist, coder, computer, developer, inventor, software
👨‍💻|👨~‍💻|mandlig IT-medarbejder, computer, it, mand, pc, programmør, skærm, software, teknologi, udvikler|man technologist, coder, computer, developer, inventor, man, software, technologist
👩‍💻|👩~‍💻|kvindelig IT-medarbejder, computer, it, kvinde, pc, programmør, skærm, software, udvikler|woman technologist, coder, computer, developer, inventor, software, technologist, woman
🧑‍🎤|🧑~‍🎤|sanger, entertainer, popsanger, rock, rocksanger, sangsolist, skuespiller, stjerne|singer, actor, entertainer, rock, rockstar, star
👨‍🎤|👨~‍🎤|mandlig sanger, entertainer, karaoke, mand, rock, sang, sanger, skuespiller, stjerne, synge|man singer, actor, entertainer, man, rock, rockstar, singer, star
👩‍🎤|👩~‍🎤|sangerinde, entertainer, karaoke, kvinde, rock, sang, skuespiller, stjerne, synge|woman singer, actor, entertainer, rock, rockstar, singer, star, woman
🧑‍🎨|🧑~‍🎨|kunstner, kunstmaler, maler, palet|artist, palette
👨‍🎨|👨~‍🎨|mandlig kunstner, billedkunstner, kreativ, kunstmaler, palet, pensler|man artist, artist, man, palette
👩‍🎨|👩~‍🎨|kvindelig kunstner, billedkunstner, kunstmaler, kvinde, palet, pensler|woman artist, artist, palette, woman
🧑‍✈️|🧑~‍✈️|pilot, fly, flyvemaskine, luftkaptajn|pilot, plane
👨‍✈️|👨~‍✈️|mandlig pilot, fly, mand, pilot|man pilot, man, pilot, plane
👩‍✈️|👩~‍✈️|kvindelig pilot, fly, kvinde, pilot|woman pilot, pilot, plane, woman
🧑‍🚀|🧑~‍🚀|astronaut, raket, rummand|astronaut, rocket, space
👨‍🚀|👨~‍🚀|mandlig astronaut, astronaut, mand, raket, rumdragt, rumfartøj, rummet, rumskib|man astronaut, astronaut, man, rocket, space
👩‍🚀|👩~‍🚀|kvindelig astronaut, kvinde, raket, rumdragt, rumfartøj, rummet, rumskib|woman astronaut, astronaut, rocket, space, woman
🧑‍🚒|🧑~‍🚒|brandfolk, brandbil, brandmand|firefighter, fire, firetruck
👨‍🚒|👨~‍🚒|brandmand, brand, brandbil, hjelm, mand|man firefighter, fire, firefighter, firetruck, man
👩‍🚒|👩~‍🚒|kvindelig brandmand, brand, brandbil, hjelm, kvinde|woman firefighter, fire, firefighter, firetruck, woman
👮|👮~|politibetjent, arrestere, betjent, bøde, lov, loven, lovgivning, politi, stoppet af politiet, undercover|police officer, apprehend, arrest, citation, cop, law, officer, over, police, pulled, undercover
👮‍♂️|👮~‍♂️|mandlig politibetjent, betjent, mand, politi, politimand|man police officer, apprehend, arrest, citation, cop, law, man, officer, over, police, pulled, undercover
👮‍♀️|👮~‍♀️|kvindelig politibetjent, arrestere, betjent, bøde, kvinde, lov, lovgivning, politi, politibetjent, stoppet af politiet, undercover|woman police officer, apprehend, arrest, citation, cop, law, officer, over, police, pulled, undercover, woman
🕵️|🕵~|detektiv, spion|detective, sleuth, spy
🕵️‍♂️|🕵~‍♂️|mandlig detektiv, detektiv, mand, opdager, spion|man detective, detective, man, sleuth, spy
🕵️‍♀️|🕵~‍♀️|kvindelig detektiv, detektiv, kvinde, opdager, spion|woman detective, detective, sleuth, spy, woman
💂|💂~|garder, garderofficer, gardist, livgarde|guard, buckingham, helmet, london, palace
💂‍♂️|💂~‍♂️|mandlig garder, bevogtning, livgarde, mand, sikkerhed, vagt|man guard, buckingham, guard, helmet, london, man, palace
💂‍♀️|💂~‍♀️|kvindelig garder, bevogtning, kvinde, livgarde, sikkerhed, vagt|woman guard, buckingham, guard, helmet, london, palace, woman
🥷|🥷~|ninja, hemmelig, krig, kriger, liste, maske, ninjakriger, person, skjult, soldat, stealth|ninja, assassin, fight, fighter, hidden, person, secret, skills, sly, soldier, stealth, war
👷|👷~|bygningsarbejder, arbejde, arbejder, bygge, byggearbejde, byggeri, genopbygge, hjelm, ombygge, person, reparation, reparere, sikkerhedshjelm|construction worker, build, construction, fix, hardhat, hat, man, person, rebuild, remodel, repair, work, worker
👷‍♂️|👷~‍♂️|mandlig bygningsarbejder, arbejder, byggearbejder, byggeri, hammer, mand|man construction worker, build, construction, fix, hardhat, hat, man, rebuild, remodel, repair, work, worker
👷‍♀️|👷~‍♀️|kvindelig bygningsarbejder, arbejder, byggeri, bygningsarbejder, hammer, hjelm, kvinde|woman construction worker, build, construction, fix, hardhat, hat, man, rebuild, remodel, repair, woman, work, worker
🫅|🫅~|person med krone, adelig, dronning, konge, kongelig, krone, monark, royal|person with crown, crown, monarch, noble, person, regal, royal, royalty
🤴|🤴~|prins, kongelig, kongesøn, krone, royal|prince, crown, fairy, fairytale, fantasy, king, royal, royalty, tale
👸|👸~|prinsesse, dronning, eventyr, krone, menneske|princess, crown, fairy, fairytale, fantasy, queen, royal, royalty, tale
👳|👳~|person med turban, person, turban|person wearing turban, person, turban, wearing
👳‍♂️|👳~‍♂️|mand med turban, mand, turban|man wearing turban, man, turban, wearing
👳‍♀️|👳~‍♀️|kvinde med turban, kvinde, turban|woman wearing turban, turban, wearing, woman
👲|👲~|mand med kinesisk hat, menneske|person with skullcap, chinese, cap, gua, guapi, hat, mao, person, pi, skullcap
🧕|🧕~|kvinde med tørklæde, hijab, tørklæde|woman with headscarf, bandana, head, headscarf, hijab, kerchief, mantilla, tichel, woman
🤵|🤵~|person i smoking, brudgom, festdeltager, festtøj, gom, person, smoking|person in tuxedo, formal, person, tuxedo, wedding
🤵‍♂️|🤵~‍♂️|mand i smoking, mand, smoking|man in tuxedo, formal, groom, man, tuxedo, wedding
🤵‍♀️|🤵~‍♀️|kvinde i smoking, kvinde, smoking|woman in tuxedo, formal, tuxedo, wedding, woman
👰|👰~|person med brudeslør, brud, brud med slør, brudeslør, bryllup, person, slør|person with veil, person, veil, wedding
👰‍♂️|👰~‍♂️|mand med brudeslør, brud, brudeslør, brudgom, mand, mand med slør, mandlig brud|man with veil, man, veil, wedding
👰‍♀️|👰~‍♀️|kvinde med brudeslør, brud, brudeslør, kvinde, kvinde med slør, slør|woman with veil, bride, veil, wedding, woman
🤰|🤰~|gravid kvinde, gravid, kvinde, mave, mor, vordende mor|pregnant woman, pregnant, woman
🫃|🫃~|gravid mand, gravid, mand, mave, mæt, oppustet, overspise, overspisning|pregnant man, belly, bloated, full, man, overeat, pregnant
🫄|🫄~|gravid person, gravid, mave, mæt, oppustet, overspise, overspisning|pregnant person, belly, bloated, full, overeat, person, pregnant, stuffed
🤱|🤱~|kvinde, der ammer, amme, amning, baby, bryst, der ammer, kvinde|breast-feeding, baby, breast, feeding, mom, mother, nursing, woman
👩‍🍼|👩~‍🍼|kvinde, der mader baby, amme, baby, der mader baby, kvinde, made, nyfødt, person, sutteflaske|woman feeding baby, baby, feed, feeding, mom, mother, nanny, newborn, nursing, woman
👨‍🍼|👨~‍🍼|mand, der mader baby, amme, baby, der mader baby, far, made, mand, nyfødt, person|man feeding baby, baby, dad, father, feed, feeding, man, nanny, newborn, nursing
🧑‍🍼|🧑~‍🍼|person, der mader baby, amme, baby, der mader baby, made, nyfødt, person, sutteflaske|person feeding baby, baby, feed, feeding, nanny, newborn, nursing, parent
👼|👼~|babyengel, baby, engel|baby angel, angel, baby, church, face, fairy, fairytale, fantasy, tale
🎅|🎅~|julemand, eventyr, fantasi, jul, nisse, nissehue|santa claus, christmas, celebration, claus, fairy, fantasy, father, holiday, merry, santa, tale, xmas
🤶|🤶~|julemandens kone, dame, fru julemand, jul, julekvinde, kvinde|mrs. claus, christmas, mrs, celebration, claus, fairy, fantasy, holiday, merry, mother, santa, tale, xmas
🧑‍🎄|🧑~‍🎄|julenisse, glædelig jul, god jul, jul, julemand, nisse, nissehue, person|mx claus, christmas, mx, celebration, claus, fairy, fantasy, holiday, merry, santa, tale, xmas
🦸|🦸~|superhelt, god, helt, heltinde, superheltinde, superkraft, superkræfter|superhero, good, hero, superpower
🦸‍♂️|🦸~‍♂️|mandlig superhelt, god, helt, mand, superkraft|man superhero, good, hero, man, superhero, superpower
🦸‍♀️|🦸~‍♀️|kvindelig superhelt, god, helt, heltinde, kvinde, superkraft|woman superhero, good, hero, heroine, superhero, superpower, woman
🦹|🦹~|superskurk, kriminel, ond, person, skurk, superkraft, superkræfter|supervillain, bad, criminal, evil, superpower, villain
🦹‍♂️|🦹~‍♂️|mandlig superskurk, kriminel, mand, ond, skurk, superkraft|man supervillain, bad, criminal, evil, man, superpower, supervillain, villain
🦹‍♀️|🦹~‍♀️|kvindelig superskurk, kriminel, kvinde, ond, skurk, superkraft|woman supervillain, bad, criminal, evil, superpower, supervillain, villain, woman
🧙|🧙~|magiker, fantasi, fortrylle, fortryllelse, heks, hidkalde, magi, mand, rollespil, troldmand|mage, fantasy, magic, play, sorcerer, sorceress, sorcery, spell, summon, witch, wizard
🧙‍♂️|🧙~‍♂️|mandlig magiker, magi, mand|man mage, fantasy, mage, magic, man, play, sorcerer, sorceress, sorcery, spell, summon, witch, wizard
🧙‍♀️|🧙~‍♀️|kvindelig magiker, kvinde, magi, troldkvinde|woman mage, fantasy, mage, magic, play, sorcerer, sorceress, sorcery, spell, summon, witch, wizard, woman
🧚|🧚~|fe, Titania, eventyr, fantasi, magi, myte, sagn, vinger|fairy, fairytale, fantasy, myth, person, pixie, tale, wings
🧚‍♂️|🧚~‍♂️|mandlig fe, magi, mand|man fairy, oberon, puck, fairy, fairytale, fantasy, man, myth, person, pixie, tale, wings
🧚‍♀️|🧚~‍♀️|kvindelig fe, kvinde, magi|woman fairy, titania, fairy, fairytale, fantasy, myth, person, pixie, tale, wings, woman
🧛|🧛~|vampyr, Dracula, blod, farlig, halloween, hugtænder, kostume, levende død, overnaturlig, tænder, udød, uhyggelig|vampire, dracula, blood, fangs, halloween, scary, supernatural, teeth, undead
🧛‍♂️|🧛~‍♂️|mandlig vampyr, Dracula, levende død|man vampire, blood, fangs, halloween, man, scary, supernatural, teeth, undead, vampire
🧛‍♀️|🧛~‍♀️|kvindelig vampyr, levende død, vampyr|woman vampire, blood, fangs, halloween, scary, supernatural, teeth, undead, vampire, woman
🧜|🧜~|havvæsen, eventyr, hav, havfolk, havfrue, havmand, havvæsener, sagn, sirene, trefork, under havet|merperson, creature, fairytale, folklore, ocean, sea, siren, trident
🧜‍♂️|🧜~‍♂️|havmand, Triton, hav, mand|merman, neptune, poseidon, triton, creature, fairytale, folklore, ocean, sea, siren, trident
🧜‍♀️|🧜~‍♀️|havfrue, hav, kvinde|mermaid, creature, fairytale, folklore, merwoman, ocean, sea, siren, trident
🧝|🧝~|elver, alf, fortryllende, fortryllet, legende, magi, myte, mytisk, sagn|elf, elves, enchantment, fantasy, folklore, magic, magical, myth
🧝‍♂️|🧝~‍♂️|elvermand, magi, mand|man elf, elf, elves, enchantment, fantasy, folklore, magic, magical, man, myth
🧝‍♀️|🧝~‍♀️|elverkvinde, kvinde, magi|woman elf, elf, elves, enchantment, fantasy, folklore, magic, magical, myth, woman
🧞||magisk ånd, fantasi, gnid på lampen, lampe, lampens ånd, magi, myte, mytisk, ånden i lampen, ønsker|genie, djinn, fantasy, jinn, lamp, myth, rub, wishes
🧞‍♂️||mandlig magisk ånd, lampeånd, magi, mand|man genie, djinn, fantasy, genie, jinn, lamp, man, myth, rub, wishes
🧞‍♀️||kvindelig magisk ånd, kvinde, lampeånd, magi|woman genie, djinn, fantasy, genie, jinn, lamp, myth, rub, wishes, woman
🧟||zombie, apokalypsen, farlig, gys, halloween, horror, levende død, udød, uhyggelig, walking dead|zombie, apocalypse, dead, halloween, horror, scary, undead, walking
🧟‍♂️||mandlig zombie, levende død, mand|man zombie, apocalypse, dead, halloween, horror, man, scary, undead, walking, zombie
🧟‍♀️||kvindelig zombie, kvinde, levende død|woman zombie, apocalypse, dead, halloween, horror, scary, undead, walking, woman, zombie
🧌||trold, eventyr, fantasy, monster, provokation, provokere, troll, troller, trolling|troll, fairy, fantasy, monster, tale, trolling
💆|💆~|ansigtsmassage, afslapning, afslappende, ansigt, behandling, hovedpine, lindre, massage, person får massage, salon, slapper af, spa, spændinger, terapi, wellness|person getting massage, face, getting, headache, massage, person, relax, relaxing, salon, soothe, spa, tension, therapy, treatment
💆‍♂️|💆~‍♂️|mand får ansigtsmassage, ansigt, mand, massage|man getting massage, face, getting, headache, man, massage, relax, relaxing, salon, soothe, spa, tension, therapy, treatment
💆‍♀️|💆~‍♀️|kvinde får ansigtsmassage, ansigt, kvinde, massage|woman getting massage, face, getting, headache, massage, relax, relaxing, salon, soothe, spa, tension, therapy, treatment, woman
💇|💇~|bliver klippet, frisure, frisør, hår, hårklipning, klipning, klippe hår, kosmetik, person bliver klippet, saks, salon, skønhed|person getting haircut, barber, beauty, chop, cosmetology, cut, groom, hair, haircut, parlor, person, shears, style
💇‍♂️|💇~‍♂️|mand bliver klippet, frisure, frisør, hår, klipning, klippe, mand|man getting haircut, barber, beauty, chop, cosmetology, cut, groom, hair, haircut, man, parlor, person, shears, style
💇‍♀️|💇~‍♀️|kvinde bliver klippet, frisør, hår, klipning, klippe, kvinde|woman getting haircut, barber, beauty, chop, cosmetology, cut, groom, hair, haircut, parlor, person, shears, style, woman
🚶|🚶~|fodgænger, gang, gå, gående, gående person, gåtur, hike, skridt, slente, tempo, vandre, vandring|person walking, amble, gait, hike, man, pace, pedestrian, person, stride, stroll, walk, walking
🚶‍♂️|🚶~‍♂️|mand går, fodgænger, gang, gå, gåtur, hike, mand, vandre, vandretur, vandring|man walking, amble, gait, hike, man, pace, pedestrian, stride, stroll, walk, walking
🚶‍♀️|🚶~‍♀️|kvinde går, fodgænger, gang, gå, gåtur, hike, kvinde, vandre, vandretur, vandring|woman walking, amble, gait, hike, man, pace, pedestrian, stride, stroll, walk, walking, woman
🧍|🧍~|stående person, person, stå, stående, står|person standing, person, stand, standing
🧍‍♂️|🧍~‍♂️|stående mand, mand, stående, står|man standing, man, stand, standing
🧍‍♀️|🧍~‍♀️|stående kvinde, kvinde, stående, står|woman standing, stand, standing, woman
🧎|🧎~|knælende person, knælende, på knæ|person kneeling, kneel, kneeling, knees, person
🧎‍♂️|🧎~‍♂️|knælende mand, mand|man kneeling, kneel, kneeling, knees, man
🧎‍♀️|🧎~‍♀️|knælende kvinde, kvinde|woman kneeling, kneel, kneeling, knees, woman
🧑‍🦯|🧑~‍🦯|person med blindestok, adgangsforhold, blind, handicap, synshandicap|person with white cane, accessibility, blind, cane, person, probing, white
👨‍🦯|👨~‍🦯|mand med blindestok, blind, blindestok, handicap, mand, synshandicap, tilgængelighed|man with white cane, accessibility, blind, cane, man, probing, white
👩‍🦯|👩~‍🦯|kvinde med blindestok, blind, blindestok, handicap, kvinde, synshandicap, tilgængelighed|woman with white cane, accessibility, blind, cane, probing, white, woman
🧑‍🦼|🧑~‍🦼|person i elkørestol, adgang, adgangsforhold, handicap, kørestol|person in motorized wheelchair, accessibility, motorized, person, wheelchair
👨‍🦼|👨~‍🦼|mand i elektrisk kørestol, adgangsforhold, handicap, handikap, kørestol, mand, mand i elkørestol, rullestol, tilgængelighed|man in motorized wheelchair, accessibility, man, motorized, wheelchair
👩‍🦼|👩~‍🦼|kvinde i elektrisk kørestol, adgangsforhold, handicap, handikap, kvinde, kvinde i elkørestol, kørestol, rullestol, tilgængelighed|woman in motorized wheelchair, accessibility, motorized, wheelchair, woman
🧑‍🦽|🧑~‍🦽|person i manuel kørestol, adgang, adgangsforhold, handicap, kørestol|person in manual wheelchair, accessibility, manual, person, wheelchair
👨‍🦽|👨~‍🦽|mand i manuel kørestol, adgangsforhold, handicap, handikap, kørestol, mand, rullestol, tilgængelighed|man in manual wheelchair, accessibility, man, manual, wheelchair
👩‍🦽|👩~‍🦽|kvinde i manuel kørestol, adgangsforhold, handicap, handikap, kvinde, kørestol, rullestol, tilgængelighed|woman in manual wheelchair, accessibility, manual, wheelchair, woman
🏃|🏃~|løber, bevægelse, bevæger, er på vej, hastighed, hurtig, hurtigt, kommer nu, løb, løbende person, løbetræning, maraton, skynd dig, sport, tempo|person running, fast, hurry, marathon, move, person, quick, race, racing, run, rush, speed
🏃‍♂️|🏃~‍♂️|mand løber, løb, løbetræning, løbetur, mand, maraton|man running, fast, hurry, man, marathon, move, quick, race, racing, run, rush, speed
🏃‍♀️|🏃~‍♀️|kvinde løber, kvinde, løb, løbetræning, løbetur, maraton|woman running, fast, hurry, marathon, move, quick, race, racing, run, rush, speed, woman
💃|💃~|danser, dans, fest, flamenco, kvinde, salsa, tango|woman dancing, dance, dancer, dancing, elegant, festive, flair, flamenco, groove, let’s, salsa, tango, woman
🕺|🕺~|dansende mand, dans, danser, mand|man dancing, dance, dancer, dancing, elegant, festive, flair, flamenco, groove, let’s, man, salsa, tango
🕴️|🕴~|svævende forretningsmand, forretning, forretningsmand, jakkesæt, mand|person in suit levitating, business, levitating, person, suit
👯|👯~|personer med kaninører, bff, danser, dobbelt, fest, identisk, kaninører, kvinder, par, soulmate, tvillinger, ven, veninde, ører|people with bunny ears, bestie, bff, bunny, counterpart, dancer, double, ear, identical, pair, party, partying, people, soulmate, twin, twinsies
👯‍♂️|👯~‍♂️|mænd med kaninører, dans, fest, kaninører, mænd|men with bunny ears, bestie, bff, bunny, counterpart, dancer, double, ear, identical, men, pair, party, partying, people, soulmate, twin, twinsies
👯‍♀️|👯~‍♀️|kvinder med kaninører, dans, fest, kaninører, kvinder|women with bunny ears, bestie, bff, bunny, counterpart, dancer, double, ear, identical, pair, party, partying, people, soulmate, twin, twinsies, women
🧖|🧖~|person i dampbad, afslappende, damp, dampbad, dampende, forkæle, forkælelse, luksuriøst, luksus, person i sauna, sauna, slapper af, spa|person in steamy room, day, luxurious, pamper, person, relax, room, sauna, spa, steam, steambath, unwind
🧖‍♂️|🧖~‍♂️|mand i dampbad, dampbad, mand, sauna|man in steamy room, day, luxurious, man, pamper, relax, room, sauna, spa, steam, steambath, unwind
🧖‍♀️|🧖~‍♀️|kvinde i dampbad, dampbad, kvinde, sauna|woman in steamy room, day, luxurious, pamper, relax, room, sauna, spa, steam, steambath, unwind, woman
🧗|🧗~|bjergbestiger, bestige, bjerg, klatre, klatre op, klatrer, klatring, person klatrer|person climbing, climb, climber, climbing, mountain, person, rock, scale, up
🧗‍♂️|🧗~‍♂️|mandlig bjergbestiger, bjerg, klatring, mand|man climbing, climb, climber, climbing, man, mountain, rock, scale, up
🧗‍♀️|🧗~‍♀️|kvindelig bjergbestiger, bjerg, klatring, kvinde|woman climbing, climb, climber, climbing, mountain, rock, scale, up, woman
🤺||fægter, fægtning, person, sport, sværd|person fencing, fencer, fencing, person, sword
🏇|🏇~|hestevæddeløb, galop, hest, hestesport, jockey, væddeløbshest|horse racing, horse, jockey, racehorse, racing, riding, sport
⛷️||skiløber, ski, sne|skier, ski, snow
🏂|🏂~|snowboarder, snowboard, snowboarding, sport|snowboarder, ski, snow, snowboard, sport
🏌️|🏌~|golfspiller, birdie, bold, caddie, driving range, golf, green, person med golfkølle, pga, putt, tee|person golfing, ball, birdie, caddy, driving, golf, golfing, green, person, pga, putt, range, tee
🏌️‍♂️|🏌~‍♂️|mandlig golfspiller, golf, golfkølle, mand|man golfing, ball, birdie, caddy, driving, golf, golfing, green, man, pga, putt, range, tee
🏌️‍♀️|🏌~‍♀️|kvindelig golfspiller, golf, golfkølle, kvinde, sport|woman golfing, ball, birdie, caddy, driving, golf, golfing, green, pga, putt, range, tee, woman
🏄|🏄~|surfer, bølger, hav, havet, person på surfbræt, sport, strand, surfe, surfing|person surfing, beach, ocean, person, sport, surf, surfer, surfing, swell, waves
🏄‍♂️|🏄~‍♂️|mandlig surfer, mand, surfer, surfing|man surfing, beach, man, ocean, sport, surf, surfer, surfing, swell, waves
🏄‍♀️|🏄~‍♀️|kvindelig surfer, kvinde, surfer, surfing|woman surfing, beach, ocean, person, sport, surf, surfer, surfing, swell, waves
🚣|🚣~|roer, båd, flod, flåde, kano, krydstogt, pagaj, person i en båd, ro, robåd, sø, tømmerflåde, åre|person rowing boat, boat, canoe, cruise, fishing, lake, oar, paddle, person, raft, river, row, rowboat, rowing
🚣‍♂️|🚣~‍♂️|mand i robåd, båd, mand, roer, roning|man rowing boat, boat, canoe, cruise, fishing, lake, man, oar, paddle, raft, river, row, rowboat, rowing
🚣‍♀️|🚣~‍♀️|kvinde i robåd, båd, kvinde, roer, roning|woman rowing boat, boat, canoe, cruise, fishing, lake, oar, paddle, raft, river, row, rowboat, rowing, woman
🏊|🏊~|svømmer, freestyle, sport, svømme, svømmende person, svømning, triatlon|person swimming, freestyle, person, sport, swim, swimmer, swimming, triathlon
🏊‍♂️|🏊~‍♂️|mandlig svømmer, mand, svømning|man swimming, freestyle, man, sport, swim, swimmer, swimming, triathlon
🏊‍♀️|🏊~‍♀️|kvindelig svømmer, kvinde, svømmepige, svømning|woman swimming, freestyle, man, sport, swim, swimmer, swimming, triathlon
⛹️|⛹~|person, der dribler med en bold, atletik, basketball, basketballspiller, bold, drible, dribler, dribler med en bold, mesterskab, person|person bouncing ball, athletic, ball, basketball, bouncing, championship, dribble, net, person, player, throw
⛹️‍♂️|⛹~‍♂️|mand, der dribler med en bold, basketball, bold, boldspil, boldspiller, drible, dribler med en bold, håndbold, mand|man bouncing ball, athletic, ball, basketball, bouncing, championship, dribble, man, net, player, throw
⛹️‍♀️|⛹~‍♀️|kvinde, der dribler med en bold, basket, bold, boldspil, boldspiller, der dribler med en bold, håndbold, kvinde|woman bouncing ball, athletic, ball, basketball, bouncing, championship, dribble, net, player, throw, woman
🏋️|🏋~|vægtløfter, bodybuilder, dødløft, løfter, styrkeløft, træning, vægt, vægtløftning, vægtstang, vægttræning|person lifting weights, barbell, bodybuilder, deadlift, lifter, lifting, person, powerlifting, weight, weightlifter, weights, workout
🏋️‍♂️|🏋~‍♂️|mandlig vægtløfter, løfte, mand, vægte, vægtløftning|man lifting weights, barbell, bodybuilder, deadlift, lifter, lifting, man, powerlifting, weight, weightlifter, weights, workout
🏋️‍♀️|🏋~‍♀️|kvindelig vægtløfter, kvinde, løfte, vægte, vægtløftning|woman lifting weights, barbell, bodybuilder, deadlift, lifter, lifting, powerlifting, weight, weightlifter, weights, woman, workout
🚴|🚴~|cyklist, cykel, cykelrytter, cyklende person, cykler, person på cykel, sport|person biking, bicycle, bicyclist, bike, biking, cycle, cyclist, person, riding, sport
🚴‍♂️|🚴~‍♂️|mandlig cyklist, cykelrytter, cykle, cyklist, mand|man biking, bicycle, bicyclist, bike, biking, cycle, cyclist, man, riding, sport
🚴‍♀️|🚴~‍♀️|kvindelig cyklist, cykelrytter, cykle, cyklist, kvinde|woman biking, bicycle, bicyclist, bike, biking, cycle, cyclist, riding, sport, woman
🚵|🚵~|mountainbikerytter, atletisk, bjerg, cykel, cykelrytter, cykle, cykler, cyklist, mountainbike, person på mountainbike, sport|person mountain biking, bicycle, bicyclist, bike, biking, cycle, cyclist, mountain, person, riding, sport
🚵‍♂️|🚵~‍♂️|mand på mountainbike, cykelrytter, mand, mountainbike|man mountain biking, bicycle, bicyclist, bike, biking, cycle, cyclist, man, mountain, riding, sport
🚵‍♀️|🚵~‍♀️|kvinde på mountainbike, cykelrytter, kvinde, mountainbike|woman mountain biking, bicycle, bicyclist, bike, biking, cycle, cyclist, mountain, riding, sport, woman
🤸|🤸~|person slår vejrmølle, aktiv, glad, gymnastik, menneske, person, sport, spring, spændt, vejrmølle|person cartwheeling, active, cartwheel, cartwheeling, excited, flip, gymnastics, happy, person, somersault
🤸‍♂️|🤸~‍♂️|mand slår vejrmøller, aktiv, glad, gymnast, gymnastik, mand, spring, spændt, vejrmølle|man cartwheeling, active, cartwheel, cartwheeling, excited, flip, gymnastics, happy, man, somersault
🤸‍♀️|🤸~‍♀️|kvinde slår vejrmøller, aktiv, glad, gymnast, gymnastik, kvinde, spring, spændt, vejrmølle|woman cartwheeling, active, cartwheel, cartwheeling, excited, flip, gymnastics, happy, somersault, woman
🤼|🤼~|brydere, bryder, brydeturnering, brydning, kamp, personer, sport, turnering, wrestle, wrestling|people wrestling, combat, duel, grapple, people, ring, tournament, wrestle, wrestling
🤼‍♂️|🤼~‍♂️|mandlige brydere, brydere, brydeturnering, brydning, kamp, mænd, turnering, wrestle, wrestling|men wrestling, combat, duel, grapple, men, ring, tournament, wrestle, wrestling
🤼‍♀️|🤼~‍♀️|kvindelige brydere, brydere, brydeturnering, brydning, kamp, konkurrence, kvinder, turnering, wrestle, wrestling|women wrestling, combat, duel, grapple, ring, tournament, women, wrestle, wrestling
🤽|🤽~|vandpolospiller, person, polo, sport, svømmer, svømning, vand, vandpolo, vandsport|person playing water polo, person, playing, polo, sport, swimming, water, waterpolo
🤽‍♂️|🤽~‍♂️|mandlig vandpolospiller, mand, sport, svømning, vandpolo, vandpolospiller, vandsport|man playing water polo, man, playing, polo, sport, swimming, water, waterpolo
🤽‍♀️|🤽~‍♀️|kvindelig vandpolospiller, kvinde, svømning, vandpolo, vandpolospiller, vandsport|woman playing water polo, playing, polo, sport, swimming, water, waterpolo, woman
🤾|🤾~|håndboldspiller, atletik, bold, gribe, håndbold, kaste, person, sport|person playing handball, athletics, ball, catch, chuck, handball, hurl, lob, person, pitch, playing, sport, throw, toss
🤾‍♂️|🤾~‍♂️|mandlig håndboldspiller, håndbold, håndboldspiller, mand|man playing handball, athletics, ball, catch, chuck, handball, hurl, lob, man, pitch, playing, sport, throw, toss
🤾‍♀️|🤾~‍♀️|kvindelig håndboldspiller, atletik, bold, gribe, håndbold, håndboldspiller, kaste, kvinde, smide, sport|woman playing handball, athletics, ball, catch, chuck, handball, hurl, lob, pitch, playing, sport, throw, toss, woman
🤹|🤹~|jonglør, balance, balancere, behændighed, dygtighed, håndtere, jonglere, menneske, multitaske, multitasking, person|person juggling, act, balance, balancing, handle, juggle, juggling, manage, multitask, person, skill
🤹‍♂️|🤹~‍♂️|mandlig jonglør, balancere, bolde, håndtere, jonglere, mand, multitaske, multitasking|man juggling, act, balance, balancing, handle, juggle, juggling, man, manage, multitask, skill
🤹‍♀️|🤹~‍♀️|kvindelig jonglør, bolde, jonglere, kvinde, multitaske, multitasking|woman juggling, act, balance, balancing, handle, juggle, juggling, manage, multitask, skill, woman
🧘|🧘~|lotusstilling, afslappende, fred, meditation, person i lotusstilling, ro, skrædderstilling, slapper af, yoga, yogi, zen|person in lotus position, cross, legged, legs, lotus, meditation, peace, person, position, relax, serenity, yoga, yogi, zen
🧘‍♂️|🧘~‍♂️|mand i lotusstilling, mand, meditation, yoga|man in lotus position, cross, legged, legs, lotus, man, meditation, peace, position, relax, serenity, yoga, yogi, zen
🧘‍♀️|🧘~‍♀️|kvinde i lotusstilling, kvinde, meditation, yoga|woman in lotus position, cross, legged, legs, lotus, meditation, peace, position, relax, serenity, woman, yoga, yogi, zen
🛀|🛀~|bad, badekar, karbad|person taking bath, bath, bathtub, person, taking, tub
🛌|🛌~|person i seng, godnat, hotel, nat, seng, sengetid, sove, sover, søvn, træt, zz, zzz, zzzz|person in bed, bed, bedtime, good, goodnight, hotel, nap, night, person, sleep, tired, zzz
🧑‍🤝‍🧑|🧑~‍🤝‍🧑~|personer hånd i hånd, holde, holde i hånd, hånd, mennesker, der holder hånd, par, personer, to personer|people holding hands, bae, bestie, bff, couple, dating, flirt, friends, hand, hold, people, twins
👭|👭~|to kvinder hånd i hånd, elsker, kærlighed, lesbisk, lgbt, par, søstre, veninder|women holding hands, bae, bestie, bff, couple, dating, flirt, friends, girls, hand, hold, sisters, twins, women
👫|👫~|mand og kvinde hånd i hånd, flirt, holde hånd, kærlighed, par, venner|woman and man holding hands, bae, bestie, bff, couple, dating, flirt, friends, hand, hold, man, twins, woman
👬|👬~|to mænd hånd i hånd, hånd i hånd, kærlighed, lgbt, mænd, par, stjernetegn, tvillingen, tvillinger|men holding hands, bae, bestie, bff, boys, brothers, couple, dating, flirt, friends, hand, hold, men, twins
💏|💏~|kys, kærlighed, par med hjerte, romantik, årsdag|kiss, anniversary, babe, bae, couple, date, dating, heart, love, mwah, person, romance, together, xoxo
👩‍❤️‍💋‍👨|👩~‍❤️‍💋‍👨~|kys: kvinde og mand, kvinde, kys, kærlighed, mand, par med hjerte, romantik, årsdag|kiss: woman, man, anniversary, babe, bae, couple, date, dating, heart, kiss, love, man, mwah, person, romance, together, woman, xoxo
👨‍❤️‍💋‍👨|👨~‍❤️‍💋‍👨~|kys: mand og mand, kys, kærlighed, mand, par med hjerte, romantik, årsdag|kiss: man, man, anniversary, babe, bae, couple, date, dating, heart, kiss, love, man, mwah, person, romance, together, xoxo
👩‍❤️‍💋‍👩|👩~‍❤️‍💋‍👩~|kys: kvinde og kvinde, kvinde, kys, kærlighed, par med hjerte, romantik, årsdag|kiss: woman, woman, anniversary, babe, bae, couple, date, dating, heart, kiss, love, mwah, person, romance, together, woman, xoxo
💑|💑~|par med hjerte, kærlighed, romantik|couple with heart, anniversary, babe, bae, couple, dating, heart, kiss, love, person, relationship, romance, together, you
👩‍❤️‍👨|👩~‍❤️‍👨~|par med hjerte: kvinde og mand, kvinde, kærlighed, mand, par med hjerte, romantik|couple with heart: woman, man, anniversary, babe, bae, couple, dating, heart, kiss, love, man, person, relationship, romance, together, woman, you
👨‍❤️‍👨|👨~‍❤️‍👨~|par med hjerte: mand og mand, kærlighed, mand, par med hjerte, romantik|couple with heart: man, man, anniversary, babe, bae, couple, dating, heart, kiss, love, man, person, relationship, romance, together, you
👩‍❤️‍👩|👩~‍❤️‍👩~|par med hjerte: kvinde og kvinde, kvinde, kærlighed, par med hjerte, romantik|couple with heart: woman, woman, anniversary, babe, bae, couple, dating, heart, kiss, love, person, relationship, romance, together, woman, you
👨‍👩‍👦||familie: mand, kvinde og dreng, barn, dreng, familie, far, kvinde, mand, menneske, mor, par|family: man, woman, boy, boy, child, family, man, woman
👨‍👩‍👧||familie: mand, kvinde og pige, barn, familie, far, kvinde, mand, menneske, mor, par, pige|family: man, woman, girl, child, family, girl, man, woman
👨‍👩‍👧‍👦||familie: mand, kvinde, pige og dreng, barn, dreng, familie, far, kvinde, mand, menneske, mor, par, pige|family: man, woman, girl, boy, boy, child, family, girl, man, woman
👨‍👩‍👦‍👦||familie: mand, kvinde, dreng og dreng, barn, dreng, familie, far, kvinde, mand, menneske, mor, par|family: man, woman, boy, boy, boy, child, family, man, woman
👨‍👩‍👧‍👧||familie: mand, kvinde, pige og pige, barn, familie, far, kvinde, mand, menneske, mor, par, pige|family: man, woman, girl, girl, child, family, girl, man, woman
👨‍👨‍👦||familie: mand, mand og dreng, barn, dreng, familie, far, mand, menneske, mor, par|family: man, man, boy, boy, child, family, man
👨‍👨‍👧||familie: mand, mand og pige, barn, familie, far, mand, menneske, mor, par, pige|family: man, man, girl, child, family, girl, man
👨‍👨‍👧‍👦||familie: mand, mand, pige og dreng, barn, dreng, familie, far, mand, menneske, mor, par, pige|family: man, man, girl, boy, boy, child, family, girl, man
👨‍👨‍👦‍👦||familie: mand, mand, dreng og dreng, barn, dreng, familie, far, mand, menneske, mor, par|family: man, man, boy, boy, boy, child, family, man
👨‍👨‍👧‍👧||familie: mand, mand, pige og pige, barn, familie, far, mand, menneske, mor, par, pige|family: man, man, girl, girl, child, family, girl, man
👩‍👩‍👦||familie: kvinde, kvinde og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par|family: woman, woman, boy, boy, child, family, woman
👩‍👩‍👧||familie: kvinde, kvinde og pige, barn, familie, far, kvinde, menneske, mor, par, pige|family: woman, woman, girl, child, family, girl, woman
👩‍👩‍👧‍👦||familie: kvinde, kvinde, pige og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par, pige|family: woman, woman, girl, boy, boy, child, family, girl, woman
👩‍👩‍👦‍👦||familie: kvinde, kvinde, dreng og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par|family: woman, woman, boy, boy, boy, child, family, woman
👩‍👩‍👧‍👧||familie: kvinde, kvinde, pige og pige, barn, familie, far, kvinde, menneske, mor, par, pige|family: woman, woman, girl, girl, child, family, girl, woman
👨‍👦||familie: mand og dreng, barn, dreng, familie, far, mand, menneske, mor, par|family: man, boy, boy, child, family, man
👨‍👦‍👦||familie: mand, dreng og dreng, barn, dreng, familie, far, mand, menneske, mor, par|family: man, boy, boy, boy, child, family, man
👨‍👧||familie: mand og pige, barn, familie, far, mand, menneske, mor, par, pige|family: man, girl, child, family, girl, man
👨‍👧‍👦||familie: mand, pige og dreng, barn, dreng, familie, far, mand, menneske, mor, par, pige|family: man, girl, boy, boy, child, family, girl, man
👨‍👧‍👧||familie: mand, pige og pige, barn, familie, far, mand, menneske, mor, par, pige|family: man, girl, girl, child, family, girl, man
👩‍👦||familie: kvinde og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par|family: woman, boy, boy, child, family, woman
👩‍👦‍👦||familie: kvinde, dreng og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par|family: woman, boy, boy, boy, child, family, woman
👩‍👧||familie: kvinde og pige, barn, familie, far, kvinde, menneske, mor, par, pige|family: woman, girl, child, family, girl, woman
👩‍👧‍👦||familie: kvinde, pige og dreng, barn, dreng, familie, far, kvinde, menneske, mor, par, pige|family: woman, girl, boy, boy, child, family, girl, woman
👩‍👧‍👧||familie: kvinde, pige og pige, barn, familie, far, kvinde, menneske, mor, par, pige|family: woman, girl, girl, child, family, girl, woman
🗣️||talende hoved, ansigt, hoved, silhuet, tale, talende|speaking head, face, head, silhouette, speak, speaking
👤||buste i silhuet, buste|bust in silhouette, bust, mysterious, shadow, silhouette
👥||buster i silhuet, buster|busts in silhouette, bff, bust, busts, everyone, friend, friends, people, silhouette
🫂||knus, farvel, goddag, hej, kram, omfavne, tak, trøste, venskab|people hugging, comfort, embrace, farewell, friendship, goodbye, hello, hug, hugging, love, people, thanks
👪||familie, barn, far, menneske, mor, par|family, child
👣||fodspor, fødder|footprints, barefoot, clothing, footprint, omw, print, walk` });
G.push({ icon: "🐻", name: "Dyr og natur", raw: `🐵||abehoved, abe, dyr, hoved|monkey face, animal, banana, face, monkey
🐒||abe, banan, dyr|monkey, animal, banana
🦍||gorilla, abe, dyr, hoved|gorilla, animal
🦧||orangutang, abe, dyr|orangutan, animal, ape, monkey
🐶||hundehoved, dyr, hoved, hund, kæledyr|dog face, adorbs, animal, dog, face, pet, puppies, puppy
🐕||hund, dyr, kæledyr|dog, animal, animals, dogs, pet
🦮||førerhund, blind, dyr, handikap, hund, tilgængelighed|guide dog, accessibility, animal, blind, dog, guide
🐕‍🦺||servicehund, dyr, førerhund, hjælp, hund, tilgængelighed|service dog, accessibility, animal, assistance, dog, service
🐩||puddel, dyr, hund, puddelhund|poodle, animal, dog, fluffy
🐺||ulvehoved, dyr, ulv|wolf, animal, face
🦊||rævehoved, dyr, ræv|fox, animal, face
🦝||vaskebjørn, nysgerrig, snu|raccoon, animal, curious, sly
🐱||kattehoved, dyr, hoved, kat|cat face, animal, cat, face, kitten, kitty, pet
🐈||kat, dyr, killing, kæledyr|cat, animal, animals, cats, kitten, pet
🐈‍⬛||sort kat, dyr, fastelavn, kat, miav, mis, sort, sort uheld, uheldig, ulykke|black cat, animal, black, cat, feline, halloween, meow, unlucky
🦁||løvehoved, hoved, løve, løven, stjernetegn|lion, leo, alpha, animal, face, mane, order, rawr, roar, safari, strong, zodiac
🐯||tigerhoved, dyr, hoved, tiger|tiger face, animal, big, cat, face, predator, tiger
🐅||tiger, dyr|tiger, animal, big, cat, predator, zoo
🐆||leopard, dyr|leopard, animal, big, cat, predator, zoo
🐴||hestehoved, dyr, hest|horse face, animal, dressage, equine, face, farm, horse, horses
🫎||elg, alces, dyr, elsdyr, gevir, pattedyr|moose, alces, animal, antlers, elk, mammal
🫏||æsel, dyr, muldyr, mulæsel, pakæsel, pattedyr, stædig|donkey, animal, ass, burro, hinny, mammal, mule, stubborn
🐎||hest, dyr, hestevæddeløb, væddeløbshest|horse, animal, equestrian, farm, racehorse, racing
🦄||enhjørningehoved, dyr, enhjørning, hoved, magi|unicorn, face
🦓||zebra, dyr, striber|zebra, animal, stripe
🦌||hjort, dådyr, gevir, rensdyr, rådyr|deer, animal
🦬||bison, bøffel, dyr, flok|bison, animal, buffalo, herd, wisent
🐮||kohoved, dyr, hoved, ko|cow face, animal, cow, face, farm, milk, moo
🐂||okse, dyr|ox, taurus, animal, animals, bull, farm, zodiac
🐃||vandbøffel, bøffel, dyr|water buffalo, animal, buffalo, water, zoo
🐄||ko, dyr|cow, animal, animals, farm, milk, moo
🐷||grisehoved, bacon, dyr, gris, hoved|pig face, animal, bacon, face, farm, pig, pork
🐖||gris, dyr|pig, animal, bacon, farm, pork, sow
🐗||vildsvin, dyr|boar, animal, pig
🐽||grisetryne, dyr, gris, hoved, tryne|pig nose, animal, face, farm, nose, pig, smell, snout
🐏||vædder, dyr, stjernetegn, vædderen|ram, aries, animal, horns, male, sheep, zodiac, zoo
🐑||får, dyr, mæh, uld|ewe, animal, baa, farm, female, fluffy, lamb, sheep, wool
🐐||ged, dyr|goat, capricorn, animal, farm, milk, zodiac
🐪||dromedar, dyr, pukkel|camel, animal, desert, dromedary, hump, one
🐫||kamel, dyr, to pukler|two-hump camel, animal, bactrian, camel, desert, hump, two, two-hump
🦙||lama, alpaka, dyr, guanako, uld, vikunja|llama, alpaca, animal, guanaco, vicuña, wool
🦒||giraf, dyr, pletter|giraffe, animal, spots
🐘||elefant, dyr|elephant, animal
🦣||mammut, dyr, stor, stødtænder, uddød, ulden|mammoth, animal, extinction, large, tusk, wooly
🦏||næsehorn, dyr, horn|rhinoceros, animal
🦛||flodhest, dyr|hippopotamus, animal, hippo
🐭||musehoved, dyr, hoved, mus|mouse face, animal, face, mouse
🐁||mus, dyr|mouse, animal, animals
🐀||rotte, dyr|rat, animal
🐹||hamsterhoved, hamster, kæledyr|hamster, animal, face, pet
🐰||kaninhoved, dyr, hoved, kanin|rabbit face, animal, bunny, face, pet, rabbit
🐇||kanin, dyr|rabbit, animal, bunny, pet
🐿️||jordegern, dyr, egern|chipmunk, animal, squirrel
🦫||bæver, dyr, dæmning, gnaver, tænder|beaver, animal, dam, teeth
🦔||pindsvin, dyr, pigge|hedgehog, animal, spiny
🦇||flagermus, dyr, nat, vampyr|bat, animal, vampire
🐻||bjørnehoved, bamse, bjørn, dyr, honning|bear, animal, face, grizzly, growl, honey
🐻‍❄️||isbjørn, Arktis, bjørn, hvid|polar bear, animal, arctic, bear, polar, white
🐨||koala, australien, dyr, pungdyr|koala, animal, australia, bear, down, face, marsupial, under
🐼||pandahoved, dyr, panda|panda, animal, bamboo, face
🦥||dovendyr, doven, dyr, langsom|sloth, lazy, slow
🦦||odder, fisker, legesyg|otter, animal, fishing, playful
🦨||stinkdyr, dyr, stank|skunk, animal, stink
🦘||kænguru, Australien, dyr, hop, pungdyr|kangaroo, animal, joey, jump, marsupial
🦡||grævling, dyr, honninggrævling, plage|badger, animal, honey, pester
🐾||poteaftryk, dyr, poter, spor|paw prints, feet, paw, paws, print, prints
🦃||kalkun, dyr, fugl|turkey, bird, gobble, thanksgiving
🐔||høne, dyr, kylling|chicken, animal, bird, ornithology
🐓||hane, dyr|rooster, animal, bird, ornithology
🐣||nyudklækket kylling, dyr, kylling|hatching chick, animal, baby, bird, chick, egg, hatching
🐤||kylling, dyr, kyllingehoved|baby chick, animal, baby, bird, chick, ornithology
🐥||kylling forfra, dyr, kylling set forfra|front-facing baby chick, animal, baby, bird, chick, front-facing, newborn, ornithology
🐦||fugl, dyr, ornitologi|bird, animal, ornithology
🐧||pingvin, antarktis, dyr|penguin, animal, antarctica, bird, ornithology
🕊️||due, dyr, flyve, fred, fugl|dove, bird, fly, ornithology, peace
🦅||ørn, dyr, fugl|eagle, animal, bird, ornithology
🦆||and, andrik, dyr, fugl, svømmefugl|duck, animal, bird, ornithology
🦢||svane, dyr, fugl, grim ælling, svaneunge|swan, animal, bird, cygnet, duckling, ornithology, ugly
🦉||ugle, dyr, fugl, klog, klogskab, vis, visdom|owl, animal, bird, ornithology, wise
🦤||dronte, Mauritius, dyr, kæmpefugl, uddød, udryddet|dodo, animal, bird, extinction, large, ornithology
🪶||fjer, fjerdragt, flyve, let, pen, skrive|feather, bird, flight, light, plumage
🦩||flamingo, dyr, flamboyant, pink, tropisk|flamingo, animal, bird, flamboyant, ornithology, tropical
🦚||påfugl, dyr, fugl, prangende, påfuglehøne, stolt|peacock, animal, bird, colorful, ornithology, ostentatious, peahen, pretty, proud
🦜||papegøje, dyr, fugl, pirat, sørøver, tale|parrot, animal, bird, ornithology, pirate, talk
🪽||vinge, engleagtig, flyve, flyver, flyvning, fugl, himlen, himmel, mytologi, opad, svæve, svæver|wing, angelic, ascend, aviation, bird, fly, flying, heavenly, mythology, soar
🐦‍⬛||sort fugl, dyr, fugl, krage, kragefugl, næb, ravn, råge, skræppe, sort|black bird, animal, beak, bird, black, caw, corvid, crow, ornithology, raven, rook
🪿||gås, and, dyr, fjerkræ, fjollet, fugl, gæs, skræp, ænder|goose, animal, bird, duck, flock, fowl, gaggle, gander, geese, honk, ornithology, silly
🐸||frø, frøhoved|frog, animal, face
🐊||krokodille, dyr|crocodile, animal, zoo
🐢||skildpadde, dyr, langsom|turtle, animal, terrapin, tortoise
🦎||firben, dyr, krybdyr, reptil|lizard, animal, reptile
🐍||slange, dyr|snake, ophiuchus, animal, bearer, serpent, zodiac
🐲||dragehoved, drage, hoved|dragon face, animal, dragon, face, fairy, fairytale, tale
🐉||drage, eventyr, kinesisk drage|dragon, animal, fairy, fairytale, knights, tale
🦕||sauropod, brachiosaurus, brontosaurus, dinosaur, dinosaurus, diplodocus|sauropod, brachiosaurus, brontosaurus, dinosaur, diplodocus
🦖||T-Rex, Tyrannosaurus Rex, dinosaur, dinosaurus|t-rex, rex, t, tyrannosaurus, dinosaur
🐳||hval med vandsprøjt, blåhval, dyr, hav, hval, ocean, vandsprøjt|spouting whale, animal, beach, face, ocean, spouting, whale
🐋||hval, dyr|whale, animal, beach, ocean
🐬||delfin, dyr|dolphin, animal, beach, flipper, ocean
🦭||sæl, dyr, hav, ocean, søløve|seal, animal, lion, ocean, sea
🐟||fisk, dyr|fish, pisces, animal, dinner, fishes, fishing, zodiac
🐠||tropisk fisk, dyr, fisk|tropical fish, animal, fish, fishes, tropical
🐡||kuglefisk, dyr, fisk|blowfish, animal, fish
🦈||haj, dyr, fisk|shark, animal, fish
🐙||blæksprutte, dyr|octopus, animal, creature, ocean
🐚||konkylie, dyr, muslingeskal|spiral shell, animal, beach, conch, sea, shell, spiral
🪸||koral, hav, klimaforandring, rev|coral, change, climate, ocean, reef, sea
🪼||gople, akvarium, av, brandmand, dyr, fangtråd, hav, havdyr, havet, hvirvelløs, plankton, svide, tentakler|jellyfish, animal, aquarium, burn, invertebrate, jelly, life, marine, ocean, ouch, plankton, sea, sting, stinger, tentacles
🦀||krabbe, krebsen, stjernetegn|crab, cancer, zodiac
🦞||hummer, bisque, kløer, krebs, skaldyr|lobster, animal, bisque, claws, seafood
🦐||reje, dyr, havdyr, mad, skaldyr|shrimp, food, shellfish, small
🦑||sprutte, arme, blæk, blæksprutte, bløddyr, flerarmet, havdyr, mad, multitasking|squid, animal, food, mollusk
🦪||østers, dykke, gourmet, perle|oyster, diving, pearl
🐌||snegl, dyr, langsom|snail, animal, escargot, garden, nature, slug
🦋||sommerfugl, dyr, insekt, sommer, vinger|butterfly, insect, pretty
🐛||larve, dyr, orm, sommerfuglelarve, tusindben|bug, animal, garden, insect
🐜||myre, dyr|ant, animal, garden, insect
🐝||honningbi, bi, dyr|honeybee, animal, bee, bumblebee, honey, insect, nature, spring
🪲||bille, dyr, insekt, kryb|beetle, animal, bug, insect
🐞||mariehøne, dyr|lady beetle, animal, beetle, garden, insect, lady, ladybird, ladybug, nature
🦗||fårekylling, græshoppe, insekt|cricket, orthoptera, animal, bug, grasshopper, insect
🪳||kakerlak, dyr, insekt, skadedyr|cockroach, animal, insect, pest, roach
🕷️||edderkop, dyr, insekt, spindler|spider, animal, insect
🕸️||edderkoppespind, edderkop, spind|spider web, spider, web
🦂||skorpion, skorpionen, stjernetegn|scorpion, scorpio, scorpius, zodiac
🦟||myg, feber, insekt, malaria, sygdom, virus|mosquito, bite, disease, fever, insect, malaria, pest, virus
🪰||flue, dyr, hestebremse, insekt, klæg, maddike, rådden, spyflue, stueflue, sygdom, tsetse|fly, animal, disease, insect, maggot, pest, rotting
🪱||orm, dyr, ledorm, parasit, regnorm|worm, animal, annelid, earthworm, parasite
🦠||mikrobe, amøbe, bakterie, videnskab, virus|microbe, amoeba, bacteria, science, virus
💐||blomsterbuket, blomster, buket|bouquet, anniversary, birthday, date, flower, love, plant, romance
🌸||kirsebærblomst, blomst, blomstrende kirsebær, kirsebær|cherry blossom, blossom, cherry, flower, plant, spring, springtime
💮||hvid blomst, blomst|white flower, flower, white
🪷||lotus, Indien, Vietnam, blomst, buddhisme, fred, hinduisme, renhed, ro, sindsro, skønhed|lotus, buddhism, hinduism, beauty, calm, flower, peace, purity, serenity
🏵️||roset, plante|rosette, plant
🌹||rose, blomst, kærlighed|rose, beauty, elegant, flower, love, plant, red, valentine
🥀||vissen blomst, afblomstret, blomst, visnet, vissen|wilted flower, dying, flower, wilted
🌺||hibiscus, blomst, hawaiiblomst|hibiscus, flower, plant
🌻||solsikke, blomst|sunflower, flower, outdoors, plant, sun
🌼||blomst, gul blomst|blossom, buttercup, dandelion, flower, plant
🌷||tulipan, blomst|tulip, blossom, flower, growth, plant
🪻||hyacint, blomst, blomstre, blå lupin, blålilla, forår, lavendel, lilla, lupin, løvemund, plante|hyacinth, bloom, bluebonnet, flower, indigo, lavender, lilac, lupine, plant, purple, shrub, snapdragon, spring, violet
🌱||spire, plantespire|seedling, plant, sapling, sprout, young
🪴||potteplante, hjem, hus, indretning, kaktus, kedelig, nære, plante, pleje, vokse|potted plant, decor, grow, house, nurturing, plant, pot, potted
🌲||nåletræ, grantræ, juletræ, stedsegrøn, træ|evergreen tree, christmas, evergreen, forest, pine, tree
🌳||løvtræ, løvfældende træ, skov, træ, trækrone|deciduous tree, deciduous, forest, green, habitat, shedding, tree
🌴||palme, palmetræ|palm tree, beach, palm, plant, tree, tropical
🌵||kaktus, kaktusplante, plante, ørken|cactus, desert, drought, nature, plant
🌾||risplante, korn, ris|sheaf of rice, ear, grain, grains, plant, rice, sheaf
🌿||urt, blade, plante|herb, leaf, plant
☘️||kløver, Irland, grøn, plante|shamrock, irish, plant
🍀||firkløver, held, heldig, kløver|four leaf clover, 4, clover, four, four-leaf, irish, leaf, lucky, plant
🍁||ahornblad, ahorn, efterår, efterårsblad|maple leaf, falling, leaf, maple
🍂||faldende blade, blade, efterårsblade, løvfald|fallen leaf, autumn, fall, fallen, falling, leaf
🍃||blade i vinden, blad, blæst, vind|leaf fluttering in wind, blow, flutter, fluttering, leaf, wind
🪹||tom rede, hjem, rede, redebygning|empty nest, branch, empty, home, nest, nesting
🪺||rede med æg, fugl, rede, redebygning, æg|nest with eggs, bird, branch, egg, eggs, nest, nesting
🍄||svamp, fluesvamp, plante|mushroom, fungus, toadstool` });
G.push({ icon: "🍔", name: "Mad og drikke", raw: `🍇||vindruer, frugt, vin|grapes, dionysus, fruit, grape
🍈||melon, frugt|melon, cantaloupe, fruit
🍉||vandmelon, frugt, sommer|watermelon, fruit
🍊||appelsin, citrus, frugt, mandarin|tangerine, c, citrus, fruit, nectarine, orange, vitamin
🍋||citron, citrus, frugt, gul|lemon, citrus, fruit, sour
🍌||banan, frugt|banana, fruit, potassium
🍍||ananas, frugt|pineapple, colada, fruit, pina, tropical
🥭||mango, frugt, tropisk|mango, food, fruit, tropical
🍎||rødt æble, frugt, rød, æble|red apple, apple, diet, food, fruit, health, red, ripe
🍏||grønt æble, frugt, grøn, æble|green apple, apple, fruit, green
🍐||pære, frugt|pear, fruit
🍑||fersken, frugt|peach, fruit
🍒||kirsebær, frugt|cherries, berries, cherry, fruit, red
🍓||jordbær, bær, frugt|strawberry, berry, fruit
🫐||blåbær, blå, bær, frugt, mad, solbær|blueberries, berries, berry, bilberry, blue, blueberry, food, fruit
🥝||kiwifrugt, frugt, kiwi, mad|kiwi fruit, food, fruit, kiwi
🍅||tomat, grøntsag|tomato, food, fruit, vegetable
🫒||oliven, gren, mad, olie|olive, food
🥥||kokosnød, kokos, palme|coconut, colada, palm, piña
🥑||avokado, avocado, frugt, mad|avocado, food, fruit
🍆||aubergine, grøntsag|eggplant, aubergine, vegetable
🥔||kartoffel, grøntsag, mad, rodfrugt|potato, food, vegetable
🥕||gulerod, grøntsag, mad, rodfrugt|carrot, food, vegetable
🌽||majs, majskolbe|ear of corn, corn, crops, ear, farm, maize, maze
🌶️||chili, grøntsag, mad, peber, plante, stærk|hot pepper, hot, pepper
🫑||peberfrugt, grøn peber, grøntsag, mad, paprika, peber|bell pepper, bell, capsicum, food, pepper, vegetable
🥒||agurk, grøntsag, mad, pickle|cucumber, food, pickle, vegetable
🥬||bladgrønt, grønkål, kål, pak choi, salat|leafy green, bok, burgers, cabbage, choy, green, kale, leafy, lettuce, salad
🥦||broccoli, grøntsag, kål|broccoli, cabbage, wild
🧄||hvidløg, smag|garlic, flavoring
🧅||løg, give smag, smag|onion, flavoring
🥜||jordnødder, jordnød, nød, nødder, peanut, peanuts, snack|peanuts, food, nut, peanut, vegetable
🫘||bønner, bælgfrugt, kidney, lille, mad, små|beans, food, kidney, legume, small
🌰||kastanje, plante|chestnut, almond, plant
🫚||ingefærrod, ginger ale, ingefær, krydderi, naturlig, rod, sundhed|ginger root, beer, ginger, health, herb, natural, root, spice
🫛||ærtebælg, bælg, bælgfrugt, bønner, edamame, grøntsag, soyabønne, ært|pea pod, beans, beanstalk, edamame, legume, pea, pod, soybean, vegetable, veggie
🍞||brød, bage, toastbrød|bread, carbs, food, grain, loaf, restaurant, toast, wheat
🥐||croissant, brød, fransk, mad, morgenbrød, morgenmad|croissant, bread, breakfast, crescent, food, french, roll
🥖||flute, baguette, brød, franskbrød, mad|baguette bread, baguette, bread, food, french
🫓||fladbrød, arepas, lavash, mad, naan, nan, pita, pitabrød|flatbread, arepa, bread, food, gordita, lavash, naan, pita
🥨||kringle, bager, saltkringle|pretzel, convoluted, twisted
🥯||bagel, bagværk|bagel, bakery, bread, breakfast, schmear
🥞||pandekager, crêpe, mad, pandekage|pancakes, breakfast, crêpe, food, hotcake, pancake
🧇||vaffel, jern, ubeslutsom, vaffeljern|waffle, breakfast, indecisive, iron
🧀||et stykke ost, ost|cheese wedge, cheese, wedge
🍖||kød, kødben|meat on bone, bone, meat
🍗||kyllingelår, fjerkræ, kalkun, kylling, mad|poultry leg, bone, chicken, drumstick, hungry, leg, poultry, turkey
🥩||kødudskæring, bøf, kotelet, kød, lammekotelet, rødt kød, svinekotelet|cut of meat, chop, cut, lambchop, meat, porkchop, red, steak
🥓||bacon, gris, kød, mad, svinekød|bacon, breakfast, food, meat
🍔||hamburger, burger, mad|hamburger, burger, eat, fast, food, hungry
🍟||pomfritter, fastfood, pomfrit, pommes frites|french fries, fast, food, french, fries
🍕||pizza, mad, pizzastykke, stykke pizza|pizza, cheese, food, hungry, pepperoni, slice
🌭||hotdog, frankfurter, pølse|hot dog, dog, frankfurter, hot, hotdog, sausage
🥪||sandwich, brød|sandwich, bread
🌮||taco, mexicansk|taco, mexican
🌯||burrito, mexicansk, wrap|burrito, mexican, wrap
🫔||tamales, mad, mexicansk, wraps|tamale, food, mexican, pamonha, wrapped
🥙||fyldt pitabrød, falafel, fladbrød, fyld, gyros, kebab, mad, pita, pitabrød|stuffed flatbread, falafel, flatbread, food, gyro, kebab, stuffed
🧆||falafel, kikært, kødbolle|falafel, chickpea, meatball
🥚||æg, mad|egg, breakfast, food
🍳||stegepande, madlavning, morgenmad, spejlæg, stegepande med æg, æg|cooking, breakfast, easy, egg, fry, frying, over, pan, restaurant, side, sunny, up
🥘||pande med mad, mad, paella, pande, pandestegt, steger|shallow pan of food, casserole, food, paella, pan, shallow
🍲||gryde med mad, gryde, gryderet, suppe|pot of food, food, pot, soup, stew
🫕||fondue, chokolade, gryde, ost, schweizisk, smeltet|fondue, cheese, chocolate, food, melted, pot, ski
🥣||ske i skål, havregrød, morgenmad, mysli, skål|bowl with spoon, bowl, breakfast, cereal, congee, oatmeal, porridge, spoon
🥗||grøn salat, grøn, mad, salat|green salad, food, green, salad
🍿||popcorn, biograf, film|popcorn, corn, movie, pop
🧈||smør, mejeriprodukt|butter, dairy
🧂||salt, krydderi, saltbøsse|salt, condiment, flavor, mad, salty, shaker, taste, upset
🥫||konserves, dåse, dåsemad|canned food, can, canned, food
🍱||bento, bentoboks, boks, sushi, sushiboks|bento box, bento, box, food
🍘||riskiks, kiks, mad|rice cracker, cracker, food, rice
🍙||riskugle, japansk, mad, onigiri, ris|rice ball, japanese, ball, food, rice
🍚||ris, restaurant, skål ris|cooked rice, cooked, food, rice
🍛||ris og karry, karry, karryret, ris|curry rice, curry, food, rice
🍜||nudler, ramen-nudler, restaurant, skål nudler|steaming bowl, bowl, chopsticks, food, noodle, pho, ramen, soup, steaming
🍝||spaghetti, pasta, restaurant|spaghetti, food, meatballs, pasta, restaurant
🍠||sød kartoffel, kartoffel, stegt, sød|roasted sweet potato, food, potato, roasted, sweet
🍢||mad på spyd, fisk, grillspyd, kebab, mad, pind, skaldyr, spyd|oden, food, kebab, restaurant, seafood, skewer, stick
🍣||sushi, mad, nigiri, sushi-restaurant|sushi, food
🍤||dybstegt reje, reje, skaldyr|fried shrimp, fried, prawn, shrimp, tempura
🍥||fiskekage, fiskekage med spiral|fish cake with swirl, cake, fish, food, pastry, restaurant, swirl
🥮||månekage, efterår, festival, kage, yuèbǐng|moon cake, autumn, cake, festival, moon, yuèbǐng
🍡||dango, is, iskugler, japansk, spyd|dango, japanese, dessert, skewer, stick, sweet
🥟||dumpling, gyōza, jiaozi, pierogi, potsticker|dumpling, empanada, gyōza, jiaozi, pierogi, potsticker
🥠||lykkekage, spådom|fortune cookie, cookie, fortune, prophecy
🥡||kinesisk takeaway, china box, kinaboks, takeaway|takeout box, box, chopsticks, delivery, food, oyster, pail, takeout
🍦||softice, is|soft ice cream, cream, dessert, food, ice, icecream, restaurant, serve, soft, sweet
🍧||isdessert, is, slush ice, slushice, snow cone|shaved ice, dessert, ice, restaurant, shaved, sweet
🍨||is, dessert, isdessert|ice cream, cream, dessert, food, ice, restaurant, sweet
🍩||donut, dessert, kage|doughnut, breakfast, dessert, donut, food, sweet
🍪||småkage, cookie, kage|cookie, chip, chocolate, dessert, sweet
🎂||fødselsdagskage, dessert, fødselsdag, kage, lagkage, til lykke, tillykke|birthday cake, bday, birthday, cake, celebration, dessert, happy, pastry, sweet
🍰||lagkage, et stykke kage, kage|shortcake, cake, dessert, pastry, slice, sweet
🧁||cupcake, bagværk, dessert, kage, kager, muffin|cupcake, bakery, dessert, sprinkles, sugar, sweet, treat
🥧||tærte, dessert, fyld, kage, linse|pie, apple, filling, fruit, meat, pastry, pumpkin, slice
🍫||chokolade, et stykke chokolade|chocolate bar, bar, candy, chocolate, dessert, halloween, sweet, tooth
🍬||bolsje, slik|candy, cavities, dessert, halloween, restaurant, sweet, tooth, wrapper
🍭||slikkepind, slik|lollipop, candy, dessert, food, restaurant, sweet
🍮||dessert, budding|custard, dessert, pudding, sweet
🍯||honning, Peter Plys, bjørn, honningkrukke, krukke honning|honey pot, barrel, bear, food, honey, honeypot, jar, pot, sweet
🍼||sutteflaske, flaske, mælk|baby bottle, babies, baby, birth, born, bottle, drink, infant, milk, newborn
🥛||glas mælk, drik, drikke, glas, mælk|glass of milk, drink, glass, milk
☕||varm drik, dampende, drik, drikkevare, kaffe, kakao, te, varm|hot beverage, beverage, cafe, caffeine, chai, coffee, drink, hot, morning, steaming, tea
🫖||tekande, drik, kande, mad, te, tepotte, the|teapot, brew, drink, food, pot, tea
🍵||tekrus, kop, te, varm te|teacup without handle, beverage, cup, drink, handle, oolong, tea, teacup
🍶||sake, flaske sake, sakeflaske, sakekop|sake, bar, beverage, bottle, cup, drink, restaurant
🍾||flaske med flyvende prop, bar, bobler, cava, champagne, drik, flaske, prop|bottle with popping cork, bar, bottle, cork, drink, popping
🍷||vinglas, et glas vin, glas, hvidvin, rødvin, vin|wine glass, alcohol, bar, beverage, booze, club, drink, drinking, drinks, glass, restaurant, wine
🍸||cocktailglas, cocktail, martini|cocktail glass, alcohol, bar, booze, club, cocktail, drink, drinking, drinks, glass, mad, martini, men
🍹||tropisk drink, cocktail|tropical drink, alcohol, bar, booze, club, cocktail, drink, drinking, drinks, drunk, mai, party, tai, tropical, tropics
🍺||ølkrus, fadøl, krus, øl, ølglas|beer mug, alcohol, ale, bar, beer, booze, drink, drinking, drinks, mug, octoberfest, oktoberfest, pint, stein, summer
🍻||skålende ølkrus, fadøl, krus, krus øl, skål, ølglas, ølkrus|clinking beer mugs, alcohol, bar, beer, booze, bottoms, cheers, clink, clinking, drinking, drinks, mugs
🥂||skål, champagne, drikke, fejring, glas, skåle|clinking glasses, celebrate, clink, clinking, drink, glass, glasses
🥃||fladbundet glas, shotglas, shots, spiritus, sprut, whisky|tumbler glass, glass, liquor, scotch, shot, tumbler, whiskey, whisky
🫗||hælde vand, drik, glas, hælde, spilde, tom, uheld, ups, vand|pouring liquid, accident, drink, empty, glass, liquid, oops, pour, pouring, spill, water
🥤||bæger med sugerør, bæger, glas med sugerør, sugerør|cup with straw, cup, drink, juice, malt, soda, soft, straw, water
🧋||bubble tea, bobler, boblete, mad, mælk, perler, te|bubble tea, boba, bubble, food, milk, pearl, tea
🧃||brik, juice, juicebrik|beverage box, beverage, box, juice, straw, sweet
🧉||mate, Argentina, drik|mate, drink
🧊||isterning, is, isbjerg, kold|ice, cold, cube, iceberg
🥢||spisepinde, asiatisk|chopsticks, hashi, jeotgarak, kuaizi
🍽️||kniv og gaffel med tallerken, gaffel, kniv, madlavning, tallerken|fork and knife with plate, cooking, dinner, eat, fork, knife, plate
🍴||kniv og gaffel, bestik, gaffel, kniv, mad, madlavning, menu, restaurant, spise, sulten|fork and knife, breakfast, breaky, cooking, cutlery, delicious, dinner, eat, feed, food, fork, hungry, knife, lunch, restaurant, yum, yummy
🥄||ske, bestik|spoon, eat, tableware
🔪||køkkenkniv, kniv, kok, madlavning, våben|kitchen knife, chef, cooking, hocho, kitchen, knife, tool, weapon
🫙||krukke, beholder, glas, ingenting, intet, konservere, sylte, tilbehør, tom|jar, condiment, container, empty, nothing, sauce, store
🏺||amfora, drik, kande, krukke, lerkrukke, madlavning, stjernetegn, vandmand|amphora, aquarius, cooking, drink, jug, tool, weapon, zodiac` });
G.push({ icon: "🚗", name: "Rejser og steder", raw: `🌍||globus med Europa og Afrika, Afrika, Europa, jorden, verden|globe showing europe-africa, africa, europe, europe-africa, earth, globe, showing, world
🌎||globus med Nord- og Sydamerika, Amerika, Nordamerika, Sydamerika, jorden, verden|globe showing americas, americas, earth, globe, showing, world
🌏||globus med Asien og Australien, Asien, Australien, jorden, verden|globe showing asia-australia, asia, asia-australia, australia, earth, globe, showing, world
🌐||globus med meridianer, breddegrader, globus, internet, længdegrader, verden|globe with meridians, earth, globe, internet, meridians, web, world, worldwide
🗺️||verdenskort, kort, verden|world map, map, world
🗾||kort over Japan, Japan, kort, landkort|map of japan, japan, map
🧭||kompas, magnetisk, navigation, orientering, verdenshjørne|compass, direction, magnetic, navigation, orienteering
🏔️||sneklædt bjerg, bjerg, koldt, sne, tinde|snow-capped mountain, cold, mountain, snow, snow-capped
⛰️||bjerg|mountain
🌋||vulkan, vulkanudbrud|volcano, eruption, mountain, nature
🗻||Fuji-bjerget, Fuji, bjerg|mount fuji, fuji, mount, mountain, nature
🏕️||camping, telt|camping
🏖️||strand med parasol, parasol, strand|beach with umbrella, beach, umbrella
🏜️||ørken, kaktus, sol|desert
🏝️||øde ø, palme, ø, øde|desert island, desert, island
🏞️||nationalpark, park|national park, national, park
🏟️||stadion, sport|stadium
🏛️||klassisk bygning, bygning, klassisk, søjler, tempel|classical building, building, classical
🏗️||byggeplads, byggeri, bygning, konstruktion, kran|building construction, building, construction, crane
🧱||mursten, ler, mur, mørtel, væg|brick, bricks, clay, mortar, wall
🪨||sten, kampesten, klippe, solid, tung|rock, boulder, heavy, solid, stone, tough
🪵||træ, bjælke, brænde, træstamme, træstub, tømmer|wood, log, lumber, timber
🛖||hytte, hus, jurte, rundhus|hut, home, house, roundhouse, shelter, yurt
🏘️||huse, by, bygning, hus|houses, house
🏚️||faldefærdigt hus, bygning, faldefærdig, hus|derelict house, derelict, home, house
🏠||hus, bygning, hjem, villa|house, building, country, heart, home, ranch, settle, simple, suburban, suburbia, where
🏡||hus med have, have, hjem, hus, villa|house with garden, building, country, garden, heart, home, house, ranch, settle, simple, suburban, suburbia, where
🏢||kontorbygning, bygning, kontor|office building, building, city, cubical, job, office
🏣||japansk posthus, japansk, posthus, postkontor|japanese post office, japanese, building, office, post
🏤||posthus, bygning, europæisk posthus, post, postkontor|post office, european, building, office, post
🏥||hospital, bygning, doktor, læge, medicin, sygehus|hospital, building, doctor, medicine
🏦||bank, bygning, pengeinstitut|bank, building
🏨||hotel, bygning|hotel, building
🏩||kærlighedshotel, hotel, romantik|love hotel, building, hotel, love
🏪||døgnkiosk, døgnåben, kiosk, købmand|convenience store, 24, building, convenience, hours, store
🏫||skole, bygning|school, building
🏬||stormagasin, butik, forretning, varehus|department store, building, department, store
🏭||fabrik, bygning|factory, building
🏯||japansk slot, bygning, slot|japanese castle, japanese, building, castle
🏰||slot, Europa, borg, bygning, europæisk|castle, european, building
💒||bryllup, kirke, kærlighed, romantik|wedding, chapel, hitched, nuptials, romance
🗼||Tokyo Tower, Japan, Tokyo, tårn|tokyo tower, tokyo, tower
🗽||Frihedsgudinden, New York, Statue of Liberty, frihed, gudinde|statue of liberty, liberty, statue, liberty, new, ny, nyc, statue, york
⛪||kirke, bygning, kors, kristen, religion|church, christian, bless, chapel, cross, religion
🕌||moské, islam, muslim, religion|mosque, muslim, islam, masjid, religion
🛕||hindutempel, hindu, tempel|hindu temple, hindu, temple
🕍||synagoge, jøde, jødisk, religion, tempel|synagogue, jew, jewish, judaism, religion, temple
⛩️||Shinto-helligdom, alter, religion, shinto|shinto shrine, religion, shinto, shrine
🕋||Kabaen, islam, muslim, religion|kaaba, muslim, hajj, islam, religion, umrah
⛲||springvand, fontæne|fountain
⛺||telt, camping|tent, camping
🌁||tåget, tåge|foggy, fog
🌃||stjernehimmel, nat, skyline, stjerner, storby|night with stars, night, star, stars
🏙️||bylandskab, by, bygning, højhus, skyline, storby|cityscape, city
🌄||solopgang over bjerge, bjerge, morgensol|sunrise over mountains, morning, mountains, over, sun, sunrise
🌅||solopgang, morgensol|sunrise, morning, nature, sun
🌆||by i solnedgang, aften, by, højhuse, solnedgang|cityscape at dusk, at, building, city, cityscape, dusk, evening, landscape, sun, sunset
🌇||solnedgang, by, højhuse, skumring, skyline, solnedgang bag bygninger, storby|sunset, building, dusk, sun
🌉||bro i mørke, bro, bro i natten, nat|bridge at night, at, bridge, night
♨️||varme kilder, damp, kilder, varm|hot springs, hot, hotsprings, springs, steaming
🎠||karrusel, karruselhest, karruseltur, køre i karrusel|carousel horse, carousel, entertainment, horse
🛝||legeplads-rutsjebane, forlystelsespark, glide, leg, lege, legeplads, rutsje, rutsjebane|playground slide, amusement, park, play, playground, playing, slide, sliding, theme
🎡||pariserhjul, forlystelse, forlystelsespark, tivoli|ferris wheel, amusement, ferris, park, theme, wheel
🎢||rutsjebane, forlystelse, forlystelsespark, tivoli|roller coaster, amusement, coaster, park, roller, theme
💈||barber, barbersalon|barber pole, barber, cut, fresh, haircut, pole, shave
🎪||cirkus, cirkustelt, telt|circus tent, circus, tent
🚂||lokomotiv, damplokomotiv, tog|locomotive, caboose, engine, railway, steam, train, trains, travel
🚃||togvogn, jernbane, sporvogn, tog, vogn|railway car, car, electric, railway, train, tram, travel, trolleybus
🚄||lyntog, højhastighedstog, jernbane, tog|high-speed train, high-speed, railway, shinkansen, speed, train
🚅||højhastighedstog, tog|bullet train, bullet, high-speed, nose, railway, shinkansen, speed, train, travel
🚆||tog, jernbane, køretøj|train, arrived, choo, railway
🚇||metro, køretøj, undergrund, undergrundsbane|metro, subway, travel
🚈||letbane, køretøj, tog|light rail, arrived, light, monorail, rail, railway
🚉||togstation, jernbane, station, tog|station, railway, train
🚊||sporvogn, køretøj, letbane, trolleybus|tram, trolleybus
🚝||monorail, køretøj|monorail, vehicle
🚞||bjergbane, bjerg, jernbane, svævebane, tog|mountain railway, car, mountain, railway, trip
🚋||vogn, køretøj, sporvogn, trolleybus|tram car, bus, car, tram, trolley, trolleybus
🚌||bus, køretøj, skolebus|bus, school, vehicle
🚍||bus forfra, bus, forfra, kørende, køretøj|oncoming bus, bus, cars, oncoming
🚎||trolleybus, bus, køretøj, letbane, sporvogn, trolley|trolleybus, bus, tram, trolley
🚐||minibus, bus, varevogn|minibus, bus, drive, van, vehicle
🚑||ambulance, køretøj, nødsituation|ambulance, emergency, vehicle
🚒||brandbil, brand, køretøj|fire engine, engine, fire, truck
🚓||politibil, politi|police car, 5–0, car, cops, patrol, police
🚔||politibil forfra, kørende politibil, politi|oncoming police car, car, oncoming, police
🚕||taxa, bil, køretøj, taxi|taxi, cab, cabbie, car, drive, vehicle, yellow
🚖||taxa forfra, kørende taxa, taxa, taxi|oncoming taxi, cab, cabbie, cars, drove, hail, oncoming, taxi, yellow
🚗||bil, køretøj|automobile, car, driving, vehicle
🚘||bil forfra, bil, fartøj, kørende|oncoming automobile, automobile, car, cars, drove, oncoming, vehicle
🚙||firehjulstrækker, bil, fritid, jeep, køretøj|sport utility vehicle, car, drive, recreational, sport, sportutility, utility, vehicle
🛻||pickup, bil, køretøj, ladvogn, lastbil, pickup truck, transport, varevogn, åbent lad|pickup truck, automobile, car, flatbed, pick-up, pickup, transportation, truck
🚚||lastbil, køretøj, levering, transport, truck, varevogn|delivery truck, car, delivery, drive, truck, vehicle
🚛||lastvogn, køretøj, lastbil, levering, transport, truck|articulated lorry, articulated, car, drive, lorry, move, semi, truck, vehicle
🚜||traktor, køretøj|tractor, vehicle
🏎️||racerbil, bil, racerløb|racing car, car, racing, zoom
🏍️||motorcykel, racerløb|motorcycle, racing
🛵||scooter, knallert, transportmiddel|motor scooter, motor, scooter
🦽||manuel kørestol, handicap, handikap, kørestol, rullestol, tilgængelighed|manual wheelchair, accessibility, manual, wheelchair
🦼||elektrisk kørestol, handicap, handikap, kørestol, rullestol, tilgængelighed|motorized wheelchair, accessibility, motorized, wheelchair
🛺||motor-rickshaw, rickshaw, tuk tuk|auto rickshaw, auto, rickshaw, tuk
🚲||cykel, drengecykel, herrecykel, tohjulet|bicycle, bike, class, cycle, cycling, cyclist, gang, ride, spin, spinning
🛴||løbehjul, transportmiddel|kick scooter, kick, scooter
🛹||skateboard, bræt, hjul, skate|skateboard, board, skate, skater, wheels
🛼||rulleskøjte, rulle, skøjte, sport|roller skate, blades, roller, skate, skates, sport
🚏||busstoppested, bus, stoppested|bus stop, bus, busstop, stop
🛣️||motorvej, vej|motorway, highway, road
🛤️||jernbane, spor, tog, togspor|railway track, railway, track, train
🛢️||olietønde, olie, tønde|oil drum, drum, oil
⛽||tankstation, benzinpumpe, benzintank, tank|fuel pump, diesel, fuel, fuelpump, gas, gasoline, pump, station
🛞||hjul, bil, cirkel, dreje, dæk, fælg, køretøj|wheel, car, circle, tire, turn, vehicle
🚨||politiblink, politi, politilys, rotorblink, rødt blink|police car light, alarm, alert, beacon, car, emergency, light, police, revolving, siren
🚥||liggende trafiklys, blinklys, lys, signal, trafik|horizontal traffic light, horizontal, intersection, light, signal, stop, stoplight, traffic
🚦||trafiklys, blinklys, lys, signal, trafik|vertical traffic light, drove, intersection, light, signal, stop, stoplight, traffic, vertical
🛑||stopskilt, ottekant, ottekantet, skilt, stop|stop sign, octagonal, sign, stop
🚧||byggeri, spærring, vejspærring|construction, barrier
⚓||anker, båd, skib, sømand, værktøj|anchor, ship, tool
🛟||redningskrans, bøje, flyde, livredder, redde, sikkerhed|ring buoy, buoy, float, life, lifesaver, preserver, rescue, ring, safety, save, saver, swim
⛵||sejlbåd, båd, skib, yacht|sailboat, boat, resort, sailing, sea, yacht
🛶||kano, båd, ro, transportmiddel|canoe, boat
🚤||speedbåd, båd|speedboat, billionaire, boat, lake, luxury, millionaire, summer, travel
🛳️||passagerskib, fartøj, færge, passager, skib|passenger ship, passenger, ship
⛴️||færge, båd|ferry, boat, passenger
🛥️||motorbåd, båd, fartøj|motor boat, boat, motor, motorboat
🚢||skib, fartøj, færge, rejse, titanic|ship, boat, passenger, travel
✈️||fly, flyvemaskine, rejse|airplane, aeroplane, fly, flying, jet, plane, travel
🛩️||lille fly, fly, flyvemaskine, flyver, lille flyvemaskine|small airplane, aeroplane, airplane, plane, small
🛫||flyafgang, afgang, afrejse, fartøj, fly, indtjekning|airplane departure, aeroplane, airplane, check-in, departure, departures, plane
🛬||flyankomst, ankomme, ankomst, fartøj, fly, landing|airplane arrival, aeroplane, airplane, arrival, arrivals, arriving, landing, plane
🪂||faldskærm, hangglider, paraglider, skydiver|parachute, hang-glide, parasail, skydive
💺||sæde, plads, stol|seat, chair
🚁||helikopter, fartøj|helicopter, copter, roflcopter, travel, vehicle
🚟||luftbane, fartøj, hængende, svævebane, togbane|suspension railway, railway, suspension
🚠||kabelbane, bjerg, fartøj, gondol, kabel, lift|mountain cableway, cable, cableway, gondola, lift, mountain, ski
🚡||svævebane, fartøj, gondol, kabel, lift, svæve|aerial tramway, aerial, cable, car, gondola, ropeway, tramway
🛰️||satellit, fartøj, rummet|satellite, space
🚀||raket, fartøj, rumfartøj, rummet, rumskib|rocket, launch, rockets, space, travel
🛸||ufo, flyvende tallerken, marsmand, rummet, rumvæsen|flying saucer, ufo, aliens, extra, flying, saucer, terrestrial
🛎️||hotelklokke, hotel, klokke, reception|bellhop bell, bell, bellhop, hotel
🧳||bagage, kuffert, pakke, rejse, trolley|luggage, bag, packing, roller, suitcase, travel
⌛||udløbet timeglas, sand, tid, timeglas|hourglass done, done, hourglass, sand, time, timer
⏳||timeglas med løbende sand, sand, tid, timeglas|hourglass not done, done, flowing, hourglass, hours, not, sand, timer, waiting, yolo
⌚||ur, armbåndsur|watch, clock, time
⏰||vækkeur, alarm, ur|alarm clock, alarm, clock, hours, hrs, late, time, waiting
⏱️||stopur, tid, ur|stopwatch, clock, time
⏲️||æggeur, tidtager, ur|timer clock, clock, timer
🕰️||pynteur, ur|mantelpiece clock, clock, mantelpiece, time
🕛||kl. tolv, 12.00, 24.00, kl. 24, tolv|twelve o’clock, 12, 12:00, clock, o’clock, time, twelve
🕧||halv et, 0.30, 12.30, klokkeslæt, ur|twelve-thirty, 12, 12:30, 30, clock, thirty, time, twelve
🕐||kl. et, 1.00, 13.00, kl. 13, klokkeslæt, ur|one o’clock, 1, 1:00, clock, one, o’clock, time
🕜||halv to, 1.30, 13.30, klokken, ur|one-thirty, 1, 1:30, 30, clock, one, thirty, time
🕑||kl. to, 14.00, 2.00, kl.14, klokkeslæt, ur|two o’clock, 2, 2:00, clock, o’clock, time, two
🕝||halv tre, 14.30, 2.30, ur|two-thirty, 2, 2:30, 30, clock, thirty, time, two
🕒||kl. tre, 15.00, 3.00, kl.15, klokkeslæt, ur|three o’clock, 3, 3:00, clock, o’clock, three, time
🕞||halv fire, 15.30, 3.30, klokkeslæt, ur|three-thirty, 3, 30, 3:30, clock, thirty, three, time
🕓||kl. fire, 16.00, 4.00, kl. 16, klokkeslæt, ur|four o’clock, 4, 4:00, clock, four, o’clock, time
🕟||halv fem, 16.30, 4.30, klokkeslæt, ur|four-thirty, 30, 4, 4:30, clock, four, thirty, time
🕔||kl. fem, 17.00, 5.00, kl. 17, klokkeslæt, ur|five o’clock, 5, 5:00, clock, five, o’clock, time
🕠||halv seks, 17.30, 5.30, klokkeslæt, ur|five-thirty, 30, 5, 5:30, clock, five, thirty, time
🕕||kl. seks, 18.00, 6.00, kl. 18, ur|six o’clock, 6, 6:00, clock, o’clock, six, time
🕡||halv syv, 18.30, 6.30, klokkeslæt, ur|six-thirty, 30, 6, 6:30, clock, six, thirty
🕖||kl. syv, 19.00, 7.00, kl. 19, klokkeslæt, ur|seven o’clock, 0, 7, 7:00, clock, o’clock, seven
🕢||halv otte, 19.30, 7.30, klokkeslæt, ur|seven-thirty, 30, 7, 7:30, clock, seven, thirty
🕗||kl. otte, 20.00, 8.00, kl. 20, klokkeslæt, ur|eight o’clock, 8, 8:00, clock, eight, o’clock, time
🕣||halv ni, 20.30, 8.30, klokkeslæt, ur|eight-thirty, 30, 8, 8:30, clock, eight, thirty, time
🕘||kl. ni, 21.00, 9.00, kl. 21, klokkeslæt, ur|nine o’clock, 9, 9:00, clock, nine, o’clock, time
🕤||halv ti, 21.30, 9.30, klokkeslæt, ur|nine-thirty, 30, 9, 9:30, clock, nine, thirty, time
🕙||kl. ti, 10.00, 22.00, kl. 22, klokkeslæt, ur|ten o’clock, 0, 10, 10:00, clock, o’clock, ten
🕥||halv elleve, 10.30, 22.30, klokkeslæt, ur|ten-thirty, 10, 10:30, 30, clock, ten, thirty, time
🕚||kl. elleve, 11.00, 23.00, kl. 23, klokkeslæt, ur|eleven o’clock, 11, 11:00, clock, eleven, o’clock, time
🕦||halv tolv, 11.30, 23.30, klokkeslæt, ur|eleven-thirty, 11, 11:30, 30, clock, eleven, thirty, time
🌑||nymåne, måne, månefase|new moon, dark, moon, new, space
🌒||tiltagende måne, måne, månefase|waxing crescent moon, crescent, dreams, moon, space, waxing
🌓||halvmåne 1. fjerdedel, første kvarter måne, måne, månefase|first quarter moon, first, moon, quarter, space
🌔||tiltagende måne næsten fuld, måne, månefase|waxing gibbous moon, gibbous, moon, space, waxing
🌕||fuldmåne, måne, månefase|full moon, full, moon, space
🌖||aftagende måne næsten fuld, måne, månefase|waning gibbous moon, gibbous, moon, space, waning
🌗||halvmåne 4. fjerdedel, måne, månefase, sidste kvarter måne|last quarter moon, last, moon, quarter, space
🌘||aftagende måne, måne, månefase|waning crescent moon, crescent, moon, space, waning
🌙||halvmåne, tiltagende måne|crescent moon, crescent, moon, ramadan, space
🌚||nymåne med ansigt, ansigt i måne, nymåne|new moon face, face, moon, new, space
🌛||måne med ansigt 1. fjerdedel, halvmåne, måne, måneansigt|first quarter moon face, face, first, moon, quarter, space
🌜||måne med ansigt 4. fjerdedel, 4., ansigt, fjerdedel, halvmåne, måne, måneansigt|last quarter moon face, dreams, face, last, moon, quarter
🌡️||termometer, vejr|thermometer, weather
☀️||sol, lys, solskin, stråler, vejr|sun, bright, rays, space, sunny, weather
🌝||fuldmåne med ansigt, fuldmåne, fuldmåneansigt, måne med ansigt, måneansigt|full moon face, bright, face, full, moon
🌞||sol med ansigt, ansigt, sol|sun with face, beach, bright, day, face, heat, shine, sun, sunny, sunshine, weather
🪐||planet med ringe, Saturn, planet|ringed planet, planet, ringed, saturn, saturnine
⭐||stjerne|star, astronomy, medium, stars, white
🌟||blinkende stjerne, lysende stjerne, lyser, skinner, stjerneskin|glowing star, glittery, glow, glowing, night, shining, sparkle, star, win
🌠||stjerneskud, stjerne|shooting star, falling, night, shooting, space, star
🌌||mælkevejen, galakse|milky way, milky, space, way
☁️||sky, vejr|cloud, weather
⛅||sol bag sky, sky, sol|sun behind cloud, behind, cloud, cloudy, sun, weather
⛈️||sky med lyn og regn, regn, sky, torden, vejr|cloud with lightning and rain, cloud, lightning, rain, thunder, thunderstorm
🌤️||sol bag lille sky, sky, sol, vejr|sun behind small cloud, behind, cloud, sun, weather
🌥️||sol bag stor sky, sky, sol, vejr|sun behind large cloud, behind, cloud, sun, weather
🌦️||sol bag sky med regn, regn, sky, sol, vejr|sun behind rain cloud, behind, cloud, rain, sun, weather
🌧️||sky med regn, regn, sky, vejr|cloud with rain, cloud, rain, weather
🌨️||sky med sne, kulde, sky, sne, vejr|cloud with snow, cloud, cold, snow, weather
🌩️||tordensky, lyn, sky, vejr|cloud with lightning, cloud, lightning, weather
🌪️||tornado, hvirvelvind, sky, skypumpe, vejr|tornado, cloud, weather, whirlwind
🌫️||tåge, sky, vejr|fog, cloud, weather
🌬️||vindansigt, ansigt, blæse, sky, vejr, vind|wind face, blow, cloud, face, wind
🌀||cyklon, svimmel, tornado, tyfon|cyclone, dizzy, hurricane, twister, typhoon, weather
🌈||regnbue, lgbt, regn, vejr|rainbow, gay, genderqueer, glbt, glbtq, lesbian, lgbt, lgbtq, lgbtqia, nature, pride, queer, rain, trans, transgender, weather
🌂||lukket paraply, paraply, regn, regnvejr|closed umbrella, closed, clothing, rain, umbrella
☂️||paraply, regn, tøj, vejr|umbrella, clothing, rain
☔||paraply med regndråber, dråbe, paraply, regn, vejr|umbrella with rain drops, clothing, drop, drops, rain, umbrella, weather
⛱️||parasol, paraply, regn, sol, vejr|umbrella on ground, ground, rain, sun, umbrella
⚡||højspænding, advarsel, elektricitet, fare, lyn|high voltage, danger, electric, electricity, high, lightning, nature, thunder, thunderbolt, voltage, zap
❄️||snefnug, kulde, rimfrost, sne, vejr|snowflake, cold, snow, weather
☃️||snemand, kulde, sne, vejr|snowman, cold, man, snow
⛄||snemand uden snevejr, koldt, sne, snemand|snowman without snow, cold, man, snow, snowman
☄️||komet, rummet|comet, space
🔥||ild, flamme, varm|fire, af, burn, flame, hot, lit, litaf, tool
💧||dråbe, dråbe sved, følelser, ked af det, koldsved, sveddråbe, vand|droplet, cold, comic, drop, nature, sad, sweat, tear, water, weather
🌊||bølge, havbølge, vandbølge|water wave, nature, ocean, surf, surfer, surfing, water, wave` });
G.push({ icon: "⚽", name: "Aktiviteter", raw: `🎃||græskarmand, græskar, græskarlygte, halloween|jack-o-lantern, celebration, halloween, jack, lantern, pumpkin
🎄||juletræ, grantræ, jul, træ|christmas tree, christmas, celebration, tree
🎆||fyrværkeri, fest, nytår, raket|fireworks, boom, celebration, entertainment, yolo
🎇||stjernekaster, fyrværkeri, nytår, raket|sparkler, boom, celebration, fireworks, sparkle
🧨||kanonslag, dynamit, eksplosiv, fyrværkeri, sprængstof|firecracker, dynamite, explosive, fire, fireworks, light, pop, popping, spark
✨||stjerner, glimt, magi, skinne, stjerne|sparkles, *, magic, sparkle, star
🎈||ballon, fest, fødselsdag|balloon, birthday, celebrate, celebration
🎉||bordbombe, fest, konfetti, nytår|party popper, awesome, birthday, celebrate, celebration, excited, hooray, party, popper, tada, woohoo
🎊||konfetti, fest, konfettidåse, konfettiregn|confetti ball, ball, celebrate, celebration, confetti, party, woohoo
🎋||træ med papirpynt, festival, japansk, tanabata|tanabata tree, japanese, banner, celebration, tanabata, tree
🎍||fyrretræsdekoration, japansk nytår|pine decoration, japanese, bamboo, celebration, decoration, pine, plant
🎎||japanske dukker, fejring, festival, japansk|japanese dolls, japanese, celebration, doll, dolls, festival
🎏||karpevimpel, banner med fisk, banner med karper|carp streamer, carp, celebration, streamer
🎐||vindspil, vindpiber|wind chime, bell, celebration, chime, wind
🎑||måneceremoni, ceremoni, fejring, måne|moon viewing ceremony, celebration, ceremony, moon, viewing
🧧||pengegave, gave, held og lykke, hóngbāo, lai see, penge|red envelope, envelope, gift, good, hóngbāo, lai, luck, money, red, see
🎀||sløjfe, fejring|ribbon, celebration
🎁||gave, fødselsdag, overraskelse, pakke|wrapped gift, birthday, bow, box, celebration, christmas, gift, present, surprise, wrapped
🎗️||mindebånd, bånd, fejring, minde|reminder ribbon, celebration, reminder, ribbon
🎟️||adgangsbillet, adgang, billet, entré, entrébillet|admission tickets, admission, ticket, tickets
🎫||billet, entré, forlystelse, underholdning|ticket, admission, stub
🎖️||militærmedalje, dekoreret, fejring, medalje, militær|military medal, award, celebration, medal, military
🏆||pokal, pris, præmie, trofæ|trophy, champion, champs, prize, slay, sport, victory, win, winning
🏅||sportsmedalje, guld, medalje, vinder|sports medal, award, gold, medal, sports, winner
🥇||guldmedalje, førsteplads, førstepræmie, guld, medalje, vinder|1st place medal, 1st, first, gold, medal, place
🥈||sølvmedalje, andenplads, andenpræmie, medalje, sølv, vinder|2nd place medal, 2nd, medal, place, second, silver
🥉||bronzemedalje, bronze, medalje, tredjeplads, tredjepræmie, vinder|3rd place medal, 3rd, bronze, medal, place, third
⚽||fodbold, bold|soccer ball, ball, football, futbol, soccer, sport
⚾||baseball, bold, sport|baseball, ball, sport
🥎||softball, bold, handske, sport|softball, ball, glove, sports, underarm
🏀||basketball, bold, sport|basketball, ball, hoop, sport
🏐||volleyball, bold, spil, sport|volleyball, ball, game
🏈||amerikansk fodbold, football, sport|american football, american, ball, bowl, football, sport, super
🏉||rugbybold, bold, rugby, sport|rugby football, ball, football, rugby, sport
🎾||tennis, bold, sport, tennisbold, tennisbold og ketsjer|tennis, ball, racquet, sport
🥏||frisbee, ultimate|flying disc, disc, flying, ultimate
🎳||bowling, bowlingkugle, spille|bowling, ball, game, sport, strike
🏏||cricket, bat, bold, spil, sport|cricket game, ball, bat, cricket, game
🏑||hockey, bold, spil, sport, stav|field hockey, ball, field, game, hockey, stick
🏒||ishockey, hockey, is, ishockeystav og puck, puck, spil, sport, stav|ice hockey, game, hockey, ice, puck, stick
🥍||lacrosse, bold, mål, stav|lacrosse, ball, goal, sports, stick
🏓||bordtennis, bat, bold, bord, pingpong, spil, sport, tennis|ping pong, ball, bat, game, paddle, ping, pingpong, pong, table, tennis
🏸||badminton, fjerbold, ketsjer, spil, sport|badminton, birdie, game, racquet, shuttlecock
🥊||boksehandske, bokse, boksning, handske, sport|boxing glove, boxing, glove
🥋||karatedragt, judo, kampsport, karate, sport, taekwondo, uniform|martial arts uniform, arts, judo, karate, martial, taekwondo, uniform
🥅||målnet, mål, net, sport|goal net, goal, net
⛳||golfhul med flag, golf, sport|flag in hole, flag, golf, hole, sport
⛸️||skøjte, is|ice skate, ice, skate, skating
🎣||fiskestang, fisk, fiskeri, fiskestang med fisk, sport|fishing pole, entertainment, fish, fishing, pole, sport
🤿||dykkermaske, dykke, maske, snorkel|diving mask, diving, mask, scuba, snorkeling
🎽||løbetrøje, atletik, løbe, løbetrøje med bånd|running shirt, athletics, running, sash, shirt
🎿||ski, skisport, sne, sport|skis, ski, snow, sport
🛷||kælk, slæde|sled, luge, sledge, sleigh, snow, toboggan
🥌||curlingsten, curling, spil, sport, sten|curling stone, curling, game, rock, stone
🎯||pletskud, bullseye, dart, mål, plet|bullseye, bull, dart, direct, entertainment, game, hit, target
🪀||yoyo, legetøj|yo-yo, fluctuate, toy
🪁||legetøjsdrage, drage, drageflyver, flyve, svæve|kite, fly, soar
🔫||vandpistol, pistol, revolver, våben|water pistol, gun, handgun, pistol, revolver, tool, water, weapon
🎱||billard, billardkugle, pool|pool 8 ball, 8, 8ball, ball, billiard, eight, game, pool
🔮||krystalkugle, spådom, spådomskunst|crystal ball, ball, crystal, fairy, fairytale, fantasy, fortune, future, magic, tale, tool
🪄||tryllestav, heks, magi, troldmand, tryllekunstner|magic wand, magic, magician, wand, witch, wizard
🎮||videospil, controller, håndcontroller|video game, controller, entertainment, game, video
🕹️||joystick, spil, videospil|joystick, game, video, videogame
🎰||spillemaskine, enarmet tyveknægt, kasino, spil|slot machine, casino, gamble, gambling, game, machine, slot, slots
🎲||terning, spil, terningspil, underholdning|game die, dice, die, entertainment, game
🧩||brik til puslespil, brik, puslespil, sammenhængende, spor|puzzle piece, clue, interlocking, jigsaw, piece, puzzle
🧸||bamse, bjørn, legetøj, plys, tøjdyr|teddy bear, bear, plaything, plush, stuffed, teddy, toy
🪅||piñata, cinco de mayo, fastelavn, fejring, fest|piñata, candy, celebrate, celebration, cinco, de, festive, mayo, party, pinada, pinata
🪩||diskokugle, dans, disko, fest, glitter, kugle, spejl, spejlkugle|mirror ball, ball, dance, disco, glitter, mirror, party
🪆||russiske dukker, babusjka, dukke, matrjosjka, russisk|nesting dolls, babooshka, baboushka, babushka, doll, dolls, matryoshka, nesting, russia
♠️||spar, es, kort, spil|spade suit, card, game, spade, suit
♥️||hjerter, hjerte, kort, spil|heart suit, card, emotion, game, heart, hearts, suit
♦️||ruder, kort, spil|diamond suit, card, diamond, game, suit
♣️||klør, kort, spil|club suit, card, club, clubs, game, suit
♟️||skakbrik, bonde, skak, undværlig|chess pawn, chess, dupe, expendable, pawn
🃏||joker, kort, kortspil, spil, spillekort|joker, card, game, wildcard
🀄||mahjong-brik, drage, mahjong, rød drage|mahjong red dragon, dragon, game, mahjong, red
🎴||spillekort med blomster, japansk, kortspil|flower playing cards, japanese, card, cards, flower, game, playing
🎭||masker, optræden, skuespiller, teater|performing arts, actor, actress, art, arts, entertainment, mask, performing, theater, theatre, thespian
🖼️||ramme med billede, billede, kunst, maleri, museum, ramme|framed picture, art, frame, framed, museum, painting, picture
🎨||palet, farver, kunstner, maler|artist palette, art, artist, artsy, arty, colorful, creative, entertainment, museum, painter, painting, palette
🧵||tråd, nål, rød tråd, sy, trisse|thread, needle, sewing, spool, string
🪡||synål, broderi, nål, skræddersyning, sting, sutur, syning, tråd|sewing needle, embroidery, needle, sew, sewing, stitches, sutures, tailoring, thread
🧶||garn, garnnøgle, hækle, strikke, tråd|yarn, ball, crochet, knit
🪢||knude, binde, knob, reb, snor|knot, cord, rope, tangled, tie, twine, twist` });
G.push({ icon: "💡", name: "Ting", raw: `👓||briller, beklædning, solbriller|glasses, clothing, eye, eyeglasses, eyewear
🕶️||solbriller, briller, mørk, øje|sunglasses, dark, eye, eyewear, glasses
🥽||sikkerhedsbriller, beskyttelsesbriller, dykkerbriller, svejse, svømme, øjenbeskyttelse|goggles, dive, eye, protection, scuba, swimming, welding
🥼||kittel, eksperiment, forsker, laboratorie, læge, videnskabsmand|lab coat, clothes, coat, doctor, dr, experiment, jacket, lab, scientist, white
🦺||sikkerhedsvest, nødsituation, sikkerhed, vest|safety vest, emergency, safety, vest
👔||slips, beklædning, skjorte|necktie, clothing, employed, serious, shirt, tie
👕||T-shirt, beklædning, bluse, trøje|t-shirt, blue, casual, clothes, clothing, collar, dressed, shirt, shopping, tshirt, weekend
👖||bukser, beklædning, jeans, tøj|jeans, blue, casual, clothes, clothing, denim, dressed, pants, shopping, trousers, weekend
🧣||halstørklæde, beklædning, hals, vinter|scarf, bundle, cold, neck, up
🧤||handsker, beklædning, hånd, vanter, vinter|gloves, hand
🧥||frakke, beklædning, dynejakke, jakke, vinter|coat, brr, bundle, cold, jacket, up
🧦||sokker, beklædning, strømper|socks, stocking
👗||kjole, beklædning|dress, clothes, clothing, dressed, fancy, shopping
👘||kimono, beklædning, kåbe|kimono, clothing, comfortable
🥻||sari, kjole, tøj|sari, clothing, dress
🩱||badedragt, badetøj|one-piece swimsuit, bathing, one-piece, suit, swimsuit
🩲||badebukser, badetøj, bikiniunderdel, undertøj|briefs, bathing, one-piece, suit, swimsuit, underwear
🩳||shorts, badebukser, underbukser|shorts, bathing, pants, suit, swimsuit, underwear
👙||bikini, badetøj, beklædning, pool, strand|bikini, bathing, beach, clothing, pool, suit, swim
👚||bluse, beklædning|woman’s clothes, blouse, clothes, clothing, collar, dress, dressed, lady, shirt, shopping, woman, woman’s
🪭||sammenklappelig håndvifte, afkøle, blafre, danse, flirt, flirte, genert, kølende, varmt, vifte|folding hand fan, clack, clap, cool, cooling, dance, fan, flirt, flutter, folding, hand, hot, shy
👛||pung, pengepung|purse, clothes, clothing, coin, dress, fancy, handbag, shopping
👜||håndtaske, taske|handbag, bag, clothes, clothing, dress, lady, purse, shopping
👝||clutch, pung, taske|clutch bag, bag, clothes, clothing, clutch, dress, handbag, pouch, purse
🛍️||indkøbsposer, hotel, pose, shopping|shopping bags, bag, bags, hotel, shopping
🎒||rygsæk, skole, skoletaske, taske|backpack, backpacking, bag, bookbag, education, rucksack, satchel, school
🩴||klipklapper, badesandaler, ferie, sandaler, strand, strandsandaler, zōri|thong sandal, beach, flip, flop, sandal, sandals, shoe, thong, thongs, zōri
👞||herresko, sko|man’s shoe, brown, clothes, clothing, feet, foot, kick, man, man’s, shoe, shoes, shopping
👟||løbesko, fritidssko, gummisko, sko, sneakers, tennissko|running shoe, athletic, clothes, clothing, fast, kick, running, shoe, shoes, shopping, sneaker, tennis
🥾||vandrestøvle, backpacking, camping, friluft, støvle, vandre|hiking boot, backpacking, boot, brown, camping, hiking, outdoors, shoe
🥿||flad sko, ballerina, ballerinasko, damesko, slippers|flat shoe, ballet, comfy, flat, flats, shoe, slip-on, slipper
👠||høje hæle, højhælet sko, sko, stiletter|high-heeled shoe, clothes, clothing, dress, fashion, heel, heels, high-heeled, shoe, shoes, shopping, stiletto, woman
👡||damesandal, sandaler, sko|woman’s sandal, clothing, sandal, shoe, woman, woman’s
🩰||balletsko, ballerina, ballet, dans, danserinde|ballet shoes, ballet, dance, shoes
👢||damestøvle, sko, støvler|woman’s boot, boot, clothes, clothing, dress, shoe, shoes, shopping, woman, woman’s
🪮||afrokam, afro, hår, kam, rede|hair pick, afro, comb, groom, hair, pick
👑||krone, diadem, dronning, konge|crown, clothing, family, king, medieval, queen, royal, royalty, win
👒||hat, beklædning, damehat, festhat|woman’s hat, clothes, clothing, garden, hat, hats, party, woman, woman’s
🎩||høj hat, hat, sort hat, tryllekunstner|top hat, clothes, clothing, fancy, formal, hat, magic, top, tophat
🎓||eksamenshat, eksamen, hat|graduation cap, cap, celebration, clothing, education, graduation, hat, scholar
🧢||kasket, baseballkasket, cap|billed cap, baseball, bent, billed, cap, dad, hat
🪖||militærhjelm, hjelm, hær, krig, kriger, militær, soldat|military helmet, army, helmet, military, soldier, war, warrior
⛑️||hjelm med hvidt kors, ansigt, hjelm, kors, nødhjælp|rescue worker’s helmet, aid, cross, face, hat, helmet, rescue, worker’s
📿||bedekrans, bøn, halskæde, perler, påklædning, religion|prayer beads, beads, clothing, necklace, prayer, religion
💄||læbestift, kosmetik, makeup|lipstick, cosmetics, date, makeup
💍||ring, bryllup, diamant, forlovelse, romantik|ring, diamond, engaged, engagement, married, romance, shiny, sparkling, wedding
💎||ædelsten, diamant, juvel, romantik|gem stone, diamond, engagement, gem, jewel, money, romance, stone, wedding
🔇||højttaler fra, højttaler, lyd fra, lydløs, stille|muted speaker, mute, muted, quiet, silent, sound, speaker
🔈||højttaler lav lydstyrke, højttaler, lav|speaker low volume, low, soft, sound, speaker, volume
🔉||højttaler mellem lydstyrke, højtaler med en lydbølge, højttaler medium volumen, lav volumen|speaker medium volume, medium, sound, speaker, volume
🔊||højttaler høj lydstyrke, høj volumen, højtaler med høj volumen, højttaler høj volumen|speaker high volume, high, loud, music, sound, speaker, volume
📢||elektrisk megafon, højttaler, megafon, offentlig tale, tale|loudspeaker, address, communication, loud, public, sound
📣||megafon, højttaler, kommunikation|megaphone, cheering, sound
📯||posthorn, post|postal horn, horn, post, postal
🔔||klokke, kirke|bell, break, church, sound
🔕||ingen klokke, ingen lyd, klokke med streg over, lydløs|bell with slash, bell, forbidden, mute, no, not, prohibited, quiet, silent, slash, sound
🎼||partitur, g-nøgle, musik, noder|musical score, music, musical, note, score
🎵||node, musik|musical note, music, musical, note, sound
🎶||noder, musik, node|musical notes, music, musical, note, notes, sound
🎙️||studiemikrofon, mikrofon, musik, studie|studio microphone, mic, microphone, music, studio
🎚️||volumenkontrol, lydstyrke, musik|level slider, level, music, slider
🎛️||knapper, musik|control knobs, control, knobs, music
🎤||mikrofon, karaoke, sang, synge|microphone, karaoke, mic, music, sing, sound
🎧||hovedtelefon, høretelefon, lyd, lytte, musik|headphone, earbud, sound
📻||radio, æteren|radio, entertainment, tbt, video
🎷||saxofon, instrument, musik, musikinstrument, sax|saxophone, instrument, music, sax
🎺||trompet, instrument, musik, musikinstrument|trumpet, instrument, music
🪗||akkordeon, bandoneon, harmonika, koncertina, musette, musik|accordion, box, concertina, instrument, music, squeeze, squeezebox
🎸||guitar, elektrisk guitar, elguitar, instrument, musik, musikinstrument, strengeinstrument|guitar, instrument, music, strat
🎹||klaver, instrument, keyboard, musik, musikinstrument|musical keyboard, instrument, keyboard, music, musical, piano
🎻||violin, instrument, musik, musikinstrument, strengeinstrument|violin, instrument, music
🪕||banjo, musik, strengeinstrument|banjo, music, stringed
🥁||tromme, musik, rytme, trommestikker|drum, drumsticks, music
🪘||høj tromme, beat, conga, rytme, slagtøj, taktslag, tromme|long drum, beat, conga, drum, instrument, long, rhythm
🪇||maracas, danse, fest, instrument, musik, rangle, ryste, slagtøj|maracas, cha, dance, instrument, music, party, percussion, rattle, shake, shaker
🪈||fløjte, band, blokfløjte, fløjtenist, instrument, marchorkester, musik, orgelpibe, orkester, træblæseinstrument|flute, band, fife, flautist, instrument, marching, music, orchestra, piccolo, pipe, recorder, woodwind
📱||mobil, mobiltelefon|mobile phone, cell, communication, mobile, phone, telephone
📲||mobil med pil, indgående opkald, lav et opkald, modtag et opkald|mobile phone with arrow, arrow, build, call, cell, communication, mobile, phone, receive, telephone
☎️||telefon, fastnet|telephone, phone
📞||telefonrør, kommunikation|telephone receiver, communication, phone, receiver, telephone, voip
📟||personsøger, bipper, kommunikation|pager, communication
📠||fax, faxmaskine, kommunikation, telefax|fax machine, communication, fax, machine
🔋||batteri, opladet, opladning|battery
🪫||lavt batteriniveau, batteri, drænet, elektronik, ingen energi, lav energi|low battery, battery, drained, electronic, energy, low, power
🔌||stik, elektricitet, elektrisk, ledning|electric plug, electric, electricity, plug
💻||bærbar computer, computer, laptop, pc|laptop, computer, office, pc, personal
🖥️||stationær computer, computer, skærm, stationær|desktop computer, computer, desktop, monitor
🖨️||printer, computer, stationær|printer, computer
⌨️||tastatur, computer, keyboard|keyboard, computer
🖱️||computermus, computer, knap, mus|computer mouse, computer, mouse
🖲️||trackball, computer|trackball, computer
💽||cd-rom, cd, computer, disk, dvd, minidisk|computer disk, computer, disk, minidisk, optical
💾||diskette, computer|floppy disk, computer, disk, floppy
💿||cd, blu-ray, computer, disk, dvd|optical disk, cd, blu-ray, computer, disk, dvd, optical
📀||dvd, blu-ray, cd, computer, disk, optisk|dvd, blu-ray, dvd, cd, computer, disk, optical
🧮||kugleramme, matematik, regne, regning|abacus, calculation, calculator
🎥||filmkamera, biograf, film, filme|movie camera, bollywood, camera, cinema, film, hollywood, movie, record
🎞️||filmstrimmel, biograf, film, strimmel|film frames, cinema, film, frames, movie
📽️||filmprojektor, biograf, film, projektor, video|film projector, cinema, film, movie, projector, video
🎬||klaptræ, film, filmklapper, klapper|clapper board, action, board, clapper, movie
📺||tv, fjernsyn|television, tv, video
📷||kamera, foto, instagram, selfie, snapshot, video|camera, photo, selfie, snap, tbt, trip, video
📸||kamera med blitz, blitz, kamera, video|camera with flash, camera, flash, video
📹||videokamera, kamera, video|video camera, camcorder, camera, tbt, video
📼||videobånd, bånd, gammeldags, vhs, video|videocassette, old, school, tape, vcr, vhs, video
🔍||forstørrelsesglas til venstre, forstørrelse, forstørrelsesglas, lup, søgning, værktøj|magnifying glass tilted left, glass, lab, left, left-pointing, magnifying, science, search, tilted, tool
🔎||forstørrelsesglas til højre, forstørrelse, forstørrelsesglas, lup, søgning, værktøj|magnifying glass tilted right, contact, glass, lab, magnifying, right, right-pointing, science, search, tilted, tool
🕯️||stearinlys, lys|candle, light
💡||elpære, ide, idé, lys ide, pære|light bulb, bulb, comic, electric, idea, light
🔦||lommelygte, lygte|flashlight, electric, light, tool, torch
🏮||papirlanterne, kulørte lamper, lanterne, papirlampe, rød lygte|red paper lantern, bar, lantern, light, paper, red, restaurant
🪔||diya-lampe, diya, lampe, olielampe|diya lamp, diya, lamp, light, oil
📔||notesbog med udsmykning, notesbog|notebook with decorative cover, book, cover, decorated, decorative, education, notebook, school, writing
📕||lukket bog, bog|closed book, book, closed, education
📖||åben bog, bog, læse|open book, book, education, fantasy, knowledge, library, novels, open, reading
📗||grøn bog, bog|green book, book, education, fantasy, green, library, reading
📘||blå bog, bibliotek, bog, læse, læsning, skolebog, uddannelse|blue book, blue, book, education, fantasy, library, reading
📙||orange bog, bog|orange book, book, education, fantasy, library, orange, reading
📚||bøger, bibliotek, bog, læse, læsning, romaner, skole, studie, uddannelse|books, book, education, fantasy, knowledge, library, novels, reading, school, study
📓||notesbog, noter|notebook
📒||regnskabsbog, notesbog|ledger, notebook
📃||side med fold, ark, dokument, papir, side|page with curl, curl, document, page, paper
📜||skriftrulle, papir|scroll, paper
📄||dokument, side|page facing up, document, facing, page, paper, up
📰||avis, nyheder|newspaper, communication, news, paper
🗞️||sammenrullet avis, avis, nyheder, sammenrullet|rolled-up newspaper, news, newspaper, paper, rolled, rolled-up
📑||faner, bogmærke, mærke|bookmark tabs, bookmark, mark, marker, tabs
🔖||bogmærke, mærke|bookmark, mark
🏷️||mærkat, etiket, label, seddel|label, tag
🪙||mønt, guld, metal, penge, rig, skat, sølv|coin, dollar, euro, gold, metal, money, rich, silver, treasure
💰||pengepose, dollar, penge|money bag, bag, bank, bet, billion, cash, cost, dollar, gold, million, money, moneybag, paid, paying, pot, rich, win
💴||yenseddel, penge, yen|yen banknote, bank, banknote, bill, currency, money, note, yen
💵||dollarseddel, dollar, penge, pengesedler, seddelbundt, sedler|dollar banknote, bank, banknote, bill, currency, dollar, money, note
💶||euroseddel, euro, penge|euro banknote, 100, bank, banknote, bill, currency, euro, money, note, rich
💷||pundseddel, penge, pund|pound banknote, bank, banknote, bill, billion, cash, currency, money, note, pound, pounds
💸||flyvende penge, forbrug, penge, penge med vinger|money with wings, bank, banknote, bill, billion, cash, dollar, fly, million, money, note, pay, wings
💳||kreditkort, bank, kort, kredit, penge|credit card, bank, card, cash, charge, credit, money, pay
🧾||kvittering, bevis, bilag, bogføring, regnskab|receipt, accounting, bookkeeping, evidence, invoice, proof
💹||stigende marked, opadgående graf, tendens, vækst, yen|chart increasing with yen, bank, chart, currency, graph, growth, increasing, market, money, rise, trend, upward, yen
✉️||konvolut, brev, e-mail, kuvert, mail|envelope, e-mail, email, letter
📧||mail, brev, e-mail, kommunikation|e-mail, email, letter, mail
📨||indgående post, brev, e-mail, konvolut, modtag, modtaget post, post|incoming envelope, delivering, e-mail, email, envelope, incoming, letter, mail, receive, sent
📩||udgående post, brev, e-mail, konvolut, post, send, sendt post|envelope with arrow, arrow, communication, down, e-mail, email, envelope, letter, mail, outgoing, send, sent
📤||udbakke, kommunikation, sendt|outbox tray, box, email, letter, mail, outbox, sent, tray
📥||indbakke, kommunikation, modtaget|inbox tray, box, email, inbox, letter, mail, receive, tray, zero
📦||pakke, boks, kasse, papkasse|package, box, communication, delivery, parcel, shipping
📫||lukket postkasse med hævet flag, brev, post, postkasse, postkasse med flag op|closed mailbox with raised flag, closed, communication, flag, mail, mailbox, postbox, raised
📪||lukket postkasse med sænket flag, brev, post, postkasse, postkasse med flag nede|closed mailbox with lowered flag, closed, flag, lowered, mail, mailbox, postbox
📬||åben postkasse med hævet flag, brev, post, postkasse, postkasse med brev|open mailbox with raised flag, flag, mail, mailbox, open, postbox, raised
📭||åben postkasse med sænket flag, brev, post, postkasse, åben postkasse|open mailbox with lowered flag, flag, lowered, mail, mailbox, open, postbox
📮||postkasse, post|postbox, mail, mailbox
🗳️||valgurne med stemmeseddel, boks, kasse, stemme, urne|ballot box with ballot, ballot, box
✏️||blyant, skrive|pencil
✒️||sort fyldepen, fyldepen, pen|black nib, black, nib, pen
🖋️||fyldepen, pen|fountain pen, fountain, pen
🖊️||kuglepen, pen|pen, ballpoint
🖌️||malerpensel, maleri, maling, pensel|paintbrush, painting
🖍️||farvekridt, farveblyant, fedtfarve|crayon
📝||notat, blyant, kommunikation, memo|memo, communication, media, notes, pencil
💼||attachémappe, mappe|briefcase, office
📁||mappe, dokument, filer|file folder, file, folder
📂||åben mappe, dokument, filer|open file folder, file, folder, open
🗂️||kartotekskort, kartotek, kort|card index dividers, card, dividers, index
📅||kalender, dato|calendar, date
📆||kalenderblok, afrivningskalender, dato, kalender|tear-off calendar, calendar, tear-off
🗒️||notesblok, blok, note, noter, spiral, spiralryg|spiral notepad, note, notepad, pad, spiral
🗓️||spiralkalender, blok, kalender, spiral|spiral calendar, calendar, pad, spiral
📇||kartotek, indekskort, kontakter|card index, card, index, old, rolodex, school
📈||opadgående graf, diagram, graf, tendens|chart increasing, chart, data, graph, growth, increasing, right, trend, up, upward
📉||nedadgående graf, diagram, graf, tendens|chart decreasing, chart, data, decreasing, down, downward, graph, negative, trend
📊||søjlediagram, diagram, graf|bar chart, bar, chart, data, graph
📋||clipboard, noter, skriveunderlag, udklipsholder|clipboard, do, list, notes
📌||tegnestift, stift|pushpin, collage, pin
📍||rund tegnestift, nål, stift, tegnestift|round pushpin, location, map, pin, pushpin, round
📎||papirclips, clips|paperclip
🖇️||sammensatte papirclips, clips, papirclip, sammensat|linked paperclips, link, linked, paperclip, paperclips
📏||lineal, lige kant, matematik|straight ruler, angle, edge, math, ruler, straight, straightedge
📐||tegnetrekant, matematik, vinkel, vinkelmåler|triangular ruler, angle, math, rule, ruler, set, slide, triangle, triangular
✂️||saks, klippe, papir, værktøj|scissors, cut, cutting, paper, tool
🗃️||arkivkasse, arkiv, kasse, pap|card file box, box, card, file
🗄️||arkivskab, arkiv, skab|file cabinet, cabinet, file, filing, paper
🗑️||papirkurv, skraldespand|wastebasket, can, garbage, trash, waste
🔒||lukket hængelås, låst, privat|locked, closed, lock, private
🔓||åben hængelås, låst op, åben lås|unlocked, cracked, lock, open, unlock
🔏||lukket hængelås med pen, fyldepen, lås med fyldepen, privat|locked with pen, ink, lock, locked, nib, pen, privacy
🔐||lukket hængelås med nøgle, lås med nøgle, låst, sikker|locked with key, bike, closed, key, lock, locked, secure
🔑||nøgle, adgangskode, password|key, keys, lock, major, password, unlock
🗝️||gammel nøgle, gammel, lås, nøgle|old key, clue, key, lock, old
🔨||hammer, værktøj|hammer, home, improvement, repairs, tool
🪓||økse, kløve brænde, træ|axe, ax, chop, hatchet, split, wood
⛏️||hakke, mine, værktøj|pick, hammer, mining, tool
⚒️||hammer og hakke, hakke, hammer, værktøj|hammer and pick, hammer, pick, tool
🛠️||hammer og skruenøgle, hammer, skruenøgle, svensknøgle, værktøj|hammer and wrench, hammer, spanner, tool, wrench
🗡️||dolk, daggert, kniv, våben|dagger, knife, weapon
⚔️||korslagte sværd, korslagt, sværd, våben|crossed swords, crossed, swords, weapon
💣||bombe, eksplosion, fare, følelse|bomb, boom, comic, dangerous, explosion, hot
🪃||boomerang, Australien, bagslag, rikochettere, tilbagekastning, vende tilbage|boomerang, rebound, repercussion, weapon
🏹||bue og pil, bue, bueskytte, pil, skytten, stjernetegn, våben|bow and arrow, sagittarius, archer, archery, arrow, bow, tool, weapon, zodiac
🛡️||skjold, våben|shield, weapon
🪚||sav, save, snedker, tømmer, tømrer, værktøj|carpentry saw, carpenter, carpentry, cut, lumber, saw, tool, trim
🔧||skruenøgle, svensknøgle, værktøj|wrench, home, improvement, spanner, tool
🪛||skruetrækker, redskab, skrue, værktøj|screwdriver, flathead, handy, screw, tool
🔩||møtrik og bolt, bolt, møtrik, værktøj|nut and bolt, bolt, home, improvement, nut, tool
⚙️||tandhjul, gear, værktøj|gear, cog, cogwheel, tool
🗜️||skruetvinge, skruestik, værktøj|clamp, compress, tool, vice
⚖️||vægt, balance, jura, retfærdighed, stjernetegn, værktøj|balance scale, libra, balance, justice, scale, scales, tool, weight, zodiac
🦯||blindestok, blind, handicap|white cane, accessibility, blind, cane, probing, white
🔗||link, kæde, link-tegn|link, links
⛓️||kæder, kæde|chains, chain
🪝||krog, besnære, fange, fangst, få på krogen, hage, klo, lokkemiddel|hook, catch, crook, curve, ensnare, point, selling
🧰||værktøjskasse, håndværker, mekaniker, skruenøgle, værktøj|toolbox, box, chest, mechanic, red, tool
🧲||magnet, hestesko, magnetisk, tiltrækning|magnet, attraction, horseshoe, magnetic, negative, positive, shape, u
🪜||stige, bestige, klatre, ribbe, trin|ladder, climb, rung, step
⚗️||kolbe, kemi, værktøj|alembic, chemistry, tool
🧪||reagensglas, eksperiment, forskning, kemi, kemiker, laboratorium|test tube, chemist, chemistry, experiment, lab, science, test, tube
🧫||petriskål, bakterie, biolog, biologi, dyrkning, laboratorie|petri dish, bacteria, biologist, biology, culture, dish, lab, petri
🧬||dna, biolog, evolution, gen, genetik, liv|dna, biologist, evolution, gene, genetics, life
🔬||mikroskop, naturfag, redskab, videnskab, værktøj|microscope, experiment, lab, science, tool
🔭||teleskop, astronomi, redskab, stjernekikkert, videnskab, værktøj|telescope, contact, extraterrestrial, science, tool
📡||parabolantenne, aliens, antenne, parabol, radioteleskop, rumvæsner, satellit|satellite antenna, aliens, antenna, contact, dish, satellite, science
💉||sprøjte, indsprøjtning, injektion, kanyle, læge, medicin|syringe, doctor, flu, medicine, needle, shot, sick, tool, vaccination
🩸||bloddråbe, blod, bloddonor, medicin, menstruation, sår|drop of blood, bleed, blood, donation, drop, injury, medicine, menstruation
💊||pille, læge, medicin|pill, doctor, drugs, medicated, medicine, pills, sick, vitamin
🩹||plaster|adhesive bandage, adhesive, bandage
🩼||krykke, handicap, hjælp, hjælp til førlighed, hjælpe, invaliditet, skadet, stok|crutch, aid, cane, disability, help, hurt, injured, mobility, stick
🩺||stetoskop, doktor, hjerte, læge, medicin|stethoscope, doctor, heart, medicine
🩻||røntgen, knogler, kranie, kranium, læge, medicinsk, røntgenbillede, skelet, undersøgelse|x-ray, bones, doctor, medical, skeleton, skull, xray
🚪||dør, hoveddør, lukket dør|door, back, closet, front
🛗||elevator, adgangsforhold, handicapadgang, handicapvenligt, hejs, tilgængelighed|elevator, accessibility, hoist, lift
🪞||spejl, genspejling, makeup, sminke, spejlbillede, spejling, spekulum|mirror, makeup, reflection, reflector, speculum
🪟||vindue, frisk luft, gennemsigtig, gennemsigtighed, karm, rude, udsigt, vindueskarm, åbning|window, air, frame, fresh, opening, transparent, view
🛏️||seng, hotel, sove|bed, hotel, sleep
🛋️||sofa og lampe, hotel, lampe, sofa|couch and lamp, couch, hotel, lamp
🪑||stol, spisestuestol|chair, seat, sit
🚽||toilet, badeværelse, wc|toilet, bathroom
🪠||svupper, blikkenslager, stoppet afløb, suge, sugekop, toilet, vvs, vvs-tekniker, wc|plunger, cup, force, plumber, poop, suction, toilet
🚿||brusebad, bad, vand|shower, water
🛁||badekar, bad, karbad|bathtub, bath
🪤||musefælde, fange, fælde, lokkemad, mus, ost, snare|mouse trap, bait, cheese, lure, mouse, mousetrap, snare, trap
🪒||ragekniv, barberblad, barbering, barberkniv, barberskraber, skraber|razor, sharp, shave
🧴||bodylotion, creme, fugtighedscreme, lotion, shampoo, solcreme|lotion bottle, bottle, lotion, moisturizer, shampoo, sunscreen
🧷||sikkerhedsnål, ble, punk-rock|safety pin, diaper, pin, punk, rock, safety
🧹||kost, feje, heks, rengøring|broom, cleaning, sweeping, witch
🧺||kurv, indkøb, picnic, vasketøj|basket, farming, laundry, picnic
🧻||papirrulle, køkkenrulle, toiletpapir, toiletrulle, wc|roll of paper, paper, roll, toilet, towels
🪣||spand, bassin, beholder|bucket, cask, pail, vat
🧼||sæbe, bad, håndsæbe, sæbeskum, sæbeskål, vaske|soap, bar, bathing, clean, cleaning, lather, soapdish
🫧||bobler, boble, bøvs, flyde, flyder, perle, ren, svæve, sæbe, under vand, undervands|bubbles, bubble, burp, clean, floating, pearl, soap, underwater
🪥||tandbørste, badeværelse, børste, hygiejne, mund, mundhygiejne, rene tænder, tænder|toothbrush, bathroom, brush, clean, dental, hygiene, teeth, toiletry
🧽||vaskesvamp, absorbere, porøs, suge, svamp, vaske|sponge, absorbing, cleaning, porous, soak
🧯||brandslukker, brand, pulverslukker, slukke|fire extinguisher, extinguish, extinguisher, fire, quench
🛒||indkøbsvogn, butik, forretning, indkøb, køb, shopping, vogn|shopping cart, cart, shopping, trolley
🚬||cigaret, rygning, rygning tilladt|cigarette, smoking
⚰️||kiste, begravelse, død|coffin, dead, death, vampire
🪦||gravsten, død, grav, hvil i fred, kirkegård, rip|headstone, cemetery, dead, grave, graveyard, memorial, rip, tomb, tombstone
⚱️||urne, begravelse, død|funeral urn, ashes, death, funeral, urn
🧿||nazaramulet, amulet, blå øje, det onde øje, lykkebringer, nazar, perle, talisman|nazar amulet, amulet, bead, blue, charm, evil-eye, nazar, talisman
🪬||hamsa, Fatima, Maria, Mirjam, amulet, beskyt, beskytte, beskyttelse, hånd, håndflade, lykke, vejlede, vejleder, vejledning, velsignelse|hamsa, fatima, mary, miriam, amulet, fortune, guide, hand, palm, protect, protection
🗿||statue, Moai, Moai-statue, stenstatue|moai, face, moyai, statue, stoneface, travel
🪧||skilt, banner, demo, demonstration, protest, protestskilt, strejke|placard, card, demonstration, notice, picket, plaque, protest, sign
🪪||legitimationskort, autorisation, brugeroplysninger, dokument, id, identifikation, kørekort, sikkerhed, tilladelse|identification card, id, card, credentials, document, identification, license, security` });
G.push({ icon: "❤️", name: "Symboler", raw: `🏧||hæveautomat, dankortautomat, hæve penge|atm sign, atm, automated, bank, cash, money, sign, teller
🚮||brug affaldsspanden, affald, skraldespand|litter in bin sign, bin, litter, litterbin, sign
🚰||drikkevand, drik, vand, vandhane|potable water, drinking, potable, water
♿||symbol for kørestol, handicap, kørestol, rullestol, tilgængelighed|wheelchair symbol, access, handicap, symbol, wheelchair
🚹||herretoilet, herrer, toilet, wc|men’s room, wc, bathroom, lavatory, man, men’s, restroom, room, toilet
🚺||dametoilet, damer, toilet, wc|women’s room, wc, bathroom, lavatory, restroom, room, toilet, woman, women’s
🚻||toiletskilt, toilet, wc|restroom, wc, bathroom, lavatory, toilet
🚼||babysymbol, baby, babyskilt, bleskift, skifte|baby symbol, baby, changing, symbol
🚾||wc, toilet|water closet, wc, bathroom, closet, lavatory, restroom, toilet, water
🛂||paskontrol, pas|passport control, control, passport
🛃||told|customs, packing
🛄||bagageudlevering, bagage, rejse|baggage claim, arrived, baggage, bags, case, checked, claim, journey, packing, plane, ready, travel, trip
🛅||bagageopbevaring, locker, rejsegods|left luggage, baggage, case, left, locker, luggage
⚠️||advarselsskilt, advarsel, advarselstrekant|warning, caution
🚸||børn krydser vej, børn, pas på børn|children crossing, child, children, crossing, pedestrian, traffic
⛔||adgang forbudt, adgang, forbudt, ingen adgang, skilt, trafik|no entry, do, entry, fail, forbidden, no, not, pass, prohibited, traffic
🚫||ingen adgang, adgang forbudt, forbudt|prohibited, entry, forbidden, no, not, smoke
🚳||cykler forbudt, ingen cykler|no bicycles, bicycle, bicycles, bike, forbidden, no, not, prohibited
🚭||rygning forbudt, rygning ikke tilladt|no smoking, forbidden, no, not, prohibited, smoke, smoking
🚯||smid ikke affald, affald, forbudt, ikke tilladt|no littering, forbidden, litter, littering, no, not, prohibited
🚱||ikke drikkevand, drik, forbudt, vand|non-potable water, dry, non-drinking, non-potable, prohibited, water
🚷||ingen fodgængere, fodgænger, forbudt|no pedestrians, forbidden, no, not, pedestrian, pedestrians, prohibited
📵||mobiltelefoner forbudt, ingen mobiltelefoner|no mobile phones, cell, forbidden, mobile, no, not, phone, phones, prohibited, telephone
🔞||forbudt for under 18, aldersgrænse, forbudt for børn, ingen under 18, mindst 18|no one under eighteen, 18, age, eighteen, forbidden, no, not, one, prohibited, restriction, underage
☢️||radioaktiv, advarsel, radioaktivitet, risiko, skilt|radioactive, sign
☣️||biologisk fare, advarsel, biologisk, fare, risiko, skilt|biohazard, sign
⬆️||opadvendt pil, nord, pil, pil op, retning, verdenshjørne|up arrow, arrow, cardinal, direction, north, up
↗️||opadvendt pil mod højre, nordøst, pil, retning|up-right arrow, arrow, direction, intercardinal, northeast, up-right
➡️||pil mod højre, pil, retning, verdenshjørne, øst|right arrow, arrow, cardinal, direction, east, right
↘️||nedadvendt pil mod højre, pil, retning, sydøst|down-right arrow, arrow, direction, down-right, intercardinal, southeast
⬇️||nedadvendt pil, ned, pil, retning, syd, verdenshjørne|down arrow, arrow, cardinal, direction, down, south
↙️||nedadvendt pil mod venstre, pil, retning, sydvest|down-left arrow, arrow, direction, down-left, intercardinal, southwest
⬅️||pil mod venstre, pil, retning, verdenshjørne, vest|left arrow, arrow, cardinal, direction, left, west
↖️||opadvendt pil mod venstre, nordvest, pil, retning|up-left arrow, arrow, direction, intercardinal, northwest, up-left
↕️||op- og nedadvendt pil, pil|up-down arrow, arrow, up-down
↔️||pil mod venstre og højre, dobbeltpil, pil|left-right arrow, arrow, left-right
↩️||pil mod højre med sving til venstre, pil|right arrow curving left, arrow, curving, left, right
↪️||pil mod venstre med sving til højre, pil|left arrow curving right, arrow, curving, left, right
⤴️||pil mod højre med sving opad, pil|right arrow curving up, arrow, curving, right, up
⤵️||pil mod højre med sving nedad, ned, pil|right arrow curving down, arrow, curving, down, right
🔃||lodrette cirkulære pile med uret, cirkulære pile, genindlæs, lodrette pile, med uret, vertikale pile|clockwise vertical arrows, arrow, arrows, clockwise, refresh, reload, vertical
🔄||vandrette cirkulære pile mod uret, cirkulære pile, mod uret, vandrette pile|counterclockwise arrows button, again, anticlockwise, arrow, arrows, button, counterclockwise, deja, refresh, rewindershins, vu
🔙||BACK-pil, pil, tilbage, tilbage-pil, venstrepil|back arrow, back, arrow
🔚||END-pil, slut, venstrepil|end arrow, end, arrow
🔛||ON!-dobbeltpil, ON!, ON!-pil, dobbeltpil|on! arrow, on!, arrow, mark
🔜||SOON-pil, snart, snart med højrepil, snart-tegn|soon arrow, soon, arrow, brb, omw
🔝||TOP-pil, pil peger op, toppil|top arrow, top, arrow, homie, up
🛐||bedested, bøn, religion|place of worship, place, pray, religion, worship
⚛️||atomsymbol, ateist, atom|atom symbol, atheist, atom, symbol
🕉️||om, hindu, religion|om, hindu, religion
✡️||davidsstjerne, david, jøde, jødisk, religion, stjerne|star of david, david, jew, jewish, judaism, religion, star
☸️||dharma-hjul, buddhist, dharma, hjul, religion|wheel of dharma, buddhist, dharma, religion, wheel
☯️||yin og yang, religion, tao, taoist, yang, yin|yin yang, difficult, lives, religion, tao, taoist, total, yang, yin, yinyang
✝️||latinsk kors, kors, kristen, religion|latin cross, christian, christ, cross, latin, religion
☦️||ortodokst kors, kors, kristen, religion|orthodox cross, christian, cross, orthodox, religion
☪️||stjerne og halvmåne, islam, muslim, religion|star and crescent, muslim, crescent, islam, ramadan, religion, star
☮️||fredssymbol, fred|peace symbol, healing, peace, peaceful, symbol
🕎||syvarmet lysestage, hanukkah, jødisk, lysestage, menorah, niarmet lysestage, religion|menorah, candelabrum, candlestick, hanukkah, jewish, judaism, religion
🔯||sekstakket stjerne med prik, davidsstjerne, horoskop, jødisk, stjerne|dotted six-pointed star, dotted, fortune, jewish, judaism, six-pointed, star
🪯||khanda, Deg Tegh Fateh, khalsa, religion, sikh, sikhisme, tro|khanda, deg, fateh, khalsa, khanda, sikh, sikhism, tegh, religion
♈||vædderen, stjernetegn|aries, horoscope, ram, zodiac
♉||tyren, stjernetegn|taurus, bull, horoscope, ox, zodiac
♊||tvillingen, stjernetegn|gemini, horoscope, twins, zodiac
♋||krebsen, stjernetegn|cancer, crab, horoscope, zodiac
♌||løven, stjernetegn|leo, horoscope, lion, zodiac
♍||jomfruen, stjernetegn|virgo, horoscope, zodiac
♎||vægten, stjernetegn|libra, balance, horoscope, justice, scales, zodiac
♏||skorpionen, stjernetegn|scorpio, scorpius, horoscope, scorpion, zodiac
♐||skytten, stjernetegn|sagittarius, archer, horoscope, zodiac
♑||stenbukken, stjernetegn|capricorn, goat, horoscope, zodiac
♒||vandmanden, stjernetegn|aquarius, bearer, horoscope, water, zodiac
♓||fisken, stjernetegn|pisces, fish, horoscope, zodiac
⛎||slangebæreren, stjernebillede|ophiuchus, bearer, serpent, snake, zodiac
🔀||bland sange-knap, bland sange, krydsende pile, mod højre, pile for bland|shuffle tracks button, arrow, button, crossed, shuffle, tracks
🔁||gentageknap, gentag, med uret, pil|repeat button, arrow, button, clockwise, repeat
🔂||knap til én gentagelse, med uret, pil, én gang|repeat single button, arrow, button, clockwise, once, repeat, single
▶️||afspilningsknap, afspil, afspilning, højre, pil, play, trekant|play button, arrow, button, play, right, triangle
⏩||spol frem-knap, dobbelt højrepil, højre|fast-forward button, arrow, button, double, fast, fast-forward, forward
⏭️||knap til næste nummer, næste nummer, næste scene, pil, trekant|next track button, arrow, button, next, scene, track, triangle
⏯️||knap til afspilning og pause, afspil, højre, pause, pil, play, trekant|play or pause button, arrow, button, pause, play, right, triangle
◀️||knap til baglæns afspilning, baglæns, pil, trekant, venstre|reverse button, arrow, button, left, reverse, triangle
⏪||spol tilbage-knap, dobbelt venstrepil, pil, venstre|fast reverse button, arrow, button, double, fast, reverse, rewind
⏮️||knap til forrige nummer, forrige nummer, forrige scene, pil, trekant|last track button, arrow, button, last, previous, scene, track, triangle
🔼||op-knap, knap, opad, pil|upwards button, arrow, button, red, up, upwards
⏫||hurtigt op-knap, dobbeltpil op, op|fast up button, arrow, button, double, fast, up
🔽||ned-knap, knap, ned, nedad, pil|downwards button, arrow, button, down, downwards, red
⏬||hurtigt ned-knap, dobbeltpil ned, ned|fast down button, arrow, button, double, down, fast
⏸️||pauseknap, bjælke, dobbelt, lodret, pause|pause button, bar, button, double, pause, vertical
⏹️||stopknap, kvadrat, stop|stop button, button, square, stop
⏺️||optageknap, cirkel, optage|record button, button, circle, record
⏏️||udskubningsknap, eject, skub ud|eject button, button, eject
🎦||film, biograf, filme, filmkamera, teater, videokamera|cinema, camera, film, movie
🔅||lav lysstyrke, dæmpet lysstyrke|dim button, brightness, button, dim, low
🔆||høj lysstyrke, lysstyrke, sol|bright button, bright, brightness, button, light
📶||mobilsignal, dækning, signalstyrke|antenna bars, antenna, bar, bars, cell, communication, mobile, phone, signal, telephone
🛜||trådløs, bredbånd, computer, forbindelse, hotspot, internet, netværk, router, smartphone, wi-fi|wireless, broadband, computer, connectivity, hotspot, internet, network, router, smartphone, wi-fi, wifi, wlan
📳||vibration, mobil, orange, symbol|vibration mode, cell, communication, mobile, mode, phone, telephone, vibration
📴||mobil slået fra, mobil, offline, slukket|mobile phone off, cell, mobile, off, phone, telephone
♀️||kvindesymbol, kvinde, kvindetegn, symbol, tegn|female sign, female, sign, woman
♂️||mandesymbol, mand, mandetegn, symbol, tegn|male sign, male, man, sign
⚧️||symbol for transkønnethed, transkønnet|transgender symbol, symbol, transgender
✖️||gange, annuller, multiplikation, multiplikationstegn, tegn, x, ×|multiply, cancel, multiplication, sign, x, ×
➕||plus, +, matematik, plustegn, tegn|plus, +
➖||minus, -, matematik, minustegn, tegn, −|minus, -, heavy, math, sign, −
➗||dividere, division, divisionstegn, matematik, tegn, ÷|divide, division, heavy, math, sign, ÷
🟰||fedt lighedstegn, er lig med, lig med, lighed, lighedstegn, matematik, svar, svare|heavy equals sign, answer, equal, equality, equals, heavy, math, sign
♾️||uendelig, ubegrænset, uendelighed, uendelighedstegn, universel|infinity, forever, unbounded, universal
‼️||dobbelt udråbstegn, !, !!, tegnsætning, udråbstegn|double exclamation mark, !, !!, bangbang, double, exclamation, mark, punctuation
⁉️||udråbstegn og spørgsmålstegn, spørgsmål, spørgsmålstegn, tegn, tegnsætning, udråbstegn|exclamation question mark, !, !?, ?, exclamation, interrobang, mark, punctuation, question
❓||rødt spørgsmålstegn, ?, spørgsmål, spørgsmålstegn, tegn, tegnsætning|red question mark, ?, mark, punctuation, question, red
❔||hvidt spørgsmålstegn, omrids, spørgsmål, spørgsmålstegn, tegn, tegnsætning|white question mark, ?, mark, outlined, punctuation, question, white
❕||hvidt udråbstegn, omrids, tegnsætning, udråb, udråbstegn|white exclamation mark, !, bang, exclamation, mark, outlined, punctuation, white
❗||rødt udråbstegn, !, tegnsætning, udråbstegn|red exclamation mark, !, bang, exclamation, mark, punctuation, red
〰️||bølgestreg, bølget, tegn, tegnsætning|wavy dash, dash, punctuation, wavy
💱||valutaveksling, bank, penge, valuta, veksling|currency exchange, bank, currency, exchange, money
💲||dollartegn, dollar|heavy dollar sign, billion, cash, charge, currency, dollar, heavy, million, money, pay, sign
⚕️||medicinsymbol, lægekunst, lægevidenskab, medicin, slange, stav, æskulap, æskulapstav|medical symbol, aesculapius, medical, medicine, staff, symbol
♻️||genbrug, genbrugssymbol|recycling symbol, recycle, recycling, symbol
⚜️||fransk lilje, fleur-de-lis, heraldik, heraldisk lilje, lilje|fleur-de-lis, knights
🔱||trefork, havgud, poseidon, trefork-symbol|trident emblem, anchor, emblem, poseidon, ship, tool, trident
📛||navneskilt, badge, navn, skilt|name badge, badge, name
🔰||japansk begyndersymbol, grønt og gult|japanese symbol for beginner, japanese, beginner, chevron, green, leaf, symbol, tool, yellow
⭕||stor rød cirkel, bred, cirkel, kraftig, o|hollow red circle, circle, heavy, hollow, large, o, red
✅||hvidt flueben, færdig, markering, udført|check mark button, button, check, checked, checkmark, complete, completed, done, fixed, mark, tick, ✓
☑️||afkrydsningsfelt med flueben, afkrydsning, felt, flueben, godkendt, markering, ✓|check box with check, ballot, box, check, checked, done, off, tick, ✓
✔️||flueben, markering, ✓|check mark, check, checked, checkmark, done, heavy, mark, tick, ✓
❌||kryds, annuller, forkert, gange, markering, multiplikation, x, ×|cross mark, cancel, cross, mark, multiplication, multiply, x, ×
❎||krydsknap, gange, kvadrat, mærke, x|cross mark button, button, cross, mark, multiplication, multiply, square, x, ×
➰||krølle, loop, løkke|curly loop, curl, curly, loop
➿||dobbelt krølle, dobbelt, krølle, loop, løkke|double curly loop, curl, curly, double, loop
〽️||japansk kommatering, del, japansk, kommatering|part alternation mark, alternation, mark, part
✳️||ottetakket spids stjerne, *, asterisk, stjerne|eight-spoked asterisk, *, asterisk, eight-spoked
✴️||ottetakket stjerne, *, stjerne|eight-pointed star, *, eight-pointed, star
❇️||funkle, *, glimte|sparkle, *
©️||copyright, copyright-tegn, ophavsret|copyright, c
®️||registreret varemærke, registreret|registered, r
™️||varemærke, TM|trade mark, tm, mark, trade, trademark
#️⃣||keycap: #, keycap|keycap: #, keycap
*️⃣||keycap: *, keycap|keycap: *, keycap
0️⃣||tast: 0, 0, keycap, nul|keycap: 0, 0, keycap, zero
1️⃣||tast: 1, 1, et, keycap|keycap: 1, 1, keycap, one
2️⃣||tast: 2, 2, keycap, to|keycap: 2, 2, keycap, two
3️⃣||tast: 3, 3, keycap, tre|keycap: 3, 3, keycap, three
4️⃣||tast: 4, 4, fire, keycap|keycap: 4, 4, four, keycap
5️⃣||tast: 5, 5, fem, keycap|keycap: 5, 5, five, keycap
6️⃣||tast: 6, 6, keycap, seks|keycap: 6, 6, keycap, six
7️⃣||tast: 7, 7, keycap, syv|keycap: 7, 7, keycap, seven
8️⃣||tast: 8, 8, keycap, otte|keycap: 8, 8, eight, keycap
9️⃣||tast: 9, 9, keycap, ni|keycap: 9, 9, keycap, nine
🔟||keycap: 10, keycap|keycap: 10, keycap
🔠||store bogstaver, ABCD, symbol for store bogstaver|input latin uppercase, abcd, input, latin, letters, uppercase
🔡||små bogstaver, abcd, symbol for små bogstaver|input latin lowercase, abcd, input, latin, letters, lowercase
🔢||tal, 1234, symbol for tal|input numbers, 1234, input, numbers
🔣||symboler, symbol for symboler|input symbols, %, &, input, symbols, ♪, 〒
🔤||latinske alfabet, abc, symbol for latinske alfabet|input latin letters, abc, alphabet, input, latin, letters
🅰️||blodtype A, A, blod, blodtype, type A|a button (blood type), blood, button, type
🆎||blodtype AB, AB, blod, blodtype, type AB|ab button (blood type), ab, blood, button, type
🅱️||blodtype B, B, blod, blodtype, type B|b button (blood type), b, blood, button, type
🆑||CL-knap, CL, CL-tegn, Ryd, knap, ryd-tegn|cl button, cl, button
🆒||COOL-knap, cool, cool-tegn|cool button, cool, button
🆓||FREE-knap, gratis, gratis-tegn, knap|free button, free, button
ℹ️||information, i, informationskilde, turistinformation|information, i
🆔||ID-knap, ID, id-tegn, knap|id button, id, button, identity
Ⓜ️||m i cirkel, cirkel, m|circled m, m, circle, circled
🆕||NEW-knap, knap, nyhed, nyt-tegn|new button, new, button
🆖||NG-knap, NG, NG-tegn, ikke godt, ikke godt-tegn|ng button, ng, button
🅾️||blodtype O, O, blod, blodtype, type O|o button (blood type), o, blood, button, type
🆗||OK, OK-tegn, Okay|ok button, ok, button, okay
🅿️||parkering, P-skilt, parkeringsplads|p button, p, button, parking
🆘||SOS, SOS-signal, SOS-tegn, hjælp|sos button, sos, button, help
🆙||UP!-knap, OP, OP!-tegn, UP!-tegn|up! button, up, up!, button, mark
🆚||versus, knap, versus-tegn, vs., vs.-tegn|vs button, vs, button, versus
🈁||japansk knap for her, her, ideogram, japansk, knap, kvadratisk|japanese “here” button, japanese, button, here, katakana
🈂️||japansk knap for serviceafgift, ideogram, japansk, knap, kvadratisk, serviceafgift|japanese “service charge” button, japanese, button, charge, katakana, service
🈷️||japansk knap for månedligt beløb, beløb, ideogram, japansk, knap, kvadratisk, månedligt|japanese “monthly amount” button, japanese, amount, button, ideograph, monthly
🈶||japansk knap for ikke gratis, betaling, ideogram, ikke gratis, japansk, knap, kvadratisk|japanese “not free of charge” button, japanese, button, charge, free, ideograph, not
🈯||japansk knap for reserveret, ideogram, japansk, knap, kvadratisk, reserveret|japanese “reserved” button, japanese, button, ideograph, reserved
🉐||japansk knap for tilbud, cirkulært, ideogram, japansk, knap, tilbud|japanese “bargain” button, japanese, bargain, button, ideograph
🈹||japansk knap for rabat, ideogram, japansk, knap, kvadratisk, rabat|japanese “discount” button, japanese, button, discount, ideograph
🈚||japansk knap for gratis, gratis, ideogram, japansk, knap, kvadratisk|japanese “free of charge” button, japanese, button, charge, free, ideograph
🈲||japansk knap for forbud, forbud, ideogram, japansk, knap, kvadratisk|japanese “prohibited” button, japanese, button, ideograph, prohibited
🉑||japansk knap for acceptabelt, acceptabel, cirkulært, ideogram, japansk, knap|japanese “acceptable” button, japanese, acceptable, button, ideograph
🈸||japansk knap for anvendelse, anvendelse, ideogram, japansk, knap, kvadratisk|japanese “application” button, japanese, application, button, ideograph
🈴||japansk knap for bestået, bestået, ideogram, japansk, knap, kvadratisk|japanese “passing grade” button, japanese, button, grade, ideograph, passing
🈳||japansk knap for ledig, ideogram, japansk, knap, kvadratisk, ledig|japanese “vacancy” button, japanese, button, ideograph, vacancy
㊗️||cirkulært ideogram for lykønskning, ideogram, kinesisk, lykønskning, tillykke|japanese “congratulations” button, japanese, button, congratulations, ideograph
㊙️||japansk knap for hemmelighed, cirkulær, hemmelighed, ideogram, japansk, knap|japanese “secret” button, japanese, button, ideograph, secret
🈺||japansk knap for åben, ideogram, japansk, knap, kvadratisk, åben|japanese “open for business” button, japanese, business, button, ideograph, open
🈵||japansk knap for optaget, ideogram, japansk, knap, kvadratisk, optaget|japanese “no vacancy” button, japanese, button, ideograph, no, vacancy
🔴||rød cirkel, cirkel, geometrisk, rød|red circle, circle, geometric, red
🟠||orange cirkel, cirkel, orange|orange circle, circle, orange
🟡||gul cirkel, cirkel, gul|yellow circle, circle, yellow
🟢||grøn cirkel, cirkel, grøn|green circle, circle, green
🔵||blå cirkel, blå, cirkel, geometrisk|blue circle, blue, circle, geometric
🟣||lilla cirkel, cirkel, lilla|purple circle, circle, purple
🟤||brun cirkel, brun, cirkel|brown circle, brown, circle
⚫||sort cirkel, cirkel, geometrisk|black circle, black, circle, geometric
⚪||hvid cirkel, cirkel, geometrisk|white circle, circle, geometric, white
🟥||rødt kvadrat, firkant, kvadrat, rød|red square, card, penalty, red, square
🟧||orange kvadrat, firkant, kvadrat, orange|orange square, orange, square
🟨||gult kvadrat, firkant, gul, gult, kvadrat|yellow square, card, penalty, square, yellow
🟩||grønt kvadrat, firkant, grøn, grønt, kvadrat|green square, green, square
🟦||blåt kvadrat, blå, blåt, firkant, kvadrat|blue square, blue, square
🟪||lilla kvadrat, firkant, kvadrat, lilla|purple square, purple, square
🟫||brunt kvadrat, brun, brunt, firkant, kvadrat|brown square, brown, square
⬛||stort sort kvadrat, geometrisk, kvadrat|black large square, black, geometric, large, square
⬜||stort hvidt kvadrat, geometrisk, kvadrat|white large square, geometric, large, square, white
◼️||mellemstort sort kvadrat, geometrisk, kvadrat|black medium square, black, geometric, medium, square
◻️||mellemstort hvidt kvadrat, geometrisk, kvadrat|white medium square, geometric, medium, square, white
◾||halvlille sort kvadrat, geometrisk, kvadrat|black medium-small square, black, geometric, medium-small, square
◽||halvlille hvidt kvadrat, geometrisk, kvadrat|white medium-small square, geometric, medium-small, square, white
▪️||lille sort kvadrat, geometrisk, kvadrat|black small square, black, geometric, small, square
▫️||lille hvidt kvadrat, geometrisk, kvadrat|white small square, geometric, small, square, white
🔶||stor orange ruder, geometrisk, orange, ruder|large orange diamond, diamond, geometric, large, orange
🔷||stor blå ruder, blå, geometrisk, ruder|large blue diamond, blue, diamond, geometric, large
🔸||lille orange ruder, geometrisk, orange, ruder|small orange diamond, diamond, geometric, orange, small
🔹||lille blå ruder, blå, geometrisk, ruder|small blue diamond, blue, diamond, geometric, small
🔺||op-trekant, op, rød trekant, trekant|red triangle pointed up, geometric, pointed, red, triangle, up
🔻||ned-trekant, ned, rød trekant, trekant|red triangle pointed down, down, geometric, pointed, red, triangle
💠||ruder med prik, geometisk, ruder|diamond with a dot, comic, diamond, dot, geometric
🔘||alternativknap, knap|radio button, button, geometric, radio
🔳||hvid kvadratisk knap, geometrisk, knap, kvadrat, omrids|white square button, button, geometric, outlined, square, white
🔲||sort kvadratisk knap, geometrisk, knap, kvadrat|black square button, black, button, geometric, square` });
G.push({ icon: "🏳️", name: "Flag", raw: `🏁||ternet flag, flag, motorsport, mål, ternet|chequered flag, checkered, chequered, finish, flag, flags, game, race, racing, sport, win
🚩||trekantet flag, flag, golf, post|triangular flag, construction, flag, golf, post, triangular
🎌||to krydsede flag, fejring, japanske flag, kryds|crossed flags, japanese, celebration, cross, crossed, flags
🏴||sort flag, blafrende|black flag, black, flag, waving
🏳️||hvidt flag, blafrende|white flag, flag, waving, white
🏳️‍🌈||regnbueflag, lgbt, lgbtq, pride, regnbue|rainbow flag, bisexual, flag, gay, genderqueer, glbt, glbtq, lesbian, lgbt, lgbtq, lgbtqia, pride, queer, rainbow, trans, transgender
🏳️‍⚧️||transkønnet flag, flag, transkønnet|transgender flag, blue, flag, light, pink, transgender, white
🏴‍☠️||piratflag, pirat, plyndre, skat, sørøver, sørøverflag|pirate flag, jolly, roger, flag, pirate, plunder, treasure
🇦🇨||flag: Ascensionøen, AC, flag|flag: ascension island, ac, flag
🇦🇩||flag: Andorra, AD, flag|flag: andorra, ad, flag
🇦🇪||flag: De Forenede Arabiske Emirater, AE, flag|flag: united arab emirates, ae, flag
🇦🇫||flag: Afghanistan, AF, flag|flag: afghanistan, af, flag
🇦🇬||flag: Antigua og Barbuda, AG, flag|flag: antigua & barbuda, ag, flag
🇦🇮||flag: Anguilla, AI, flag|flag: anguilla, ai, flag
🇦🇱||flag: Albanien, AL, flag|flag: albania, al, flag
🇦🇲||flag: Armenien, AM, flag|flag: armenia, am, flag
🇦🇴||flag: Angola, AO, flag|flag: angola, ao, flag
🇦🇶||flag: Antarktis, AQ, flag|flag: antarctica, aq, flag
🇦🇷||flag: Argentina, AR, flag|flag: argentina, ar, flag
🇦🇸||flag: Amerikansk Samoa, AS, flag|flag: american samoa, as, flag
🇦🇹||flag: Østrig, AT, flag|flag: austria, at, flag
🇦🇺||flag: Australien, AU, flag|flag: australia, au, flag
🇦🇼||flag: Aruba, AW, flag|flag: aruba, aw, flag
🇦🇽||flag: Åland, AX, flag|flag: åland islands, ax, flag
🇦🇿||flag: Aserbajdsjan, AZ, flag|flag: azerbaijan, az, flag
🇧🇦||flag: Bosnien-Hercegovina, BA, flag|flag: bosnia & herzegovina, ba, flag
🇧🇧||flag: Barbados, BB, flag|flag: barbados, bb, flag
🇧🇩||flag: Bangladesh, BD, flag|flag: bangladesh, bd, flag
🇧🇪||flag: Belgien, BE, flag|flag: belgium, be, flag
🇧🇫||flag: Burkina Faso, BF, flag|flag: burkina faso, bf, flag
🇧🇬||flag: Bulgarien, BG, flag|flag: bulgaria, bg, flag
🇧🇭||flag: Bahrain, BH, flag|flag: bahrain, bh, flag
🇧🇮||flag: Burundi, BI, flag|flag: burundi, bi, flag
🇧🇯||flag: Benin, BJ, flag|flag: benin, bj, flag
🇧🇱||flag: Saint Barthélemy, BL, flag|flag: st. barthélemy, bl, flag
🇧🇲||flag: Bermuda, BM, flag|flag: bermuda, bm, flag
🇧🇳||flag: Brunei, BN, flag|flag: brunei, bn, flag
🇧🇴||flag: Bolivia, BO, flag|flag: bolivia, bo, flag
🇧🇶||flag: De tidligere Nederlandske Antiller, BQ, flag|flag: caribbean netherlands, bq, flag
🇧🇷||flag: Brasilien, BR, flag|flag: brazil, br, flag
🇧🇸||flag: Bahamas, BS, flag|flag: bahamas, bs, flag
🇧🇹||flag: Bhutan, BT, flag|flag: bhutan, bt, flag
🇧🇻||flag: Bouvetøen, BV, flag|flag: bouvet island, bv, flag
🇧🇼||flag: Botswana, BW, flag|flag: botswana, bw, flag
🇧🇾||flag: Belarus, BY, flag|flag: belarus, by, flag
🇧🇿||flag: Belize, BZ, flag|flag: belize, bz, flag
🇨🇦||flag: Canada, CA, flag|flag: canada, ca, flag
🇨🇨||flag: Cocosøerne, CC, flag|flag: cocos (keeling) islands, cc, flag
🇨🇩||flag: Congo-Kinshasa, CD, flag|flag: congo - kinshasa, cd, flag
🇨🇫||flag: Den Centralafrikanske Republik, CF, flag|flag: central african republic, cf, flag
🇨🇬||flag: Congo-Brazzaville, CG, flag|flag: congo - brazzaville, cg, flag
🇨🇭||flag: Schweiz, CH, flag|flag: switzerland, ch, flag
🇨🇮||flag: Elfenbenskysten, CI, flag|flag: côte d’ivoire, ci, flag
🇨🇰||flag: Cookøerne, CK, flag|flag: cook islands, ck, flag
🇨🇱||flag: Chile, CL, flag|flag: chile, cl, flag
🇨🇲||flag: Cameroun, CM, flag|flag: cameroon, cm, flag
🇨🇳||flag: Kina, CN, flag|flag: china, cn, flag
🇨🇴||flag: Colombia, CO, flag|flag: colombia, co, flag
🇨🇵||flag: Clippertonøen, CP, flag|flag: clipperton island, cp, flag
🇨🇷||flag: Costa Rica, CR, flag|flag: costa rica, cr, flag
🇨🇺||flag: Cuba, CU, flag|flag: cuba, cu, flag
🇨🇻||flag: Kap Verde, CV, flag|flag: cape verde, cv, flag
🇨🇼||flag: Curaçao, CW, flag|flag: curaçao, cw, flag
🇨🇽||flag: Juleøen, CX, flag|flag: christmas island, cx, flag
🇨🇾||flag: Cypern, CY, flag|flag: cyprus, cy, flag
🇨🇿||flag: Tjekkiet, CZ, flag|flag: czechia, cz, flag
🇩🇪||flag: Tyskland, DE, flag|flag: germany, de, flag
🇩🇬||flag: Diego Garcia, DG, flag|flag: diego garcia, dg, flag
🇩🇯||flag: Djibouti, DJ, flag|flag: djibouti, dj, flag
🇩🇰||flag: Danmark, DK, flag|flag: denmark, dk, flag
🇩🇲||flag: Dominica, DM, flag|flag: dominica, dm, flag
🇩🇴||flag: Den Dominikanske Republik, DO, flag|flag: dominican republic, do, flag
🇩🇿||flag: Algeriet, DZ, flag|flag: algeria, dz, flag
🇪🇦||flag: Ceuta og Melilla, EA, flag|flag: ceuta & melilla, ea, flag
🇪🇨||flag: Ecuador, EC, flag|flag: ecuador, ec, flag
🇪🇪||flag: Estland, EE, flag|flag: estonia, ee, flag
🇪🇬||flag: Egypten, EG, flag|flag: egypt, eg, flag
🇪🇭||flag: Vestsahara, EH, flag|flag: western sahara, eh, flag
🇪🇷||flag: Eritrea, ER, flag|flag: eritrea, er, flag
🇪🇸||flag: Spanien, ES, flag|flag: spain, es, flag
🇪🇹||flag: Etiopien, ET, flag|flag: ethiopia, et, flag
🇪🇺||flag: Den Europæiske Union, EU, flag|flag: european union, eu, flag
🇫🇮||flag: Finland, FI, flag|flag: finland, fi, flag
🇫🇯||flag: Fiji, FJ, flag|flag: fiji, fj, flag
🇫🇰||flag: Falklandsøerne, FK, flag|flag: falkland islands, fk, flag
🇫🇲||flag: Mikronesien, FM, flag|flag: micronesia, fm, flag
🇫🇴||flag: Færøerne, FO, flag|flag: faroe islands, fo, flag
🇫🇷||flag: Frankrig, FR, flag|flag: france, fr, flag
🇬🇦||flag: Gabon, GA, flag|flag: gabon, ga, flag
🇬🇧||flag: Storbritannien, GB, flag|flag: united kingdom, gb, flag
🇬🇩||flag: Grenada, GD, flag|flag: grenada, gd, flag
🇬🇪||flag: Georgien, GE, flag|flag: georgia, ge, flag
🇬🇫||flag: Fransk Guyana, GF, flag|flag: french guiana, gf, flag
🇬🇬||flag: Guernsey, GG, flag|flag: guernsey, gg, flag
🇬🇭||flag: Ghana, GH, flag|flag: ghana, gh, flag
🇬🇮||flag: Gibraltar, GI, flag|flag: gibraltar, gi, flag
🇬🇱||flag: Grønland, GL, flag|flag: greenland, gl, flag
🇬🇲||flag: Gambia, GM, flag|flag: gambia, gm, flag
🇬🇳||flag: Guinea, GN, flag|flag: guinea, gn, flag
🇬🇵||flag: Guadeloupe, GP, flag|flag: guadeloupe, gp, flag
🇬🇶||flag: Ækvatorialguinea, GQ, flag|flag: equatorial guinea, gq, flag
🇬🇷||flag: Grækenland, GR, flag|flag: greece, gr, flag
🇬🇸||flag: South Georgia og De Sydlige Sandwichøer, GS, flag|flag: south georgia & south sandwich islands, gs, flag
🇬🇹||flag: Guatemala, GT, flag|flag: guatemala, gt, flag
🇬🇺||flag: Guam, GU, flag|flag: guam, gu, flag
🇬🇼||flag: Guinea-Bissau, GW, flag|flag: guinea-bissau, gw, flag
🇬🇾||flag: Guyana, GY, flag|flag: guyana, gy, flag
🇭🇰||flag: SAR Hongkong, HK, flag|flag: hong kong sar china, hk, flag
🇭🇲||flag: Heard Island og McDonald Islands, HM, flag|flag: heard island & mcdonald islands, hm, flag
🇭🇳||flag: Honduras, HN, flag|flag: honduras, hn, flag
🇭🇷||flag: Kroatien, HR, flag|flag: croatia, hr, flag
🇭🇹||flag: Haiti, HT, flag|flag: haiti, ht, flag
🇭🇺||flag: Ungarn, HU, flag|flag: hungary, hu, flag
🇮🇨||flag: Kanariske øer, IC, flag|flag: canary islands, ic, flag
🇮🇩||flag: Indonesien, ID, flag|flag: indonesia, id, flag
🇮🇪||flag: Irland, IE, flag|flag: ireland, ie, flag
🇮🇱||flag: Israel, IL, flag|flag: israel, il, flag
🇮🇲||flag: Isle of Man, IM, flag|flag: isle of man, im, flag
🇮🇳||flag: Indien, IN, flag|flag: india, in, flag
🇮🇴||flag: Det Britiske Territorium i Det Indiske Ocean, IO, flag|flag: british indian ocean territory, io, flag
🇮🇶||flag: Irak, IQ, flag|flag: iraq, iq, flag
🇮🇷||flag: Iran, IR, flag|flag: iran, ir, flag
🇮🇸||flag: Island, IS, flag|flag: iceland, is, flag
🇮🇹||flag: Italien, IT, flag|flag: italy, it, flag
🇯🇪||flag: Jersey, JE, flag|flag: jersey, je, flag
🇯🇲||flag: Jamaica, JM, flag|flag: jamaica, jm, flag
🇯🇴||flag: Jordan, JO, flag|flag: jordan, jo, flag
🇯🇵||flag: Japan, JP, flag|flag: japan, jp, flag
🇰🇪||flag: Kenya, KE, flag|flag: kenya, ke, flag
🇰🇬||flag: Kirgisistan, KG, flag|flag: kyrgyzstan, kg, flag
🇰🇭||flag: Cambodja, KH, flag|flag: cambodia, kh, flag
🇰🇮||flag: Kiribati, KI, flag|flag: kiribati, ki, flag
🇰🇲||flag: Comorerne, KM, flag|flag: comoros, km, flag
🇰🇳||flag: Saint Kitts og Nevis, KN, flag|flag: st. kitts & nevis, kn, flag
🇰🇵||flag: Nordkorea, KP, flag|flag: north korea, kp, flag
🇰🇷||flag: Sydkorea, KR, flag|flag: south korea, kr, flag
🇰🇼||flag: Kuwait, KW, flag|flag: kuwait, kw, flag
🇰🇾||flag: Caymanøerne, KY, flag|flag: cayman islands, ky, flag
🇰🇿||flag: Kasakhstan, KZ, flag|flag: kazakhstan, kz, flag
🇱🇦||flag: Laos, LA, flag|flag: laos, la, flag
🇱🇧||flag: Libanon, LB, flag|flag: lebanon, lb, flag
🇱🇨||flag: Saint Lucia, LC, flag|flag: st. lucia, lc, flag
🇱🇮||flag: Liechtenstein, LI, flag|flag: liechtenstein, li, flag
🇱🇰||flag: Sri Lanka, LK, flag|flag: sri lanka, lk, flag
🇱🇷||flag: Liberia, LR, flag|flag: liberia, lr, flag
🇱🇸||flag: Lesotho, LS, flag|flag: lesotho, ls, flag
🇱🇹||flag: Litauen, LT, flag|flag: lithuania, lt, flag
🇱🇺||flag: Luxembourg, LU, flag|flag: luxembourg, lu, flag
🇱🇻||flag: Letland, LV, flag|flag: latvia, lv, flag
🇱🇾||flag: Libyen, LY, flag|flag: libya, ly, flag
🇲🇦||flag: Marokko, MA, flag|flag: morocco, ma, flag
🇲🇨||flag: Monaco, MC, flag|flag: monaco, mc, flag
🇲🇩||flag: Moldova, MD, flag|flag: moldova, md, flag
🇲🇪||flag: Montenegro, ME, flag|flag: montenegro, me, flag
🇲🇫||flag: Saint Martin, MF, flag|flag: st. martin, mf, flag
🇲🇬||flag: Madagaskar, MG, flag|flag: madagascar, mg, flag
🇲🇭||flag: Marshalløerne, MH, flag|flag: marshall islands, mh, flag
🇲🇰||flag: Nordmakedonien, MK, flag|flag: north macedonia, mk, flag
🇲🇱||flag: Mali, ML, flag|flag: mali, ml, flag
🇲🇲||flag: Myanmar (Burma), MM, flag|flag: myanmar (burma), mm, flag
🇲🇳||flag: Mongoliet, MN, flag|flag: mongolia, mn, flag
🇲🇴||flag: SAR Macao, MO, flag|flag: macao sar china, mo, flag
🇲🇵||flag: Nordmarianerne, MP, flag|flag: northern mariana islands, mp, flag
🇲🇶||flag: Martinique, MQ, flag|flag: martinique, mq, flag
🇲🇷||flag: Mauretanien, MR, flag|flag: mauritania, mr, flag
🇲🇸||flag: Montserrat, MS, flag|flag: montserrat, ms, flag
🇲🇹||flag: Malta, MT, flag|flag: malta, mt, flag
🇲🇺||flag: Mauritius, MU, flag|flag: mauritius, mu, flag
🇲🇻||flag: Maldiverne, MV, flag|flag: maldives, mv, flag
🇲🇼||flag: Malawi, MW, flag|flag: malawi, mw, flag
🇲🇽||flag: Mexico, MX, flag|flag: mexico, mx, flag
🇲🇾||flag: Malaysia, MY, flag|flag: malaysia, my, flag
🇲🇿||flag: Mozambique, MZ, flag|flag: mozambique, mz, flag
🇳🇦||flag: Namibia, NA, flag|flag: namibia, na, flag
🇳🇨||flag: Ny Kaledonien, NC, flag|flag: new caledonia, nc, flag
🇳🇪||flag: Niger, NE, flag|flag: niger, ne, flag
🇳🇫||flag: Norfolk Island, NF, flag|flag: norfolk island, nf, flag
🇳🇬||flag: Nigeria, NG, flag|flag: nigeria, ng, flag
🇳🇮||flag: Nicaragua, NI, flag|flag: nicaragua, ni, flag
🇳🇱||flag: Nederlandene, NL, flag|flag: netherlands, nl, flag
🇳🇴||flag: Norge, NO, flag|flag: norway, no, flag
🇳🇵||flag: Nepal, NP, flag|flag: nepal, np, flag
🇳🇷||flag: Nauru, NR, flag|flag: nauru, nr, flag
🇳🇺||flag: Niue, NU, flag|flag: niue, nu, flag
🇳🇿||flag: New Zealand, NZ, flag|flag: new zealand, nz, flag
🇴🇲||flag: Oman, OM, flag|flag: oman, om, flag
🇵🇦||flag: Panama, PA, flag|flag: panama, pa, flag
🇵🇪||flag: Peru, PE, flag|flag: peru, pe, flag
🇵🇫||flag: Fransk Polynesien, PF, flag|flag: french polynesia, pf, flag
🇵🇬||flag: Papua Ny Guinea, PG, flag|flag: papua new guinea, pg, flag
🇵🇭||flag: Filippinerne, PH, flag|flag: philippines, ph, flag
🇵🇰||flag: Pakistan, PK, flag|flag: pakistan, pk, flag
🇵🇱||flag: Polen, PL, flag|flag: poland, pl, flag
🇵🇲||flag: Saint Pierre og Miquelon, PM, flag|flag: st. pierre & miquelon, pm, flag
🇵🇳||flag: Pitcairn, PN, flag|flag: pitcairn islands, pn, flag
🇵🇷||flag: Puerto Rico, PR, flag|flag: puerto rico, pr, flag
🇵🇸||flag: De palæstinensiske områder, PS, flag|flag: palestinian territories, ps, flag
🇵🇹||flag: Portugal, PT, flag|flag: portugal, pt, flag
🇵🇼||flag: Palau, PW, flag|flag: palau, pw, flag
🇵🇾||flag: Paraguay, PY, flag|flag: paraguay, py, flag
🇶🇦||flag: Qatar, QA, flag|flag: qatar, qa, flag
🇷🇪||flag: Réunion, RE, flag|flag: réunion, re, flag
🇷🇴||flag: Rumænien, RO, flag|flag: romania, ro, flag
🇷🇸||flag: Serbien, RS, flag|flag: serbia, rs, flag
🇷🇺||flag: Rusland, RU, flag|flag: russia, ru, flag
🇷🇼||flag: Rwanda, RW, flag|flag: rwanda, rw, flag
🇸🇦||flag: Saudi-Arabien, SA, flag|flag: saudi arabia, sa, flag
🇸🇧||flag: Salomonøerne, SB, flag|flag: solomon islands, sb, flag
🇸🇨||flag: Seychellerne, SC, flag|flag: seychelles, sc, flag
🇸🇩||flag: Sudan, SD, flag|flag: sudan, sd, flag
🇸🇪||flag: Sverige, SE, flag|flag: sweden, se, flag
🇸🇬||flag: Singapore, SG, flag|flag: singapore, sg, flag
🇸🇭||flag: St. Helena, SH, flag|flag: st. helena, ascension & tristan da cunha, sh, flag
🇸🇮||flag: Slovenien, SI, flag|flag: slovenia, si, flag
🇸🇯||flag: Svalbard og Jan Mayen, SJ, flag|flag: svalbard & jan mayen, sj, flag
🇸🇰||flag: Slovakiet, SK, flag|flag: slovakia, sk, flag
🇸🇱||flag: Sierra Leone, SL, flag|flag: sierra leone, sl, flag
🇸🇲||flag: San Marino, SM, flag|flag: san marino, sm, flag
🇸🇳||flag: Senegal, SN, flag|flag: senegal, sn, flag
🇸🇴||flag: Somalia, SO, flag|flag: somalia, so, flag
🇸🇷||flag: Surinam, SR, flag|flag: suriname, sr, flag
🇸🇸||flag: Sydsudan, SS, flag|flag: south sudan, ss, flag
🇸🇹||flag: São Tomé og Príncipe, ST, flag|flag: são tomé & príncipe, st, flag
🇸🇻||flag: El Salvador, SV, flag|flag: el salvador, sv, flag
🇸🇽||flag: Sint Maarten, SX, flag|flag: sint maarten, sx, flag
🇸🇾||flag: Syrien, SY, flag|flag: syria, sy, flag
🇸🇿||flag: Eswatini, SZ, flag|flag: eswatini, sz, flag
🇹🇦||flag: Tristan da Cunha, TA, flag|flag: tristan da cunha, ta, flag
🇹🇨||flag: Turks- og Caicosøerne, TC, flag|flag: turks & caicos islands, tc, flag
🇹🇩||flag: Tchad, TD, flag|flag: chad, td, flag
🇹🇫||flag: De Franske Besiddelser i Det Sydlige Indiske Ocean og Antarktis, TF, flag|flag: french southern and antarctic lands, tf, flag
🇹🇬||flag: Togo, TG, flag|flag: togo, tg, flag
🇹🇭||flag: Thailand, TH, flag|flag: thailand, th, flag
🇹🇯||flag: Tadsjikistan, TJ, flag|flag: tajikistan, tj, flag
🇹🇰||flag: Tokelau, TK, flag|flag: tokelau, tk, flag
🇹🇱||flag: Timor-Leste, TL, flag|flag: timor-leste, tl, flag
🇹🇲||flag: Turkmenistan, TM, flag|flag: turkmenistan, tm, flag
🇹🇳||flag: Tunesien, TN, flag|flag: tunisia, tn, flag
🇹🇴||flag: Tonga, TO, flag|flag: tonga, to, flag
🇹🇷||flag: Tyrkiet, TR, flag|flag: türkiye, tr, flag
🇹🇹||flag: Trinidad og Tobago, TT, flag|flag: trinidad & tobago, tt, flag
🇹🇻||flag: Tuvalu, TV, flag|flag: tuvalu, tv, flag
🇹🇼||flag: Taiwan, TW, flag|flag: taiwan, tw, flag
🇹🇿||flag: Tanzania, TZ, flag|flag: tanzania, tz, flag
🇺🇦||flag: Ukraine, UA, flag|flag: ukraine, ua, flag
🇺🇬||flag: Uganda, UG, flag|flag: uganda, ug, flag
🇺🇲||flag: Amerikanske oversøiske øer, UM, flag|flag: u.s. outlying islands, um, flag
🇺🇳||flag: De Forenede Nationer, UN, flag|flag: united nations, un, flag
🇺🇸||flag: USA, US, flag|flag: united states, us, flag
🇺🇾||flag: Uruguay, UY, flag|flag: uruguay, uy, flag
🇺🇿||flag: Usbekistan, UZ, flag|flag: uzbekistan, uz, flag
🇻🇦||flag: Vatikanstaten, VA, flag|flag: vatican city, va, flag
🇻🇨||flag: Saint Vincent og Grenadinerne, VC, flag|flag: st. vincent & grenadines, vc, flag
🇻🇪||flag: Venezuela, VE, flag|flag: venezuela, ve, flag
🇻🇬||flag: De Britiske Jomfruøer, VG, flag|flag: british virgin islands, vg, flag
🇻🇮||flag: De Amerikanske Jomfruøer, VI, flag|flag: u.s. virgin islands, vi, flag
🇻🇳||flag: Vietnam, VN, flag|flag: vietnam, vn, flag
🇻🇺||flag: Vanuatu, VU, flag|flag: vanuatu, vu, flag
🇼🇫||flag: Wallis og Futuna, WF, flag|flag: wallis & futuna, wf, flag
🇼🇸||flag: Samoa, WS, flag|flag: samoa, ws, flag
🇽🇰||flag: Kosovo, XK, flag|flag: kosovo, xk, flag
🇾🇪||flag: Yemen, YE, flag|flag: yemen, ye, flag
🇾🇹||flag: Mayotte, YT, flag|flag: mayotte, yt, flag
🇿🇦||flag: Sydafrika, ZA, flag|flag: south africa, za, flag
🇿🇲||flag: Zambia, ZM, flag|flag: zambia, zm, flag
🇿🇼||flag: Zimbabwe, ZW, flag|flag: zimbabwe, zw, flag
🏴󠁧󠁢󠁥󠁮󠁧󠁿||flag: England, flag, gbeng|flag: england, flag, gbeng
🏴󠁧󠁢󠁳󠁣󠁴󠁿||flag: Skotland, flag, gbsct|flag: scotland, flag, gbsct
🏴󠁧󠁢󠁷󠁬󠁳󠁿||flag: Wales, flag, gbwls|flag: wales, flag, gbwls` });
export const EMOJI = G.map(g => ({ icon: g.icon, name: g.name, list: g.raw.split("\n").map(l => { const [e, tone, text, en = ""] = l.split("|"); return { e, tone, text, find: " " + (text + " " + en).toLowerCase().replace(/[,:()]/g, " ") }; }) }));
