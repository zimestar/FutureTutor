import { chapter, same } from "@/content/librarySheetBuilder";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — Mathematics 1–6: the organizing ideas of the K–6 program that
 * the first library pass did not cover yet. Paraphrased in FutureTutor's own
 * words; drafts until a tutor reviews them.
 */

export const mathK6Additions: CourseAdditions = {
  "math-1": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("equal-parts-1", ["Partager en parts égales", "Sharing into equal parts"], ["Partager un tout ou une collection en parts égales et nommer les moitiés.", "Share a whole or a set into equal parts and name halves."], {
          summary: ["Avant les fractions écrites, l'enfant apprend que partager « équitablement », c'est faire des parts de la même taille. Une pizza coupée en 2 parts égales donne deux moitiés.", "Before written fractions, children learn that sharing “fairly” means making parts of the same size. A pizza cut into 2 equal parts gives two halves."],
          mustKnow: [
            ["Des parts égales ont exactement la même taille.", "Equal parts are exactly the same size."],
            ["Deux parts égales d'un tout s'appellent des moitiés.", "Two equal parts of a whole are called halves."],
            ["Partager 10 objets entre 2 amis : chacun en reçoit 5.", "Sharing 10 objects between 2 friends: each gets 5."],
          ],
          explanation: [
            ["On vérifie l'égalité en superposant les parts ou en les comptant.", "Check equality by laying parts on top of each other or by counting them."],
            ["Plus il y a de personnes, plus chaque part est petite.", "The more people share, the smaller each part."],
          ],
          examples: [
            { problem: ["Partage 8 biscuits entre 2 enfants.", "Share 8 cookies between 2 children."], steps: [["On en donne un à chacun, à tour de rôle, jusqu'à la fin.", "Give one to each, taking turns, until none are left."]], answer: ["4 biscuits chacun", "4 cookies each"] },
            { problem: ["Un rectangle est coupé en 2 parts : une grande et une petite. Sont-ce des moitiés?", "A rectangle is cut into 2 parts: one big, one small. Are they halves?"], steps: [["Les parts ne sont pas de la même taille.", "The parts are not the same size."]], answer: ["Non", "No"] },
          ],
          mistakes: [
            ["Appeler « moitié » n'importe quelle part d'un objet coupé en deux.", "Calling any piece of something cut in two a “half”."],
            ["Compter le nombre de parts sans vérifier qu'elles sont égales.", "Counting the parts without checking they are equal."],
          ],
          practice: [
            [["Partage 6 pommes entre 2 enfants.", "Share 6 apples between 2 children."], ["3 chacun", "3 each"]],
            [["Partage 12 crayons entre 2 amis.", "Share 12 pencils between 2 friends."], ["6 chacun", "6 each"]],
            [["Combien de moitiés dans un tout?", "How many halves make a whole?"], same("2")],
            [["Partage 4 billes entre 4 enfants.", "Share 4 marbles among 4 children."], ["1 chacun", "1 each"]],
            [["Deux parts de tailles différentes sont-elles des moitiés?", "Are two parts of different sizes halves?"], ["Non", "No"]],
          ],
          tips: [
            ["Faites partager une collation équitablement entre frères et sœurs.", "Have siblings share a snack fairly."],
            ["Pliez une feuille en deux et vérifiez que les côtés se superposent.", "Fold a sheet in half and check that the sides match."],
          ],
        }),
      ],
    },
    {
      strand: ["Régularités et algèbre", "Patterns and algebra"],
      chapters: [
        chapter("equality-1", ["Le signe égal", "The equal sign"], ["Comprendre que le signe = veut dire « la même quantité des deux côtés ».", "Understand that = means “the same amount on both sides”."], {
          summary: ["Beaucoup d'enfants pensent que = veut dire « la réponse vient ». En 1re année, on apprend qu'il signifie « autant que » : 3 + 2 = 4 + 1 est vrai, car les deux côtés valent 5.", "Many children think = means “the answer comes next”. In Grade 1, students learn it means “the same as”: 3 + 2 = 4 + 1 is true because both sides equal 5."],
          mustKnow: [
            ["Le signe = relie deux quantités égales.", "The = sign joins two equal amounts."],
            ["On peut lire 5 = 2 + 3 dans les deux sens.", "5 = 2 + 3 can be read either way."],
            ["Une balance en équilibre montre une égalité.", "A balanced scale shows equality."],
          ],
          explanation: [
            ["On calcule chaque côté séparément, puis on compare.", "Work out each side separately, then compare."],
            ["Si les deux côtés ne sont pas égaux, on utilise ≠ (n'est pas égal).", "If the sides are not equal, use ≠ (is not equal to)."],
          ],
          examples: [
            { problem: same("4 + 2 = 3 + 3 ?"), steps: [["4 + 2 = 6 et 3 + 3 = 6.", "4 + 2 = 6 and 3 + 3 = 6."]], answer: ["Vrai", "True"] },
            { problem: same("5 + 1 = ? + 2"), steps: [["Le côté gauche vaut 6. Il faut 6 à droite : 4 + 2.", "The left side is 6. The right must be 6: 4 + 2."]], answer: same("4") },
          ],
          mistakes: [
            ["Écrire 5 + 1 = 6 + 2 = 8 en enchaînant les calculs.", "Writing 5 + 1 = 6 + 2 = 8 by chaining calculations."],
            ["Répondre 6 à « 5 + 1 = ? + 2 » (la réponse « juste après » le signe).", "Answering 6 to “5 + 1 = ? + 2” (the number “right after” the sign)."],
          ],
          practice: [
            [same("2 + 2 = 1 + 3 ?"), ["Vrai", "True"]],
            [same("6 = 3 + ?"), same("3")],
            [same("7 + 0 = 5 + ?"), same("2")],
            [same("4 + 4 = 9 ?"), ["Faux", "False"]],
            [same("? + 5 = 10"), same("5")],
          ],
          tips: [
            ["Utilisez une balance de cuisine ou un cintre avec deux sacs pour « équilibrer ».", "Use a kitchen scale or a hanger with two bags to “balance”."],
            ["Lisez le signe = à voix haute comme « autant que ».", "Read = aloud as “the same as”."],
          ],
        }),
      ],
    },
    {
      strand: ["Littératie financière", "Financial literacy"],
      chapters: [
        chapter("money-1", ["Découvrir l'argent", "Discovering money"], ["Reconnaître les pièces canadiennes et comprendre qu'on échange de l'argent contre des biens.", "Recognize Canadian coins and understand that money is exchanged for goods."], {
          summary: ["L'enfant découvre à quoi sert l'argent (acheter, échanger) et apprend à reconnaître les pièces canadiennes : 5 ¢, 10 ¢, 25 ¢, 1 $ (huard) et 2 $.", "Children learn what money is for (buying, trading) and how to recognize Canadian coins: 5¢, 10¢, 25¢, $1 (loonie) and $2 (toonie)."],
          mustKnow: [
            ["5 ¢ : le castor; 10 ¢ : le voilier; 25 ¢ : le caribou.", "5¢: the beaver; 10¢: the schooner; 25¢: the caribou."],
            ["Le huard vaut 1 $; le « toonie » vaut 2 $.", "The loonie is worth $1; the toonie is worth $2."],
            ["La taille d'une pièce ne dit pas sa valeur (10 ¢ est plus petit que 5 ¢).", "A coin's size does not show its value (10¢ is smaller than 5¢)."],
          ],
          explanation: [
            ["On compte des pièces identiques par bonds : 5, 10, 15… pour des 5 ¢.", "Count identical coins by skip counting: 5, 10, 15… for nickels."],
            ["Avant l'argent, les gens faisaient du troc : échanger un objet contre un autre.", "Before money, people bartered: trading one item for another."],
          ],
          examples: [
            { problem: ["Combien valent 3 pièces de 10 ¢?", "How much are 3 dimes worth?"], steps: [["On compte par 10 : 10, 20, 30.", "Count by 10s: 10, 20, 30."]], answer: same("30 ¢") },
            { problem: ["Quelle pièce vaut le plus : 5 ¢ ou 10 ¢?", "Which coin is worth more: 5¢ or 10¢?"], steps: [["10 est plus grand que 5, même si la pièce est plus petite.", "10 is more than 5, even though the coin is smaller."]], answer: same("10 ¢") },
          ],
          mistakes: [["Croire que la plus grosse pièce vaut toujours le plus.", "Believing the biggest coin is always worth the most."], ["Compter les pièces au lieu de leur valeur.", "Counting coins instead of their value."]],
          practice: [
            [["Combien valent 4 pièces de 5 ¢?", "How much are 4 nickels worth?"], same("20 ¢")],
            [["Quelle pièce porte un caribou?", "Which coin shows a caribou?"], same("25 ¢")],
            [["Combien vaut un huard?", "How much is a loonie worth?"], ["1 $", "$1"]],
            [["2 pièces de 10 ¢ et 1 pièce de 5 ¢?", "2 dimes and 1 nickel?"], same("25 ¢")],
            [["Qu'est-ce que le troc?", "What is bartering?"], ["Échanger un objet contre un autre", "Trading one item for another"]],
          ],
          tips: [["Jouez au magasin avec de vraies pièces.", "Play store with real coins."], ["Laissez l'enfant payer un petit achat et compter la monnaie avec vous.", "Let your child pay for a small purchase and count the change with you."]],
        }),
      ],
    },
  ],

  "math-2": [
    {
      strand: ["Algèbre, mesure et données", "Algebra, measurement and data"],
      chapters: [
        chapter("measure-length-2", ["Mesurer en centimètres et en mètres", "Measuring in centimetres and metres"], ["Mesurer des longueurs avec des unités standard et choisir l'unité appropriée.", "Measure lengths with standard units and choose the right unit."], {
          summary: ["En 2e année, on passe des unités non standard (trombones, mains) au centimètre et au mètre. On apprend à placer la règle au zéro et à choisir l'unité selon la taille de l'objet.", "In Grade 2, students move from non-standard units (paper clips, hands) to centimetres and metres. They learn to line the ruler up at zero and choose a unit that fits the object."],
          mustKnow: [["1 mètre = 100 centimètres.", "1 metre = 100 centimetres."], ["Le centimètre (cm) sert aux petits objets; le mètre (m) aux grandes distances.", "Centimetres (cm) are for small objects; metres (m) for long distances."], ["On mesure à partir du 0 de la règle, pas du bord.", "Measure from the 0 on the ruler, not its edge."]],
          explanation: [["Une unité plus petite donne un nombre plus grand : 1 m = 100 cm.", "A smaller unit gives a bigger number: 1 m = 100 cm."], ["On estime d'abord, puis on mesure pour vérifier.", "Estimate first, then measure to check."]],
          examples: [
            { problem: ["Un crayon commence au 0 et finit au 14. Sa longueur?", "A pencil starts at 0 and ends at 14. Its length?"], steps: [["On lit le nombre au bout.", "Read the number at the end."]], answer: same("14 cm") },
            { problem: ["cm ou m pour la longueur d'une classe?", "cm or m for the length of a classroom?"], steps: [["C'est une grande distance.", "It is a long distance."]], answer: same("m") },
          ],
          mistakes: [["Commencer à mesurer au bord de la règle au lieu du 0.", "Starting at the ruler's edge instead of 0."], ["Laisser des espaces entre les unités en mesurant.", "Leaving gaps between units when measuring."]],
          practice: [
            [["Combien de cm dans 1 m?", "How many cm in 1 m?"], same("100")],
            [["Unité pour un trombone?", "Unit for a paper clip?"], same("cm")],
            [["Unité pour un terrain de soccer?", "Unit for a soccer field?"], same("m")],
            [["Un objet va de 0 à 9 cm. Longueur?", "An object goes from 0 to 9 cm. Length?"], same("9 cm")],
            [["Un objet va de 2 à 10 cm. Longueur?", "An object goes from 2 to 10 cm. Length?"], same("8 cm")],
          ],
          tips: [["Mesurez ensemble des objets de la maison avec un ruban à mesurer.", "Measure household objects together with a tape measure."], ["Faites deviner la longueur avant de mesurer.", "Have your child guess the length before measuring."]],
        }),
        chapter("time-calendar-2", ["L'heure et le calendrier", "Time and the calendar"], ["Lire l'heure à la demi-heure et au quart d'heure, et utiliser le calendrier.", "Tell time to the half and quarter hour and use a calendar."], {
          summary: ["L'élève lit une horloge à aiguilles, comprend les heures, demi-heures et quarts d'heure, et se repère dans les jours, semaines et mois.", "Students read an analog clock to the hour, half hour and quarter hour, and find their way through days, weeks and months."],
          mustKnow: [["La petite aiguille indique l'heure; la grande, les minutes.", "The short hand shows the hour; the long hand, the minutes."], ["1 heure = 60 minutes; une demi-heure = 30 minutes.", "1 hour = 60 minutes; half an hour = 30 minutes."], ["1 semaine = 7 jours; 1 année = 12 mois.", "1 week = 7 days; 1 year = 12 months."]],
          explanation: [["Quand la grande aiguille est sur le 6, il est « et demie ».", "When the long hand is on the 6, it is “half past”."], ["Sur le 3 : « et quart »; sur le 9 : « moins le quart ».", "On the 3: “quarter past”; on the 9: “quarter to”."]],
          examples: [
            { problem: ["Petite aiguille entre 4 et 5, grande sur le 6.", "Short hand between 4 and 5, long hand on 6."], steps: [["L'heure est passée de 4, la grande aiguille indique 30 minutes.", "It is past 4, the long hand shows 30 minutes."]], answer: ["4 h 30", "4:30"] },
            { problem: ["Aujourd'hui, c'est mardi. Quel jour dans 3 jours?", "Today is Tuesday. What day in 3 days?"], steps: [["Mercredi, jeudi, vendredi.", "Wednesday, Thursday, Friday."]], answer: ["Vendredi", "Friday"] },
          ],
          mistakes: [["Inverser les aiguilles.", "Mixing up the hands."], ["Lire 4 h 30 comme 5 h 30 parce que la petite aiguille approche du 5.", "Reading 4:30 as 5:30 because the short hand is near 5."]],
          practice: [
            [["Grande aiguille sur 12, petite sur 3?", "Long hand on 12, short hand on 3?"], ["3 h", "3:00"]],
            [["Combien de minutes dans une demi-heure?", "Minutes in half an hour?"], same("30")],
            [["Combien de jours dans 2 semaines?", "Days in 2 weeks?"], same("14")],
            [["Mois qui suit avril?", "Month after April?"], ["Mai", "May"]],
            [["Grande aiguille sur le 3 : quelle partie de l'heure?", "Long hand on the 3: what part of the hour?"], ["Et quart", "Quarter past"]],
          ],
          tips: [["Accrochez une horloge à aiguilles dans la chambre.", "Hang an analog clock in your child's room."], ["Comptez les « dodos » sur le calendrier avant un événement.", "Count the sleeps on the calendar before an event."]],
        }),
        chapter("shapes-2", ["Figures et solides", "2-D shapes and 3-D objects"], ["Décrire et trier des figures planes et des solides selon leurs attributs.", "Describe and sort 2-D shapes and 3-D objects by their attributes."], {
          summary: ["L'élève nomme et décrit les figures (triangle, carré, rectangle, cercle, hexagone) et les solides (cube, sphère, cône, cylindre, prisme) en comptant côtés, sommets, faces et arêtes.", "Students name and describe shapes (triangle, square, rectangle, circle, hexagon) and objects (cube, sphere, cone, cylinder, prism) by counting sides, vertices, faces and edges."],
          mustKnow: [["Sommet : un « coin »; côté : un segment de la figure.", "Vertex: a “corner”; side: a line segment of the shape."], ["Un cube a 6 faces carrées, 12 arêtes et 8 sommets.", "A cube has 6 square faces, 12 edges and 8 vertices."], ["Une sphère roule dans toutes les directions; un cube glisse.", "A sphere rolls in every direction; a cube slides."]],
          explanation: [["La forme ne change pas si on tourne la figure.", "A shape stays the same when it is turned."], ["On trie selon une règle : « a des côtés courbes », « a 4 côtés ».", "Sort using a rule: “has curved sides”, “has 4 sides”."]],
          examples: [
            { problem: ["Combien de côtés et de sommets a un hexagone?", "How many sides and vertices does a hexagon have?"], steps: [["« Hexa » veut dire 6.", "“Hexa” means 6."]], answer: ["6 côtés, 6 sommets", "6 sides, 6 vertices"] },
            { problem: ["Quel solide ressemble à une canette?", "Which object looks like a can?"], steps: [["Deux faces rondes et une surface courbe.", "Two round faces and a curved surface."]], answer: ["Un cylindre", "A cylinder"] },
          ],
          mistakes: [["Penser qu'un carré tourné devient un « losange » différent.", "Thinking a turned square becomes a different shape."], ["Confondre figure plane (carré) et solide (cube).", "Mixing up a flat shape (square) and a solid (cube)."]],
          practice: [
            [["Côtés d'un triangle?", "Sides of a triangle?"], same("3")],
            [["Faces d'un cube?", "Faces of a cube?"], same("6")],
            [["Solide en forme de ballon?", "Object shaped like a ball?"], ["Sphère", "Sphere"]],
            [["Solide en forme de cornet de crème glacée?", "Object shaped like an ice-cream cone?"], ["Cône", "Cone"]],
            [["Une figure a 4 côtés égaux et 4 coins droits. Laquelle?", "A shape has 4 equal sides and 4 square corners. Which?"], ["Carré", "Square"]],
          ],
          tips: [["Faites une chasse aux formes dans la cuisine.", "Go on a shape hunt in the kitchen."], ["Construisez des solides avec des cure-dents et de la pâte à modeler.", "Build objects with toothpicks and modelling clay."]],
        }),
        chapter("patterns-2", ["Régularités croissantes", "Growing patterns"], ["Prolonger et décrire des régularités qui augmentent ou diminuent.", "Extend and describe patterns that increase or decrease."], {
          summary: ["Après les motifs répétés (rouge, bleu, rouge, bleu), l'élève découvre les régularités qui grandissent : 2, 4, 6, 8… Il trouve la règle et prédit les termes suivants.", "After repeating patterns (red, blue, red, blue), students discover growing patterns: 2, 4, 6, 8… They find the rule and predict the next terms."],
          mustKnow: [["Une régularité suit une règle qu'on peut dire avec des mots.", "A pattern follows a rule that can be put into words."], ["Croissante : on ajoute toujours le même nombre.", "Increasing: add the same number each time."], ["Décroissante : on enlève toujours le même nombre.", "Decreasing: take away the same number each time."]],
          explanation: [["On regarde la différence entre deux termes qui se suivent.", "Look at the difference between two terms in a row."], ["On vérifie la règle sur tous les termes, pas seulement les deux premiers.", "Check the rule on every term, not just the first two."]],
          examples: [
            { problem: same("5, 10, 15, 20, ?"), steps: [["On ajoute 5 à chaque fois.", "Add 5 each time."]], answer: same("25") },
            { problem: same("30, 27, 24, 21, ?"), steps: [["On enlève 3 à chaque fois.", "Take away 3 each time."]], answer: same("18") },
          ],
          mistakes: [["Trouver la règle avec seulement deux termes.", "Finding the rule from only two terms."], ["Ajouter au lieu d'enlever dans une régularité décroissante.", "Adding instead of subtracting in a decreasing pattern."]],
          practice: [
            [same("3, 6, 9, 12, ?"), same("15")],
            [same("50, 45, 40, ?"), same("35")],
            [same("1, 3, 5, 7, ?"), same("9")],
            [["Règle de 10, 20, 30, 40?", "Rule for 10, 20, 30, 40?"], ["+10", "+10"]],
            [same("100, 90, 80, ?"), same("70")],
          ],
          tips: [["Cherchez des régularités sur les numéros de maisons dans la rue.", "Look for patterns in house numbers on your street."], ["Créez une régularité avec des blocs et demandez la suite.", "Build a pattern with blocks and ask what comes next."]],
        }),
      ],
    },
  ],

  "math-3": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("add-subtract-1000", ["Additionner et soustraire jusqu'à 1 000", "Adding and subtracting to 1,000"], ["Additionner et soustraire des nombres à 3 chiffres, avec ou sans regroupement.", "Add and subtract 3-digit numbers, with and without regrouping."], {
          summary: ["L'élève additionne et soustrait des nombres jusqu'à 1 000 en utilisant la valeur de position : il regroupe 10 unités en 1 dizaine et « emprunte » une dizaine quand il le faut.", "Students add and subtract numbers to 1,000 using place value: they regroup 10 ones into 1 ten and “borrow” a ten when needed."],
          mustKnow: [["On aligne unités, dizaines et centaines avant de calculer.", "Line up ones, tens and hundreds before calculating."], ["10 unités = 1 dizaine; 10 dizaines = 1 centaine.", "10 ones = 1 ten; 10 tens = 1 hundred."], ["On vérifie une soustraction par une addition.", "Check a subtraction with an addition."]],
          explanation: [["On commence par les unités, à droite.", "Start with the ones, on the right."], ["Estimer d'abord (arrondir à la centaine) aide à repérer une erreur.", "Estimating first (round to the hundred) helps catch mistakes."]],
          examples: [
            { problem: same("348 + 275"), steps: [["8 + 5 = 13 : on écrit 3, on retient 1 dizaine.", "8 + 5 = 13: write 3, carry 1 ten."], ["4 + 7 + 1 = 12 : on écrit 2, on retient 1 centaine.", "4 + 7 + 1 = 12: write 2, carry 1 hundred."], ["3 + 2 + 1 = 6.", "3 + 2 + 1 = 6."]], answer: same("623") },
            { problem: same("502 − 168"), steps: [["On ne peut pas faire 2 − 8 : on regroupe 5 centaines en 4 centaines, 9 dizaines, 12 unités.", "2 − 8 is not possible: regroup 5 hundreds as 4 hundreds, 9 tens, 12 ones."], ["12 − 8 = 4; 9 − 6 = 3; 4 − 1 = 3.", "12 − 8 = 4; 9 − 6 = 3; 4 − 1 = 3."]], answer: same("334") },
          ],
          mistakes: [["Soustraire le plus petit chiffre du plus grand dans chaque colonne (8 − 2 au lieu de 2 − 8).", "Subtracting the smaller digit from the larger in each column (8 − 2 instead of 2 − 8)."], ["Oublier la retenue.", "Forgetting to carry."]],
          practice: [
            [same("256 + 131"), same("387")],
            [same("479 + 246"), same("725")],
            [same("640 − 215"), same("425")],
            [same("700 − 356"), same("344")],
            [["Vérifie 900 − 455 = 445.", "Check 900 − 455 = 445."], ["445 + 455 = 900 : vrai", "445 + 455 = 900: true"]],
          ],
          tips: [["Additionnez les prix d'une liste d'épicerie arrondis au dollar.", "Add rounded grocery prices together."], ["Demandez à votre enfant d'expliquer à voix haute chaque retenue.", "Ask your child to explain each carry out loud."]],
        }),
        chapter("division-3", ["Comprendre la division", "Understanding division"], ["Partager et grouper pour diviser; relier la division à la multiplication.", "Share and group to divide; link division to multiplication."], {
          summary: ["Diviser, c'est partager en parts égales (12 bonbons pour 3 enfants) ou faire des groupes égaux (12 bonbons en sacs de 3). La division est l'inverse de la multiplication.", "Dividing means sharing into equal parts (12 candies for 3 children) or making equal groups (12 candies in bags of 3). Division is the inverse of multiplication."],
          mustKnow: [["12 ÷ 3 = 4 parce que 3 × 4 = 12.", "12 ÷ 3 = 4 because 3 × 4 = 12."], ["Une famille de faits : 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4, 12 ÷ 4 = 3.", "A fact family: 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4, 12 ÷ 4 = 3."], ["On ne peut pas diviser par 0.", "You cannot divide by 0."]],
          explanation: [["Pour diviser, on cherche le fait de multiplication manquant : 3 × ? = 15.", "To divide, look for the missing multiplication fact: 3 × ? = 15."], ["Un dessin de groupes aide à voir la réponse.", "A drawing of groups helps see the answer."]],
          examples: [
            { problem: ["20 autocollants partagés entre 4 amis.", "20 stickers shared among 4 friends."], steps: [["4 × 5 = 20.", "4 × 5 = 20."]], answer: ["5 chacun", "5 each"] },
            { problem: ["18 œufs en boîtes de 6. Combien de boîtes?", "18 eggs in cartons of 6. How many cartons?"], steps: [["6 × 3 = 18.", "6 × 3 = 18."]], answer: ["3 boîtes", "3 cartons"] },
          ],
          mistakes: [["Inverser l'ordre : 3 ÷ 12 au lieu de 12 ÷ 3.", "Reversing the order: 3 ÷ 12 instead of 12 ÷ 3."], ["Faire des groupes de tailles différentes.", "Making groups of different sizes."]],
          practice: [
            [same("15 ÷ 5"), same("3")],
            [same("24 ÷ 4"), same("6")],
            [same("27 ÷ 3"), same("9")],
            [["Complète : 7 × ? = 35, donc 35 ÷ 7 = ?", "Complete: 7 × ? = 35, so 35 ÷ 7 = ?"], same("5")],
            [["30 élèves en équipes de 5. Combien d'équipes?", "30 students in teams of 5. How many teams?"], same("6")],
          ],
          tips: [["Partagez des fruits ou des cartes en parts égales.", "Share fruit or cards into equal parts."], ["Révisez les tables de multiplication : elles donnent les divisions.", "Review times tables: they give the division facts."]],
        }),
      ],
    },
    {
      strand: ["Algèbre et données", "Algebra and data"],
      chapters: [
        chapter("unknowns-3", ["Trouver le nombre manquant", "Finding the unknown"], ["Résoudre des égalités avec un nombre inconnu représenté par un symbole.", "Solve equations with an unknown shown by a symbol."], {
          summary: ["L'élève résout des égalités comme □ + 8 = 15 ou 20 − □ = 12. Le symbole représente un nombre qu'on trouve en utilisant le lien entre addition et soustraction.", "Students solve equations such as □ + 8 = 15 or 20 − □ = 12. The symbol stands for a number found by using the link between addition and subtraction."],
          mustKnow: [["Le symbole (□, ?, ★) cache un seul nombre.", "The symbol (□, ?, ★) hides one number."], ["Si □ + 8 = 15, alors □ = 15 − 8.", "If □ + 8 = 15, then □ = 15 − 8."], ["On remplace le symbole par la réponse pour vérifier.", "Replace the symbol with the answer to check."]],
          explanation: [["On peut aussi compter en avançant : de 8 à 15, il y a 7.", "You can also count on: from 8 to 15 is 7."], ["Une balance aide : il faut le même total des deux côtés.", "A balance helps: both sides need the same total."]],
          examples: [
            { problem: same("□ + 9 = 23"), steps: [["23 − 9 = 14.", "23 − 9 = 14."], ["Vérification : 14 + 9 = 23.", "Check: 14 + 9 = 23."]], answer: same("□ = 14") },
            { problem: same("40 − □ = 25"), steps: [["De 25 à 40, il y a 15.", "From 25 to 40 is 15."]], answer: same("□ = 15") },
          ],
          mistakes: [["Additionner tous les nombres visibles (9 + 23).", "Adding all visible numbers (9 + 23)."], ["Ne pas vérifier la réponse dans l'égalité.", "Not checking the answer in the equation."]],
          practice: [[same("□ + 6 = 13"), same("7")], [same("18 − □ = 10"), same("8")], [same("□ − 5 = 20"), same("25")], [same("12 + □ = 30"), same("18")], [same("50 = □ + 35"), same("15")]],
          tips: [["Cachez des objets sous un bol : « Il y en avait 15, j'en vois 9. Combien sont cachés? »", "Hide objects under a bowl: “There were 15, I see 9. How many are hidden?”"], ["Inventez des devinettes : « Je pense à un nombre… »", "Make up riddles: “I'm thinking of a number…”"]],
        }),
        chapter("bar-graphs-3", ["Diagrammes à bandes", "Bar graphs"], ["Recueillir des données, les organiser et les représenter dans un diagramme à bandes.", "Collect data, organize it and show it in a bar graph."], {
          summary: ["L'élève pose une question, recueille des réponses (sondage), les note dans un tableau de dénombrement, puis construit un diagramme à bandes avec un titre, des axes et une échelle.", "Students ask a question, collect answers (survey), record them in a tally chart, then build a bar graph with a title, axes and a scale."],
          mustKnow: [["Chaque diagramme a un titre et des axes nommés.", "Every graph has a title and labelled axes."], ["L'échelle peut compter par 1, 2, 5 ou 10.", "The scale can count by 1s, 2s, 5s or 10s."], ["La bande la plus haute montre la réponse la plus fréquente.", "The tallest bar shows the most common answer."]],
          explanation: [["Le tableau de dénombrement regroupe les traits par 5.", "A tally chart groups marks in fives."], ["On compare les bandes pour répondre à des questions : combien de plus?", "Compare bars to answer questions: how many more?"]],
          examples: [
            { problem: ["Chats : 8, chiens : 12, poissons : 4. Combien de plus pour les chiens que les chats?", "Cats: 8, dogs: 12, fish: 4. How many more for dogs than cats?"], steps: [["12 − 8 = 4.", "12 − 8 = 4."]], answer: same("4") },
            { problem: ["Échelle par 2 : une bande s'arrête entre 6 et 8. Valeur?", "Scale by 2s: a bar stops between 6 and 8. Value?"], steps: [["À mi-chemin entre 6 et 8.", "Halfway between 6 and 8."]], answer: same("7") },
          ],
          mistakes: [["Oublier le titre ou les étiquettes des axes.", "Forgetting the title or axis labels."], ["Échelle irrégulière (0, 1, 5, 6…).", "An uneven scale (0, 1, 5, 6…)."]],
          practice: [
            [["Combien vaut un groupe de traits barré?", "What is a crossed bundle of tally marks worth?"], same("5")],
            [["Bandes : 10, 15, 5. Total?", "Bars: 10, 15, 5. Total?"], same("30")],
            [["Bandes : 10, 15, 5. Différence entre la plus haute et la plus basse?", "Bars: 10, 15, 5. Difference between highest and lowest?"], same("10")],
            [["Que doit-on écrire en haut du diagramme?", "What goes at the top of the graph?"], ["Un titre", "A title"]],
            [["Une bonne échelle pour des données de 0 à 50?", "A good scale for data from 0 to 50?"], ["Par 5 ou par 10", "By 5s or 10s"]],
          ],
          tips: [["Faites un sondage familial (fruit préféré) et dessinez le diagramme.", "Run a family survey (favourite fruit) and draw the graph."], ["Lisez ensemble les graphiques du journal ou de la météo.", "Read graphs in the news or weather report together."]],
        }),
      ],
    },
  ],

  "math-4": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("place-value-rounding-4", ["Valeur de position et arrondis", "Place value and rounding"], ["Lire, écrire, comparer et arrondir des nombres jusqu'à 100 000.", "Read, write, compare and round numbers to 100,000."], {
          summary: ["L'élève travaille avec de grands nombres : il connaît la valeur de chaque chiffre (unités, dizaines, centaines, unités de mille, dizaines de mille) et arrondit pour estimer.", "Students work with large numbers: they know the value of each digit (ones, tens, hundreds, thousands, ten thousands) and round to estimate."],
          mustKnow: [["Dans 47 352, le 7 vaut 7 000.", "In 47,352, the 7 is worth 7,000."], ["Pour arrondir, on regarde le chiffre à droite de la position voulue : 5 ou plus, on monte.", "To round, look at the digit to the right of the target place: 5 or more, round up."], ["Forme développée : 47 352 = 40 000 + 7 000 + 300 + 50 + 2.", "Expanded form: 47,352 = 40,000 + 7,000 + 300 + 50 + 2."]],
          explanation: [["Pour comparer, on compare les chiffres de gauche à droite.", "To compare, compare digits from left to right."], ["En français, on sépare les milliers par une espace (47 352); en anglais par une virgule (47,352).", "French separates thousands with a space (47 352); English uses a comma (47,352)."]],
          examples: [
            { problem: ["Arrondis 36 482 au millier près.", "Round 36,482 to the nearest thousand."], steps: [["Chiffre des centaines : 4, moins de 5.", "Hundreds digit: 4, less than 5."]], answer: ["36 000", "36,000"] },
            { problem: ["Compare 58 109 et 58 190.", "Compare 58,109 and 58,190."], steps: [["Même chose jusqu'aux centaines; dizaines : 0 < 9.", "Same up to hundreds; tens: 0 < 9."]], answer: ["58 109 < 58 190", "58,109 < 58,190"] },
          ],
          mistakes: [["Arrondir en regardant le mauvais chiffre.", "Rounding by looking at the wrong digit."], ["Oublier le zéro dans un nombre comme 40 506.", "Forgetting the zero in a number like 40,506."]],
          practice: [
            [["Valeur du 6 dans 62 015?", "Value of the 6 in 62,015?"], ["60 000", "60,000"]],
            [["Arrondis 7 649 à la centaine près.", "Round 7,649 to the nearest hundred."], ["7 600", "7,600"]],
            [["Arrondis 25 500 au millier près.", "Round 25,500 to the nearest thousand."], ["26 000", "26,000"]],
            [["Écris en chiffres : trente mille quatre cent cinq.", "Write in digits: thirty thousand four hundred five."], ["30 405", "30,405"]],
            [["Plus grand : 90 999 ou 91 000?", "Greater: 90,999 or 91,000?"], ["91 000", "91,000"]],
          ],
          tips: [["Lisez les grands nombres dans les articles (population d'une ville).", "Read large numbers in articles (a city's population)."], ["Arrondissez le prix des achats pour estimer le total.", "Round purchase prices to estimate the total."]],
        }),
        chapter("division-remainders-4", ["Division avec reste", "Division with remainders"], ["Diviser un nombre à 2 ou 3 chiffres par un nombre à 1 chiffre et interpréter le reste.", "Divide 2- or 3-digit numbers by 1-digit numbers and interpret the remainder."], {
          summary: ["Quand un partage n'est pas exact, il reste quelque chose : 17 ÷ 5 = 3 reste 2. En 4e année, on apprend aussi à décider quoi faire du reste selon la situation.", "When sharing is not exact, something is left over: 17 ÷ 5 = 3 remainder 2. In Grade 4, students also decide what to do with the remainder in context."],
          mustKnow: [["Le reste est toujours plus petit que le diviseur.", "The remainder is always smaller than the divisor."], ["Vérification : quotient × diviseur + reste = dividende.", "Check: quotient × divisor + remainder = dividend."], ["Selon le problème, on ignore le reste, on arrondit au-dessus, ou on le partage.", "Depending on the problem, drop the remainder, round up, or share it."]],
          explanation: [["On cherche le plus grand multiple du diviseur qui ne dépasse pas le nombre.", "Find the largest multiple of the divisor that does not go over the number."], ["Pour 3 chiffres, on divise les centaines, puis les dizaines, puis les unités.", "For 3 digits, divide hundreds, then tens, then ones."]],
          examples: [
            { problem: same("29 ÷ 4"), steps: [["4 × 7 = 28, il reste 1.", "4 × 7 = 28, 1 left over."]], answer: ["7 reste 1", "7 R1"] },
            { problem: ["26 élèves, 4 par voiture. Combien de voitures?", "26 students, 4 per car. How many cars?"], steps: [["26 ÷ 4 = 6 reste 2.", "26 ÷ 4 = 6 R2."], ["Les 2 élèves restants ont besoin d'une voiture.", "The 2 remaining students need a car."]], answer: ["7 voitures", "7 cars"] },
          ],
          mistakes: [["Un reste plus grand que le diviseur (le quotient est trop petit).", "A remainder larger than the divisor (the quotient is too small)."], ["Ignorer le reste quand il faut arrondir au-dessus.", "Ignoring the remainder when you need to round up."]],
          practice: [
            [same("23 ÷ 5"), ["4 reste 3", "4 R3"]],
            [same("47 ÷ 6"), ["7 reste 5", "7 R5"]],
            [same("96 ÷ 3"), same("32")],
            [same("125 ÷ 4"), ["31 reste 1", "31 R1"]],
            [["38 biscuits en sacs de 5. Combien de sacs pleins?", "38 cookies in bags of 5. How many full bags?"], same("7")],
          ],
          tips: [["Partagez des objets et parlez de ce qui « reste ».", "Share objects and talk about what is “left over”."], ["Demandez toujours : que fait-on du reste ici?", "Always ask: what do we do with the remainder here?"]],
        }),
      ],
    },
    {
      strand: ["Géométrie, mesure et données", "Geometry, measurement and data"],
      chapters: [
        chapter("angles-lines-4", ["Angles et droites", "Angles and lines"], ["Reconnaître angles droits, aigus et obtus, et les droites parallèles et perpendiculaires.", "Identify right, acute and obtuse angles, and parallel and perpendicular lines."], {
          summary: ["L'élève compare les angles à un angle droit (le coin d'une feuille) et repère les droites parallèles (qui ne se croisent jamais) et perpendiculaires (qui forment un angle droit).", "Students compare angles to a right angle (the corner of a sheet of paper) and spot parallel lines (never meet) and perpendicular lines (meet at a right angle)."],
          mustKnow: [["Angle droit : 90°, comme un coin de feuille.", "Right angle: 90°, like a paper corner."], ["Aigu : plus petit qu'un angle droit; obtus : plus grand.", "Acute: smaller than a right angle; obtuse: larger."], ["Un rectangle a 2 paires de côtés parallèles et 4 angles droits.", "A rectangle has 2 pairs of parallel sides and 4 right angles."]],
          explanation: [["On place le coin d'une feuille sur l'angle pour le comparer.", "Place a paper corner on the angle to compare."], ["Les rails d'un chemin de fer sont parallèles.", "Railway tracks are parallel."]],
          examples: [
            { problem: ["Les aiguilles d'une horloge à 3 h forment quel angle?", "Clock hands at 3:00 make what angle?"], steps: [["Un quart de tour.", "A quarter turn."]], answer: ["Droit (90°)", "Right (90°)"] },
            { problem: ["Les aiguilles à 1 h?", "Clock hands at 1:00?"], steps: [["Plus petit qu'un quart de tour.", "Less than a quarter turn."]], answer: ["Aigu", "Acute"] },
          ],
          mistakes: [["Juger un angle par la longueur de ses côtés.", "Judging an angle by the length of its arms."], ["Confondre parallèle et perpendiculaire.", "Mixing up parallel and perpendicular."]],
          practice: [
            [["Angle plus grand qu'un angle droit?", "Angle larger than a right angle?"], ["Obtus", "Obtuse"]],
            [["Combien de degrés dans un angle droit?", "Degrees in a right angle?"], same("90°")],
            [["Les lignes d'une feuille lignée sont…", "Lines on lined paper are…"], ["Parallèles", "Parallel"]],
            [["Le coin d'une porte forme quel angle?", "A door corner makes what angle?"], ["Droit", "Right"]],
            [["Les aiguilles à 5 h?", "Clock hands at 5:00?"], ["Obtus", "Obtuse"]],
          ],
          tips: [["Cherchez des angles droits, aigus et obtus dans la maison.", "Find right, acute and obtuse angles around the house."], ["Ouvrez un livre ou des ciseaux pour « faire » des angles.", "Open a book or scissors to “make” angles."]],
        }),
        chapter("elapsed-time-4", ["Durées et heure numérique", "Elapsed time and digital time"], ["Calculer une durée et lire l'heure sur 12 h et 24 h.", "Calculate elapsed time and read 12-hour and 24-hour time."], {
          summary: ["L'élève calcule combien de temps passe entre deux moments et passe de l'horloge à aiguilles à l'heure numérique, y compris le format 24 h (15 h 00 = 3 h de l'après-midi).", "Students work out how much time passes between two moments and move between analog and digital clocks, including 24-hour time (15:00 = 3:00 p.m.)."],
          mustKnow: [["Après midi, on ajoute 12 pour le format 24 h : 4 h p.m. = 16 h.", "After noon, add 12 for 24-hour time: 4 p.m. = 16:00."], ["Pour une durée, on compte les heures pleines, puis les minutes.", "For elapsed time, count whole hours, then minutes."], ["1 h = 60 min, pas 100.", "1 h = 60 min, not 100."]],
          explanation: [["Une droite numérique du temps aide : 9 h 40 → 10 h 00 (20 min) → 11 h 15 (1 h 15).", "A time number line helps: 9:40 → 10:00 (20 min) → 11:15 (1 h 15)."], ["En français, on écrit 14 h 30; en anglais 2:30 p.m. ou 14:30.", "French writes 14 h 30; English writes 2:30 p.m. or 14:30."]],
          examples: [
            { problem: ["Un film commence à 13 h 45 et finit à 15 h 20. Durée?", "A movie starts at 13:45 and ends at 15:20. How long?"], steps: [["13 h 45 → 14 h 00 : 15 min.", "13:45 → 14:00: 15 min."], ["14 h 00 → 15 h 20 : 1 h 20.", "14:00 → 15:20: 1 h 20."], ["Total : 1 h 35.", "Total: 1 h 35."]], answer: same("1 h 35 min") },
            { problem: ["Écris 7 h 10 du soir en format 24 h.", "Write 7:10 p.m. in 24-hour time."], steps: [["7 + 12 = 19.", "7 + 12 = 19."]], answer: ["19 h 10", "19:10"] },
          ],
          mistakes: [["Soustraire les heures comme des nombres décimaux (15,20 − 13,45).", "Subtracting times like decimals (15.20 − 13.45)."], ["Oublier d'ajouter 12 l'après-midi.", "Forgetting to add 12 in the afternoon."]],
          practice: [
            [["De 8 h 15 à 9 h 00?", "From 8:15 to 9:00?"], same("45 min")],
            [["De 10 h 30 à 12 h 10?", "From 10:30 to 12:10?"], same("1 h 40 min")],
            [["21 h en format 12 h?", "21:00 in 12-hour time?"], ["9 h du soir", "9:00 p.m."]],
            [["Combien de minutes dans 2 h 15?", "Minutes in 2 h 15?"], same("135")],
            [["Départ 14 h 50, trajet 25 min. Arrivée?", "Leave at 14:50, 25-minute trip. Arrival?"], ["15 h 15", "15:15"]],
          ],
          tips: [["Demandez combien de temps dure un trajet ou une émission.", "Ask how long a trip or a show lasts."], ["Réglez une montre ou un téléphone en format 24 h pour une semaine.", "Set a watch or phone to 24-hour time for a week."]],
        }),
      ],
    },
    {
      strand: ["Algèbre et littératie financière", "Algebra and financial literacy"],
      chapters: [
        chapter("equations-4", ["Résoudre des équations simples", "Solving simple equations"], ["Représenter une situation par une équation avec une inconnue et la résoudre.", "Represent a situation with a one-unknown equation and solve it."], {
          summary: ["L'élève traduit une petite histoire en équation (4 × n = 28) et trouve l'inconnue en utilisant l'opération inverse. Il utilise maintenant une lettre au lieu d'une case.", "Students turn a short story into an equation (4 × n = 28) and find the unknown using the inverse operation. They now use a letter instead of a box."],
          mustKnow: [["Une lettre (n, x) représente un nombre inconnu.", "A letter (n, x) stands for an unknown number."], ["Opérations inverses : + et −, × et ÷.", "Inverse operations: + and −, × and ÷."], ["On vérifie en remplaçant la lettre par la solution.", "Check by substituting the solution for the letter."]],
          explanation: [["Si 4 × n = 28, alors n = 28 ÷ 4.", "If 4 × n = 28, then n = 28 ÷ 4."], ["On choisit une lettre et on dit ce qu'elle représente.", "Choose a letter and say what it represents."]],
          examples: [
            { problem: ["Des paquets de 6 cartes; 42 cartes en tout. Combien de paquets?", "Packs of 6 cards; 42 cards in all. How many packs?"], steps: [["6 × p = 42.", "6 × p = 42."], ["p = 42 ÷ 6 = 7.", "p = 42 ÷ 6 = 7."]], answer: same("p = 7") },
            { problem: same("n − 15 = 38"), steps: [["n = 38 + 15.", "n = 38 + 15."]], answer: same("n = 53") },
          ],
          mistakes: [["Appliquer la même opération au lieu de l'inverse (n = 42 × 6).", "Using the same operation instead of the inverse (n = 42 × 6)."], ["Oublier de dire ce que représente la lettre.", "Not saying what the letter stands for."]],
          practice: [[same("n + 24 = 61"), same("n = 37")], [same("5 × n = 45"), same("n = 9")], [same("n ÷ 3 = 8"), same("n = 24")], [same("72 − n = 30"), same("n = 42")], [["Équation : 8 rangées égales, 56 chaises. Chaises par rangée?", "Equation: 8 equal rows, 56 chairs. Chairs per row?"], ["8 × c = 56; c = 7", "8 × c = 56; c = 7"]]],
          tips: [["Transformez des situations quotidiennes en devinettes à lettre.", "Turn daily situations into letter riddles."], ["Demandez à votre enfant de vérifier sa réponse à voix haute.", "Ask your child to check the answer out loud."]],
        }),
        chapter("spending-saving-4", ["Dépenser et épargner", "Spending and saving"], ["Distinguer besoins et désirs, faire un budget simple et planifier une épargne.", "Tell needs from wants, make a simple budget and plan savings."], {
          summary: ["L'élève apprend à distinguer un besoin (nourriture, vêtements) d'un désir (jeu vidéo), à faire un budget simple et à calculer combien de temps il faut pour épargner un montant.", "Students learn to tell a need (food, clothing) from a want (a video game), make a simple budget and work out how long it takes to save an amount."],
          mustKnow: [["Revenu − dépenses = ce qui reste (ou épargne).", "Income − spending = what is left (or savings)."], ["Un budget planifie l'argent avant de le dépenser.", "A budget plans money before it is spent."], ["Épargner un peu chaque semaine permet d'atteindre un objectif.", "Saving a little each week helps reach a goal."]],
          explanation: [["Pour savoir combien de semaines, on divise l'objectif par l'épargne hebdomadaire.", "To find how many weeks, divide the goal by weekly savings."], ["Un achat impulsif peut retarder un objectif.", "An impulse buy can delay a goal."]],
          examples: [
            { problem: ["Tu épargnes 5 $ par semaine pour un jeu de 35 $. Combien de semaines?", "You save $5 a week for a $35 game. How many weeks?"], steps: [["35 ÷ 5 = 7.", "35 ÷ 5 = 7."]], answer: ["7 semaines", "7 weeks"] },
            { problem: ["Revenu 20 $, dépenses 12 $. Reste?", "Income $20, spending $12. Left?"], steps: [["20 − 12 = 8.", "20 − 12 = 8."]], answer: ["8 $", "$8"] },
          ],
          mistakes: [["Classer un désir comme un besoin.", "Calling a want a need."], ["Oublier des dépenses dans le budget.", "Leaving out expenses in a budget."]],
          practice: [
            [["Besoin ou désir : un manteau d'hiver?", "Need or want: a winter coat?"], ["Besoin", "Need"]],
            [["Besoin ou désir : des bonbons?", "Need or want: candy?"], ["Désir", "Want"]],
            [["Épargne 4 $ par semaine pendant 6 semaines?", "Save $4 a week for 6 weeks?"], ["24 $", "$24"]],
            [["Objectif 60 $, épargne 10 $ par semaine. Semaines?", "Goal $60, saving $10 a week. Weeks?"], same("6")],
            [["Revenu 15 $, dépense 9 $. Épargne?", "Income $15, spend $9. Savings?"], ["6 $", "$6"]],
          ],
          tips: [["Donnez un petit budget pour une sortie et laissez votre enfant choisir.", "Give a small budget for an outing and let your child choose."], ["Utilisez trois bocaux : dépenser, épargner, donner.", "Use three jars: spend, save, give."]],
        }),
      ],
    },
  ],

  "math-5": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("long-division-5", ["La division longue", "Long division"], ["Diviser des nombres à 3 ou 4 chiffres par un nombre à 1 chiffre.", "Divide 3- or 4-digit numbers by 1-digit numbers."], {
          summary: ["La division longue découpe un grand calcul en petites étapes : diviser, multiplier, soustraire, abaisser, et recommencer. En 5e année, l'élève l'utilise pour des nombres jusqu'à 4 chiffres.", "Long division breaks a big calculation into small steps: divide, multiply, subtract, bring down, and repeat. In Grade 5, students use it for numbers up to 4 digits."],
          mustKnow: [["Étapes : diviser, multiplier, soustraire, abaisser (DMSA).", "Steps: divide, multiply, subtract, bring down (DMSB)."], ["Si le premier chiffre est trop petit, on prend les deux premiers.", "If the first digit is too small, use the first two."], ["Vérifier : quotient × diviseur + reste = dividende.", "Check: quotient × divisor + remainder = dividend."]],
          explanation: [["On écrit un 0 dans le quotient quand on ne peut pas diviser.", "Write a 0 in the quotient when you cannot divide."], ["Estimer d'abord : 852 ÷ 4 ≈ 800 ÷ 4 = 200.", "Estimate first: 852 ÷ 4 ≈ 800 ÷ 4 = 200."]],
          examples: [
            { problem: same("852 ÷ 4"), steps: [["8 ÷ 4 = 2.", "8 ÷ 4 = 2."], ["5 ÷ 4 = 1 reste 1; on abaisse 2 : 12.", "5 ÷ 4 = 1 R1; bring down 2: 12."], ["12 ÷ 4 = 3.", "12 ÷ 4 = 3."]], answer: same("213") },
            { problem: same("1 236 ÷ 6"), steps: [["12 ÷ 6 = 2; 3 ÷ 6 = 0 (on écrit 0); 36 ÷ 6 = 6.", "12 ÷ 6 = 2; 3 ÷ 6 = 0 (write 0); 36 ÷ 6 = 6."]], answer: same("206") },
          ],
          mistakes: [["Oublier le 0 dans le quotient (écrire 26 au lieu de 206).", "Forgetting the 0 in the quotient (writing 26 instead of 206)."], ["Un reste plus grand que le diviseur.", "A remainder bigger than the divisor."]],
          practice: [[same("684 ÷ 3"), same("228")], [same("945 ÷ 5"), same("189")], [same("2 408 ÷ 8"), same("301")], [same("715 ÷ 6"), ["119 reste 1", "119 R1"]], [["1 000 $ partagés entre 8 personnes?", "$1,000 shared among 8 people?"], ["125 $", "$125"]]],
          tips: [["Faites dire les 4 étapes à voix haute à chaque tour.", "Have your child say the 4 steps out loud each round."], ["Vérifiez ensemble chaque réponse par une multiplication.", "Check each answer together with a multiplication."]],
        }),
      ],
    },
    {
      strand: ["Géométrie et statistique", "Geometry and statistics"],
      chapters: [
        chapter("triangles-5", ["Classer les triangles", "Classifying triangles"], ["Classer les triangles selon leurs côtés et leurs angles.", "Classify triangles by their sides and angles."], {
          summary: ["Un triangle se nomme selon ses côtés (équilatéral, isocèle, scalène) et selon ses angles (acutangle, rectangle, obtusangle). La somme de ses angles vaut toujours 180°.", "A triangle is named by its sides (equilateral, isosceles, scalene) and by its angles (acute, right, obtuse). Its angles always add up to 180°."],
          mustKnow: [["Équilatéral : 3 côtés égaux; isocèle : 2 côtés égaux; scalène : aucun.", "Equilateral: 3 equal sides; isosceles: 2 equal sides; scalene: none."], ["Rectangle : un angle de 90°; obtusangle : un angle de plus de 90°.", "Right: one 90° angle; obtuse: one angle over 90°."], ["Somme des angles : 180°.", "Sum of the angles: 180°."]],
          explanation: [["On mesure les côtés à la règle et les angles au rapporteur.", "Measure sides with a ruler and angles with a protractor."], ["Un triangle peut avoir deux noms : isocèle rectangle, par exemple.", "A triangle can have two names: isosceles right, for example."]],
          examples: [
            { problem: ["Angles de 50° et 60°. Le troisième?", "Angles of 50° and 60°. The third?"], steps: [["180 − 50 − 60 = 70.", "180 − 50 − 60 = 70."]], answer: same("70°") },
            { problem: ["Côtés 5 cm, 5 cm, 8 cm.", "Sides 5 cm, 5 cm, 8 cm."], steps: [["Deux côtés égaux.", "Two equal sides."]], answer: ["Isocèle", "Isosceles"] },
          ],
          mistakes: [["Penser qu'un triangle peut avoir deux angles droits.", "Thinking a triangle can have two right angles."], ["Confondre isocèle et équilatéral.", "Mixing up isosceles and equilateral."]],
          practice: [
            [["Côtés 4, 4, 4 cm?", "Sides 4, 4, 4 cm?"], ["Équilatéral", "Equilateral"]],
            [["Angles 90°, 45°, 45°?", "Angles 90°, 45°, 45°?"], ["Rectangle (et isocèle)", "Right (and isosceles)"]],
            [["Angles 30° et 40°. Troisième?", "Angles 30° and 40°. Third?"], same("110°")],
            [["Côtés 3, 5, 7 cm?", "Sides 3, 5, 7 cm?"], ["Scalène", "Scalene"]],
            [["Angle de 120° : quel type?", "A 120° angle: what type?"], ["Obtusangle", "Obtuse"]],
          ],
          tips: [["Cherchez des triangles dans les ponts et les toits.", "Look for triangles in bridges and roofs."], ["Découpez un triangle, déchirez les 3 coins et alignez-les : ils forment une ligne droite (180°).", "Cut out a triangle, tear off the 3 corners and line them up: they form a straight line (180°)."]],
        }),
        chapter("data-5", ["Données : graphiques et interprétation", "Data: graphs and interpretation"], ["Construire des diagrammes à bandes doubles et à ligne brisée et en tirer des conclusions.", "Build double bar graphs and line graphs and draw conclusions."], {
          summary: ["L'élève compare deux ensembles de données avec un diagramme à bandes doubles et montre une évolution dans le temps avec un diagramme à ligne brisée. Il apprend aussi à repérer un graphique trompeur.", "Students compare two data sets with a double bar graph and show change over time with a line graph. They also learn to spot a misleading graph."],
          mustKnow: [["Bandes doubles : une légende indique quelle couleur représente quoi.", "Double bars: a legend shows what each colour means."], ["Ligne brisée : pour une donnée qui change dans le temps.", "Line graph: for data that changes over time."], ["Un axe qui ne commence pas à 0 peut exagérer les différences.", "An axis that does not start at 0 can exaggerate differences."]],
          explanation: [["On lit le titre, les axes et la légende avant les données.", "Read the title, axes and legend before the data."], ["Une ligne qui monte = augmentation; qui descend = diminution.", "A rising line = increase; a falling line = decrease."]],
          examples: [
            { problem: ["Température : lundi 4°, mardi 9°, mercredi 6°. Quel graphique?", "Temperature: Mon 4°, Tue 9°, Wed 6°. Which graph?"], steps: [["Évolution dans le temps.", "Change over time."]], answer: ["Diagramme à ligne brisée", "Line graph"] },
            { problem: ["Livres lus par filles et garçons chaque mois. Quel graphique?", "Books read by girls and boys each month. Which graph?"], steps: [["Deux groupes à comparer.", "Two groups to compare."]], answer: ["Bandes doubles", "Double bar graph"] },
          ],
          mistakes: [["Oublier la légende d'un diagramme à bandes doubles.", "Forgetting the legend on a double bar graph."], ["Conclure sans regarder l'échelle.", "Drawing conclusions without checking the scale."]],
          practice: [
            [["À quoi sert une légende?", "What is a legend for?"], ["Dire ce que représente chaque couleur", "To tell what each colour stands for"]],
            [["Ligne qui descend : que se passe-t-il?", "A falling line means?"], ["Diminution", "A decrease"]],
            [["Graphique pour la taille d'une plante chaque semaine?", "Graph for a plant's height each week?"], ["Ligne brisée", "Line graph"]],
            [["Ventes : 120 et 150. Différence?", "Sales: 120 and 150. Difference?"], same("30")],
            [["Pourquoi un axe commençant à 90 peut tromper?", "Why can an axis starting at 90 mislead?"], ["Il grossit les écarts", "It makes gaps look bigger"]],
          ],
          tips: [["Notez la température chaque jour pendant une semaine et tracez la ligne.", "Record the temperature every day for a week and draw the line."], ["Discutez des graphiques vus dans les publicités.", "Discuss graphs seen in ads."]],
        }),
      ],
    },
    {
      strand: ["Algèbre et littératie financière", "Algebra and financial literacy"],
      chapters: [
        chapter("expressions-equations-5", ["Expressions et équations", "Expressions and equations"], ["Écrire et évaluer des expressions, et résoudre des équations à une étape.", "Write and evaluate expressions and solve one-step equations."], {
          summary: ["Une expression (3n + 2) décrit un calcul avec une inconnue; une équation (3n + 2 = 14) affirme que deux expressions sont égales. L'élève remplace la lettre par un nombre et résout des équations simples.", "An expression (3n + 2) describes a calculation with an unknown; an equation (3n + 2 = 14) states that two expressions are equal. Students substitute numbers for letters and solve simple equations."],
          mustKnow: [["3n veut dire 3 × n.", "3n means 3 × n."], ["Évaluer : remplacer la lettre par sa valeur et calculer.", "Evaluate: replace the letter with its value and calculate."], ["Priorité : multiplication avant addition.", "Order: multiplication before addition."]],
          explanation: [["Une expression n'a pas de signe =; une équation en a un.", "An expression has no = sign; an equation does."], ["On traduit les mots : « 5 de plus qu'un nombre » = n + 5.", "Translate words: “5 more than a number” = n + 5."]],
          examples: [
            { problem: ["Évalue 4n − 3 pour n = 6.", "Evaluate 4n − 3 for n = 6."], steps: [["4 × 6 = 24; 24 − 3 = 21.", "4 × 6 = 24; 24 − 3 = 21."]], answer: same("21") },
            { problem: ["Écris : « le double d'un nombre, plus 7 ».", "Write: “double a number, plus 7”."], steps: [["Double = 2n.", "Double = 2n."]], answer: same("2n + 7") },
          ],
          mistakes: [["Lire 3n comme 30 + n quand n = 4 (« 34 »).", "Reading 3n as 30 + n when n = 4 (“34”)."], ["Additionner avant de multiplier.", "Adding before multiplying."]],
          practice: [[["Évalue 5n + 1 pour n = 3.", "Evaluate 5n + 1 for n = 3."], same("16")], [["Évalue 20 − 2n pour n = 7.", "Evaluate 20 − 2n for n = 7."], same("6")], [["Écris « 8 de moins qu'un nombre ».", "Write “8 less than a number”."], same("n − 8")], [same("n + 17 = 40"), same("n = 23")], [same("9n = 63"), same("n = 7")]],
          tips: [["Inventez des « machines à nombres » : j'entre 4, il sort 2 × 4 + 1.", "Invent “number machines”: put in 4, out comes 2 × 4 + 1."], ["Lisez les expressions à voix haute en mots.", "Read expressions aloud in words."]],
        }),
        chapter("budget-5", ["Budget et choix financiers", "Budgets and financial choices"], ["Établir un budget, comparer des prix et comprendre l'effet des choix.", "Build a budget, compare prices and understand the effects of choices."], {
          summary: ["L'élève crée un budget avec revenus et dépenses, compare des prix pour faire un bon achat (prix unitaire simple) et comprend qu'un choix aujourd'hui a un effet sur ses objectifs.", "Students create a budget with income and expenses, compare prices to make a good purchase (simple unit price) and understand that a choice today affects their goals."],
          mustKnow: [["Budget équilibré : dépenses ≤ revenus.", "Balanced budget: spending ≤ income."], ["Prix unitaire = prix ÷ quantité.", "Unit price = price ÷ quantity."], ["Coût d'opportunité : ce qu'on abandonne en choisissant autre chose.", "Opportunity cost: what you give up when you choose something else."]],
          explanation: [["Pour comparer deux formats, on calcule le prix d'une unité.", "To compare two sizes, find the price of one unit."], ["Un tableau de budget aide à voir où va l'argent.", "A budget table shows where the money goes."]],
          examples: [
            { problem: ["3 crayons pour 1,50 $ ou 5 pour 2,00 $?", "3 pencils for $1.50 or 5 for $2.00?"], steps: [["1,50 ÷ 3 = 0,50 $; 2,00 ÷ 5 = 0,40 $.", "1.50 ÷ 3 = $0.50; 2.00 ÷ 5 = $0.40."]], answer: ["5 pour 2,00 $", "5 for $2.00"] },
            { problem: ["Revenu 40 $; dépenses 15 $, 12 $, 8 $. Reste?", "Income $40; spending $15, $12, $8. Left?"], steps: [["15 + 12 + 8 = 35; 40 − 35 = 5.", "15 + 12 + 8 = 35; 40 − 35 = 5."]], answer: ["5 $", "$5"] },
          ],
          mistakes: [["Croire que le grand format est toujours moins cher.", "Assuming the bigger size is always cheaper."], ["Dépasser son budget sans s'en rendre compte.", "Going over budget without noticing."]],
          practice: [
            [["4 jus pour 6 $ : prix unitaire?", "4 juices for $6: unit price?"], ["1,50 $", "$1.50"]],
            [["Revenu 25 $, dépenses 30 $ : budget équilibré?", "Income $25, spending $30: balanced?"], ["Non", "No"]],
            [["Tu choisis un film au lieu d'un livre : coût d'opportunité?", "You choose a movie over a book: opportunity cost?"], ["Le livre", "The book"]],
            [["Épargne 7 $ par semaine, 8 semaines?", "Save $7 a week, 8 weeks?"], ["56 $", "$56"]],
            [["2 kg pour 5 $ ou 1 kg pour 3 $ : meilleur prix?", "2 kg for $5 or 1 kg for $3: better price?"], ["2 kg pour 5 $", "2 kg for $5"]],
          ],
          tips: [["Comparez les prix unitaires sur les étiquettes à l'épicerie.", "Compare unit prices on grocery shelf labels."], ["Planifiez ensemble le budget d'une petite fête.", "Plan a small party budget together."]],
        }),
      ],
    },
  ],

  "math-6": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("factors-primes-6", ["Facteurs, multiples et nombres premiers", "Factors, multiples and primes"], ["Trouver les facteurs et les multiples d'un nombre, et distinguer nombres premiers et composés.", "Find factors and multiples, and tell prime from composite numbers."], {
          summary: ["Un facteur divise un nombre sans reste; un multiple s'obtient en multipliant. Un nombre premier a exactement deux facteurs (1 et lui-même), un nombre composé en a plus.", "A factor divides a number with no remainder; a multiple comes from multiplying. A prime number has exactly two factors (1 and itself); a composite number has more."],
          mustKnow: [["Facteurs de 12 : 1, 2, 3, 4, 6, 12.", "Factors of 12: 1, 2, 3, 4, 6, 12."], ["Premiers jusqu'à 20 : 2, 3, 5, 7, 11, 13, 17, 19.", "Primes up to 20: 2, 3, 5, 7, 11, 13, 17, 19."], ["1 n'est ni premier ni composé.", "1 is neither prime nor composite."]],
          explanation: [["On cherche les facteurs par paires : 1 × 12, 2 × 6, 3 × 4.", "Find factors in pairs: 1 × 12, 2 × 6, 3 × 4."], ["Le plus petit multiple commun (PPCM) aide à additionner des fractions.", "The least common multiple (LCM) helps add fractions."]],
          examples: [
            { problem: ["Facteurs communs de 18 et 24?", "Common factors of 18 and 24?"], steps: [["18 : 1, 2, 3, 6, 9, 18; 24 : 1, 2, 3, 4, 6, 8, 12, 24.", "18: 1, 2, 3, 6, 9, 18; 24: 1, 2, 3, 4, 6, 8, 12, 24."]], answer: same("1, 2, 3, 6") },
            { problem: ["PPCM de 4 et 6?", "LCM of 4 and 6?"], steps: [["Multiples de 4 : 4, 8, 12…; de 6 : 6, 12…", "Multiples of 4: 4, 8, 12…; of 6: 6, 12…"]], answer: same("12") },
          ],
          mistakes: [["Croire que 1 est premier.", "Thinking 1 is prime."], ["Confondre facteur et multiple.", "Mixing up factor and multiple."]],
          practice: [[["Facteurs de 20?", "Factors of 20?"], same("1, 2, 4, 5, 10, 20")], [["29 est-il premier?", "Is 29 prime?"], ["Oui", "Yes"]], [["21 est-il premier?", "Is 21 prime?"], ["Non (3 × 7)", "No (3 × 7)"]], [["PPCM de 3 et 5?", "LCM of 3 and 5?"], same("15")], [["Trois premiers multiples de 7?", "First three multiples of 7?"], same("7, 14, 21")]],
          tips: [["Jouez à « premier ou pas » avec les numéros de plaque.", "Play “prime or not” with licence plate numbers."], ["Rangez des objets en rectangles : un nombre premier ne fait qu'une rangée.", "Arrange objects in rectangles: a prime makes only one row."]],
        }),
        chapter("fraction-decimal-operations-6", ["Opérations sur fractions et décimaux", "Operations with fractions and decimals"], ["Multiplier une fraction par un nombre entier et effectuer les quatre opérations sur les décimaux.", "Multiply a fraction by a whole number and do all four operations with decimals."], {
          summary: ["En 6e année, on multiplie une fraction par un entier (3 × ⅖ = ⁶⁄₅) et on calcule avec des nombres décimaux jusqu'aux millièmes, y compris la multiplication et la division par un entier.", "In Grade 6, students multiply a fraction by a whole number (3 × ⅖ = ⁶⁄₅) and calculate with decimals to thousandths, including multiplying and dividing by a whole number."],
          mustKnow: [["Entier × fraction : on multiplie le numérateur seulement.", "Whole number × fraction: multiply the numerator only."], ["Pour + et − de décimaux, on aligne les virgules.", "For + and − with decimals, line up the decimal points."], ["Pour ×, on compte les chiffres après la virgule dans les facteurs.", "For ×, count the digits after the decimal point in the factors."]],
          explanation: [["4 × ¾ = ¾ + ¾ + ¾ + ¾ = ¹²⁄₄ = 3.", "4 × ¾ = ¾ + ¾ + ¾ + ¾ = ¹²⁄₄ = 3."], ["Estimer d'abord évite de mal placer la virgule.", "Estimating first avoids misplacing the decimal point."]],
          examples: [
            { problem: same("5 × ⅔"), steps: [["5 × 2 = 10; dénominateur inchangé.", "5 × 2 = 10; same denominator."]], answer: same("¹⁰⁄₃ = 3 ⅓") },
            { problem: ["2,4 × 3", "2.4 × 3"], steps: [["24 × 3 = 72; 1 chiffre après la virgule.", "24 × 3 = 72; 1 digit after the point."]], answer: ["7,2", "7.2"] },
          ],
          mistakes: [["Multiplier aussi le dénominateur par l'entier.", "Multiplying the denominator by the whole number too."], ["Aligner les décimaux par la droite au lieu de la virgule.", "Lining up decimals on the right instead of the decimal point."]],
          practice: [[same("3 × ¼"), same("¾")], [same("6 × ⅚"), same("5")], [["4,75 + 2,3", "4.75 + 2.3"], ["7,05", "7.05"]], [["1,25 × 4", "1.25 × 4"], same("5")], [["9,6 ÷ 3", "9.6 ÷ 3"], ["3,2", "3.2"]]],
          tips: [["Doublez ou triplez une recette pour multiplier des fractions.", "Double or triple a recipe to multiply fractions."], ["Calculez le total d'une facture avec des prix décimaux.", "Total a bill with decimal prices."]],
        }),
      ],
    },
    {
      strand: ["Géométrie et mesure", "Geometry and measurement"],
      chapters: [
        chapter("area-triangles-parallelograms-6", ["Aire des triangles et parallélogrammes", "Area of triangles and parallelograms"], ["Établir et utiliser les formules d'aire du parallélogramme et du triangle.", "Develop and use area formulas for parallelograms and triangles."], {
          summary: ["Un parallélogramme peut être « redressé » en rectangle : son aire est base × hauteur. Un triangle est la moitié d'un parallélogramme : base × hauteur ÷ 2.", "A parallelogram can be rearranged into a rectangle: its area is base × height. A triangle is half a parallelogram: base × height ÷ 2."],
          mustKnow: [["Parallélogramme : A = b × h.", "Parallelogram: A = b × h."], ["Triangle : A = b × h ÷ 2.", "Triangle: A = b × h ÷ 2."], ["La hauteur est perpendiculaire à la base (pas le côté incliné).", "The height is perpendicular to the base (not the slanted side)."]],
          explanation: [["L'aire se mesure en unités carrées : cm², m².", "Area is measured in square units: cm², m²."], ["On peut découper une figure complexe en rectangles et triangles.", "Break a complex shape into rectangles and triangles."]],
          examples: [
            { problem: ["Triangle : base 10 cm, hauteur 6 cm.", "Triangle: base 10 cm, height 6 cm."], steps: [["10 × 6 = 60; 60 ÷ 2 = 30.", "10 × 6 = 60; 60 ÷ 2 = 30."]], answer: same("30 cm²") },
            { problem: ["Parallélogramme : base 8 m, hauteur 5 m, côté incliné 6 m.", "Parallelogram: base 8 m, height 5 m, slanted side 6 m."], steps: [["On utilise la hauteur, pas le côté : 8 × 5.", "Use the height, not the side: 8 × 5."]], answer: same("40 m²") },
          ],
          mistakes: [["Utiliser le côté incliné comme hauteur.", "Using the slanted side as the height."], ["Oublier de diviser par 2 pour un triangle.", "Forgetting to divide by 2 for a triangle."]],
          practice: [[["Triangle b = 12, h = 5?", "Triangle b = 12, h = 5?"], ["30 unités²", "30 square units"]], [["Parallélogramme b = 9, h = 4?", "Parallelogram b = 9, h = 4?"], ["36 unités²", "36 square units"]], [["Triangle b = 7 cm, h = 4 cm?", "Triangle b = 7 cm, h = 4 cm?"], same("14 cm²")], [["Aire 24 cm², base 6 cm d'un parallélogramme. Hauteur?", "Parallelogram area 24 cm², base 6 cm. Height?"], same("4 cm")], [["Unité d'aire d'un terrain?", "Area unit for a field?"], same("m²")]],
          tips: [["Découpez un parallélogramme en papier et transformez-le en rectangle.", "Cut a paper parallelogram and turn it into a rectangle."], ["Calculez l'aire d'un jardin ou d'une pièce.", "Find the area of a garden or a room."]],
        }),
        chapter("cartesian-plane-6", ["Le plan cartésien et les transformations", "The Cartesian plane and transformations"], ["Situer des points dans le plan et décrire translations, réflexions et rotations.", "Plot points on a grid and describe translations, reflections and rotations."], {
          summary: ["Un point se repère par un couple (x, y) : d'abord horizontal, puis vertical. L'élève déplace des figures par translation (glisser), réflexion (miroir) et rotation (tourner).", "A point is located by an ordered pair (x, y): horizontal first, then vertical. Students move shapes by translation (slide), reflection (flip) and rotation (turn)."],
          mustKnow: [["(x, y) : x sur l'axe horizontal, y sur l'axe vertical.", "(x, y): x on the horizontal axis, y on the vertical axis."], ["Translation : 3 vers la droite, 2 vers le haut → (x + 3, y + 2).", "Translation: 3 right, 2 up → (x + 3, y + 2)."], ["Une transformation ne change ni la taille ni la forme.", "A transformation does not change size or shape."]],
          explanation: [["Moyen mnémotechnique : on marche (x) avant de monter l'escalier (y).", "Memory trick: walk along the hall (x) before climbing the stairs (y)."], ["La figure image se note avec un prime : A devient A′.", "The image is written with a prime: A becomes A′."]],
          examples: [
            { problem: ["A(2, 3) translaté de 4 à droite et 1 vers le bas.", "A(2, 3) translated 4 right and 1 down."], steps: [["x : 2 + 4 = 6; y : 3 − 1 = 2.", "x: 2 + 4 = 6; y: 3 − 1 = 2."]], answer: same("A′(6, 2)") },
            { problem: ["Point (5, 0) : où est-il?", "Point (5, 0): where is it?"], steps: [["y = 0 : sur l'axe horizontal.", "y = 0: on the horizontal axis."]], answer: ["Sur l'axe des x", "On the x-axis"] },
          ],
          mistakes: [["Inverser x et y.", "Swapping x and y."], ["Compter les lignes au lieu des espaces.", "Counting lines instead of spaces."]],
          practice: [[["B(1, 4) translaté de 2 à droite?", "B(1, 4) translated 2 right?"], same("(3, 4)")], [["C(6, 5) translaté de 3 vers le bas?", "C(6, 5) translated 3 down?"], same("(6, 2)")], [["Quel axe en premier dans (x, y)?", "Which axis comes first in (x, y)?"], ["Horizontal", "Horizontal"]], [["Coordonnées de l'origine?", "Coordinates of the origin?"], same("(0, 0)")], [["Transformation « miroir »?", "“Mirror” transformation?"], ["Réflexion", "Reflection"]]],
          tips: [["Jouez à la bataille navale.", "Play Battleship."], ["Repérez des lieux sur une carte quadrillée.", "Find places on a grid map."]],
        }),
      ],
    },
    {
      strand: ["Statistique et littératie financière", "Statistics and financial literacy"],
      chapters: [
        chapter("statistics-6", ["Analyser des données", "Analyzing data"], ["Choisir un graphique adapté et interpréter des données (moyenne, étendue).", "Choose a suitable graph and interpret data (mean, range)."], {
          summary: ["L'élève recueille des données, choisit le graphique le mieux adapté (bandes, ligne brisée, diagramme à points) et décrit les données avec la moyenne et l'étendue.", "Students collect data, choose the best graph (bar, line, dot plot) and describe the data using the mean and the range."],
          mustKnow: [["Moyenne = somme des valeurs ÷ nombre de valeurs.", "Mean = sum of values ÷ number of values."], ["Étendue = plus grande valeur − plus petite.", "Range = largest value − smallest."], ["Le graphique dépend du type de données.", "The graph depends on the type of data."]],
          explanation: [["Une donnée très différente (valeur aberrante) peut changer beaucoup la moyenne.", "A very different value (outlier) can change the mean a lot."], ["Un échantillon doit représenter toute la population étudiée.", "A sample must represent the whole population studied."]],
          examples: [
            { problem: ["Moyenne de 4, 7, 9, 10?", "Mean of 4, 7, 9, 10?"], steps: [["4 + 7 + 9 + 10 = 30; 30 ÷ 4 = 7,5.", "4 + 7 + 9 + 10 = 30; 30 ÷ 4 = 7.5."]], answer: ["7,5", "7.5"] },
            { problem: ["Étendue de 12, 3, 18, 7?", "Range of 12, 3, 18, 7?"], steps: [["18 − 3.", "18 − 3."]], answer: same("15") },
          ],
          mistakes: [["Diviser par le mauvais nombre de valeurs.", "Dividing by the wrong number of values."], ["Interroger seulement ses amis pour représenter toute l'école.", "Asking only friends to represent the whole school."]],
          practice: [[["Moyenne de 5, 5, 8?", "Mean of 5, 5, 8?"], same("6")], [["Étendue de 20, 35, 28?", "Range of 20, 35, 28?"], same("15")], [["Moyenne de 10, 20, 30, 40?", "Mean of 10, 20, 30, 40?"], same("25")], [["Graphique pour la population d'une ville sur 10 ans?", "Graph for a city's population over 10 years?"], ["Ligne brisée", "Line graph"]], [["Un sondage auprès de 5 joueurs de hockey sur le sport préféré de l'école : biaisé?", "A survey of 5 hockey players about the school's favourite sport: biased?"], ["Oui", "Yes"]]],
          tips: [["Calculez la moyenne des températures de la semaine.", "Find the week's mean temperature."], ["Discutez de qui a été interrogé dans un sondage lu dans les médias.", "Discuss who was asked in a poll from the news."]],
        }),
        chapter("credit-interest-6", ["Crédit, dette et intérêt", "Credit, debt and interest"], ["Comprendre ce qu'est le crédit, l'intérêt et le coût d'emprunter.", "Understand credit, interest and the cost of borrowing."], {
          summary: ["Emprunter permet d'acheter maintenant et de payer plus tard, mais cela coûte de l'intérêt. Épargner, à l'inverse, peut rapporter de l'intérêt. L'élève compare ces situations avec des calculs simples.", "Borrowing lets you buy now and pay later, but it costs interest. Saving, on the other hand, can earn interest. Students compare these situations with simple calculations."],
          mustKnow: [["Crédit : argent emprunté à rembourser.", "Credit: borrowed money that must be repaid."], ["Intérêt : le « prix » de l'argent emprunté (ou la récompense de l'épargne).", "Interest: the “price” of borrowed money (or the reward for saving)."], ["10 % de 200 $ = 20 $.", "10% of $200 = $20."]],
          explanation: [["Plus on rembourse tard, plus on paie d'intérêt.", "The later you repay, the more interest you pay."], ["Une dette se rembourse plus vite avec des paiements réguliers.", "Debt is paid off faster with regular payments."]],
          examples: [
            { problem: ["Emprunt de 100 $ à 10 % d'intérêt pour un an. Total à rembourser?", "Borrow $100 at 10% interest for a year. Total to repay?"], steps: [["Intérêt : 10 $.", "Interest: $10."], ["100 + 10.", "100 + 10."]], answer: ["110 $", "$110"] },
            { problem: ["Épargne de 300 $ à 2 % par an. Intérêt après un an?", "Save $300 at 2% a year. Interest after a year?"], steps: [["2 % de 300 = 6.", "2% of 300 = 6."]], answer: ["6 $", "$6"] },
          ],
          mistakes: [["Croire qu'une carte de crédit donne de l'argent « gratuit ».", "Thinking a credit card gives “free” money."], ["Oublier l'intérêt dans le coût total.", "Leaving interest out of the total cost."]],
          practice: [[["10 % de 50 $?", "10% of $50?"], ["5 $", "$5"]], [["Emprunt de 200 $ à 5 %. Intérêt pour un an?", "Borrow $200 at 5%. Interest for a year?"], ["10 $", "$10"]], [["Épargne de 500 $ à 1 %. Intérêt pour un an?", "Save $500 at 1%. Interest for a year?"], ["5 $", "$5"]], [["Qui paie l'intérêt : l'emprunteur ou le prêteur?", "Who pays interest: borrower or lender?"], ["L'emprunteur", "The borrower"]], [["Payer comptant ou à crédit avec intérêt : lequel coûte moins?", "Pay cash or on credit with interest: which costs less?"], ["Comptant", "Cash"]]],
          tips: [["Expliquez simplement une facture de carte de crédit.", "Explain a credit card bill simply."], ["Ouvrez un compte d'épargne jeunesse et suivez les intérêts.", "Open a youth savings account and track the interest."]],
        }),
      ],
    },
  ],
};
