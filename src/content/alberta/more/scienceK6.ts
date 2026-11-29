import { chapter, same, type Pair } from "@/content/librarySheetBuilder";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — Science 1–6: the "Computer science" and "Scientific methods"
 * organizing ideas of the K–6 program, one grade-specific sheet each.
 * Unplugged activities first; drafts until a tutor reviews them.
 */

const STRAND: Pair = ["Informatique et démarche scientifique", "Computer science and scientific methods"];

export const scienceK6Additions: CourseAdditions = {
  "science-1": [
    {
      strand: STRAND,
      chapters: [
        chapter("algorithms-1", ["Les algorithmes : suivre des étapes", "Algorithms: following steps"], ["Suivre et créer une suite d'étapes claires pour accomplir une tâche.", "Follow and create a clear sequence of steps to complete a task."], {
          summary: ["Un algorithme est une liste d'étapes dans le bon ordre, comme une recette ou les consignes pour se brosser les dents. En 1re année, l'enfant apprend que l'ordre compte et qu'une étape oubliée change le résultat.", "An algorithm is a list of steps in the right order, like a recipe or the steps for brushing your teeth. In Grade 1, children learn that order matters and that a missing step changes the result."],
          mustKnow: [["Un algorithme = des étapes dans un ordre précis.", "An algorithm = steps in a precise order."], ["Chaque étape doit être claire pour qu'on puisse la suivre.", "Each step must be clear so it can be followed."], ["Changer l'ordre peut changer le résultat.", "Changing the order can change the result."]],
          explanation: [["On peut « programmer » un ami avec des flèches : avance, tourne à gauche…", "You can “program” a friend with arrows: forward, turn left…"], ["Si le résultat est faux, on cherche l'étape qui pose problème.", "If the result is wrong, look for the step causing the problem."]],
          examples: [
            { problem: ["Mets dans l'ordre : mettre ses bottes, mettre ses bas, sortir.", "Put in order: put on boots, put on socks, go outside."], steps: [["Les bas vont avant les bottes.", "Socks go before boots."]], answer: ["Bas, bottes, sortir", "Socks, boots, go outside"] },
            { problem: ["Robot : 2 pas en avant, tourne à droite, 1 pas. Combien de pas en tout?", "Robot: 2 steps forward, turn right, 1 step. How many steps in all?"], steps: [same("2 + 1")], answer: same("3") },
          ],
          mistakes: [["Sauter une étape « évidente ».", "Skipping an “obvious” step."], ["Donner des consignes floues (« va là-bas »).", "Giving vague instructions (“go over there”)."]],
          practice: [[["Qu'est-ce qu'un algorithme?", "What is an algorithm?"], ["Des étapes dans l'ordre", "Steps in order"]], [["Ordre : manger, se laver les mains?", "Order: eat, wash hands?"], ["Se laver les mains, puis manger", "Wash hands, then eat"]], [["L'ordre est-il important dans une recette?", "Does order matter in a recipe?"], ["Oui", "Yes"]], [["Un robot avance de 3 cases puis 2. Total?", "A robot moves 3 squares then 2. Total?"], same("5")], [["Une étape manque. Que se passe-t-il?", "A step is missing. What happens?"], ["Le résultat peut être faux", "The result can be wrong"]]],
          tips: [["Jouez au « robot » : votre enfant vous guide avec des consignes précises.", "Play “robot”: your child guides you with precise instructions."], ["Faites une recette simple en suivant chaque étape.", "Follow a simple recipe step by step."]],
        }),
        chapter("observing-1", ["Observer avec ses sens", "Observing with the senses"], ["Observer, décrire et noter ce qu'on remarque avec ses sens.", "Observe, describe and record what we notice with our senses."], {
          summary: ["La science commence par l'observation. L'enfant utilise ses sens (de façon sécuritaire), décrit ce qu'il remarque avec des mots précis et le note avec un dessin ou quelques mots.", "Science starts with observation. Children use their senses (safely), describe what they notice with precise words and record it with a drawing or a few words."],
          mustKnow: [["Les 5 sens : vue, ouïe, toucher, odorat, goût.", "The 5 senses: sight, hearing, touch, smell, taste."], ["On ne goûte jamais un objet inconnu en science.", "Never taste an unknown object in science."], ["Une observation décrit ce qu'on perçoit, pas ce qu'on imagine.", "An observation describes what we perceive, not what we imagine."]],
          explanation: [["On décrit la couleur, la forme, la taille, la texture, le son.", "Describe colour, shape, size, texture, sound."], ["Noter ses observations permet de les comparer plus tard.", "Recording observations lets us compare them later."]],
          examples: [
            { problem: ["Décris une pomme avec 3 sens.", "Describe an apple with 3 senses."], steps: [["Vue, toucher, odorat.", "Sight, touch, smell."]], answer: ["Rouge, lisse, sent bon", "Red, smooth, smells sweet"] },
            { problem: ["« La roche est triste » : observation?", "“The rock is sad”: an observation?"], steps: [["On ne peut pas percevoir la tristesse.", "Sadness cannot be perceived."]], answer: ["Non", "No"] },
          ],
          mistakes: [["Mélanger observation et opinion.", "Mixing observation with opinion."], ["Goûter des matériaux en classe.", "Tasting materials in class."]],
          practice: [[["Quel sens pour entendre la pluie?", "Which sense hears rain?"], ["L'ouïe", "Hearing"]], [["Quel sens pour sentir une fleur?", "Which sense smells a flower?"], ["L'odorat", "Smell"]], [["Décris la texture du papier sablé.", "Describe sandpaper's texture."], ["Rugueux", "Rough"]], [["Peut-on goûter un liquide inconnu?", "Can we taste an unknown liquid?"], ["Non", "No"]], [["Comment noter une observation?", "How do we record an observation?"], ["Dessin ou mots", "Drawing or words"]]],
          tips: [["Faites une promenade d'observation avec une loupe.", "Go on an observation walk with a magnifying glass."], ["Tenez un petit carnet de dessins de la nature.", "Keep a small nature drawing journal."]],
        }),
      ],
    },
  ],

  "science-2": [
    {
      strand: STRAND,
      chapters: [
        chapter("loops-patterns-2", ["Répétitions et boucles", "Repetition and loops"], ["Repérer les étapes qui se répètent et les écrire comme une boucle.", "Spot repeated steps and write them as a loop."], {
          summary: ["Quand une étape se répète, on peut l'écrire une seule fois avec « répète 4 fois ». C'est une boucle, une idée de base en programmation qui rend les algorithmes plus courts.", "When a step repeats, it can be written once with “repeat 4 times”. That is a loop, a core programming idea that makes algorithms shorter."],
          mustKnow: [["Boucle : répéter des étapes un nombre de fois.", "Loop: repeating steps a number of times."], ["« Avance, avance, avance » = « répète 3 fois : avance ».", "“Forward, forward, forward” = “repeat 3 times: forward”."], ["Les régularités (motifs) se décrivent bien avec des boucles.", "Patterns are easy to describe with loops."]],
          explanation: [["Pour dessiner un carré : répète 4 fois (avance, tourne à droite).", "To draw a square: repeat 4 times (forward, turn right)."], ["Une boucle évite les erreurs de recopie.", "A loop avoids copying mistakes."]],
          examples: [
            { problem: ["Écris plus court : saute, saute, saute, saute.", "Write shorter: jump, jump, jump, jump."], steps: [["4 sauts identiques.", "4 identical jumps."]], answer: ["Répète 4 fois : saute", "Repeat 4 times: jump"] },
            { problem: ["Répète 3 fois (tape, frappe). Combien d'actions?", "Repeat 3 times (tap, clap). How many actions?"], steps: [same("3 × 2")], answer: same("6") },
          ],
          mistakes: [["Compter une fois de trop dans la boucle.", "Counting one too many in the loop."], ["Mettre dans la boucle une étape qui ne se répète pas.", "Putting a non-repeating step inside the loop."]],
          practice: [[["Répète 5 fois : avance. Pas en tout?", "Repeat 5 times: forward. Steps in all?"], same("5")], [["Carré : combien de fois répéter « avance, tourne »?", "Square: repeat “forward, turn” how many times?"], same("4")], [["Triangle : combien de répétitions?", "Triangle: how many repetitions?"], same("3")], [["Répète 2 fois (rouge, bleu)?", "Repeat 2 times (red, blue)?"], ["Rouge, bleu, rouge, bleu", "Red, blue, red, blue"]], [["Pourquoi utiliser une boucle?", "Why use a loop?"], ["Pour écrire moins", "To write less"]]],
          tips: [["Inventez des danses avec des mouvements qui se répètent.", "Make up dances with repeating moves."], ["Repérez les boucles dans les chansons (refrains).", "Find loops in songs (choruses)."]],
        }),
        chapter("measuring-comparing-2", ["Mesurer et comparer en science", "Measuring and comparing in science"], ["Utiliser des outils simples pour mesurer et comparer des observations.", "Use simple tools to measure and compare observations."], {
          summary: ["En 2e année, l'élève passe de « c'est grand » à « ça mesure 30 cm ». Il utilise une règle, un thermomètre, une balance ou un verre gradué pour comparer de façon juste.", "In Grade 2, students move from “it's big” to “it measures 30 cm”. They use a ruler, thermometer, balance or measuring cup to compare fairly."],
          mustKnow: [["Règle : longueur; thermomètre : température; balance : masse.", "Ruler: length; thermometer: temperature; balance: mass."], ["On note toujours le nombre ET l'unité.", "Always record the number AND the unit."], ["Mesurer plusieurs fois aide à être exact.", "Measuring several times helps accuracy."]],
          explanation: [["Un tableau permet de comparer facilement les mesures.", "A table makes it easy to compare measurements."], ["On utilise le même outil pour comparer deux objets.", "Use the same tool to compare two objects."]],
          examples: [
            { problem: ["Quel outil pour savoir s'il fait froid?", "Which tool tells if it is cold?"], steps: [["On mesure la température.", "Measure temperature."]], answer: ["Thermomètre", "Thermometer"] },
            { problem: ["Plante A : 12 cm; B : 9 cm. Différence?", "Plant A: 12 cm; B: 9 cm. Difference?"], steps: [same("12 − 9")], answer: same("3 cm") },
          ],
          mistakes: [["Oublier l'unité (« 12 » au lieu de « 12 cm »).", "Forgetting the unit (“12” instead of “12 cm”)."], ["Comparer avec deux outils différents.", "Comparing with two different tools."]],
          practice: [[["Outil pour la masse?", "Tool for mass?"], ["Balance", "Balance"]], [["Outil pour la longueur?", "Tool for length?"], ["Règle", "Ruler"]], [["Eau : 20 °C puis 25 °C. Plus chaude?", "Water: 20 °C then 25 °C. Warmer?"], same("25 °C")], [["Pourquoi écrire l'unité?", "Why write the unit?"], ["Pour savoir ce qu'on a mesuré", "To know what was measured"]], [["Tige 15 cm et 11 cm : différence?", "Stems 15 cm and 11 cm: difference?"], same("4 cm")]],
          tips: [["Mesurez la croissance d'un haricot chaque semaine.", "Measure a bean plant's growth every week."], ["Notez la température extérieure le matin pendant une semaine.", "Record the morning temperature for a week."]],
        }),
      ],
    },
  ],

  "science-3": [
    {
      strand: STRAND,
      chapters: [
        chapter("conditionals-3", ["Les conditions : « si… alors… »", "Conditionals: “if… then…”"], ["Utiliser des conditions dans un algorithme pour faire des choix.", "Use conditions in an algorithm to make choices."], {
          summary: ["Une condition permet à un programme de choisir : « SI il pleut, ALORS prends un parapluie, SINON prends ta casquette ». Les jeux et les applications utilisent sans cesse des conditions.", "A condition lets a program choose: “IF it rains, THEN take an umbrella, ELSE take your cap”. Games and apps use conditions all the time."],
          mustKnow: [["SI (condition) ALORS (action).", "IF (condition) THEN (action)."], ["SINON : ce qu'on fait si la condition est fausse.", "ELSE: what to do if the condition is false."], ["Une condition est vraie ou fausse.", "A condition is true or false."]],
          explanation: [["Un feu de circulation suit des conditions : si rouge, arrête.", "A traffic light follows conditions: if red, stop."], ["On teste un programme avec les deux cas (vrai et faux).", "Test a program with both cases (true and false)."]],
          examples: [
            { problem: ["SI le nombre est pair, ALORS dis « oui », SINON dis « non ». Pour 7?", "IF the number is even, THEN say “yes”, ELSE say “no”. For 7?"], steps: [["7 est impair : condition fausse.", "7 is odd: condition false."]], answer: ["« non »", "“no”"] },
            { problem: ["SI température < 0 °C, ALORS mets des mitaines. Il fait 5 °C?", "IF temperature < 0 °C, THEN wear mittens. It is 5 °C?"], steps: [["5 n'est pas plus petit que 0.", "5 is not less than 0."]], answer: ["Pas de mitaines", "No mittens"] },
          ],
          mistakes: [["Oublier ce qui se passe quand la condition est fausse.", "Forgetting what happens when the condition is false."], ["Écrire une condition qui n'est ni vraie ni fausse (« il fait beau-ish »).", "Writing a condition that is not clearly true or false."]],
          practice: [[["SI c'est samedi, ALORS pas d'école. Samedi?", "IF it's Saturday, THEN no school. Saturday?"], ["Pas d'école", "No school"]], [["Une condition peut être…", "A condition can be…"], ["Vraie ou fausse", "True or false"]], [["SI nombre > 10, dis « grand ». Pour 15?", "IF number > 10, say “big”. For 15?"], ["« grand »", "“big”"]], [["Mot pour « autrement »?", "Word for “otherwise”?"], ["SINON", "ELSE"]], [["Exemple de condition dans un jeu?", "Example of a condition in a game?"], ["Si tu touches l'ennemi, tu perds une vie", "If you touch the enemy, you lose a life"]]],
          tips: [["Jouez à « Jacques a dit » : c'est une condition!", "Play “Simon says”: it's a condition!"], ["Essayez un environnement de blocs gratuit (ScratchJr).", "Try a free block-coding tool (ScratchJr)."]],
        }),
        chapter("fair-test-3", ["Prédire et faire un test juste", "Predicting and fair testing"], ["Faire une prédiction et réaliser un test juste en ne changeant qu'une chose.", "Make a prediction and run a fair test by changing only one thing."], {
          summary: ["Avant une expérience, l'élève prédit ce qui va se passer et explique pourquoi. Pour que le test soit juste, on ne change qu'une seule chose à la fois et on garde le reste pareil.", "Before an experiment, students predict what will happen and explain why. For a fair test, change only one thing at a time and keep everything else the same."],
          mustKnow: [["Prédiction : « Je pense que… parce que… ».", "Prediction: “I think… because…”."], ["Test juste : une seule chose change.", "Fair test: only one thing changes."], ["Répéter l'essai rend le résultat plus fiable.", "Repeating the trial makes the result more reliable."]],
          explanation: [["Pour savoir quelle balle rebondit le plus, on les lâche toutes de la même hauteur.", "To find which ball bounces highest, drop them all from the same height."], ["Une prédiction fausse n'est pas un échec : on apprend.", "A wrong prediction is not a failure: we learn."]],
          examples: [
            { problem: ["Quelle chose garder pareille pour comparer des avions en papier?", "What to keep the same to compare paper planes?"], steps: [["La façon de lancer.", "The way they are thrown."]], answer: ["La force et la hauteur du lancer", "Throw strength and height"] },
            { problem: ["On change le sol ET la balle. Test juste?", "We change the floor AND the ball. Fair test?"], steps: [["Deux choses changent.", "Two things change."]], answer: ["Non", "No"] },
          ],
          mistakes: [["Changer plusieurs choses à la fois.", "Changing several things at once."], ["Modifier sa prédiction après le résultat.", "Changing the prediction after the result."]],
          practice: [[["Une prédiction commence par…", "A prediction starts with…"], ["Je pense que…", "I think…"]], [["Combien de choses change-t-on dans un test juste?", "How many things change in a fair test?"], same("1")], [["Pourquoi répéter un essai?", "Why repeat a trial?"], ["Pour être plus sûr", "To be more certain"]], [["Plantes : on change la lumière. Que garder pareil?", "Plants: we change the light. Keep what the same?"], ["L'eau, le sol, la plante", "Water, soil, plant"]], [["Une prédiction fausse est-elle utile?", "Is a wrong prediction useful?"], ["Oui, on apprend", "Yes, we learn"]]],
          tips: [["Testez quel tissu sèche le plus vite, avec la même quantité d'eau.", "Test which fabric dries fastest, with the same amount of water."], ["Demandez toujours « pourquoi penses-tu ça? »", "Always ask “why do you think so?”"]],
        }),
      ],
    },
  ],

  "science-4": [
    {
      strand: STRAND,
      chapters: [
        chapter("debugging-events-4", ["Événements et débogage", "Events and debugging"], ["Programmer des réactions à des événements et trouver les erreurs (bogues).", "Program reactions to events and find errors (bugs)."], {
          summary: ["Un événement déclenche une action : « quand on clique sur le chat, il miaule ». Quand un programme ne fait pas ce qu'on veut, on le débogue : on teste étape par étape pour trouver l'erreur.", "An event triggers an action: “when the cat is clicked, it meows”. When a program does not do what we want, we debug it: test step by step to find the error."],
          mustKnow: [["Événement : clic, touche, son, début du jeu.", "Event: click, key press, sound, game start."], ["Bogue : erreur dans un programme.", "Bug: an error in a program."], ["Déboguer : tester, trouver, corriger, retester.", "Debugging: test, find, fix, test again."]],
          explanation: [["On lit le programme comme l'ordinateur, une ligne à la fois.", "Read the program like the computer does, one line at a time."], ["Changer une seule chose à la fois aide à trouver le bogue.", "Changing one thing at a time helps find the bug."]],
          examples: [
            { problem: ["« Quand la touche espace est pressée, saute. » Quel est l'événement?", "“When space is pressed, jump.” What is the event?"], steps: [["Ce qui déclenche l'action.", "What triggers the action."]], answer: ["Presser la touche espace", "Pressing space"] },
            { problem: ["Le personnage doit avancer de 10 mais recule. Bogue probable?", "The character should move 10 forward but moves back. Likely bug?"], steps: [["Le signe ou la direction est inversé.", "The sign or direction is reversed."]], answer: ["Valeur −10 au lieu de 10", "Value −10 instead of 10"] },
          ],
          mistakes: [["Tout réécrire au lieu de chercher l'erreur précise.", "Rewriting everything instead of finding the exact error."], ["Ne pas retester après une correction.", "Not retesting after a fix."]],
          practice: [[["Qu'est-ce qu'un bogue?", "What is a bug?"], ["Une erreur dans un programme", "An error in a program"]], [["Exemple d'événement?", "Example of an event?"], ["Un clic de souris", "A mouse click"]], [["Dernière étape du débogage?", "Last debugging step?"], ["Retester", "Test again"]], [["Comment lire un programme pour déboguer?", "How to read a program to debug?"], ["Ligne par ligne", "Line by line"]], [["Changer combien de choses à la fois?", "Change how many things at once?"], same("1")]],
          tips: [["Créez un petit jeu dans Scratch ensemble.", "Make a small game in Scratch together."], ["Félicitez l'enfant qui trouve un bogue : c'est une compétence!", "Praise your child for finding a bug: it's a skill!"]],
        }),
        chapter("variables-4", ["Contrôler les variables", "Controlling variables"], ["Identifier la variable manipulée, la variable observée et les variables contrôlées.", "Identify the manipulated, responding and controlled variables."], {
          summary: ["Dans une expérience, la variable manipulée est celle qu'on change, la variable observée (dépendante) est celle qu'on mesure, et les variables contrôlées sont gardées identiques pour un test juste.", "In an experiment, the manipulated variable is what we change, the responding (dependent) variable is what we measure, and the controlled variables stay the same for a fair test."],
          mustKnow: [["Manipulée : ce que je change.", "Manipulated: what I change."], ["Observée : ce que je mesure.", "Responding: what I measure."], ["Contrôlées : tout ce que je garde pareil.", "Controlled: everything I keep the same."]],
          explanation: [["Question d'expérience : « Est-ce que (manipulée) change (observée)? »", "Experiment question: “Does (manipulated) affect (responding)?”"], ["On écrit les variables avant de commencer.", "Write the variables before starting."]],
          examples: [
            { problem: ["La quantité de sel change-t-elle le temps de dissolution de la glace?", "Does the amount of salt change how fast ice melts?"], steps: [["On change le sel, on mesure le temps.", "Change the salt, measure the time."]], answer: ["Manipulée : sel; observée : temps de fonte", "Manipulated: salt; responding: melting time"] },
            { problem: ["Dans cette expérience, nomme une variable contrôlée.", "In that experiment, name a controlled variable."], steps: [["Ce qui doit rester identique.", "What must stay the same."]], answer: ["Taille des glaçons", "Ice cube size"] },
          ],
          mistakes: [["Inverser variable manipulée et observée.", "Swapping manipulated and responding variables."], ["Oublier de contrôler la température de départ.", "Forgetting to control the starting temperature."]],
          practice: [[["On change la hauteur d'une rampe et on mesure la distance de la voiture. Manipulée?", "We change a ramp's height and measure the car's distance. Manipulated?"], ["La hauteur", "The height"]], [["Même exemple : observée?", "Same example: responding?"], ["La distance", "The distance"]], [["Même exemple : une variable contrôlée?", "Same example: a controlled variable?"], ["La même voiture", "The same car"]], [["Autre nom de la variable observée?", "Another name for the responding variable?"], ["Dépendante", "Dependent"]], [["Pourquoi contrôler des variables?", "Why control variables?"], ["Pour un test juste", "For a fair test"]]],
          tips: [["Faites une expérience de rampe avec des petites voitures.", "Do a ramp experiment with toy cars."], ["Demandez de nommer les 3 types de variables avant chaque essai.", "Ask for the 3 variable types before each trial."]],
        }),
      ],
    },
  ],

  "science-5": [
    {
      strand: STRAND,
      chapters: [
        chapter("variables-data-5", ["Variables et données en programmation", "Variables and data in programming"], ["Utiliser des variables pour stocker et modifier des données dans un programme.", "Use variables to store and change data in a program."], {
          summary: ["En programmation, une variable est une « boîte » avec un nom qui garde une valeur : le score d'un jeu, le nombre de vies. Le programme peut lire cette valeur et la modifier.", "In programming, a variable is a named “box” that holds a value: a game score, the number of lives. The program can read the value and change it."],
          mustKnow: [["Variable = nom + valeur.", "Variable = name + value."], ["« score ← score + 1 » ajoute 1 au score.", "“score ← score + 1” adds 1 to the score."], ["On initialise une variable au début (score = 0).", "Initialize a variable at the start (score = 0)."]],
          explanation: [["Sans initialisation, le score pourrait commencer n'importe où.", "Without initializing, the score could start anywhere."], ["On combine variables, conditions et boucles dans un jeu.", "Games combine variables, conditions and loops."]],
          examples: [
            { problem: ["vies = 3; on perd 1 vie deux fois. vies?", "lives = 3; lose 1 life twice. lives?"], steps: [same("3 − 1 − 1")], answer: same("1") },
            { problem: ["score = 0; répète 5 fois : score ← score + 10. score?", "score = 0; repeat 5 times: score ← score + 10. score?"], steps: [same("5 × 10")], answer: same("50") },
          ],
          mistakes: [["Oublier de remettre le score à 0 au début.", "Forgetting to reset the score to 0."], ["Confondre le nom de la variable et sa valeur.", "Confusing the variable's name with its value."]],
          practice: [[["x = 4; x ← x × 2. x?", "x = 4; x ← x × 2. x?"], same("8")], [["Qu'est-ce qu'une variable?", "What is a variable?"], ["Une boîte nommée qui garde une valeur", "A named box that holds a value"]], [["pièces = 10; on dépense 3. pièces?", "coins = 10; spend 3. coins?"], same("7")], [["Pourquoi initialiser?", "Why initialize?"], ["Pour partir d'une valeur connue", "To start from a known value"]], [["Répète 3 fois : n ← n + 2, n = 1 au départ. n?", "Repeat 3 times: n ← n + 2, starting n = 1. n?"], same("7")]],
          tips: [["Construisez un compteur de points dans Scratch.", "Build a point counter in Scratch."], ["Parlez des variables dans les jeux préférés de l'enfant.", "Talk about variables in your child's favourite games."]],
        }),
        chapter("data-conclusions-5", ["Analyser des données et conclure", "Analyzing data and drawing conclusions"], ["Organiser des résultats en tableaux et graphiques et formuler une conclusion appuyée.", "Organize results in tables and graphs and write a supported conclusion."], {
          summary: ["Après l'expérience, l'élève organise ses mesures dans un tableau, choisit un graphique, repère une tendance et écrit une conclusion qui répond à la question en s'appuyant sur les données.", "After the experiment, students organize measurements in a table, choose a graph, spot a trend and write a conclusion that answers the question using the data."],
          mustKnow: [["Tableau : variable manipulée à gauche, observée à droite.", "Table: manipulated variable on the left, responding on the right."], ["Conclusion : « Les données montrent que… ».", "Conclusion: “The data shows that…”."], ["On mentionne les sources d'erreur possibles.", "Mention possible sources of error."]],
          explanation: [["Une tendance : quand X augmente, Y augmente (ou diminue).", "A trend: as X increases, Y increases (or decreases)."], ["Une conclusion ne dépasse pas ce que montrent les données.", "A conclusion does not go beyond what the data shows."]],
          examples: [
            { problem: ["Hauteur de rampe 10, 20, 30 cm; distance 50, 90, 130 cm. Tendance?", "Ramp height 10, 20, 30 cm; distance 50, 90, 130 cm. Trend?"], steps: [["Les deux augmentent ensemble.", "Both increase together."]], answer: ["Plus la rampe est haute, plus la voiture va loin", "The higher the ramp, the farther the car goes"] },
            { problem: ["Une mesure semble très différente. Que faire?", "One measurement looks very different. What to do?"], steps: [["Vérifier ou refaire l'essai.", "Check or redo the trial."]], answer: ["Répéter l'essai", "Repeat the trial"] },
          ],
          mistakes: [["Conclure avant d'avoir assez d'essais.", "Concluding before enough trials."], ["Écrire une conclusion qui ne répond pas à la question.", "Writing a conclusion that does not answer the question."]],
          practice: [[["Une conclusion commence souvent par…", "A conclusion often starts with…"], ["Les données montrent que…", "The data shows that…"]], [["Graphique pour une tendance dans le temps?", "Graph for a trend over time?"], ["Ligne brisée", "Line graph"]], [["Nomme une source d'erreur.", "Name a source of error."], ["Mesure imprécise", "Imprecise measurement"]], [["Où va la variable manipulée dans un tableau?", "Where does the manipulated variable go in a table?"], ["Première colonne", "First column"]], [["La conclusion doit répondre à…", "The conclusion must answer…"], ["La question de départ", "The starting question"]]],
          tips: [["Tracez un graphique de vos résultats sur papier quadrillé.", "Plot your results on grid paper."], ["Lisez ensemble la conclusion d'un article scientifique jeunesse.", "Read the conclusion of a kids' science article together."]],
        }),
      ],
    },
  ],

  "science-6": [
    {
      strand: STRAND,
      chapters: [
        chapter("abstraction-functions-6", ["Abstraction et fonctions", "Abstraction and functions"], ["Découper un problème en sous-problèmes et réutiliser du code avec des fonctions.", "Break a problem into sub-problems and reuse code with functions."], {
          summary: ["L'abstraction consiste à ne garder que l'essentiel; la décomposition, à découper un gros problème en petits. Une fonction (ou « bloc personnalisé ») regroupe des étapes qu'on peut réutiliser avec un seul nom.", "Abstraction means keeping only what matters; decomposition means breaking a big problem into small ones. A function (or “custom block”) groups steps you can reuse with one name."],
          mustKnow: [["Décomposer : diviser un problème en parties.", "Decompose: split a problem into parts."], ["Fonction : un bloc d'étapes nommé et réutilisable.", "Function: a named, reusable block of steps."], ["Paramètre : une valeur qu'on donne à la fonction (taille d'un carré).", "Parameter: a value given to the function (a square's size)."]],
          explanation: [["Une fonction « dessineCarré(taille) » évite de réécrire les mêmes étapes.", "A function “drawSquare(size)” avoids rewriting the same steps."], ["Une carte de métro est une abstraction : elle omet les détails inutiles.", "A subway map is an abstraction: it leaves out unneeded details."]],
          examples: [
            { problem: ["Décompose « préparer une fête ».", "Decompose “plan a party”."], steps: [["On liste les sous-tâches.", "List the sub-tasks."]], answer: ["Invités, nourriture, décorations, activités", "Guests, food, decorations, activities"] },
            { problem: ["dessineCarré(50) appelée 3 fois : combien de carrés?", "drawSquare(50) called 3 times: how many squares?"], steps: [["Une fonction = un carré par appel.", "One square per call."]], answer: same("3") },
          ],
          mistakes: [["Recopier le même code au lieu de créer une fonction.", "Copying code instead of making a function."], ["Une fonction qui fait trop de choses à la fois.", "A function that does too many things."]],
          practice: [[["Qu'est-ce qu'une fonction?", "What is a function?"], ["Un bloc d'étapes réutilisable", "A reusable block of steps"]], [["Paramètre de dessineCercle(rayon)?", "Parameter of drawCircle(radius)?"], ["Le rayon", "The radius"]], [["Exemple d'abstraction?", "Example of an abstraction?"], ["Une carte routière", "A road map"]], [["Décompose « faire ses devoirs ».", "Decompose “do homework”."], ["Matières, étapes, vérification", "Subjects, steps, checking"]], [["Avantage d'une fonction?", "Advantage of a function?"], ["Moins de répétition et moins d'erreurs", "Less repetition and fewer errors"]]],
          tips: [["Créez un « bloc personnalisé » dans Scratch.", "Create a “custom block” in Scratch."], ["Décomposez ensemble une tâche ménagère en étapes.", "Break a chore into steps together."]],
        }),
        chapter("hypothesis-sources-6", ["Hypothèse et sources fiables", "Hypotheses and reliable sources"], ["Formuler une hypothèse vérifiable et évaluer la fiabilité d'une source d'information.", "Write a testable hypothesis and judge whether an information source is reliable."], {
          summary: ["Une hypothèse est une explication possible qu'on peut tester : « Si…, alors…, parce que… ». L'élève apprend aussi à vérifier ses informations : qui a écrit le texte, quand, avec quelles preuves?", "A hypothesis is a possible explanation that can be tested: “If…, then…, because…”. Students also learn to check information: who wrote it, when, and with what evidence?"],
          mustKnow: [["Hypothèse : « Si…, alors…, parce que… ».", "Hypothesis: “If…, then…, because…”."], ["Une hypothèse doit pouvoir être testée.", "A hypothesis must be testable."], ["Source fiable : auteur connu, date récente, preuves, plusieurs sources d'accord.", "Reliable source: known author, recent date, evidence, several sources agree."]],
          explanation: [["Une hypothèse rejetée fait aussi avancer la science.", "A rejected hypothesis also moves science forward."], ["On compare au moins deux sources sérieuses.", "Compare at least two serious sources."]],
          examples: [
            { problem: ["Écris une hypothèse sur la lumière et la croissance des plantes.", "Write a hypothesis about light and plant growth."], steps: [["Format si-alors-parce que.", "If-then-because format."]], answer: ["Si une plante reçoit plus de lumière, alors elle grandira plus vite, parce qu'elle fabrique plus de nourriture.", "If a plant gets more light, then it will grow faster, because it makes more food."] },
            { problem: ["Un blogue anonyme sans date affirme un fait étonnant. Fiable?", "An anonymous, undated blog claims an amazing fact. Reliable?"], steps: [["Pas d'auteur, pas de date, pas de preuve.", "No author, no date, no evidence."]], answer: ["Peu fiable", "Not reliable"] },
          ],
          mistakes: [["Écrire une hypothèse impossible à tester.", "Writing an untestable hypothesis."], ["Croire la première page web trouvée.", "Trusting the first web page found."]],
          practice: [[["Une hypothèse doit être…", "A hypothesis must be…"], ["Testable", "Testable"]], [["Trois mots du format d'hypothèse?", "Three words of the hypothesis format?"], ["Si, alors, parce que", "If, then, because"]], [["Signe d'une source fiable?", "Sign of a reliable source?"], ["Auteur et preuves", "Author and evidence"]], [["Hypothèse rejetée : inutile?", "Rejected hypothesis: useless?"], ["Non, on apprend", "No, we learn"]], [["Combien de sources comparer au minimum?", "How many sources to compare at least?"], same("2")]],
          tips: [["Vérifiez ensemble une « info » virale sur deux sites sérieux.", "Check a viral “fact” on two serious sites together."], ["Faites écrire une hypothèse avant chaque expérience maison.", "Have your child write a hypothesis before each home experiment."]],
        }),
      ],
    },
  ],
};
