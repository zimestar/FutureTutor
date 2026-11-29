import { chapter, same } from "@/content/librarySheetBuilder";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — Mathematics 8 and 9: the remaining outcomes of the 7–9
 * program (number, patterns, shape and space, statistics and probability).
 * Drafts until a tutor reviews them.
 */

export const math89Additions: CourseAdditions = {
  "math-8": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("percents-ratios-rates-8", ["Pourcentages, rapports et taux", "Percents, ratios and rates"], ["Résoudre des problèmes avec des pourcentages (y compris plus de 100 %), des rapports et des taux.", "Solve problems with percents (including over 100%), ratios and rates."], {
          summary: ["En 8e année, on utilise les pourcentages au-delà de 100 % et les pourcentages fractionnaires (0,5 %), on compare des quantités avec des rapports (3 : 2) et on exprime des taux (km/h, $/kg) pour comparer des offres.", "In Grade 8, students use percents over 100% and fractional percents (0.5%), compare quantities with ratios (3:2) and express rates (km/h, $/kg) to compare offers."],
          mustKnow: [["150 % d'un nombre = 1,5 fois ce nombre.", "150% of a number = 1.5 times the number."], ["Un rapport compare des quantités de même nature : 3 : 2.", "A ratio compares quantities of the same kind: 3:2."], ["Un taux compare deux unités différentes; le taux unitaire est « pour 1 ».", "A rate compares two different units; the unit rate is “per 1”."]],
          explanation: [["Pourcentage → décimal : diviser par 100 (12,5 % = 0,125).", "Percent → decimal: divide by 100 (12.5% = 0.125)."], ["Rapports équivalents : multiplier ou diviser les deux termes par le même nombre.", "Equivalent ratios: multiply or divide both terms by the same number."]],
          examples: [
            { problem: ["Un prix augmente de 30 %. Ancien prix : 80 $. Nouveau prix?", "A price rises by 30%. Old price: $80. New price?"], steps: [["130 % de 80 = 1,3 × 80.", "130% of 80 = 1.3 × 80."]], answer: ["104 $", "$104"] },
            { problem: ["450 km en 5 h. Taux unitaire?", "450 km in 5 h. Unit rate?"], steps: [["450 ÷ 5.", "450 ÷ 5."]], answer: same("90 km/h") },
          ],
          mistakes: [["Croire qu'un pourcentage ne peut pas dépasser 100 %.", "Believing a percent cannot exceed 100%."], ["Comparer des taux sans les ramener à la même unité.", "Comparing rates without converting to the same unit."]],
          practice: [[["200 % de 15?", "200% of 15?"], same("30")], [["0,5 % de 400?", "0.5% of 400?"], same("2")], [["Simplifie 12 : 18.", "Simplify 12:18."], same("2 : 3")], [["6 $ pour 4 kg : taux unitaire?", "$6 for 4 kg: unit rate?"], ["1,50 $/kg", "$1.50/kg"]], [["Recette 2 tasses de farine pour 3 œufs. Pour 9 œufs?", "Recipe 2 cups flour for 3 eggs. For 9 eggs?"], ["6 tasses", "6 cups"]]],
          tips: [["Comparez le prix au kilo de deux produits à l'épicerie.", "Compare price per kilo of two products at the store."], ["Calculez ensemble une hausse de prix en pourcentage.", "Work out a price increase as a percent together."]],
        }),
        chapter("fraction-operations-8", ["Multiplier et diviser des fractions", "Multiplying and dividing fractions"], ["Multiplier et diviser des fractions et des nombres fractionnaires.", "Multiply and divide fractions and mixed numbers."], {
          summary: ["Pour multiplier des fractions, on multiplie numérateurs et dénominateurs. Pour diviser, on multiplie par l'inverse de la deuxième fraction. Les nombres fractionnaires se transforment d'abord en fractions impropres.", "To multiply fractions, multiply numerators and denominators. To divide, multiply by the reciprocal of the second fraction. Mixed numbers are first turned into improper fractions."],
          mustKnow: [["a/b × c/d = (a × c)/(b × d).", "a/b × c/d = (a × c)/(b × d)."], ["Diviser par une fraction = multiplier par son inverse.", "Dividing by a fraction = multiplying by its reciprocal."], ["2 ½ = 5/2 avant de calculer.", "2 ½ = 5/2 before calculating."]],
          explanation: [["On simplifie avant de multiplier pour garder de petits nombres.", "Simplify before multiplying to keep numbers small."], ["Diviser par ½ revient à doubler : combien de moitiés dans 3? 6.", "Dividing by ½ means doubling: how many halves in 3? 6."]],
          examples: [
            { problem: same("2/3 × 9/10"), steps: [["On simplifie : 2/10 = 1/5 et 9/3 = 3.", "Simplify: 2/10 = 1/5 and 9/3 = 3."], ["1 × 3 / (1 × 5).", "1 × 3 / (1 × 5)."]], answer: same("3/5") },
            { problem: same("1 ½ ÷ 3/4"), steps: [["3/2 × 4/3 = 12/6.", "3/2 × 4/3 = 12/6."]], answer: same("2") },
          ],
          mistakes: [["Inverser la première fraction au lieu de la deuxième.", "Flipping the first fraction instead of the second."], ["Multiplier les parties entières et fractionnaires séparément.", "Multiplying whole and fraction parts separately."]],
          practice: [[same("3/4 × 2/5"), same("3/10")], [same("5/6 ÷ 5/12"), same("2")], [same("2 ⅓ × 3"), same("7")], [same("4 ÷ 2/3"), same("6")], [["Combien de portions de ¾ tasse dans 6 tasses?", "How many ¾-cup servings in 6 cups?"], same("8")]],
          tips: [["Utilisez une recette : la moitié des 2/3 de tasse?", "Use a recipe: half of 2/3 of a cup?"], ["Dessinez des barres de fraction pour visualiser.", "Draw fraction bars to visualize."]],
        }),
      ],
    },
    {
      strand: ["Forme et espace", "Shape and space"],
      chapters: [
        chapter("surface-area-volume-8", ["Aire totale et volume des prismes et cylindres", "Surface area and volume of prisms and cylinders"], ["Calculer l'aire totale et le volume de prismes droits et de cylindres.", "Find the surface area and volume of right prisms and cylinders."], {
          summary: ["Le développement d'un solide (son « patron ») montre toutes ses faces : leur somme donne l'aire totale. Le volume d'un prisme ou d'un cylindre est l'aire de la base multipliée par la hauteur.", "A net shows all the faces of an object: their sum gives the surface area. The volume of a prism or cylinder is the area of the base times the height."],
          mustKnow: [["Volume = aire de la base × hauteur.", "Volume = area of base × height."], ["Cylindre : V = πr²h; aire totale = 2πr² + 2πrh.", "Cylinder: V = πr²h; surface area = 2πr² + 2πrh."], ["Aire en unités², volume en unités³.", "Area in units², volume in units³."]],
          explanation: [["La partie courbe d'un cylindre, déroulée, est un rectangle de longueur 2πr.", "The curved part of a cylinder, unrolled, is a rectangle of length 2πr."], ["Pour un prisme à base triangulaire : aire du triangle × longueur.", "For a triangular prism: triangle area × length."]],
          examples: [
            { problem: ["Cylindre r = 3 cm, h = 10 cm. Volume?", "Cylinder r = 3 cm, h = 10 cm. Volume?"], steps: [["π × 3² × 10 = 90π.", "π × 3² × 10 = 90π."]], answer: ["≈ 282,7 cm³", "≈ 282.7 cm³"] },
            { problem: ["Prisme rectangulaire 4 × 3 × 5 cm. Aire totale?", "Rectangular prism 4 × 3 × 5 cm. Surface area?"], steps: [["2(4×3) + 2(4×5) + 2(3×5) = 24 + 40 + 30.", "2(4×3) + 2(4×5) + 2(3×5) = 24 + 40 + 30."]], answer: same("94 cm²") },
          ],
          mistakes: [["Utiliser le diamètre au lieu du rayon.", "Using the diameter instead of the radius."], ["Oublier une des deux bases dans l'aire totale.", "Forgetting one of the two bases in the surface area."]],
          practice: [[["Volume prisme 2 × 5 × 6 cm?", "Volume of 2 × 5 × 6 cm prism?"], same("60 cm³")], [["Aire totale d'un cube d'arête 4 cm?", "Surface area of a cube with 4 cm edges?"], same("96 cm²")], [["Volume cylindre r = 2 m, h = 5 m (en π)?", "Cylinder volume r = 2 m, h = 5 m (in π)?"], same("20π m³")], [["Prisme triangulaire : base triangle b = 6, h = 4, longueur 10. Volume?", "Triangular prism: base triangle b = 6, h = 4, length 10. Volume?"], ["120 unités³", "120 units³"]], [["Unité d'un volume en cm?", "Unit of a volume in cm?"], same("cm³")]],
          tips: [["Calculez le volume d'une boîte de céréales et d'une canette.", "Find the volume of a cereal box and a can."], ["Dépliez une boîte en carton pour voir son développement.", "Unfold a cardboard box to see its net."]],
        }),
        chapter("tessellations-views-8", ["Vues de solides et dallages", "3-D views and tessellations"], ["Dessiner les vues d'un objet et créer des dallages à l'aide de transformations.", "Draw views of objects and create tessellations using transformations."], {
          summary: ["Un objet 3D se représente par ses vues de face, de côté et de dessus. Un dallage (tessellation) recouvre une surface sans trou ni chevauchement à l'aide de figures répétées par translation, rotation ou réflexion.", "A 3-D object is shown by its front, side and top views. A tessellation covers a surface with no gaps or overlaps using shapes repeated by translation, rotation or reflection."],
          mustKnow: [["Vues : face, côté (droite), dessus.", "Views: front, side (right), top."], ["Un polygone pave le plan si ses angles autour d'un point totalisent 360°.", "A polygon tiles the plane if its angles around a point total 360°."], ["Triangles, carrés et hexagones réguliers pavent le plan; les pentagones réguliers, non.", "Regular triangles, squares and hexagons tile; regular pentagons do not."]],
          explanation: [["L'hexagone régulier a des angles de 120° : 3 × 120° = 360°.", "A regular hexagon has 120° angles: 3 × 120° = 360°."], ["Les œuvres d'Escher utilisent des dallages par transformations.", "Escher's artworks use tessellations made by transformations."]],
          examples: [
            { problem: ["Le pentagone régulier (108°) pave-t-il le plan?", "Does a regular pentagon (108°) tile the plane?"], steps: [["360 ÷ 108 n'est pas un entier.", "360 ÷ 108 is not a whole number."]], answer: ["Non", "No"] },
            { problem: ["Combien de carrés autour d'un sommet dans un dallage?", "How many squares meet at a vertex in a tiling?"], steps: [["360 ÷ 90.", "360 ÷ 90."]], answer: same("4") },
          ],
          mistakes: [["Confondre vue de côté et vue de face.", "Mixing up side and front views."], ["Laisser des espaces dans un dallage.", "Leaving gaps in a tessellation."]],
          practice: [[["Combien de triangles équilatéraux autour d'un sommet?", "How many equilateral triangles meet at a vertex?"], same("6")], [["L'octogone régulier (135°) pave-t-il seul?", "Does a regular octagon (135°) tile alone?"], ["Non", "No"]], [["Trois vues usuelles d'un objet?", "Three usual views of an object?"], ["Face, côté, dessus", "Front, side, top"]], [["Transformation qui fait glisser une figure?", "Transformation that slides a shape?"], ["Translation", "Translation"]], [["Un dallage peut-il avoir des chevauchements?", "Can a tessellation have overlaps?"], ["Non", "No"]]],
          tips: [["Observez les motifs de carrelage d'une salle de bain.", "Look at bathroom tile patterns."], ["Construisez un objet en cubes et dessinez ses trois vues.", "Build an object from cubes and draw its three views."]],
        }),
      ],
    },
    {
      strand: ["Statistique et probabilité", "Statistics and probability"],
      chapters: [
        chapter("data-displays-8", ["Critiquer des représentations de données", "Critiquing data displays"], ["Choisir et évaluer des graphiques, et repérer ceux qui induisent en erreur.", "Choose and evaluate graphs, and spot misleading ones."], {
          summary: ["Chaque graphique a ses forces : bandes pour comparer, ligne brisée pour une évolution, diagramme circulaire pour des parties d'un tout. L'élève apprend à repérer les échelles trompeuses, les images disproportionnées et les données manquantes.", "Each graph has strengths: bars to compare, lines for change over time, circle graphs for parts of a whole. Students learn to spot misleading scales, oversized pictures and missing data."],
          mustKnow: [["Diagramme circulaire : les parties totalisent 100 %.", "Circle graph: the parts total 100%."], ["Un axe tronqué amplifie les écarts.", "A truncated axis exaggerates differences."], ["Un pictogramme agrandi en 2D exagère la quantité.", "A picture enlarged in 2-D exaggerates the amount."]],
          explanation: [["On demande : qui a fait le graphique et dans quel but?", "Ask: who made the graph and why?"], ["Comparer les intervalles : sont-ils réguliers?", "Compare intervals: are they even?"]],
          examples: [
            { problem: ["Un axe va de 95 à 100 pour des ventes de 96 et 99. Problème?", "An axis runs from 95 to 100 for sales of 96 and 99. Problem?"], steps: [["L'écart réel est petit (3 %) mais semble énorme.", "The real gap is small (3%) but looks huge."]], answer: ["Axe tronqué trompeur", "Misleading truncated axis"] },
            { problem: ["Parts d'un budget mensuel : quel graphique?", "Parts of a monthly budget: which graph?"], steps: [["Parties d'un tout.", "Parts of a whole."]], answer: ["Diagramme circulaire", "Circle graph"] },
          ],
          mistakes: [["Juger un graphique sans lire les axes.", "Judging a graph without reading the axes."], ["Utiliser un diagramme circulaire pour une évolution dans le temps.", "Using a circle graph for change over time."]],
          practice: [[["Graphique pour comparer 5 sports préférés?", "Graph to compare 5 favourite sports?"], ["Diagramme à bandes", "Bar graph"]], [["Total des secteurs d'un diagramme circulaire?", "Total of circle graph sectors?"], ["100 %", "100%"]], [["Graphique pour le prix de l'essence sur un an?", "Graph for gas prices over a year?"], ["Ligne brisée", "Line graph"]], [["Une échelle 0, 10, 20, 50, 100 : problème?", "A scale 0, 10, 20, 50, 100: problem?"], ["Intervalles irréguliers", "Uneven intervals"]], [["Question clé devant un graphique publicitaire?", "Key question about an ad graph?"], ["Qui l'a fait et pourquoi?", "Who made it and why?"]]],
          tips: [["Analysez ensemble un graphique vu dans les nouvelles.", "Analyze a graph from the news together."], ["Faites deux versions du même graphique, une honnête et une trompeuse.", "Make two versions of the same graph, one honest and one misleading."]],
        }),
        chapter("independent-events-8", ["Probabilité d'événements indépendants", "Probability of independent events"], ["Calculer la probabilité de deux événements indépendants.", "Find the probability of two independent events."], {
          summary: ["Deux événements sont indépendants si l'un n'influence pas l'autre (lancer une pièce et un dé). On trouve la probabilité des deux en multipliant leurs probabilités, ou en comptant les issues dans un tableau ou un arbre.", "Two events are independent if one does not affect the other (tossing a coin and rolling a die). The probability of both is found by multiplying their probabilities, or by counting outcomes in a table or tree diagram."],
          mustKnow: [["P(A et B) = P(A) × P(B) si indépendants.", "P(A and B) = P(A) × P(B) if independent."], ["Une pièce et un dé : 2 × 6 = 12 issues.", "A coin and a die: 2 × 6 = 12 outcomes."], ["Une probabilité est entre 0 et 1.", "A probability is between 0 and 1."]],
          explanation: [["Un arbre de probabilités montre toutes les combinaisons.", "A tree diagram shows every combination."], ["Probabilité théorique vs expérimentale : plus on fait d'essais, plus elles se rapprochent.", "Theoretical vs experimental probability: the more trials, the closer they get."]],
          examples: [
            { problem: ["P(face et un 6)?", "P(heads and a 6)?"], steps: [["1/2 × 1/6.", "1/2 × 1/6."]], answer: same("1/12") },
            { problem: ["Deux pièces : P(deux piles)?", "Two coins: P(two tails)?"], steps: [["1/2 × 1/2.", "1/2 × 1/2."]], answer: same("1/4") },
          ],
          mistakes: [["Additionner au lieu de multiplier.", "Adding instead of multiplying."], ["Croire qu'après 5 piles, face est « plus probable ».", "Believing heads is “due” after 5 tails."]],
          practice: [[["P(pair au dé et face)?", "P(even on a die and heads)?"], same("1/4")], [["Issues pour 2 dés?", "Outcomes for 2 dice?"], same("36")], [["P(6 et 6) avec deux dés?", "P(6 and 6) with two dice?"], same("1/36")], [["Une roulette à 4 couleurs et une pièce : P(rouge et face)?", "A 4-colour spinner and a coin: P(red and heads)?"], same("1/8")], [["Les tirages avec remise sont-ils indépendants?", "Are draws with replacement independent?"], ["Oui", "Yes"]]],
          tips: [["Lancez une pièce et un dé 50 fois et comparez à la théorie.", "Toss a coin and roll a die 50 times and compare to theory."], ["Discutez de « l'erreur du joueur » au casino ou à la loterie.", "Discuss the “gambler's fallacy” with lotteries."]],
        }),
      ],
    },
  ],

  "math-9": [
    {
      strand: ["Le nombre", "Number"],
      chapters: [
        chapter("roots-order-operations-9", ["Racines carrées et priorité des opérations", "Square roots and order of operations"], ["Trouver la racine carrée de nombres rationnels et appliquer la priorité des opérations.", "Find square roots of rational numbers and apply the order of operations."], {
          summary: ["Un nombre rationnel est un carré parfait si sa racine est rationnelle (√0,25 = 0,5; √(4/9) = 2/3). Sinon, on estime la racine entre deux carrés parfaits. Les calculs avec nombres rationnels suivent la priorité des opérations.", "A rational number is a perfect square if its root is rational (√0.25 = 0.5; √(4/9) = 2/3). Otherwise, estimate the root between two perfect squares. Calculations with rational numbers follow the order of operations."],
          mustKnow: [["Priorité : parenthèses, exposants, × et ÷ (gauche à droite), + et − (gauche à droite).", "Order: brackets, exponents, × and ÷ (left to right), + and − (left to right)."], ["√(a/b) = √a / √b.", "√(a/b) = √a / √b."], ["√20 est entre √16 = 4 et √25 = 5.", "√20 is between √16 = 4 and √25 = 5."]],
          explanation: [["Avec des négatifs, (−3)² = 9 mais −3² = −9.", "With negatives, (−3)² = 9 but −3² = −9."], ["Pour estimer : 20 est plus près de 16, donc √20 ≈ 4,5.", "To estimate: 20 is closer to 16, so √20 ≈ 4.5."]],
          examples: [
            { problem: ["√0,49", "√0.49"], steps: [["0,7 × 0,7 = 0,49.", "0.7 × 0.7 = 0.49."]], answer: ["0,7", "0.7"] },
            { problem: same("−2 + 3 × (−4)² ÷ 6"), steps: [["(−4)² = 16.", "(−4)² = 16."], ["3 × 16 = 48; 48 ÷ 6 = 8.", "3 × 16 = 48; 48 ÷ 6 = 8."], ["−2 + 8.", "−2 + 8."]], answer: same("6") },
          ],
          mistakes: [["Calculer de gauche à droite sans respecter la priorité.", "Calculating left to right without the order of operations."], ["Écrire √0,4 = 0,2.", "Writing √0.4 = 0.2."]],
          practice: [[same("√(9/16)"), same("3/4")], [["√1,44", "√1.44"], ["1,2", "1.2"]], [same("(−2)³ + 10 ÷ 5"), same("−6")], [["Entre quels entiers est √50?", "Between which integers is √50?"], ["7 et 8", "7 and 8"]], [same("4 − 6 × (1/2)"), same("1")]],
          tips: [["Faites vérifier les priorités avec une calculatrice scientifique.", "Have your teen check order of operations on a scientific calculator."], ["Estimez une racine avant de la calculer.", "Estimate a root before calculating it."]],
        }),
      ],
    },
    {
      strand: ["Régularités, forme et espace", "Patterns, shape and space"],
      chapters: [
        chapter("linear-relations-graphs-9", ["Relations linéaires et graphiques", "Linear relations and graphs"], ["Représenter une régularité par une équation linéaire, un tableau et un graphique.", "Represent a pattern with a linear equation, a table and a graph."], {
          summary: ["Une relation linéaire augmente (ou diminue) d'une quantité constante. On peut la décrire par une équation (y = 3x + 2), un tableau de valeurs ou une droite, et utiliser le graphique pour interpoler ou extrapoler.", "A linear relation increases (or decreases) by a constant amount. It can be described by an equation (y = 3x + 2), a table of values or a line, and the graph can be used to interpolate or extrapolate."],
          mustKnow: [["Dans y = 3x + 2, 3 est le taux de variation; 2 est la valeur quand x = 0.", "In y = 3x + 2, 3 is the rate of change; 2 is the value when x = 0."], ["Interpoler : lire entre les points; extrapoler : prolonger la droite.", "Interpolate: read between points; extrapolate: extend the line."], ["Droites horizontales y = a; verticales x = a.", "Horizontal lines y = a; vertical lines x = a."]],
          explanation: [["Dans un tableau, si y augmente toujours de 3 quand x augmente de 1, la relation est linéaire.", "In a table, if y always increases by 3 when x increases by 1, the relation is linear."], ["On trace au moins 3 points pour vérifier l'alignement.", "Plot at least 3 points to check they line up."]],
          examples: [
            { problem: ["Location : 20 $ + 5 $/h. Équation et coût pour 4 h?", "Rental: $20 + $5/h. Equation and cost for 4 h?"], steps: [["C = 5h + 20.", "C = 5h + 20."], ["5 × 4 + 20 = 40.", "5 × 4 + 20 = 40."]], answer: ["40 $", "$40"] },
            { problem: ["Tableau x : 0, 1, 2; y : 7, 5, 3. Équation?", "Table x: 0, 1, 2; y: 7, 5, 3. Equation?"], steps: [["y diminue de 2; départ 7.", "y decreases by 2; starts at 7."]], answer: same("y = −2x + 7") },
          ],
          mistakes: [["Confondre le taux de variation et la valeur initiale.", "Mixing up the rate of change and the starting value."], ["Relier des points de données discrètes par une droite continue sans réfléchir.", "Joining discrete data points with a solid line without thinking."]],
          practice: [[["y = 4x − 1 pour x = 3?", "y = 4x − 1 for x = 3?"], same("11")], [["Taux de variation de y = −x + 5?", "Rate of change of y = −x + 5?"], same("−1")], [["Équation d'une droite horizontale passant par (2, 6)?", "Equation of a horizontal line through (2, 6)?"], same("y = 6")], [["x : 0, 1, 2; y : 1, 4, 7. Équation?", "x: 0, 1, 2; y: 1, 4, 7. Equation?"], same("y = 3x + 1")], [["Taxi : 3 $ + 2 $/km. Coût pour 10 km?", "Taxi: $3 + $2/km. Cost for 10 km?"], ["23 $", "$23"]]],
          tips: [["Modélisez un forfait de téléphone ou un abonnement par une équation.", "Model a phone plan or subscription with an equation."], ["Utilisez un outil de graphique gratuit (Desmos) ensemble.", "Use a free graphing tool (Desmos) together."]],
        }),
        chapter("equations-inequalities-9", ["Équations et inéquations linéaires", "Linear equations and inequalities"], ["Résoudre des équations à coefficients rationnels et des inéquations linéaires.", "Solve equations with rational coefficients and linear inequalities."], {
          summary: ["L'élève résout des équations comme 0,5x + 3 = 2x − 6 ou 2(x − 1) = x/3, puis des inéquations (3x − 4 > 11) dont la solution est un ensemble de valeurs représenté sur une droite numérique.", "Students solve equations like 0.5x + 3 = 2x − 6 or 2(x − 1) = x/3, then inequalities (3x − 4 > 11) whose solution is a set of values shown on a number line."],
          mustKnow: [["On fait la même opération des deux côtés.", "Do the same operation to both sides."], ["Multiplier ou diviser une inéquation par un négatif inverse le sens.", "Multiplying or dividing an inequality by a negative flips the sign."], ["Cercle plein (≤, ≥) ou vide (<, >) sur la droite numérique.", "Closed dot (≤, ≥) or open dot (<, >) on the number line."]],
          explanation: [["Pour éliminer des fractions, on multiplie tout par le dénominateur commun.", "To clear fractions, multiply everything by the common denominator."], ["On vérifie une solution d'inéquation avec une valeur test.", "Check an inequality solution with a test value."]],
          examples: [
            { problem: same("3(x − 2) = x + 8"), steps: [["3x − 6 = x + 8.", "3x − 6 = x + 8."], ["2x = 14.", "2x = 14."]], answer: same("x = 7") },
            { problem: same("−2x + 5 ≤ 11"), steps: [["−2x ≤ 6.", "−2x ≤ 6."], ["On divise par −2 : le sens change.", "Divide by −2: the sign flips."]], answer: same("x ≥ −3") },
          ],
          mistakes: [["Oublier d'inverser le sens en divisant par un négatif.", "Forgetting to flip the sign when dividing by a negative."], ["Distribuer seulement au premier terme de la parenthèse.", "Distributing only to the first term in the brackets."]],
          practice: [[same("5x − 7 = 18"), same("x = 5")], [same("x/4 + 2 = 5"), same("x = 12")], [same("2(x + 3) = 4x − 2"), same("x = 4")], [same("3x − 4 > 11"), same("x > 5")], [same("−x + 2 < 6"), same("x > −4")]],
          tips: [["Demandez de vérifier chaque solution dans l'équation de départ.", "Ask your teen to check each solution in the original equation."], ["Traduisez des situations réelles : « au moins », « au plus ».", "Translate real situations: “at least”, “at most”."]],
        }),
        chapter("circle-geometry-9", ["Géométrie du cercle", "Circle geometry"], ["Utiliser les propriétés des angles inscrits, des cordes et des tangentes.", "Use properties of inscribed angles, chords and tangents."], {
          summary: ["Trois grandes propriétés : l'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc; la perpendiculaire au centre d'une corde passe par le centre; une tangente est perpendiculaire au rayon au point de contact.", "Three key properties: a central angle is twice the inscribed angle on the same arc; the perpendicular bisector of a chord passes through the centre; a tangent is perpendicular to the radius at the point of contact."],
          mustKnow: [["Angle au centre = 2 × angle inscrit (même arc).", "Central angle = 2 × inscribed angle (same arc)."], ["Un angle inscrit dans un demi-cercle vaut 90°.", "An inscribed angle in a semicircle is 90°."], ["Tangente ⟂ rayon au point de tangence.", "Tangent ⟂ radius at the point of tangency."]],
          explanation: [["Avec une tangente et un rayon, on obtient un triangle rectangle : Pythagore s'applique.", "A tangent and a radius make a right triangle: Pythagoras applies."], ["Des angles inscrits interceptant le même arc sont égaux.", "Inscribed angles on the same arc are equal."]],
          examples: [
            { problem: ["Angle au centre 110°. Angle inscrit sur le même arc?", "Central angle 110°. Inscribed angle on the same arc?"], steps: [["110 ÷ 2.", "110 ÷ 2."]], answer: same("55°") },
            { problem: ["Rayon 5 cm, distance du centre à un point extérieur 13 cm. Longueur de la tangente?", "Radius 5 cm, distance from centre to an outside point 13 cm. Tangent length?"], steps: [["√(13² − 5²) = √144.", "√(13² − 5²) = √144."]], answer: same("12 cm") },
          ],
          mistakes: [["Diviser par 2 dans le mauvais sens (inscrit → centre).", "Halving the wrong way (inscribed → central)."], ["Oublier l'angle droit entre tangente et rayon.", "Forgetting the right angle between tangent and radius."]],
          practice: [[["Angle inscrit 40°. Angle au centre?", "Inscribed angle 40°. Central angle?"], same("80°")], [["Angle inscrit dans un demi-cercle?", "Inscribed angle in a semicircle?"], same("90°")], [["Corde de 16 cm, rayon 10 cm. Distance du centre à la corde?", "16 cm chord, radius 10 cm. Distance from centre to chord?"], same("6 cm")], [["Angle entre tangente et rayon?", "Angle between tangent and radius?"], same("90°")], [["Deux angles inscrits sur le même arc : 35° et ?", "Two inscribed angles on the same arc: 35° and ?"], same("35°")]],
          tips: [["Tracez des cercles au compas et mesurez les angles au rapporteur.", "Draw circles with a compass and measure angles with a protractor."], ["Utilisez GeoGebra pour vérifier les propriétés en bougeant les points.", "Use GeoGebra to test the properties by moving points."]],
        }),
        chapter("symmetry-composite-area-9", ["Symétrie et aire de solides composés", "Symmetry and surface area of composite objects"], ["Reconnaître la symétrie (réflexion, rotation) et calculer l'aire totale de solides composés.", "Identify line and rotation symmetry and find the surface area of composite 3-D objects."], {
          summary: ["Une figure a une symétrie de réflexion si un axe la coupe en deux moitiés miroirs, et une symétrie de rotation d'ordre n si elle revient identique n fois en un tour. Pour un solide composé, on additionne les aires visibles en retirant les surfaces cachées par le collage.", "A shape has line symmetry if an axis splits it into mirror halves, and rotation symmetry of order n if it looks the same n times in one turn. For a composite object, add the visible areas and subtract surfaces hidden where pieces join."],
          mustKnow: [["Ordre de rotation : nombre de positions identiques en 360°.", "Order of rotation: number of matching positions in 360°."], ["Angle de rotation = 360° ÷ ordre.", "Angle of rotation = 360° ÷ order."], ["Aire composée : somme des aires − 2 × aire de chaque surface de contact.", "Composite area: sum of areas − 2 × each overlapping area."]],
          explanation: [["Un carré a 4 axes de symétrie et une rotation d'ordre 4.", "A square has 4 lines of symmetry and rotation of order 4."], ["Quand deux solides se touchent, chaque face de contact disparaît des deux solides.", "Where two solids touch, the contact face disappears from both."]],
          examples: [
            { problem: ["Ordre et angle de rotation d'un hexagone régulier?", "Order and angle of rotation of a regular hexagon?"], steps: [["6 positions; 360 ÷ 6.", "6 positions; 360 ÷ 6."]], answer: ["Ordre 6, 60°", "Order 6, 60°"] },
            { problem: ["Deux cubes d'arête 2 cm collés face à face. Aire totale?", "Two 2 cm cubes glued face to face. Surface area?"], steps: [["2 × 24 = 48.", "2 × 24 = 48."], ["48 − 2 × 4 = 40.", "48 − 2 × 4 = 40."]], answer: same("40 cm²") },
          ],
          mistakes: [["Retirer la surface de contact une seule fois.", "Subtracting the contact area only once."], ["Compter la position de départ deux fois dans l'ordre de rotation.", "Counting the starting position twice in the order of rotation."]],
          practice: [[["Axes de symétrie d'un triangle équilatéral?", "Lines of symmetry of an equilateral triangle?"], same("3")], [["Ordre de rotation d'un rectangle (non carré)?", "Rotation order of a (non-square) rectangle?"], same("2")], [["Angle de rotation d'ordre 5?", "Rotation angle for order 5?"], same("72°")], [["Lettre H : axes de symétrie?", "Letter H: lines of symmetry?"], same("2")], [["Trois cubes de 1 cm en ligne : aire totale?", "Three 1 cm cubes in a row: surface area?"], same("14 cm²")]],
          tips: [["Cherchez la symétrie dans les logos et les flocons.", "Look for symmetry in logos and snowflakes."], ["Empilez des boîtes et calculez l'emballage nécessaire.", "Stack boxes and work out the wrapping needed."]],
        }),
      ],
    },
    {
      strand: ["Statistique et probabilité", "Statistics and probability"],
      chapters: [
        chapter("data-collection-9", ["Collecte de données et probabilité dans la société", "Data collection and probability in society"], ["Évaluer les biais, choisir un échantillon et analyser l'usage des probabilités dans les décisions.", "Assess bias, choose a sample and analyze how probability is used in decisions."], {
          summary: ["Une étude fiable dépend de la façon dont les données sont recueillies : question neutre, échantillon représentatif, respect de la vie privée. Les probabilités servent à prendre des décisions (météo, assurances, sports), mais peuvent être mal interprétées.", "A reliable study depends on how data is collected: a neutral question, a representative sample, respect for privacy. Probability is used in decisions (weather, insurance, sports) but can be misread."],
          mustKnow: [["Population : tout le groupe; échantillon : la partie interrogée.", "Population: the whole group; sample: the part surveyed."], ["Biais : question orientée, échantillon non représentatif, moment mal choisi.", "Bias: leading question, unrepresentative sample, poor timing."], ["Échantillon aléatoire simple : chacun a la même chance d'être choisi.", "Simple random sample: everyone has the same chance of being chosen."]],
          explanation: [["« Ne pensez-vous pas que… » est une question orientée.", "“Don't you agree that…” is a leading question."], ["« 70 % de chance de pluie » ne garantit pas la pluie.", "“70% chance of rain” does not guarantee rain."]],
          examples: [
            { problem: ["Sonder les clients d'un gym sur l'importance du sport : biais?", "Surveying gym members on the importance of exercise: bias?"], steps: [["L'échantillon n'est pas représentatif de toute la population.", "The sample does not represent the whole population."]], answer: ["Oui, biais d'échantillonnage", "Yes, sampling bias"] },
            { problem: ["Échantillon aléatoire de 50 élèves sur 800?", "Random sample of 50 students out of 800?"], steps: [["Tirer 50 numéros au hasard dans la liste complète.", "Draw 50 random numbers from the full list."]], answer: ["Tirage au sort", "Random draw"] },
          ],
          mistakes: [["Généraliser à partir d'un petit groupe d'amis.", "Generalizing from a small group of friends."], ["Confondre probabilité élevée et certitude.", "Confusing high probability with certainty."]],
          practice: [[["Recensement ou échantillon : nombre d'habitants du Canada?", "Census or sample: Canada's population count?"], ["Recensement", "Census"]], [["« Aimez-vous notre excellent menu? » : problème?", "“Do you like our excellent menu?”: problem?"], ["Question orientée", "Leading question"]], [["Sonder à 14 h un jour de semaine sur le travail de nuit : biais?", "Survey at 2 p.m. on a weekday about night work: bias?"], ["Oui, moment mal choisi", "Yes, poor timing"]], [["30 % de chance de neige : probable ou peu probable?", "30% chance of snow: likely or unlikely?"], ["Peu probable", "Unlikely"]], [["Pourquoi protéger la vie privée dans un sondage?", "Why protect privacy in a survey?"], ["Pour des réponses honnêtes et respecter les gens", "For honest answers and respect"]]],
          tips: [["Analysez un sondage cité dans les nouvelles : qui a été interrogé?", "Analyze a poll in the news: who was asked?"], ["Parlez de la façon dont les assureurs utilisent les probabilités.", "Talk about how insurers use probability."]],
        }),
      ],
    },
  ],
};
