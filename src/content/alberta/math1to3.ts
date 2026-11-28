import { chapter, course, gradeLevel, LEARNALBERTA_MATH, same } from "@/content/librarySheetBuilder";

/**
 * LIBRARY-3 — Alberta Mathematics, Grades 1–3 (new K–6 program, 2022).
 * Chapter goals paraphrase the program's organizing ideas in FutureTutor's
 * own words. Sheets are drafts until a tutor reviews them.
 */

const k6Status: [string, string] = [
  "Nouveau programme de mathématiques de la maternelle à la 6e année, en vigueur depuis septembre 2022.",
  "New Kindergarten to Grade 6 mathematics program, in force since September 2022.",
];

export const albertaMath1 = course({
  slug: "math-1",
  subject: "math",
  grade: 1,
  title: ["Mathématiques 1re année", "Grade 1 Mathematics"],
  level: gradeLevel(1),
  officialName: ["Mathematics (K–6), Grade 1", "Mathematics (K–6), Grade 1"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("numbers-to-100", ["Les nombres jusqu'à 100", "Numbers to 100"], ["Compter, lire, écrire et comparer les nombres jusqu'à 100.", "Count, read, write and compare numbers to 100."], {
          summary: ["En 1re année, l'enfant apprend à compter jusqu'à 100, à reconnaître les nombres écrits et à dire lequel est le plus grand. Il découvre que 10 unités forment une dizaine.", "In Grade 1, children learn to count to 100, recognize written numbers and tell which one is greater. They discover that 10 ones make a ten."],
          mustKnow: [
            ["Compter par 1, par 2, par 5 et par 10, en avançant et en reculant.", "Count by 1s, 2s, 5s and 10s, forwards and backwards."],
            ["Dans 47, le 4 vaut 4 dizaines (40) et le 7 vaut 7 unités.", "In 47, the 4 means 4 tens (40) and the 7 means 7 ones."],
            ["Les symboles < (plus petit que), > (plus grand que) et = servent à comparer.", "The symbols < (less than), > (greater than) and = are used to compare."],
          ],
          explanation: [
            ["On regroupe les objets par paquets de 10 pour compter plus vite : 3 paquets de 10 et 4 objets, c'est 34.", "Group objects in bundles of 10 to count faster: 3 bundles of 10 and 4 more is 34."],
            ["Pour comparer deux nombres, on regarde d'abord les dizaines, puis les unités.", "To compare two numbers, look at the tens first, then the ones."],
          ],
          examples: [
            { problem: ["Quel nombre est formé de 6 dizaines et 2 unités?", "What number has 6 tens and 2 ones?"], steps: [["6 dizaines = 60, plus 2 unités.", "6 tens = 60, plus 2 ones."]], answer: same("62") },
            { problem: same("38 ? 41"), steps: [["38 a 3 dizaines, 41 en a 4. Donc 38 est plus petit.", "38 has 3 tens, 41 has 4. So 38 is less."]], answer: same("38 < 41") },
          ],
          mistakes: [
            ["Écrire 61 pour « seize » : l'ordre des chiffres compte.", "Writing 61 for “sixteen”: the order of the digits matters."],
            ["Sauter ou répéter un nombre en comptant au-delà de 29, 39, 49…", "Skipping or repeating a number when counting past 29, 39, 49…"],
          ],
          practice: [
            [["Compte par 10 de 10 à 100.", "Count by 10s from 10 to 100."], same("10, 20, 30, 40, 50, 60, 70, 80, 90, 100")],
            [["Combien de dizaines dans 85?", "How many tens are in 85?"], ["8 dizaines", "8 tens"]],
            [same("54 ? 45"), same("54 > 45")],
            [["Quel nombre vient juste après 69?", "What number comes right after 69?"], same("70")],
            [["Compte par 5 de 5 à 30.", "Count by 5s from 5 to 30."], same("5, 10, 15, 20, 25, 30")],
          ],
          tips: [
            ["Comptez ensemble des objets du quotidien : pâtes, boutons, marches d'escalier.", "Count everyday objects together: pasta, buttons, stairs."],
            ["Faites des paquets de 10 avec des élastiques et des cure-dents.", "Make bundles of 10 with elastic bands and toothpicks."],
          ],
        }),
        chapter("add-subtract-20", ["Additionner et soustraire jusqu'à 20", "Adding and subtracting to 20"], ["Additionner et soustraire des nombres jusqu'à 20 avec des stratégies variées.", "Add and subtract numbers to 20 using a range of strategies."], {
          summary: ["L'enfant apprend à additionner (réunir) et à soustraire (enlever ou comparer) avec des nombres jusqu'à 20, en utilisant ses doigts, des objets, puis des stratégies de calcul mental.", "Children learn to add (put together) and subtract (take away or compare) with numbers to 20, using fingers, objects and then mental math strategies."],
          mustKnow: [
            ["Connaître les doubles : 5 + 5 = 10, 6 + 6 = 12, etc.", "Know the doubles: 5 + 5 = 10, 6 + 6 = 12, and so on."],
            ["Faire 10 : 8 + 5, c'est 8 + 2 + 3 = 10 + 3 = 13.", "Make 10: 8 + 5 is 8 + 2 + 3 = 10 + 3 = 13."],
            ["L'addition et la soustraction sont liées : si 7 + 5 = 12, alors 12 − 5 = 7.", "Addition and subtraction are linked: if 7 + 5 = 12, then 12 − 5 = 7."],
          ],
          explanation: [
            ["Pour additionner, on peut partir du plus grand nombre et compter en avançant.", "To add, start from the larger number and count on."],
            ["Pour soustraire, on peut compter en reculant ou chercher ce qu'il manque pour aller du petit au grand nombre.", "To subtract, count back or find what is missing to go from the smaller to the larger number."],
          ],
          examples: [
            { problem: same("9 + 6"), steps: [["9 + 1 = 10, il reste 5 à ajouter.", "9 + 1 = 10, with 5 left to add."], ["10 + 5 = 15.", "10 + 5 = 15."]], answer: same("15") },
            { problem: ["Léo a 14 billes. Il en donne 6. Combien lui en reste-t-il?", "Leo has 14 marbles. He gives away 6. How many are left?"], steps: [["14 − 4 = 10, puis 10 − 2 = 8.", "14 − 4 = 10, then 10 − 2 = 8."]], answer: ["8 billes", "8 marbles"] },
          ],
          mistakes: [
            ["Compter le nombre de départ en comptant en avançant (8 + 3 : « 8, 9, 10 » au lieu de « 9, 10, 11 »).", "Counting the starting number when counting on (8 + 3: “8, 9, 10” instead of “9, 10, 11”)."],
            ["Soustraire le grand nombre du petit dans un problème écrit.", "Taking the larger number from the smaller one in a word problem."],
          ],
          practice: [
            [same("7 + 7"), same("14")],
            [same("8 + 6"), same("14")],
            [same("15 − 7"), same("8")],
            [same("12 − 3"), same("9")],
            [["Il y a 9 oiseaux. 4 autres arrivent. Combien d'oiseaux?", "There are 9 birds. 4 more arrive. How many birds?"], same("13")],
          ],
          tips: [
            ["Jouez aux cartes (bataille d'additions) avec des cartes de 1 à 10.", "Play card games (addition war) with cards from 1 to 10."],
            ["Demandez « Comment as-tu trouvé? » : la stratégie compte autant que la réponse.", "Ask “How did you figure it out?”: the strategy matters as much as the answer."],
          ],
        }),
      ],
    },
    {
      title: ["Régularités et algèbre", "Patterns and algebra"],
      chapters: [
        chapter("patterns", ["Les régularités", "Patterns"], ["Reconnaître, prolonger et créer des régularités qui se répètent.", "Recognize, extend and create repeating patterns."], {
          summary: ["Une régularité est une suite qui se répète selon une règle, par exemple rouge, bleu, rouge, bleu. L'enfant apprend à trouver le « motif » qui se répète et à continuer la suite.", "A pattern is a sequence that repeats by a rule, for example red, blue, red, blue. Children learn to find the repeating “core” and continue the pattern."],
          mustKnow: [
            ["Le motif est la partie qui se répète (par exemple ABB dans ABBABBABB).", "The core is the part that repeats (for example ABB in ABBABBABB)."],
            ["Une régularité peut utiliser des couleurs, des formes, des sons ou des gestes.", "A pattern can use colours, shapes, sounds or actions."],
            ["Pour prolonger une suite, on répète le motif dans le même ordre.", "To extend a pattern, repeat the core in the same order."],
          ],
          explanation: [
            ["On lit la suite à voix haute pour entendre ce qui revient : « carré, rond, rond, carré, rond, rond… ».", "Read the pattern aloud to hear what repeats: “square, circle, circle, square, circle, circle…”."],
            ["On entoure chaque répétition du motif pour vérifier qu'il est toujours le même.", "Circle each repetition of the core to check it is always the same."],
          ],
          examples: [
            { problem: ["Continue : ★ ● ● ★ ● ● ★ …", "Continue: ★ ● ● ★ ● ● ★ …"], steps: [["Le motif est ★ ● ●.", "The core is ★ ● ●."]], answer: same("● ● ★") },
            { problem: ["Quel est le motif de : tape, tape, saute, tape, tape, saute?", "What is the core of: clap, clap, jump, clap, clap, jump?"], steps: [["La partie qui revient est « tape, tape, saute ».", "The part that repeats is “clap, clap, jump”."]], answer: ["tape, tape, saute (AAB)", "clap, clap, jump (AAB)"] },
          ],
          mistakes: [
            ["Recommencer la suite au début au lieu de continuer là où elle s'arrête.", "Starting the pattern over instead of continuing where it stops."],
            ["Confondre une suite au hasard avec une régularité.", "Mistaking a random sequence for a pattern."],
          ],
          practice: [
            [["Continue : A B A B A …", "Continue: A B A B A …"], same("B A B")],
            [["Trouve le motif : 1 2 2 1 2 2 1 2 2", "Find the core: 1 2 2 1 2 2 1 2 2"], same("1 2 2")],
            [["Continue : rouge, jaune, jaune, rouge, …", "Continue: red, yellow, yellow, red, …"], ["jaune, jaune, rouge", "yellow, yellow, red"]],
            [["Quelle forme manque : ▲ ■ ▲ ■ _ ■", "Which shape is missing: ▲ ■ ▲ ■ _ ■"], same("▲")],
            [["Invente une régularité ABC avec des fruits.", "Make an ABC pattern with fruit."], ["Par exemple : pomme, banane, raisin, pomme, banane, raisin.", "For example: apple, banana, grape, apple, banana, grape."]],
          ],
          tips: [
            ["Cherchez des régularités dans la maison : carrelage, tissus, clôtures.", "Look for patterns around the house: tiles, fabrics, fences."],
            ["Créez des colliers de perles ou de pâtes avec une règle.", "Make bead or pasta necklaces that follow a rule."],
          ],
        }),
      ],
    },
    {
      title: ["Géométrie et mesure", "Geometry and measurement"],
      chapters: [
        chapter("shapes", ["Les formes géométriques", "Geometric shapes"], ["Trier et décrire des figures planes et des solides selon leurs attributs.", "Sort and describe 2-D shapes and 3-D objects by their attributes."], {
          summary: ["L'enfant apprend à nommer les figures (carré, rectangle, triangle, cercle) et les solides (cube, sphère, cylindre, cône), et à les décrire par leurs côtés, leurs sommets et leurs faces.", "Children learn to name shapes (square, rectangle, triangle, circle) and objects (cube, sphere, cylinder, cone), and describe them by sides, corners and faces."],
          mustKnow: [
            ["Un triangle a 3 côtés et 3 sommets; un carré et un rectangle en ont 4.", "A triangle has 3 sides and 3 corners; a square and a rectangle have 4."],
            ["Un cercle n'a ni côté droit ni sommet.", "A circle has no straight sides and no corners."],
            ["Un solide comme le cube a des faces plates; la sphère roule dans tous les sens.", "An object like a cube has flat faces; a sphere rolls in every direction."],
          ],
          explanation: [
            ["La taille, la couleur ou la position ne changent pas le nom d'une figure : un triangle à l'envers reste un triangle.", "Size, colour or position do not change a shape's name: an upside-down triangle is still a triangle."],
            ["Pour trier, on choisit une règle (nombre de côtés, roule ou ne roule pas) et on l'applique à toutes les formes.", "To sort, choose a rule (number of sides, rolls or does not roll) and apply it to every shape."],
          ],
          examples: [
            { problem: ["Combien de côtés a cette figure : un panneau « cédez » ?", "How many sides does a yield sign have?"], steps: [["Le panneau a la forme d'un triangle.", "The sign is a triangle."]], answer: ["3 côtés", "3 sides"] },
            { problem: ["Une boîte de conserve ressemble à quel solide?", "A soup can looks like which 3-D object?"], steps: [["Deux faces rondes et une surface courbe.", "Two round faces and a curved surface."]], answer: ["Un cylindre", "A cylinder"] },
          ],
          mistakes: [
            ["Croire qu'un carré tourné (en losange) n'est plus un carré.", "Believing a turned square (diamond) is no longer a square."],
            ["Confondre figure plane (dessinée) et solide (objet qu'on peut tenir).", "Mixing up flat shapes (drawn) and 3-D objects (that can be held)."],
          ],
          practice: [
            [["Combien de sommets a un rectangle?", "How many corners does a rectangle have?"], same("4")],
            [["Quel solide ressemble à un ballon?", "Which object looks like a ball?"], ["La sphère", "A sphere"]],
            [["Quelle figure n'a pas de côté droit?", "Which shape has no straight sides?"], ["Le cercle", "The circle"]],
            [["Un dé ressemble à quel solide?", "A die looks like which object?"], ["Un cube", "A cube"]],
            [["Nomme une figure à 3 côtés.", "Name a shape with 3 sides."], ["Le triangle", "A triangle"]],
          ],
          tips: [
            ["Faites une chasse aux formes dans la cuisine.", "Go on a shape hunt in the kitchen."],
            ["Construisez des figures avec des bâtonnets et de la pâte à modeler.", "Build shapes with sticks and play dough."],
          ],
        }),
        chapter("length-time", ["Mesurer la longueur et le temps", "Measuring length and time"], ["Comparer des longueurs et décrire le temps (jours, mois, saisons).", "Compare lengths and describe time (days, months, seasons)."], {
          summary: ["L'enfant compare des longueurs (plus long, plus court) et mesure avec des unités non conventionnelles comme des trombones. Il apprend aussi les jours de la semaine, les mois et les saisons.", "Children compare lengths (longer, shorter) and measure with non-standard units such as paper clips. They also learn the days of the week, the months and the seasons."],
          mustKnow: [
            ["Pour comparer deux longueurs, on aligne les objets au même point de départ.", "To compare two lengths, line the objects up at the same starting point."],
            ["On mesure avec des unités identiques placées bout à bout, sans espace ni chevauchement.", "Measure with identical units placed end to end, with no gaps or overlaps."],
            ["Une semaine a 7 jours; une année a 12 mois et 4 saisons.", "A week has 7 days; a year has 12 months and 4 seasons."],
          ],
          explanation: [
            ["Si on mesure avec des unités plus petites, on en compte davantage.", "If you measure with smaller units, you count more of them."],
            ["Le calendrier aide à situer aujourd'hui, hier et demain.", "A calendar helps place today, yesterday and tomorrow."],
          ],
          examples: [
            { problem: ["Un crayon mesure 6 trombones. Une règle mesure 10 trombones. Lequel est le plus long?", "A pencil is 6 paper clips long. A ruler is 10. Which is longer?"], steps: [["10 est plus grand que 6.", "10 is more than 6."]], answer: ["La règle", "The ruler"] },
            { problem: ["Si aujourd'hui est mardi, quel jour sera demain?", "If today is Tuesday, what day is tomorrow?"], steps: [["Après mardi vient mercredi.", "Wednesday comes after Tuesday."]], answer: ["Mercredi", "Wednesday"] },
          ],
          mistakes: [
            ["Laisser des espaces entre les unités en mesurant.", "Leaving gaps between units when measuring."],
            ["Comparer des objets sans les aligner au départ.", "Comparing objects without lining them up at the start."],
          ],
          practice: [
            [["Combien de jours dans une semaine?", "How many days are in a week?"], same("7")],
            [["Quelle saison vient après l'hiver?", "Which season comes after winter?"], ["Le printemps", "Spring"]],
            [["Une table mesure 12 mains, un lit 20 mains. Lequel est le plus court?", "A table is 12 hands long, a bed 20 hands. Which is shorter?"], ["La table", "The table"]],
            [["Si hier était vendredi, quel jour sommes-nous?", "If yesterday was Friday, what day is it today?"], ["Samedi", "Saturday"]],
            [["Combien de mois dans une année?", "How many months are in a year?"], same("12")],
          ],
          tips: [
            ["Mesurez des meubles avec vos pas ou des cuillères.", "Measure furniture with footsteps or spoons."],
            ["Affichez un calendrier et cochez chaque jour ensemble.", "Put up a calendar and cross off each day together."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath2 = course({
  slug: "math-2",
  subject: "math",
  grade: 2,
  title: ["Mathématiques 2e année", "Grade 2 Mathematics"],
  level: gradeLevel(2),
  officialName: ["Mathematics (K–6), Grade 2", "Mathematics (K–6), Grade 2"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("numbers-to-1000", ["Les nombres jusqu'à 1 000", "Numbers to 1,000"], ["Lire, écrire, décomposer et comparer les nombres jusqu'à 1 000.", "Read, write, decompose and compare numbers to 1,000."], {
          summary: ["En 2e année, l'enfant découvre les centaines. Il apprend que 10 dizaines font une centaine et décompose les nombres : 352 = 300 + 50 + 2.", "In Grade 2, children discover hundreds. They learn that 10 tens make a hundred and break numbers apart: 352 = 300 + 50 + 2."],
          mustKnow: [
            ["Valeur de position : centaines, dizaines, unités.", "Place value: hundreds, tens, ones."],
            ["Un nombre peut se décomposer de plusieurs façons : 352 = 3 centaines 5 dizaines 2 unités = 35 dizaines 2 unités.", "A number can be broken apart in several ways: 352 = 3 hundreds 5 tens 2 ones = 35 tens 2 ones."],
            ["On compare en commençant par le chiffre des centaines.", "Compare starting with the hundreds digit."],
          ],
          explanation: [
            ["Avec du matériel de base dix, une plaque vaut 100, une barre vaut 10 et un cube vaut 1.", "With base-ten blocks, a flat is 100, a rod is 10 and a cube is 1."],
            ["Le zéro garde une place vide : dans 406, il n'y a aucune dizaine.", "Zero holds an empty place: 406 has no tens."],
          ],
          examples: [
            { problem: ["Écris 700 + 30 + 5 en chiffres.", "Write 700 + 30 + 5 as a number."], steps: [["7 centaines, 3 dizaines, 5 unités.", "7 hundreds, 3 tens, 5 ones."]], answer: same("735") },
            { problem: ["Range du plus petit au plus grand : 528, 285, 582", "Order from least to greatest: 528, 285, 582"], steps: [["Centaines : 2 < 5, puis pour 528 et 582 on compare les dizaines : 2 < 8.", "Hundreds: 2 < 5, then for 528 and 582 compare the tens: 2 < 8."]], answer: same("285, 528, 582") },
          ],
          mistakes: [
            ["Écrire 4006 pour « quatre cent six ».", "Writing 40006 for “four hundred six”."],
            ["Comparer seulement le dernier chiffre.", "Comparing only the last digit."],
          ],
          practice: [
            [["Combien de dizaines dans 240?", "How many tens are in 240?"], same("24")],
            [["Décompose 617.", "Break apart 617."], same("600 + 10 + 7")],
            [same("399 ? 401"), same("399 < 401")],
            [["Quel nombre vient 10 après 495?", "What number is 10 more than 495?"], same("505")],
            [["Compte par 100 de 200 à 900.", "Count by 100s from 200 to 900."], same("200, 300, 400, 500, 600, 700, 800, 900")],
          ],
          tips: [
            ["Utilisez de la monnaie : 1 $, 10 $ et 100 $ en billets de jeu.", "Use play money: $1, $10 and $100 bills."],
            ["Lisez ensemble les numéros de maison ou de page.", "Read house or page numbers together."],
          ],
        }),
        chapter("add-subtract-100", ["Additionner et soustraire jusqu'à 100", "Adding and subtracting to 100"], ["Additionner et soustraire des nombres à 2 chiffres avec des stratégies personnelles.", "Add and subtract 2-digit numbers with personal strategies."], {
          summary: ["L'enfant additionne et soustrait des nombres jusqu'à 100 en utilisant la valeur de position : il traite les dizaines puis les unités, et apprend à faire des « échanges » (regroupements).", "Children add and subtract numbers to 100 using place value: they work with tens then ones, and learn to regroup."],
          mustKnow: [
            ["On additionne les dizaines ensemble et les unités ensemble.", "Add tens with tens and ones with ones."],
            ["10 unités peuvent s'échanger contre 1 dizaine (et l'inverse).", "10 ones can be traded for 1 ten (and back)."],
            ["On vérifie une soustraction avec une addition.", "Check a subtraction with an addition."],
          ],
          explanation: [
            ["36 + 27 : 30 + 20 = 50, 6 + 7 = 13, puis 50 + 13 = 63.", "36 + 27: 30 + 20 = 50, 6 + 7 = 13, then 50 + 13 = 63."],
            ["52 − 18 : on peut faire 52 − 20 = 32, puis rajouter 2 : 34.", "52 − 18: do 52 − 20 = 32, then add back 2: 34."],
          ],
          examples: [
            { problem: same("45 + 38"), steps: [["40 + 30 = 70; 5 + 8 = 13.", "40 + 30 = 70; 5 + 8 = 13."], same("70 + 13 = 83")], answer: same("83") },
            { problem: same("71 − 46"), steps: [["De 46 à 50 : 4; de 50 à 71 : 21.", "From 46 to 50: 4; from 50 to 71: 21."], same("4 + 21 = 25")], answer: same("25") },
          ],
          mistakes: [
            ["Soustraire le petit chiffre du grand dans chaque colonne (71 − 46 = 35).", "Subtracting the smaller digit from the larger in each column (71 − 46 = 35)."],
            ["Oublier la dizaine échangée.", "Forgetting the regrouped ten."],
          ],
          practice: [
            [same("24 + 35"), same("59")],
            [same("47 + 26"), same("73")],
            [same("80 − 34"), same("46")],
            [same("63 − 29"), same("34")],
            [["Mia a 52 autocollants et en reçoit 19. Combien en a-t-elle?", "Mia has 52 stickers and gets 19 more. How many does she have?"], same("71")],
          ],
          tips: [
            ["Faites calculer le total de deux articles à l'épicerie (prix arrondis).", "Have your child total two grocery items (rounded prices)."],
            ["Une grille de 100 aide à voir les sauts de 10.", "A hundred chart helps see jumps of 10."],
          ],
        }),
        chapter("fractions-intro", ["Introduction aux fractions", "Introduction to fractions"], ["Partager un tout en parts égales et nommer les demis, tiers et quarts.", "Share a whole into equal parts and name halves, thirds and quarters."], {
          summary: ["Une fraction décrit une partie d'un tout partagé en parts égales. En 2e année, l'enfant reconnaît les demis, les tiers et les quarts.", "A fraction describes part of a whole shared into equal parts. In Grade 2, children recognize halves, thirds and quarters."],
          mustKnow: [
            ["Les parts doivent être égales pour parler de fractions.", "The parts must be equal to talk about fractions."],
            ["Plus il y a de parts, plus chaque part est petite : un quart est plus petit qu'une demie.", "The more parts, the smaller each part: a quarter is smaller than a half."],
            ["Deux demies ou quatre quarts font un tout.", "Two halves or four quarters make a whole."],
          ],
          explanation: [
            ["On plie une feuille en deux pour voir deux moitiés identiques.", "Fold a sheet in two to see two identical halves."],
            ["Une pizza coupée en 4 parts égales donne des quarts.", "A pizza cut into 4 equal slices gives quarters."],
          ],
          examples: [
            { problem: ["Une tablette est coupée en 3 parts égales. Comment s'appelle une part?", "A bar is cut into 3 equal parts. What is one part called?"], steps: [["3 parts égales : des tiers.", "3 equal parts: thirds."]], answer: ["Un tiers", "One third"] },
            { problem: ["Qui a le plus : une demie ou un quart de la même pizza?", "Who has more: one half or one quarter of the same pizza?"], steps: [["La demie est partagée en moins de parts.", "The half comes from fewer parts."]], answer: ["Une demie", "One half"] },
          ],
          mistakes: [
            ["Appeler « demie » une part qui n'est pas égale à l'autre.", "Calling a part a “half” when the parts are not equal."],
            ["Penser que 1/4 est plus grand que 1/2 parce que 4 > 2.", "Thinking 1/4 is greater than 1/2 because 4 > 2."],
          ],
          practice: [
            [["Combien de quarts dans un tout?", "How many quarters make a whole?"], same("4")],
            [["Une pomme coupée en 2 parts égales : chaque part est…", "An apple cut into 2 equal parts: each part is…"], ["une demie", "one half"]],
            [["Lequel est plus petit : un tiers ou une demie?", "Which is smaller: a third or a half?"], ["Un tiers", "A third"]],
            [["Combien de tiers dans un tout?", "How many thirds make a whole?"], same("3")],
            [["Un gâteau coupé en 4 parts inégales : peut-on parler de quarts?", "A cake cut into 4 unequal parts: are they quarters?"], ["Non, les parts doivent être égales.", "No, the parts must be equal."]],
          ],
          tips: [
            ["Partagez les collations en parts égales et nommez-les.", "Share snacks into equal parts and name them."],
            ["Pliez du papier pour créer demis, quarts et huitièmes.", "Fold paper to make halves, quarters and eighths."],
          ],
        }),
      ],
    },
    {
      title: ["Algèbre, mesure et données", "Algebra, measurement and data"],
      chapters: [
        chapter("equal-groups", ["Groupes égaux", "Equal groups"], ["Regrouper en groupes égaux et compter par bonds pour préparer la multiplication.", "Make equal groups and skip count to prepare for multiplication."], {
          summary: ["Avant la multiplication, l'enfant forme des groupes égaux et compte par bonds : 4 groupes de 5, c'est 5, 10, 15, 20.", "Before multiplication, children make equal groups and skip count: 4 groups of 5 is 5, 10, 15, 20."],
          mustKnow: [
            ["Des groupes égaux ont tous le même nombre d'objets.", "Equal groups all have the same number of objects."],
            ["Compter par bonds de 2, 5 ou 10 permet de trouver le total rapidement.", "Skip counting by 2s, 5s or 10s finds the total quickly."],
            ["On peut aussi partager un total en groupes égaux.", "A total can also be shared into equal groups."],
          ],
          explanation: [
            ["3 paniers de 4 pommes : 4 + 4 + 4 = 12.", "3 baskets of 4 apples: 4 + 4 + 4 = 12."],
            ["Une disposition en rangées (tableau) aide à voir les groupes.", "An array (rows) helps to see the groups."],
          ],
          examples: [
            { problem: ["5 sacs de 2 bonbons. Combien de bonbons?", "5 bags of 2 candies. How many candies?"], steps: [same("2, 4, 6, 8, 10")], answer: same("10") },
            { problem: ["On partage 12 crayons entre 3 amis également. Combien chacun?", "12 pencils shared equally among 3 friends. How many each?"], steps: [["On distribue un crayon à chacun jusqu'à épuisement.", "Hand out one pencil each until none are left."]], answer: same("4") },
          ],
          mistakes: [
            ["Compter des groupes de tailles différentes comme s'ils étaient égaux.", "Counting groups of different sizes as if they were equal."],
            ["Confondre le nombre de groupes et la taille d'un groupe.", "Mixing up the number of groups and the size of a group."],
          ],
          practice: [
            [["4 groupes de 10 : combien en tout?", "4 groups of 10: how many in all?"], same("40")],
            [["Compte par 5 jusqu'à 35.", "Count by 5s to 35."], same("5, 10, 15, 20, 25, 30, 35")],
            [["6 paires de chaussettes : combien de chaussettes?", "6 pairs of socks: how many socks?"], same("12")],
            [["Partage 10 biscuits entre 2 enfants.", "Share 10 cookies between 2 children."], ["5 chacun", "5 each"]],
            [["3 rangées de 3 chaises : combien de chaises?", "3 rows of 3 chairs: how many chairs?"], same("9")],
          ],
          tips: [
            ["Comptez les roues des vélos ou les pattes des animaux par bonds.", "Skip count bike wheels or animal legs."],
            ["Rangez les ustensiles en groupes égaux.", "Sort cutlery into equal groups."],
          ],
        }),
        chapter("graphs-money", ["Diagrammes et argent", "Graphs and money"], ["Lire des pictogrammes et diagrammes à bandes simples; compter de l'argent.", "Read simple pictographs and bar graphs; count money."], {
          summary: ["L'enfant recueille des données (couleurs préférées, animaux), les organise dans un diagramme et répond à des questions. Il compte aussi des pièces de monnaie canadiennes.", "Children collect data (favourite colours, pets), organize it in a graph and answer questions. They also count Canadian coins."],
          mustKnow: [
            ["Un diagramme a un titre, des catégories et des quantités.", "A graph has a title, categories and amounts."],
            ["La plus grande bande montre la catégorie la plus populaire.", "The tallest bar shows the most popular category."],
            ["5 ¢ (cinq sous), 10 ¢ (dix sous), 25 ¢ (vingt-cinq sous), 1 $ (huard), 2 $ (toonie).", "5¢ (nickel), 10¢ (dime), 25¢ (quarter), $1 (loonie), $2 (toonie)."],
          ],
          explanation: [
            ["Pour comparer deux catégories, on soustrait leurs quantités.", "To compare two categories, subtract their amounts."],
            ["Pour compter l'argent, on commence par les pièces de plus grande valeur.", "To count money, start with the coins worth the most."],
          ],
          examples: [
            { problem: ["Chats : 8 élèves, chiens : 12 élèves. Combien de plus préfèrent les chiens?", "Cats: 8 students, dogs: 12 students. How many more prefer dogs?"], steps: [same("12 − 8 = 4")], answer: same("4") },
            { problem: ["2 pièces de 25 ¢ et 3 pièces de 10 ¢ : combien?", "2 quarters and 3 dimes: how much?"], steps: [["25 + 25 = 50, puis 60, 70, 80.", "25 + 25 = 50, then 60, 70, 80."]], answer: same("80 ¢") },
          ],
          mistakes: [
            ["Lire la longueur d'une bande sans regarder l'échelle.", "Reading a bar's length without checking the scale."],
            ["Compter les pièces au lieu de leur valeur.", "Counting coins instead of their value."],
          ],
          practice: [
            [["Quelle pièce vaut 25 ¢?", "Which coin is worth 25¢?"], ["La pièce de 25 sous", "The quarter"]],
            [["3 pièces de 10 ¢ : combien?", "3 dimes: how much?"], same("30 ¢")],
            [["Pommes 6, bananes 9 : combien d'élèves en tout?", "Apples 6, bananas 9: how many students in all?"], same("15")],
            [["Un huard et un toonie : combien?", "A loonie and a toonie: how much?"], ["3 $", "$3"]],
            [["4 pièces de 5 ¢ : combien?", "4 nickels: how much?"], same("20 ¢")],
          ],
          tips: [
            ["Faites un sondage familial (dessert préféré) et dessinez le diagramme.", "Run a family survey (favourite dessert) and draw the graph."],
            ["Laissez votre enfant payer un petit achat avec des pièces.", "Let your child pay for a small purchase with coins."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath3 = course({
  slug: "math-3",
  subject: "math",
  grade: 3,
  title: ["Mathématiques 3e année", "Grade 3 Mathematics"],
  level: gradeLevel(3),
  officialName: ["Mathematics (K–6), Grade 3", "Mathematics (K–6), Grade 3"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("numbers-to-10000", ["Les nombres jusqu'à 10 000", "Numbers to 10,000"], ["Lire, écrire, arrondir et comparer les nombres jusqu'à 10 000.", "Read, write, round and compare numbers to 10,000."], {
          summary: ["En 3e année, l'enfant travaille avec les milliers et apprend à arrondir un nombre à la dizaine ou à la centaine près pour estimer.", "In Grade 3, children work with thousands and learn to round numbers to the nearest ten or hundred to estimate."],
          mustKnow: [
            ["10 centaines font 1 millier : 1 000.", "10 hundreds make 1 thousand: 1,000."],
            ["Arrondir à la dizaine : si le chiffre des unités est 5 ou plus, on monte.", "Rounding to the nearest ten: if the ones digit is 5 or more, round up."],
            ["En français on écrit 4 520 (espace); en anglais 4,520 (virgule).", "In French we write 4 520 (space); in English 4,520 (comma)."],
          ],
          explanation: [
            ["Pour arrondir 362 à la centaine, on regarde les dizaines : 6 ≥ 5, donc 400.", "To round 362 to the nearest hundred, look at the tens: 6 ≥ 5, so 400."],
            ["Arrondir sert à estimer rapidement un résultat.", "Rounding is used to estimate a result quickly."],
          ],
          examples: [
            { problem: ["Arrondis 847 à la dizaine près.", "Round 847 to the nearest ten."], steps: [["Le chiffre des unités est 7 ≥ 5 : on monte.", "The ones digit is 7 ≥ 5: round up."]], answer: same("850") },
            { problem: ["Écris en chiffres : trois mille quarante", "Write as a number: three thousand forty"], steps: [["3 milliers, 0 centaine, 4 dizaines, 0 unité.", "3 thousands, 0 hundreds, 4 tens, 0 ones."]], answer: ["3 040", "3,040"] },
          ],
          mistakes: [
            ["Oublier le zéro des centaines (écrire 340 pour 3 040).", "Forgetting the zero in the hundreds (writing 340 for 3,040)."],
            ["Arrondir en regardant le mauvais chiffre.", "Rounding by looking at the wrong digit."],
          ],
          practice: [
            [["Arrondis 1 234 à la centaine.", "Round 1,234 to the nearest hundred."], ["1 200", "1,200"]],
            [["Arrondis 65 à la dizaine.", "Round 65 to the nearest ten."], same("70")],
            [["Quel nombre a 5 milliers, 2 centaines, 0 dizaine, 9 unités?", "Which number has 5 thousands, 2 hundreds, 0 tens, 9 ones?"], ["5 209", "5,209"]],
            [["Compare 4 099 et 4 910.", "Compare 4,099 and 4,910."], ["4 099 < 4 910", "4,099 < 4,910"]],
            [["Combien de centaines dans 3 000?", "How many hundreds are in 3,000?"], same("30")],
          ],
          tips: [
            ["Lisez les prix et les distances sur les panneaux routiers.", "Read prices and distances on road signs."],
            ["Estimez le total des courses avant de payer.", "Estimate the grocery total before paying."],
          ],
        }),
        chapter("multiplication-facts", ["Multiplication et division", "Multiplication and division"], ["Comprendre la multiplication et la division et maîtriser les faits jusqu'à 5 × 5, puis au-delà.", "Understand multiplication and division and master facts to 5 × 5 and beyond."], {
          summary: ["La multiplication est une addition répétée de groupes égaux; la division est un partage en groupes égaux. En 3e année, l'enfant mémorise peu à peu les tables de multiplication.", "Multiplication is repeated addition of equal groups; division is sharing into equal groups. In Grade 3, children gradually memorize multiplication facts."],
          mustKnow: [
            ["3 × 4 se lit « 3 groupes de 4 » et vaut 12.", "3 × 4 reads “3 groups of 4” and equals 12."],
            ["L'ordre ne change pas le produit : 3 × 4 = 4 × 3.", "Order does not change the product: 3 × 4 = 4 × 3."],
            ["La division défait la multiplication : 12 ÷ 3 = 4 car 3 × 4 = 12.", "Division undoes multiplication: 12 ÷ 3 = 4 because 3 × 4 = 12."],
          ],
          explanation: [
            ["Un tableau de 3 rangées de 4 montre 3 × 4 et 4 × 3 en même temps.", "An array of 3 rows of 4 shows both 3 × 4 and 4 × 3."],
            ["Pour 6 × 4, on peut doubler 3 × 4 : 12 + 12 = 24.", "For 6 × 4, double 3 × 4: 12 + 12 = 24."],
          ],
          examples: [
            { problem: same("5 × 6"), steps: [["Compter par 5 six fois : 5, 10, 15, 20, 25, 30.", "Count by 5s six times: 5, 10, 15, 20, 25, 30."]], answer: same("30") },
            { problem: ["24 élèves en équipes de 4. Combien d'équipes?", "24 students in teams of 4. How many teams?"], steps: [["Quel nombre fois 4 donne 24? 6 × 4 = 24.", "What number times 4 is 24? 6 × 4 = 24."]], answer: ["6 équipes", "6 teams"] },
          ],
          mistakes: [
            ["Additionner au lieu de multiplier (3 × 4 = 7).", "Adding instead of multiplying (3 × 4 = 7)."],
            ["Croire que la division se fait dans n'importe quel ordre (12 ÷ 3 ≠ 3 ÷ 12).", "Believing division works in any order (12 ÷ 3 ≠ 3 ÷ 12)."],
          ],
          practice: [
            [same("4 × 5"), same("20")],
            [same("3 × 7"), same("21")],
            [same("18 ÷ 3"), same("6")],
            [same("2 × 9"), same("18")],
            [["5 boîtes de 4 œufs : combien d'œufs?", "5 boxes of 4 eggs: how many eggs?"], same("20")],
          ],
          tips: [
            ["Pratiquez 5 minutes par jour avec des cartes éclair plutôt qu'une heure le dimanche.", "Practise 5 minutes a day with flash cards rather than an hour on Sunday."],
            ["Cherchez des tableaux autour de vous : boîtes d'œufs, fenêtres, moules à muffins.", "Look for arrays around you: egg cartons, windows, muffin tins."],
          ],
        }),
        chapter("fractions-3", ["Les fractions", "Fractions"], ["Représenter et comparer des fractions unitaires et des fractions d'un même tout.", "Represent and compare unit fractions and fractions of the same whole."], {
          summary: ["L'enfant écrit des fractions avec un numérateur et un dénominateur, et compare des fractions d'un même tout.", "Children write fractions with a numerator and denominator, and compare fractions of the same whole."],
          mustKnow: [
            ["Le dénominateur (en bas) dit en combien de parts égales on partage; le numérateur (en haut) dit combien de parts on prend.", "The denominator (bottom) tells how many equal parts; the numerator (top) tells how many parts are taken."],
            ["Avec le même dénominateur, la plus grande fraction a le plus grand numérateur : 3/5 > 2/5.", "With the same denominator, the larger fraction has the larger numerator: 3/5 > 2/5."],
            ["Avec le même numérateur, la plus grande fraction a le plus petit dénominateur : 1/3 > 1/8.", "With the same numerator, the larger fraction has the smaller denominator: 1/3 > 1/8."],
          ],
          explanation: [
            ["3/4 d'une pizza : la pizza est coupée en 4 parts égales et on en prend 3.", "3/4 of a pizza: the pizza is cut into 4 equal slices and 3 are taken."],
            ["Une bande de fraction permet de comparer visuellement.", "Fraction strips make comparisons visible."],
          ],
          examples: [
            { problem: ["Quelle fraction est coloriée si 2 parts sur 6 le sont?", "What fraction is shaded if 2 of 6 parts are?"], steps: [["2 parts prises, 6 parts au total.", "2 parts taken, 6 parts in all."]], answer: same("2/6") },
            { problem: same("1/4 ? 1/2"), steps: [["Même numérateur : le plus petit dénominateur donne la plus grande part.", "Same numerator: the smaller denominator gives the bigger part."]], answer: same("1/4 < 1/2") },
          ],
          mistakes: [
            ["Inverser numérateur et dénominateur.", "Swapping numerator and denominator."],
            ["Comparer des fractions de touts de tailles différentes.", "Comparing fractions of wholes of different sizes."],
          ],
          practice: [
            [same("2/5 ? 4/5"), same("2/5 < 4/5")],
            [same("1/6 ? 1/3"), same("1/6 < 1/3")],
            [["Combien de huitièmes dans un tout?", "How many eighths make a whole?"], same("8")],
            [["Écris « trois quarts » en fraction.", "Write “three quarters” as a fraction."], same("3/4")],
            [["Une tarte en 8 parts, on mange 5 parts. Quelle fraction reste-t-il?", "A pie in 8 slices, 5 are eaten. What fraction is left?"], same("3/8")],
          ],
          tips: [
            ["Cuisinez ensemble : 1/2 tasse, 1/4 tasse rendent les fractions concrètes.", "Cook together: 1/2 cup and 1/4 cup make fractions concrete."],
            ["Demandez toujours « en combien de parts égales? ».", "Always ask “into how many equal parts?”."],
          ],
        }),
      ],
    },
    {
      title: ["Géométrie et mesure", "Geometry and measurement"],
      chapters: [
        chapter("perimeter-time", ["Périmètre et heure", "Perimeter and time"], ["Mesurer en centimètres et en mètres, calculer un périmètre et lire l'heure.", "Measure in centimetres and metres, find perimeter and tell time."], {
          summary: ["L'enfant mesure avec une règle en centimètres, calcule le périmètre (le tour) d'une figure et lit l'heure sur une horloge à aiguilles.", "Children measure with a ruler in centimetres, find the perimeter (distance around) of a shape and tell time on an analog clock."],
          mustKnow: [
            ["1 m = 100 cm.", "1 m = 100 cm."],
            ["Le périmètre est la somme des longueurs de tous les côtés.", "Perimeter is the sum of all the side lengths."],
            ["La petite aiguille indique l'heure, la grande les minutes; 1 h = 60 min.", "The short hand shows the hour, the long hand the minutes; 1 h = 60 min."],
          ],
          explanation: [
            ["On place le 0 de la règle au bout de l'objet, pas le bord de la règle.", "Line up the 0 on the ruler with the end of the object, not the edge of the ruler."],
            ["Quand la grande aiguille est sur le 6, il est « et demie » (30 min).", "When the long hand is on the 6, it is “half past” (30 min)."],
          ],
          examples: [
            { problem: ["Rectangle de 5 cm sur 3 cm : quel est son périmètre?", "Rectangle 5 cm by 3 cm: what is its perimeter?"], steps: [same("5 + 3 + 5 + 3 = 16")], answer: same("16 cm") },
            { problem: ["Petite aiguille entre 4 et 5, grande sur le 3. Quelle heure?", "Short hand between 4 and 5, long hand on 3. What time?"], steps: [["Le 3 correspond à 15 minutes.", "The 3 means 15 minutes."]], answer: ["4 h 15", "4:15"] },
          ],
          mistakes: [
            ["Additionner seulement deux côtés du rectangle.", "Adding only two sides of the rectangle."],
            ["Lire le chiffre pointé par la grande aiguille comme des minutes (3 → 3 min).", "Reading the number under the long hand as minutes (3 → 3 min)."],
          ],
          practice: [
            [["Carré de côté 4 cm : périmètre?", "Square with 4 cm sides: perimeter?"], same("16 cm")],
            [["Combien de centimètres dans 2 m?", "How many centimetres in 2 m?"], same("200")],
            [["Triangle de côtés 3, 4 et 5 cm : périmètre?", "Triangle with sides 3, 4 and 5 cm: perimeter?"], same("12 cm")],
            [["Grande aiguille sur le 6, petite entre 7 et 8.", "Long hand on 6, short hand between 7 and 8."], ["7 h 30", "7:30"]],
            [["Combien de minutes dans une demi-heure?", "How many minutes in half an hour?"], same("30")],
          ],
          tips: [
            ["Demandez à votre enfant de mesurer le tour d'un cadre avec une ficelle.", "Ask your child to measure around a picture frame with string."],
            ["Ayez une horloge à aiguilles à la maison et demandez l'heure régulièrement.", "Keep an analog clock at home and ask the time often."],
          ],
        }),
      ],
    },
  ],
});
