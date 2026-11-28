import { chapter, course, gradeLevel, LEARNALBERTA_MATH, same } from "@/content/librarySheetBuilder";

/** LIBRARY-3 — Alberta Mathematics (7–9), Grades 8 and 9. Draft sheets. */

const status79: [string, string] = [
  "Programme en vigueur, publié en 2016. Un nouveau programme de 7e à 9e année existe à l'état d'ébauche.",
  "Program in force, published 2016. A new Grades 7–9 program exists as a draft.",
];

export const albertaMath8 = course({
  slug: "math-8",
  subject: "math",
  grade: 8,
  title: ["Mathématiques 8e année", "Grade 8 Mathematics"],
  level: gradeLevel(8),
  officialName: ["Mathematics (7–9), Grade 8", "Mathematics (7–9), Grade 8"],
  officialStatus: status79,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("squares-roots", ["Carrés parfaits et racines carrées", "Perfect squares and square roots"], ["Reconnaître les carrés parfaits et estimer des racines carrées.", "Identify perfect squares and estimate square roots."], {
          summary: ["Un carré parfait est le produit d'un nombre entier par lui-même (49 = 7 × 7). La racine carrée fait l'inverse : √49 = 7. Pour un nombre qui n'est pas un carré parfait, on estime entre deux entiers.", "A perfect square is a whole number times itself (49 = 7 × 7). The square root does the reverse: √49 = 7. For a non-perfect square, estimate between two whole numbers."],
          mustKnow: [
            ["Carrés à connaître : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.", "Squares to know: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144."],
            ["√30 est entre √25 = 5 et √36 = 6, plus près de 5.", "√30 is between √25 = 5 and √36 = 6, closer to 5."],
            ["L'aire d'un carré est le carré de son côté; le côté est la racine de l'aire.", "A square's area is its side squared; the side is the square root of the area."],
          ],
          explanation: [
            ["Un carré parfait peut se dessiner comme un carré de petits carreaux.", "A perfect square can be drawn as a square of small tiles."],
            ["Pour estimer, on encadre le nombre entre les deux carrés parfaits les plus proches.", "To estimate, bracket the number between the two nearest perfect squares."],
          ],
          examples: [
            { problem: ["Estime √70.", "Estimate √70."], steps: [same("64 < 70 < 81, donc 8 < √70 < 9"), ["70 est plus près de 64 : environ 8,4.", "70 is closer to 64: about 8.4."]], answer: ["≈ 8,4", "≈ 8.4"] },
            { problem: ["Un jardin carré a une aire de 144 m². Côté?", "A square garden has an area of 144 m². Side?"], steps: [same("√144 = 12")], answer: same("12 m") },
          ],
          mistakes: [
            ["Diviser par 2 au lieu de prendre la racine (√64 = 32).", "Dividing by 2 instead of taking the root (√64 = 32)."],
            ["Penser que tout nombre a une racine entière.", "Thinking every number has a whole-number root."],
          ],
          practice: [
            [same("√81"), same("9")],
            [same("13²"), same("169")],
            [["Entre quels entiers est √50?", "Between which whole numbers is √50?"], ["7 et 8", "7 and 8"]],
            [["36 est-il un carré parfait?", "Is 36 a perfect square?"], ["Oui, 6 × 6.", "Yes, 6 × 6."]],
            [["Aire 225 cm² : côté du carré?", "Area 225 cm²: side of the square?"], same("15 cm")],
          ],
          tips: [
            ["Faites réciter les carrés de 1 à 15 en voiture.", "Have your teen recite squares from 1 to 15 in the car."],
            ["Demandez une estimation avant d'utiliser la calculatrice.", "Ask for an estimate before using the calculator."],
          ],
        }),
        chapter("integers-multiply", ["Multiplier et diviser des entiers", "Multiplying and dividing integers"], ["Multiplier et diviser des entiers relatifs et respecter la priorité des opérations.", "Multiply and divide integers and follow the order of operations."], {
          summary: ["En 8e année, on multiplie et on divise des entiers positifs et négatifs. La règle des signes indique si le résultat est positif ou négatif.", "In Grade 8, students multiply and divide positive and negative integers. The sign rules tell whether the result is positive or negative."],
          mustKnow: [
            ["Signes identiques → résultat positif : (−3) × (−4) = +12.", "Same signs → positive result: (−3) × (−4) = +12."],
            ["Signes différents → résultat négatif : (−20) ÷ 5 = −4.", "Different signs → negative result: (−20) ÷ 5 = −4."],
            ["Priorité : parenthèses, multiplications et divisions, puis additions et soustractions.", "Order: brackets, multiplication and division, then addition and subtraction."],
          ],
          explanation: [
            ["3 × (−4) signifie 3 groupes de −4 : −12.", "3 × (−4) means 3 groups of −4: −12."],
            ["On applique d'abord la règle pour le signe, puis on calcule les nombres.", "Apply the sign rule first, then calculate the numbers."],
          ],
          examples: [
            { problem: same("(−6) × (+7)"), steps: [["Signes différents : négatif. 6 × 7 = 42.", "Different signs: negative. 6 × 7 = 42."]], answer: same("−42") },
            { problem: same("(−8) + 12 ÷ (−3)"), steps: [same("12 ÷ (−3) = −4"), same("(−8) + (−4) = −12")], answer: same("−12") },
          ],
          mistakes: [
            ["Appliquer la règle de la multiplication à l'addition ((−3) + (−4) = +7).", "Applying the multiplication rule to addition ((−3) + (−4) = +7)."],
            ["Calculer de gauche à droite sans respecter la priorité.", "Working left to right without the order of operations."],
          ],
          practice: [
            [same("(−5) × (−9)"), same("+45")],
            [same("36 ÷ (−4)"), same("−9")],
            [same("(−2) × 3 × (−5)"), same("+30")],
            [same("(−48) ÷ (−6)"), same("+8")],
            [same("10 − 4 × (−2)"), same("18")],
          ],
          tips: [
            ["Faites expliquer la règle avec un exemple concret (dettes, températures).", "Have your teen explain the rule with a concrete example (debts, temperatures)."],
            ["Encouragez à écrire chaque étape sur une ligne.", "Encourage writing each step on its own line."],
          ],
        }),
      ],
    },
    {
      title: ["Régularités, forme et espace", "Patterns, shape and space"],
      chapters: [
        chapter("linear-equations-8", ["Équations linéaires", "Linear equations"], ["Résoudre des équations comme ax + b = c, a(x + b) = c et x/a + b = c.", "Solve equations such as ax + b = c, a(x + b) = c and x/a + b = c."], {
          summary: ["L'élève résout des équations à deux étapes et des équations avec parenthèses, en gardant l'équilibre des deux côtés.", "Students solve two-step equations and equations with brackets, keeping both sides balanced."],
          mustKnow: [
            ["On défait l'addition ou la soustraction en premier, puis la multiplication ou la division.", "Undo addition or subtraction first, then multiplication or division."],
            ["Avec des parenthèses, on peut distribuer : 3(x + 2) = 3x + 6.", "With brackets, distribute: 3(x + 2) = 3x + 6."],
            ["Les solutions peuvent être négatives ou fractionnaires.", "Solutions can be negative or fractions."],
          ],
          explanation: [
            ["3(x + 2) = 21 : on peut aussi diviser les deux côtés par 3 d'abord : x + 2 = 7.", "3(x + 2) = 21: you can also divide both sides by 3 first: x + 2 = 7."],
            ["On vérifie en remplaçant x dans l'équation de départ.", "Check by substituting x into the original equation."],
          ],
          examples: [
            { problem: same("4x − 7 = 13"), steps: [same("4x = 20"), same("x = 5")], answer: same("x = 5") },
            { problem: same("x/3 + 4 = 1"), steps: [same("x/3 = −3"), same("x = −9")], answer: same("x = −9") },
          ],
          mistakes: [
            ["Distribuer seulement au premier terme : 3(x + 2) = 3x + 2.", "Distributing to the first term only: 3(x + 2) = 3x + 2."],
            ["Perdre le signe négatif en changeant de côté.", "Losing the negative sign when moving terms."],
          ],
          practice: [
            [same("2x + 9 = 3"), same("x = −3")],
            [same("5(x − 1) = 30"), same("x = 7")],
            [same("x/4 − 2 = 3"), same("x = 20")],
            [same("−3x = 18"), same("x = −6")],
            [["Un forfait coûte 15 $ plus 4 $ par heure. Combien d'heures pour 39 $?", "A plan costs $15 plus $4 per hour. How many hours for $39?"], ["15 + 4h = 39, donc h = 6", "15 + 4h = 39, so h = 6"]],
          ],
          tips: [
            ["Demandez de dire à voix haute l'opération faite des deux côtés.", "Ask your teen to say aloud the operation done to both sides."],
            ["Une vérification de 10 secondes évite la plupart des erreurs.", "A 10-second check avoids most errors."],
          ],
        }),
        chapter("pythagorean-theorem", ["Le théorème de Pythagore", "The Pythagorean theorem"], ["Utiliser le théorème de Pythagore pour trouver un côté d'un triangle rectangle.", "Use the Pythagorean theorem to find a side of a right triangle."], {
          summary: ["Dans un triangle rectangle, le carré de l'hypoténuse (le plus long côté, face à l'angle droit) égale la somme des carrés des deux autres côtés : a² + b² = c².", "In a right triangle, the square of the hypotenuse (the longest side, opposite the right angle) equals the sum of the squares of the other two sides: a² + b² = c²."],
          mustKnow: [
            ["a² + b² = c², où c est l'hypoténuse.", "a² + b² = c², where c is the hypotenuse."],
            ["Pour un côté de l'angle droit : a² = c² − b².", "For a leg: a² = c² − b²."],
            ["Triplets connus : 3-4-5, 5-12-13, 6-8-10.", "Known triples: 3-4-5, 5-12-13, 6-8-10."],
          ],
          explanation: [
            ["On peut dessiner un carré sur chaque côté : l'aire du grand carré égale la somme des deux petites.", "Draw a square on each side: the big square's area equals the two smaller ones combined."],
            ["Le théorème sert aussi à vérifier si un triangle est rectangle.", "The theorem also checks whether a triangle is a right triangle."],
          ],
          examples: [
            { problem: ["Côtés de l'angle droit 6 cm et 8 cm : hypoténuse?", "Legs 6 cm and 8 cm: hypotenuse?"], steps: [same("36 + 64 = 100"), same("√100 = 10")], answer: same("10 cm") },
            { problem: ["Échelle de 5 m, pied à 3 m du mur. Hauteur atteinte?", "A 5 m ladder with its foot 3 m from the wall. How high does it reach?"], steps: [same("25 − 9 = 16"), same("√16 = 4")], answer: same("4 m") },
          ],
          mistakes: [
            ["Additionner les carrés quand on cherche un petit côté.", "Adding the squares when looking for a leg."],
            ["Oublier de prendre la racine carrée à la fin.", "Forgetting to take the square root at the end."],
          ],
          practice: [
            [["Côtés 5 et 12 : hypoténuse?", "Legs 5 and 12: hypotenuse?"], same("13")],
            [["Hypoténuse 10, un côté 6 : l'autre?", "Hypotenuse 10, one leg 6: the other?"], same("8")],
            [["7, 24, 25 forment-ils un triangle rectangle?", "Do 7, 24, 25 form a right triangle?"], ["Oui : 49 + 576 = 625.", "Yes: 49 + 576 = 625."]],
            [["Diagonale d'un rectangle 9 × 12?", "Diagonal of a 9 × 12 rectangle?"], same("15")],
            [["Côtés 2 et 3 : hypoténuse (arrondie au dixième)?", "Legs 2 and 3: hypotenuse (to the nearest tenth)?"], ["√13 ≈ 3,6", "√13 ≈ 3.6"]],
          ],
          tips: [
            ["Mesurez la diagonale d'un écran de télé et vérifiez avec le théorème.", "Measure a TV screen's diagonal and check it with the theorem."],
            ["Demandez de toujours repérer l'hypoténuse en premier.", "Ask your teen to always find the hypotenuse first."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath9 = course({
  slug: "math-9",
  subject: "math",
  grade: 9,
  title: ["Mathématiques 9e année", "Grade 9 Mathematics"],
  level: gradeLevel(9),
  officialName: ["Mathematics (7–9), Grade 9", "Mathematics (7–9), Grade 9"],
  officialStatus: status79,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("exponent-laws", ["Puissances et lois des exposants", "Powers and exponent laws"], ["Utiliser les lois des exposants entiers et la priorité des opérations.", "Use the laws of whole-number exponents and the order of operations."], {
          summary: ["Une puissance comme 2⁵ signifie 2 × 2 × 2 × 2 × 2 = 32. Les lois des exposants permettent de simplifier des produits et des quotients de puissances de même base.", "A power such as 2⁵ means 2 × 2 × 2 × 2 × 2 = 32. Exponent laws simplify products and quotients of powers with the same base."],
          mustKnow: [
            ["Produit : aᵐ × aⁿ = aᵐ⁺ⁿ.", "Product: aᵐ × aⁿ = aᵐ⁺ⁿ."],
            ["Quotient : aᵐ ÷ aⁿ = aᵐ⁻ⁿ; puissance d'une puissance : (aᵐ)ⁿ = aᵐⁿ.", "Quotient: aᵐ ÷ aⁿ = aᵐ⁻ⁿ; power of a power: (aᵐ)ⁿ = aᵐⁿ."],
            ["a⁰ = 1 (si a ≠ 0); (−2)⁴ = 16 mais −2⁴ = −16.", "a⁰ = 1 (if a ≠ 0); (−2)⁴ = 16 but −2⁴ = −16."],
          ],
          explanation: [
            ["2³ × 2⁴ = (2×2×2)(2×2×2×2) = 2⁷ : on compte les facteurs.", "2³ × 2⁴ = (2×2×2)(2×2×2×2) = 2⁷: count the factors."],
            ["Les parenthèses indiquent si le signe négatif fait partie de la base.", "Brackets show whether the negative sign is part of the base."],
          ],
          examples: [
            { problem: same("5² × 5³ ÷ 5⁴"), steps: [same("5⁵ ÷ 5⁴ = 5¹")], answer: same("5") },
            { problem: same("(3²)³ + 4⁰"), steps: [same("3⁶ = 729"), same("729 + 1 = 730")], answer: same("730") },
          ],
          mistakes: [
            ["Multiplier les bases : 2³ × 2⁴ = 4⁷.", "Multiplying the bases: 2³ × 2⁴ = 4⁷."],
            ["Penser que a⁰ = 0.", "Thinking a⁰ = 0."],
          ],
          practice: [
            [same("x⁴ × x⁵"), same("x⁹")],
            [same("7⁸ ÷ 7⁶"), same("49")],
            [same("(2³)²"), same("64")],
            [same("(−3)⁴"), same("81")],
            [same("−3⁴"), same("−81")],
          ],
          tips: [
            ["Demandez d'écrire la forme développée quand une loi est oubliée.", "Ask your teen to write the expanded form when a law is forgotten."],
            ["Les exposants reviennent en sciences (notation scientifique) : faites le lien.", "Exponents come back in science (scientific notation): make the link."],
          ],
        }),
        chapter("rational-numbers", ["Les nombres rationnels", "Rational numbers"], ["Comparer et effectuer des opérations sur des nombres rationnels (fractions et décimaux positifs et négatifs).", "Compare and operate on rational numbers (positive and negative fractions and decimals)."], {
          summary: ["Un nombre rationnel peut s'écrire comme une fraction d'entiers : −3/4, 0,5 ou 2 sont rationnels. En 9e année, on additionne, soustrait, multiplie et divise ces nombres en combinant les règles des fractions et des signes.", "A rational number can be written as a fraction of integers: −3/4, 0.5 and 2 are all rational. In Grade 9, students add, subtract, multiply and divide them by combining fraction and sign rules."],
          mustKnow: [
            ["−3/4 = (−3)/4 = 3/(−4).", "−3/4 = (−3)/4 = 3/(−4)."],
            ["Les règles des signes des entiers s'appliquent aux fractions et aux décimaux.", "Integer sign rules apply to fractions and decimals."],
            ["Diviser par une fraction revient à multiplier par son inverse.", "Dividing by a fraction is multiplying by its reciprocal."],
          ],
          explanation: [
            ["Pour additionner −1/2 + 2/3, on prend un dénominateur commun : −3/6 + 4/6 = 1/6.", "To add −1/2 + 2/3, use a common denominator: −3/6 + 4/6 = 1/6."],
            ["Sur une droite numérique, −0,75 est entre −1 et −0,5.", "On a number line, −0.75 is between −1 and −0.5."],
          ],
          examples: [
            { problem: same("(−2/3) × (9/4)"), steps: [same("−18/12 = −3/2")], answer: same("−3/2") },
            { problem: ["−1,5 − (−2,25)", "−1.5 − (−2.25)"], steps: [["−1,5 + 2,25 = 0,75", "−1.5 + 2.25 = 0.75"]], answer: ["0,75", "0.75"] },
          ],
          mistakes: [
            ["Additionner numérateurs et dénominateurs (1/2 + 1/3 = 2/5).", "Adding numerators and denominators (1/2 + 1/3 = 2/5)."],
            ["Oublier le signe en simplifiant.", "Dropping the sign when simplifying."],
          ],
          practice: [
            [same("−1/4 + 3/8"), same("1/8")],
            [same("(−3/5) ÷ (−6/10)"), same("1")],
            [["2,4 × (−0,5)", "2.4 × (−0.5)"], ["−1,2", "−1.2"]],
            [["Range : −0,4; −1/2; 0,1", "Order: −0.4, −1/2, 0.1"], ["−1/2 < −0,4 < 0,1", "−1/2 < −0.4 < 0.1"]],
            [same("5/6 − 4/3"), same("−1/2")],
          ],
          tips: [
            ["Faites estimer le signe et la taille du résultat avant le calcul.", "Have your teen estimate the sign and size before calculating."],
            ["Parlez de soldes bancaires avec des montants décimaux négatifs.", "Talk about bank balances with negative decimal amounts."],
          ],
        }),
      ],
    },
    {
      title: ["Régularités, forme et espace", "Patterns, shape and space"],
      chapters: [
        chapter("polynomials-9", ["Les polynômes", "Polynomials"], ["Additionner et soustraire des polynômes; multiplier et diviser un polynôme par un monôme.", "Add and subtract polynomials; multiply and divide a polynomial by a monomial."], {
          summary: ["Un polynôme est une somme de termes comme 3x² − 2x + 5. On regroupe les termes semblables (même variable, même exposant) pour additionner ou soustraire.", "A polynomial is a sum of terms such as 3x² − 2x + 5. Like terms (same variable, same exponent) are combined to add or subtract."],
          mustKnow: [
            ["Termes semblables : 4x et −7x; mais 4x et 4x² ne le sont pas.", "Like terms: 4x and −7x; but 4x and 4x² are not."],
            ["Soustraire un polynôme : on change le signe de chacun de ses termes.", "Subtracting a polynomial: change the sign of each of its terms."],
            ["2x(3x − 4) = 6x² − 8x.", "2x(3x − 4) = 6x² − 8x."],
          ],
          explanation: [
            ["Les tuiles algébriques (carrés x², bâtons x, petits carrés 1) aident à visualiser.", "Algebra tiles (x² squares, x rods, unit squares) help visualize."],
            ["Diviser par un monôme : on divise chaque terme. (6x² + 9x) ÷ 3x = 2x + 3.", "Dividing by a monomial: divide each term. (6x² + 9x) ÷ 3x = 2x + 3."],
          ],
          examples: [
            { problem: same("(2x² + 3x − 1) − (x² − 4x + 5)"), steps: [same("2x² + 3x − 1 − x² + 4x − 5"), same("x² + 7x − 6")], answer: same("x² + 7x − 6") },
            { problem: same("−3x(2x + 5)"), steps: [same("−6x² − 15x")], answer: same("−6x² − 15x") },
          ],
          mistakes: [
            ["Ne changer que le signe du premier terme en soustrayant.", "Changing only the first term's sign when subtracting."],
            ["Additionner les exposants en additionnant des termes (x + x = x²).", "Adding exponents when adding terms (x + x = x²)."],
          ],
          practice: [
            [same("(5x − 3) + (2x + 7)"), same("7x + 4")],
            [same("(4x² − x) − (x² + 2x)"), same("3x² − 3x")],
            [same("4x(x − 2)"), same("4x² − 8x")],
            [same("(12x² − 8x) ÷ 4x"), same("3x − 2")],
            [["Combien de termes dans 2x² − 5x + 1?", "How many terms in 2x² − 5x + 1?"], ["3 (trinôme)", "3 (trinomial)"]],
          ],
          tips: [
            ["Faites surligner les termes semblables de la même couleur.", "Have your teen highlight like terms in the same colour."],
            ["Vérifiez en remplaçant x par 1 des deux côtés.", "Check by replacing x with 1 on both sides."],
          ],
        }),
        chapter("similarity-scale", ["Similitude et échelle", "Similarity and scale"], ["Utiliser des figures semblables, des facteurs d'échelle et des proportions.", "Use similar figures, scale factors and proportions."], {
          summary: ["Deux figures sont semblables si elles ont la même forme : leurs angles correspondants sont égaux et leurs côtés sont proportionnels. Le facteur d'échelle indique combien de fois une figure est agrandie ou réduite.", "Two figures are similar if they have the same shape: corresponding angles are equal and sides are proportional. The scale factor tells how many times a figure is enlarged or reduced."],
          mustKnow: [
            ["Facteur d'échelle = longueur de l'image ÷ longueur d'origine.", "Scale factor = image length ÷ original length."],
            ["Facteur > 1 : agrandissement; < 1 : réduction.", "Factor > 1: enlargement; < 1: reduction."],
            ["On résout une proportion par produits croisés : a/b = c/d → ad = bc.", "Solve a proportion by cross-multiplying: a/b = c/d → ad = bc."],
          ],
          explanation: [
            ["Sur une carte à l'échelle 1 : 50 000, 1 cm représente 50 000 cm, soit 500 m.", "On a 1:50,000 map, 1 cm represents 50,000 cm, or 500 m."],
            ["Avec des triangles semblables, on peut mesurer la hauteur d'un arbre grâce à son ombre.", "With similar triangles, you can find a tree's height from its shadow."],
          ],
          examples: [
            { problem: ["Un rectangle de 4 × 6 est agrandi d'un facteur 2,5. Nouvelles dimensions?", "A 4 × 6 rectangle is enlarged by a factor of 2.5. New dimensions?"], steps: [["4 × 2,5 = 10; 6 × 2,5 = 15", "4 × 2.5 = 10; 6 × 2.5 = 15"]], answer: same("10 × 15") },
            { problem: ["Une personne de 1,8 m a une ombre de 2,4 m; un arbre a une ombre de 12 m. Hauteur de l'arbre?", "A 1.8 m person casts a 2.4 m shadow; a tree casts a 12 m shadow. Tree height?"], steps: [["h/12 = 1,8/2,4", "h/12 = 1.8/2.4"], ["h = 12 × 0,75 = 9", "h = 12 × 0.75 = 9"]], answer: same("9 m") },
          ],
          mistakes: [
            ["Additionner au lieu de multiplier par le facteur.", "Adding instead of multiplying by the factor."],
            ["Mal apparier les côtés correspondants.", "Matching the wrong corresponding sides."],
          ],
          practice: [
            [["Côté 5 cm devient 15 cm : facteur?", "A 5 cm side becomes 15 cm: factor?"], same("3")],
            [["Facteur 0,5 sur un côté de 18 m?", "Factor 0.5 on an 18 m side?"], same("9 m")],
            [same("x/8 = 3/4"), same("x = 6")],
            [["Échelle 1 : 100, 4 cm sur le plan = ? m", "Scale 1:100, 4 cm on the plan = ? m"], same("4 m")],
            [["Triangles semblables : 3-4-5 et 6-8-?", "Similar triangles: 3-4-5 and 6-8-?"], same("10")],
          ],
          tips: [
            ["Utilisez une carte routière pour calculer de vraies distances.", "Use a road map to calculate real distances."],
            ["Mesurez une ombre au soleil et estimez la hauteur d'un poteau.", "Measure a shadow in the sun and estimate a pole's height."],
          ],
        }),
      ],
    },
  ],
});
