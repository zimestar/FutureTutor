import { chapter, course, LEARNALBERTA_MATH, same } from "@/content/librarySheetBuilder";

/** LIBRARY-3 — Alberta senior high mathematics (20-1, 30-1, 20-2, 30-2, 31). Draft sheets. */

const hsStatus: [string, string] = ["Programme de mathématiques du secondaire 2e cycle en vigueur (2008).", "Senior high mathematics program in force (2008)."];

export const albertaMath201 = course({
  slug: "math-20-1",
  subject: "math",
  grade: 11,
  title: ["Mathématiques 20-1", "Mathematics 20-1"],
  level: ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"],
  officialName: same("Mathematics 20-1 (MAT2791)"),
  officialStatus: hsStatus,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Algèbre et nombre", "Algebra and number"],
      chapters: [
        chapter("sequences-series", ["Suites et séries", "Sequences and series"], ["Résoudre des problèmes de suites et séries arithmétiques et géométriques.", "Solve problems with arithmetic and geometric sequences and series."], {
          summary: ["Une suite arithmétique ajoute toujours la même différence d (2, 5, 8, 11…); une suite géométrique multiplie toujours par la même raison r (3, 6, 12, 24…). Une série est la somme des termes.", "An arithmetic sequence always adds the same difference d (2, 5, 8, 11…); a geometric sequence always multiplies by the same ratio r (3, 6, 12, 24…). A series is the sum of the terms."],
          mustKnow: [
            ["Arithmétique : tₙ = t₁ + (n − 1)d; Sₙ = n(t₁ + tₙ)/2.", "Arithmetic: tₙ = t₁ + (n − 1)d; Sₙ = n(t₁ + tₙ)/2."],
            ["Géométrique : tₙ = t₁ · rⁿ⁻¹; Sₙ = t₁(rⁿ − 1)/(r − 1).", "Geometric: tₙ = t₁ · rⁿ⁻¹; Sₙ = t₁(rⁿ − 1)/(r − 1)."],
            ["Série géométrique infinie (si |r| < 1) : S = t₁/(1 − r).", "Infinite geometric series (if |r| < 1): S = t₁/(1 − r)."],
          ],
          explanation: [
            ["Pour savoir le type, on vérifie si la différence ou le quotient entre termes consécutifs est constant.", "To identify the type, check whether the difference or the quotient between consecutive terms is constant."],
            ["Les intérêts composés et la demi-vie suivent des suites géométriques.", "Compound interest and half-life follow geometric sequences."],
          ],
          examples: [
            { problem: ["Trouve t₂₀ de 4, 7, 10, …", "Find t₂₀ of 4, 7, 10, …"], steps: [same("d = 3; t₂₀ = 4 + 19 × 3")], answer: same("61") },
            { problem: ["Somme des 6 premiers termes de 2, 6, 18, …", "Sum of the first 6 terms of 2, 6, 18, …"], steps: [same("r = 3; S₆ = 2(3⁶ − 1)/(3 − 1) = 728")], answer: same("728") },
          ],
          mistakes: [
            ["Utiliser n au lieu de n − 1 dans la formule du terme général.", "Using n instead of n − 1 in the general term formula."],
            ["Appliquer la somme infinie quand |r| ≥ 1.", "Using the infinite sum when |r| ≥ 1."],
          ],
          practice: [
            [["t₁₀ de 50, 46, 42, …", "t₁₀ of 50, 46, 42, …"], same("14")],
            [["t₇ de 5, 10, 20, …", "t₇ of 5, 10, 20, …"], same("320")],
            [["S₁₀ de 1 + 3 + 5 + …", "S₁₀ of 1 + 3 + 5 + …"], same("100")],
            [same("8 + 4 + 2 + 1 + … (infinie)"), same("16")],
            [["Une balle rebondit à 80 % de sa hauteur. Départ 10 m : hauteur après le 3e rebond?", "A ball bounces to 80% of its height. Starting at 10 m: height after the 3rd bounce?"], ["10 × 0,8³ = 5,12 m", "10 × 0.8³ = 5.12 m"]],
          ],
          tips: [
            ["Demandez d'écrire les 4 premiers termes avant d'appliquer une formule.", "Ask your teen to write the first 4 terms before using a formula."],
            ["Reliez au concret : épargne mensuelle, intérêts composés.", "Connect to real life: monthly savings, compound interest."],
          ],
        }),
        chapter("radicals-rational", ["Radicaux et expressions rationnelles", "Radicals and rational expressions"], ["Simplifier des radicaux et des expressions rationnelles et résoudre des équations qui en contiennent.", "Simplify radicals and rational expressions and solve equations containing them."], {
          summary: ["On simplifie √50 en 5√2 en sortant les carrés parfaits. Une expression rationnelle est une fraction de polynômes; on la simplifie en factorisant, en précisant les valeurs interdites.", "√50 simplifies to 5√2 by taking out perfect squares. A rational expression is a fraction of polynomials; it is simplified by factoring, stating the non-permissible values."],
          mustKnow: [
            ["√(ab) = √a · √b; on n'additionne que des radicaux semblables : 2√3 + 5√3 = 7√3.", "√(ab) = √a · √b; only like radicals add: 2√3 + 5√3 = 7√3."],
            ["Valeurs interdites : celles qui annulent un dénominateur.", "Non-permissible values: those that make a denominator zero."],
            ["Équation radicale : isoler le radical, élever au carré, puis vérifier (solutions parasites).", "Radical equation: isolate the radical, square, then check (extraneous roots)."],
          ],
          explanation: [
            ["(x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3, avec x ≠ 3.", "(x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3, with x ≠ 3."],
            ["Rationaliser : multiplier par √a/√a pour enlever le radical du dénominateur.", "Rationalize: multiply by √a/√a to clear the radical from the denominator."],
          ],
          examples: [
            { problem: same("√72 + √18"), steps: [same("6√2 + 3√2")], answer: same("9√2") },
            { problem: same("√(x + 5) = x − 1"), steps: [same("x + 5 = x² − 2x + 1"), ["x² − 3x − 4 = 0 → x = 4 ou x = −1", "x² − 3x − 4 = 0 → x = 4 or x = −1"], ["Vérification : x = −1 donne 2 = −2, rejeté.", "Check: x = −1 gives 2 = −2, rejected."]], answer: same("x = 4") },
          ],
          mistakes: [
            ["Simplifier des termes au lieu de facteurs : (x + 3)/3 ≠ x.", "Cancelling terms instead of factors: (x + 3)/3 ≠ x."],
            ["Oublier de vérifier les solutions d'une équation radicale.", "Forgetting to check solutions of a radical equation."],
          ],
          practice: [
            [same("√48"), same("4√3")],
            [same("3√5 × 2√10"), same("30√2")],
            [same("6/√3"), same("2√3")],
            [same("(x² + 5x + 6)/(x + 2)"), same("x + 3, x ≠ −2")],
            [same("√(2x + 3) = 5"), same("x = 11")],
          ],
          tips: [
            ["Faites lister les valeurs interdites avant de simplifier.", "Have your teen list non-permissible values before simplifying."],
            ["La vérification finale fait partie de la réponse, pas d'un extra.", "The final check is part of the answer, not an extra."],
          ],
        }),
      ],
    },
    {
      title: ["Relations, fonctions et trigonométrie", "Relations, functions and trigonometry"],
      chapters: [
        chapter("quadratics-20-1", ["Fonctions et équations quadratiques", "Quadratic functions and equations"], ["Analyser y = a(x − p)² + q et résoudre des équations quadratiques.", "Analyze y = a(x − p)² + q and solve quadratic equations."], {
          summary: ["Une fonction quadratique a pour graphique une parabole. Sous la forme y = a(x − p)² + q, le sommet est (p, q) et a indique l'ouverture. On résout ax² + bx + c = 0 par factorisation, complétion du carré ou formule quadratique.", "A quadratic function graphs as a parabola. In the form y = a(x − p)² + q, the vertex is (p, q) and a gives the opening. Solve ax² + bx + c = 0 by factoring, completing the square or the quadratic formula."],
          mustKnow: [
            ["a > 0 : ouverte vers le haut (minimum); a < 0 : vers le bas (maximum).", "a > 0: opens up (minimum); a < 0: opens down (maximum)."],
            ["x = (−b ± √(b² − 4ac)) / 2a.", "x = (−b ± √(b² − 4ac)) / 2a."],
            ["Discriminant b² − 4ac : > 0 deux racines, = 0 une, < 0 aucune réelle.", "Discriminant b² − 4ac: > 0 two roots, = 0 one, < 0 no real roots."],
          ],
          explanation: [
            ["Les zéros de la fonction sont les abscisses à l'origine de la parabole.", "The zeros of the function are the parabola's x-intercepts."],
            ["Compléter le carré transforme ax² + bx + c en forme sommet.", "Completing the square turns ax² + bx + c into vertex form."],
          ],
          examples: [
            { problem: ["Sommet et axe de y = −2(x − 3)² + 5", "Vertex and axis of y = −2(x − 3)² + 5"], steps: [["p = 3, q = 5; a < 0 donc maximum.", "p = 3, q = 5; a < 0 so a maximum."]], answer: ["Sommet (3, 5), axe x = 3, maximum 5", "Vertex (3, 5), axis x = 3, maximum 5"] },
            { problem: same("2x² − 3x − 2 = 0"), steps: [same("(2x + 1)(x − 2) = 0")], answer: ["x = −1/2 ou x = 2", "x = −1/2 or x = 2"] },
          ],
          mistakes: [
            ["Lire le sommet de y = (x + 4)² comme (4, 0) au lieu de (−4, 0).", "Reading the vertex of y = (x + 4)² as (4, 0) instead of (−4, 0)."],
            ["Oublier ± dans la formule.", "Forgetting ± in the formula."],
          ],
          practice: [
            [["Sommet de y = (x + 1)² − 7", "Vertex of y = (x + 1)² − 7"], same("(−1, −7)")],
            [same("x² − 5x + 6 = 0"), ["x = 2 ou x = 3", "x = 2 or x = 3"]],
            [same("x² + 4x + 1 = 0"), same("x = −2 ± √3")],
            [["Nombre de racines de x² + 2x + 5 = 0", "Number of roots of x² + 2x + 5 = 0"], ["Aucune réelle (discriminant −16)", "No real roots (discriminant −16)"]],
            [["Écris y = x² − 6x + 11 en forme sommet.", "Write y = x² − 6x + 11 in vertex form."], same("y = (x − 3)² + 2")],
          ],
          tips: [
            ["Un outil graphique gratuit (Desmos) permet de voir l'effet de a, p et q.", "A free graphing tool (Desmos) shows the effect of a, p and q."],
            ["Demandez quelle méthode est la plus rapide pour chaque équation.", "Ask which method is fastest for each equation."],
          ],
        }),
        chapter("trigonometry-20-1", ["Trigonométrie : angles en position standard, lois des sinus et cosinus", "Trigonometry: angles in standard position, sine and cosine laws"], ["Utiliser les angles en position standard et les lois des sinus et des cosinus.", "Use angles in standard position and the sine and cosine laws."], {
          summary: ["On étend la trigonométrie à tous les angles de 0° à 360° grâce au plan cartésien, et à tous les triangles (pas seulement rectangles) grâce aux lois des sinus et des cosinus.", "Trigonometry is extended to all angles from 0° to 360° using the Cartesian plane, and to all triangles (not only right ones) using the sine and cosine laws."],
          mustKnow: [
            ["Loi des sinus : a/sin A = b/sin B = c/sin C.", "Sine law: a/sin A = b/sin B = c/sin C."],
            ["Loi des cosinus : c² = a² + b² − 2ab cos C.", "Cosine law: c² = a² + b² − 2ab cos C."],
            ["Signes (règle ASTC) : quadrant I tout positif, II sinus, III tangente, IV cosinus.", "Signs (CAST rule): quadrant I all positive, II sine, III tangent, IV cosine."],
          ],
          explanation: [
            ["Cas ambigu (CCA) : avec deux côtés et un angle non compris, il peut y avoir 0, 1 ou 2 triangles.", "Ambiguous case (SSA): with two sides and a non-included angle, there may be 0, 1 or 2 triangles."],
            ["Loi des cosinus quand on connaît trois côtés, ou deux côtés et l'angle compris.", "Use the cosine law with three sides, or two sides and the included angle."],
          ],
          examples: [
            { problem: ["a = 8, b = 11, C = 60°. Trouve c.", "a = 8, b = 11, C = 60°. Find c."], steps: [["c² = 64 + 121 − 2(8)(11)(0,5) = 97", "c² = 64 + 121 − 2(8)(11)(0.5) = 97"]], answer: ["c ≈ 9,8", "c ≈ 9.8"] },
            { problem: ["Angle de référence et signe de cos 150°", "Reference angle and sign of cos 150°"], steps: [["Quadrant II, référence 30°, cosinus négatif.", "Quadrant II, reference 30°, cosine negative."]], answer: same("cos 150° = −√3/2") },
          ],
          mistakes: [
            ["Utiliser la loi des sinus quand aucune paire côté-angle opposé n'est connue.", "Using the sine law when no side–opposite-angle pair is known."],
            ["Calculatrice en radians au lieu de degrés.", "Calculator in radians instead of degrees."],
          ],
          practice: [
            [same("sin 210°"), same("−1/2")],
            [["A = 40°, B = 75°, a = 10 : b?", "A = 40°, B = 75°, a = 10: b?"], ["≈ 15,0", "≈ 15.0"]],
            [["Côtés 5, 7, 9 : plus grand angle?", "Sides 5, 7, 9: largest angle?"], ["≈ 95,7°", "≈ 95.7°"]],
            [["Angle de référence de 300°", "Reference angle of 300°"], same("60°")],
            [["Signe de tan 120°", "Sign of tan 120°"], ["Négatif", "Negative"]],
          ],
          tips: [
            ["Faites dessiner le triangle et marquer ce qui est connu avant de choisir la loi.", "Have your teen sketch the triangle and mark what is known before choosing a law."],
            ["Vérifiez le mode degrés de la calculatrice avant chaque examen.", "Check the calculator's degree mode before every exam."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath301 = course({
  slug: "math-30-1",
  subject: "math",
  grade: 12,
  title: ["Mathématiques 30-1", "Mathematics 30-1"],
  level: ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"],
  officialName: same("Mathematics 30-1 (MAT3791)"),
  officialStatus: [hsStatus[0] + " Examen de diplôme provincial.", hsStatus[1] + " Provincial diploma exam."],
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Relations et fonctions", "Relations and functions"],
      chapters: [
        chapter("transformations-30-1", ["Transformations de fonctions", "Function transformations"], ["Décrire l'effet des translations, réflexions et étirements sur y = f(x) et trouver des réciproques.", "Describe the effect of translations, reflections and stretches on y = f(x) and find inverses."], {
          summary: ["La forme y = a f(b(x − h)) + k décrit toutes les transformations : a et b étirent ou réfléchissent, h et k translatent. La réciproque échange x et y.", "The form y = a f(b(x − h)) + k describes every transformation: a and b stretch or reflect, h and k translate. The inverse swaps x and y."],
          mustKnow: [
            ["h : translation horizontale (signe opposé dans la parenthèse); k : verticale.", "h: horizontal shift (opposite sign inside the bracket); k: vertical."],
            ["|a| : étirement vertical; 1/|b| : étirement horizontal; signes négatifs = réflexions.", "|a|: vertical stretch; 1/|b|: horizontal stretch; negative signs = reflections."],
            ["Point (x, y) → (x/b + h, ay + k).", "Point (x, y) → (x/b + h, ay + k)."],
          ],
          explanation: [
            ["On applique étirements et réflexions avant les translations.", "Apply stretches and reflections before translations."],
            ["Le graphique de la réciproque est la réflexion par rapport à y = x.", "The inverse's graph is the reflection in y = x."],
          ],
          examples: [
            { problem: ["Image de (4, 2) sous y = −2f(x − 3) + 1", "Image of (4, 2) under y = −2f(x − 3) + 1"], steps: [same("x : 4 + 3 = 7; y : −2(2) + 1 = −3")], answer: same("(7, −3)") },
            { problem: ["Réciproque de f(x) = 3x − 6", "Inverse of f(x) = 3x − 6"], steps: [same("x = 3y − 6 → y = (x + 6)/3")], answer: same("f⁻¹(x) = (x + 6)/3") },
          ],
          mistakes: [
            ["Translater dans le mauvais sens pour h.", "Shifting the wrong way for h."],
            ["Multiplier x par b au lieu de diviser.", "Multiplying x by b instead of dividing."],
          ],
          practice: [
            [["y = f(x + 2) − 5 : effet?", "y = f(x + 2) − 5: effect?"], ["2 à gauche, 5 vers le bas", "2 left, 5 down"]],
            [["Image de (6, −1) sous y = f(2x)", "Image of (6, −1) under y = f(2x)"], same("(3, −1)")],
            [["y = −f(x) : réflexion par rapport à…", "y = −f(x): reflection in…"], ["l'axe des x", "the x-axis"]],
            [["Réciproque de y = x²  (x ≥ 0)", "Inverse of y = x² (x ≥ 0)"], same("y = √x")],
            [["Image de (−2, 4) sous y = 3f(−x)", "Image of (−2, 4) under y = 3f(−x)"], same("(2, 12)")],
          ],
          tips: [
            ["Un tableau « point d'origine → image » rend les transformations systématiques.", "A “point → image” table makes transformations systematic."],
            ["Desmos avec des curseurs a, b, h, k aide à comprendre vite.", "Desmos with sliders for a, b, h, k builds understanding fast."],
          ],
        }),
        chapter("exponential-log", ["Fonctions exponentielles et logarithmiques", "Exponential and logarithmic functions"], ["Résoudre des équations exponentielles et logarithmiques et utiliser les lois des logarithmes.", "Solve exponential and logarithmic equations and use the laws of logarithms."], {
          summary: ["Le logarithme est l'inverse de l'exponentielle : log_b(x) = y signifie bʸ = x. Les lois des logarithmes transforment produits, quotients et puissances en sommes, différences et produits.", "The logarithm is the inverse of the exponential: log_b(x) = y means bʸ = x. Log laws turn products, quotients and powers into sums, differences and products."],
          mustKnow: [
            ["log(MN) = log M + log N; log(M/N) = log M − log N; log(Mᵖ) = p log M.", "log(MN) = log M + log N; log(M/N) = log M − log N; log(Mᵖ) = p log M."],
            ["Changement de base : log_b x = log x / log b.", "Change of base: log_b x = log x / log b."],
            ["Croissance : A = A₀(1 + r)ᵗ; demi-vie : A = A₀(1/2)^(t/h).", "Growth: A = A₀(1 + r)ᵗ; half-life: A = A₀(1/2)^(t/h)."],
          ],
          explanation: [
            ["Si on peut écrire les deux côtés avec la même base, on égale les exposants.", "If both sides can be written with the same base, set the exponents equal."],
            ["Sinon, on prend le logarithme des deux côtés.", "Otherwise, take the logarithm of both sides."],
          ],
          examples: [
            { problem: same("8^(x+1) = 4^(2x)"), steps: [same("2^(3x+3) = 2^(4x) → 3x + 3 = 4x")], answer: same("x = 3") },
            { problem: same("log₂(x) + log₂(x − 2) = 3"), steps: [["x(x − 2) = 8 → x² − 2x − 8 = 0 → x = 4 ou x = −2", "x(x − 2) = 8 → x² − 2x − 8 = 0 → x = 4 or x = −2"], ["x = −2 rejeté (log d'un négatif).", "x = −2 rejected (log of a negative)."]], answer: same("x = 4") },
          ],
          mistakes: [
            ["Écrire log(M + N) = log M + log N.", "Writing log(M + N) = log M + log N."],
            ["Garder une solution qui donne le log d'un nombre ≤ 0.", "Keeping a solution that gives the log of a number ≤ 0."],
          ],
          practice: [
            [same("log₃ 81"), same("4")],
            [same("2^x = 32"), same("x = 5")],
            [same("5^x = 20"), ["x = log 20 / log 5 ≈ 1,86", "x = log 20 / log 5 ≈ 1.86"]],
            [["Simplifie log 50 + log 2", "Simplify log 50 + log 2"], same("2")],
            [["Une population de 500 double toutes les 3 h. Après 12 h?", "A population of 500 doubles every 3 h. After 12 h?"], ["8 000", "8,000"]],
          ],
          tips: [
            ["Reliez aux échelles réelles : pH, décibels, séismes (Richter).", "Link to real scales: pH, decibels, earthquakes (Richter)."],
            ["Faites réécrire chaque log en forme exponentielle en cas de doute.", "Have your teen rewrite each log in exponential form when unsure."],
          ],
        }),
        chapter("polynomial-functions", ["Fonctions polynomiales", "Polynomial functions"], ["Utiliser le théorème du reste et du facteur et tracer des fonctions polynomiales.", "Use the remainder and factor theorems and graph polynomial functions."], {
          summary: ["Le théorème du facteur dit que (x − a) est un facteur de P(x) si P(a) = 0. En trouvant les facteurs, on obtient les zéros et l'allure du graphique.", "The factor theorem says (x − a) is a factor of P(x) if P(a) = 0. Finding the factors gives the zeros and the shape of the graph."],
          mustKnow: [
            ["Reste de P(x) ÷ (x − a) = P(a).", "Remainder of P(x) ÷ (x − a) = P(a)."],
            ["Les zéros entiers possibles divisent le terme constant.", "Possible integer zeros divide the constant term."],
            ["Multiplicité paire : le graphique touche l'axe; impaire : il le traverse.", "Even multiplicity: the graph touches the axis; odd: it crosses."],
          ],
          explanation: [
            ["La division synthétique permet de diviser rapidement par (x − a).", "Synthetic division divides quickly by (x − a)."],
            ["Le degré et le signe du coefficient dominant donnent le comportement aux extrémités.", "The degree and leading coefficient sign give the end behaviour."],
          ],
          examples: [
            { problem: ["Factorise x³ − 2x² − 5x + 6", "Factor x³ − 2x² − 5x + 6"], steps: [["P(1) = 0, donc (x − 1) est facteur.", "P(1) = 0, so (x − 1) is a factor."], same("Quotient x² − x − 6 = (x − 3)(x + 2)")], answer: same("(x − 1)(x − 3)(x + 2)") },
            { problem: ["Reste de (2x³ + x − 4) ÷ (x + 1)", "Remainder of (2x³ + x − 4) ÷ (x + 1)"], steps: [same("P(−1) = −2 − 1 − 4")], answer: same("−7") },
          ],
          mistakes: [
            ["Utiliser P(1) pour diviser par (x + 1) : il faut P(−1).", "Using P(1) to divide by (x + 1): it must be P(−1)."],
            ["Oublier les termes manquants (coefficient 0) en division synthétique.", "Forgetting missing terms (coefficient 0) in synthetic division."],
          ],
          practice: [
            [["(x − 2) est-il facteur de x³ − 8?", "Is (x − 2) a factor of x³ − 8?"], ["Oui, P(2) = 0.", "Yes, P(2) = 0."]],
            [["Zéros de (x + 1)²(x − 4)", "Zeros of (x + 1)²(x − 4)"], same("−1 (double), 4")],
            [["Reste de (x³ + 3) ÷ (x − 1)", "Remainder of (x³ + 3) ÷ (x − 1)"], same("4")],
            [["Factorise x³ − 7x + 6", "Factor x³ − 7x + 6"], same("(x − 1)(x − 2)(x + 3)")],
            [["Comportement de y = −x⁴ aux extrémités", "End behaviour of y = −x⁴"], ["Les deux extrémités vers le bas", "Both ends down"]],
          ],
          tips: [
            ["Demandez de vérifier les zéros trouvés sur un graphique.", "Ask your teen to check the zeros on a graph."],
            ["Révisez la division synthétique avec un exemple chaque semaine.", "Review synthetic division with one example a week."],
          ],
        }),
      ],
    },
    {
      title: ["Trigonométrie et combinatoire", "Trigonometry and combinatorics"],
      chapters: [
        chapter("trig-functions-30-1", ["Fonctions et identités trigonométriques", "Trigonometric functions and identities"], ["Utiliser les radians, le cercle unitaire, les graphiques sinusoïdaux et les identités.", "Use radians, the unit circle, sinusoidal graphs and identities."], {
          summary: ["Le cercle unitaire donne les valeurs exactes de sin et cos. Les fonctions sinusoïdales y = a sin(b(x − c)) + d modélisent des phénomènes périodiques; les identités permettent de simplifier et de résoudre.", "The unit circle gives exact values of sin and cos. Sinusoidal functions y = a sin(b(x − c)) + d model periodic phenomena; identities let you simplify and solve."],
          mustKnow: [
            ["π rad = 180°.", "π rad = 180°."],
            ["Amplitude |a|, période 2π/|b|, déphasage c, axe médian y = d.", "Amplitude |a|, period 2π/|b|, phase shift c, midline y = d."],
            ["sin²θ + cos²θ = 1; tan θ = sin θ / cos θ.", "sin²θ + cos²θ = 1; tan θ = sin θ / cos θ."],
          ],
          explanation: [
            ["Sur le cercle unitaire, un point est (cos θ, sin θ).", "On the unit circle, a point is (cos θ, sin θ)."],
            ["Pour résoudre une équation trigonométrique, on trouve l'angle de référence puis tous les quadrants valides dans l'intervalle.", "To solve a trig equation, find the reference angle and then all valid quadrants in the interval."],
          ],
          examples: [
            { problem: ["Résous 2 sin θ − 1 = 0, 0 ≤ θ < 2π", "Solve 2 sin θ − 1 = 0, 0 ≤ θ < 2π"], steps: [same("sin θ = 1/2"), ["Quadrants I et II : π/6 et 5π/6.", "Quadrants I and II: π/6 and 5π/6."]], answer: same("θ = π/6, 5π/6") },
            { problem: ["Période de y = 3 cos(4x) − 2", "Period of y = 3 cos(4x) − 2"], steps: [same("2π/4")], answer: same("π/2") },
          ],
          mistakes: [
            ["Ne donner qu'une solution au lieu de toutes celles de l'intervalle.", "Giving one solution instead of all solutions in the interval."],
            ["Confondre période et b.", "Confusing period with b."],
          ],
          practice: [
            [["135° en radians", "135° in radians"], same("3π/4")],
            [same("cos(2π/3)"), same("−1/2")],
            [["Amplitude de y = −4 sin x", "Amplitude of y = −4 sin x"], same("4")],
            [["Simplifie (1 − cos²x)/sin x", "Simplify (1 − cos²x)/sin x"], same("sin x")],
            [["Résous cos θ = 0, 0 ≤ θ < 2π", "Solve cos θ = 0, 0 ≤ θ < 2π"], same("π/2, 3π/2")],
          ],
          tips: [
            ["Faites redessiner le cercle unitaire de mémoire une fois par semaine.", "Have your teen redraw the unit circle from memory once a week."],
            ["Les marées et la grande roue sont de bons exemples sinusoïdaux.", "Tides and Ferris wheels are good sinusoidal examples."],
          ],
        }),
        chapter("permutations-combinations", ["Permutations, combinaisons et binôme", "Permutations, combinations and the binomial theorem"], ["Dénombrer avec le principe fondamental, les permutations et les combinaisons; développer avec le binôme.", "Count with the fundamental counting principle, permutations and combinations; expand with the binomial theorem."], {
          summary: ["Une permutation compte des arrangements où l'ordre compte; une combinaison compte des choix où l'ordre ne compte pas. Le théorème du binôme utilise les combinaisons pour développer (a + b)ⁿ.", "A permutation counts arrangements where order matters; a combination counts selections where it does not. The binomial theorem uses combinations to expand (a + b)ⁿ."],
          mustKnow: [
            ["nPr = n!/(n − r)!; nCr = n!/(r!(n − r)!).", "nPr = n!/(n − r)!; nCr = n!/(r!(n − r)!)."],
            ["Avec des objets identiques : n!/(a! b! …).", "With identical objects: n!/(a! b! …)."],
            ["Terme général de (a + b)ⁿ : nCk · aⁿ⁻ᵏ · bᵏ.", "General term of (a + b)ⁿ: nCk · aⁿ⁻ᵏ · bᵏ."],
          ],
          explanation: [
            ["Question clé : si on échange deux éléments, obtient-on un résultat différent? Oui → permutation; non → combinaison.", "Key question: swapping two items, is the result different? Yes → permutation; no → combination."],
            ["Le triangle de Pascal donne les coefficients du binôme.", "Pascal's triangle gives the binomial coefficients."],
          ],
          examples: [
            { problem: ["Combien de façons d'élire président, vice-président et trésorier parmi 10?", "How many ways to elect president, vice-president and treasurer from 10?"], steps: [same("10P3 = 10 × 9 × 8")], answer: same("720") },
            { problem: ["Arrangements des lettres de ANANAS", "Arrangements of the letters of BANANA"], steps: [["6 lettres, A répété 3 fois, N 2 fois.", "6 letters, A three times, N twice."], same("6!/(3! 2!) = 60")], answer: same("60") },
          ],
          mistakes: [
            ["Utiliser une permutation pour un comité (l'ordre ne compte pas).", "Using a permutation for a committee (order does not matter)."],
            ["Oublier de diviser par les répétitions.", "Forgetting to divide for repeated items."],
          ],
          practice: [
            [same("5!"), same("120")],
            [same("8C3"), same("56")],
            [["Comités de 4 parmi 9", "Committees of 4 from 9"], same("126")],
            [["Codes de 3 chiffres sans répétition (0–9)", "3-digit codes with no repeats (0–9)"], same("720")],
            [["Terme en x² de (x + 2)⁵", "x² term of (x + 2)⁵"], same("80x²")],
          ],
          tips: [
            ["Faites dénombrer à la main un petit cas avant d'utiliser la formule.", "Have your teen count a small case by hand before using the formula."],
            ["Les plaques d'immatriculation et les mots de passe sont de bons exemples.", "Licence plates and passwords are good examples."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath202 = course({
  slug: "math-20-2",
  subject: "math",
  grade: 11,
  title: ["Mathématiques 20-2", "Mathematics 20-2"],
  level: ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"],
  officialName: same("Mathematics 20-2 (MAT2792)"),
  officialStatus: hsStatus,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Mesure, géométrie et raisonnement", "Measurement, geometry and reasoning"],
      chapters: [
        chapter("proportional-reasoning", ["Raisonnement proportionnel", "Proportional reasoning"], ["Résoudre des problèmes de taux, d'échelle et de rapports d'aire et de volume.", "Solve problems with rates, scale and area and volume ratios."], {
          summary: ["Un taux compare deux quantités d'unités différentes (km/h, $/kg). Avec un facteur d'échelle k, les aires sont multipliées par k² et les volumes par k³.", "A rate compares quantities with different units (km/h, $/kg). With a scale factor k, areas are multiplied by k² and volumes by k³."],
          mustKnow: [
            ["Taux unitaire : on ramène à 1 unité pour comparer.", "Unit rate: reduce to 1 unit to compare."],
            ["Aire de l'image = k² × aire d'origine.", "Image area = k² × original area."],
            ["Volume de l'image = k³ × volume d'origine.", "Image volume = k³ × original volume."],
          ],
          explanation: [
            ["Doubler les dimensions d'une boîte multiplie son volume par 8.", "Doubling a box's dimensions multiplies its volume by 8."],
            ["Pour choisir le meilleur achat, on compare les prix unitaires.", "To find the best buy, compare unit prices."],
          ],
          examples: [
            { problem: ["2 L à 3,50 $ ou 3 L à 4,80 $ : meilleur achat?", "2 L for $3.50 or 3 L for $4.80: better buy?"], steps: [["1,75 $/L contre 1,60 $/L", "$1.75/L contre $1.60/L"]], answer: ["3 L à 4,80 $", "3 L for $4.80"] },
            { problem: ["Un modèle à l'échelle 1/20 a un volume de 150 cm³. Volume réel?", "A 1/20 scale model has a volume of 150 cm³. Real volume?"], steps: [["150 × 20³ = 150 × 8 000", "150 × 20³ = 150 × 8,000"]], answer: ["1 200 000 cm³ (1,2 m³)", "1,200,000 cm³ (1.2 m³)"] },
          ],
          mistakes: [
            ["Multiplier l'aire par k au lieu de k².", "Multiplying area by k instead of k²."],
            ["Comparer des prix sans les ramener à la même unité.", "Comparing prices without the same unit."],
          ],
          practice: [
            [["300 km en 4 h : vitesse?", "300 km in 4 h: speed?"], same("75 km/h")],
            [["k = 3, aire d'origine 10 cm² : nouvelle aire?", "k = 3, original area 10 cm²: new area?"], same("90 cm²")],
            [["k = 2, volume 5 m³ : nouveau volume?", "k = 2, volume 5 m³: new volume?"], same("40 m³")],
            [["1,2 kg pour 9 $ : prix au kg?", "1.2 kg for $9: price per kg?"], ["7,50 $/kg", "$7.50/kg"]],
            [["Aires dans le rapport 1 : 16 : facteur d'échelle?", "Areas in ratio 1:16: scale factor?"], same("4")],
          ],
          tips: [
            ["Faites comparer les prix unitaires à l'épicerie.", "Have your teen compare unit prices at the grocery store."],
            ["Parlez de consommation d'essence (L/100 km).", "Talk about fuel economy (L/100 km)."],
          ],
        }),
        chapter("sine-cosine-law-20-2", ["Lois des sinus et des cosinus", "Sine and cosine laws"], ["Résoudre des triangles quelconques dans des situations concrètes.", "Solve any triangle in real-world situations."], {
          summary: ["Quand le triangle n'est pas rectangle, on utilise la loi des sinus (paire côté-angle opposé connue) ou la loi des cosinus (trois côtés, ou deux côtés et l'angle compris).", "When the triangle is not a right triangle, use the sine law (a known side–opposite angle pair) or the cosine law (three sides, or two sides and the included angle)."],
          mustKnow: [
            ["a/sin A = b/sin B = c/sin C.", "a/sin A = b/sin B = c/sin C."],
            ["c² = a² + b² − 2ab cos C.", "c² = a² + b² − 2ab cos C."],
            ["La somme des angles d'un triangle est 180°.", "A triangle's angles add to 180°."],
          ],
          explanation: [
            ["On commence toujours par un croquis avec les mesures connues.", "Always start with a sketch of the known measures."],
            ["On arrondit seulement à la fin pour éviter les erreurs cumulées.", "Round only at the end to avoid accumulated errors."],
          ],
          examples: [
            { problem: ["A = 50°, B = 60°, a = 12. Trouve b.", "A = 50°, B = 60°, a = 12. Find b."], steps: [same("b = 12 sin 60° / sin 50°")], answer: ["≈ 13,6", "≈ 13.6"] },
            { problem: ["Côtés 6, 8 et angle compris 40° : troisième côté?", "Sides 6, 8 and included angle 40°: third side?"], steps: [["c² = 36 + 64 − 96 cos 40° ≈ 26,5", "c² = 36 + 64 − 96 cos 40° ≈ 26.5"]], answer: ["≈ 5,1", "≈ 5.1"] },
          ],
          mistakes: [
            ["Mal apparier côté et angle opposé.", "Mismatching a side and its opposite angle."],
            ["Calculer 2ab cos C avant de soustraire, mais oublier la racine carrée à la fin.", "Computing 2ab cos C correctly but forgetting the final square root."],
          ],
          practice: [
            [["A = 30°, a = 5, B = 45° : b?", "A = 30°, a = 5, B = 45°: b?"], ["≈ 7,1", "≈ 7.1"]],
            [["Côtés 7, 10, angle compris 60° : c?", "Sides 7, 10, included angle 60°: c?"], ["≈ 8,9", "≈ 8.9"]],
            [["Côtés 4, 5, 6 : plus petit angle?", "Sides 4, 5, 6: smallest angle?"], ["≈ 41,4°", "≈ 41.4°"]],
            [["A = 70°, B = 45° : C?", "A = 70°, B = 45°: C?"], same("65°")],
            [["Deux bateaux partent du même port à 50° d'écart, à 8 km et 11 km. Distance entre eux?", "Two boats leave port 50° apart, at 8 km and 11 km. Distance between them?"], ["≈ 8,5 km", "≈ 8.5 km"]],
          ],
          tips: [
            ["Faites justifier le choix de la loi à chaque problème.", "Have your teen justify the choice of law for each problem."],
            ["Vérifiez le mode degrés de la calculatrice.", "Check the calculator's degree mode."],
          ],
        }),
      ],
    },
    {
      title: ["Statistique et fonctions", "Statistics and functions"],
      chapters: [
        chapter("normal-distribution", ["Écart type et loi normale", "Standard deviation and normal distribution"], ["Utiliser l'écart type, la cote z et la loi normale pour interpréter des données.", "Use standard deviation, z-scores and the normal distribution to interpret data."], {
          summary: ["L'écart type mesure la dispersion des données autour de la moyenne. Dans une loi normale (courbe en cloche), environ 68 % des données sont à 1 écart type de la moyenne, 95 % à 2 et 99,7 % à 3.", "Standard deviation measures how spread out data are around the mean. In a normal distribution (bell curve), about 68% of data lie within 1 standard deviation of the mean, 95% within 2 and 99.7% within 3."],
          mustKnow: [
            ["Cote z = (x − μ)/σ.", "z-score = (x − μ)/σ."],
            ["Règle 68-95-99,7.", "68-95-99.7 rule."],
            ["Intervalle de confiance et marge d'erreur décrivent la fiabilité d'un sondage.", "Confidence interval and margin of error describe a poll's reliability."],
          ],
          explanation: [
            ["Une cote z de 2 signifie que la donnée est 2 écarts types au-dessus de la moyenne.", "A z-score of 2 means the value is 2 standard deviations above the mean."],
            ["Une table ou la calculatrice donne le pourcentage sous la courbe à gauche d'une cote z.", "A table or calculator gives the percent under the curve to the left of a z-score."],
          ],
          examples: [
            { problem: ["Moyenne 70, écart type 8. Cote z de 86?", "Mean 70, standard deviation 8. z-score of 86?"], steps: [same("(86 − 70)/8")], answer: same("z = 2") },
            { problem: ["Quel pourcentage entre 62 et 78 (même loi)?", "What percent between 62 and 78 (same distribution)?"], steps: [["62 et 78 sont à ±1 écart type.", "62 and 78 are ±1 standard deviation."]], answer: ["≈ 68 %", "≈ 68%"] },
          ],
          mistakes: [
            ["Inverser x − μ (signe de la cote z).", "Reversing x − μ (sign of the z-score)."],
            ["Appliquer la loi normale à des données nettement asymétriques.", "Applying the normal model to clearly skewed data."],
          ],
          practice: [
            [["μ = 50, σ = 5, x = 40 : z?", "μ = 50, σ = 5, x = 40: z?"], same("−2")],
            [["Pourcentage au-dessus de z = 0", "Percent above z = 0"], ["50 %", "50%"]],
            [["Pourcentage entre z = −2 et z = 2", "Percent between z = −2 and z = 2"], ["≈ 95 %", "≈ 95%"]],
            [["Sondage 52 % ± 3 %, 19 fois sur 20 : intervalle?", "Poll 52% ± 3%, 19 times out of 20: interval?"], ["49 % à 55 %", "49% to 55%"]],
            [["μ = 100, σ = 15 : valeur pour z = 1,5", "μ = 100, σ = 15: value for z = 1.5"], ["122,5", "122.5"]],
          ],
          tips: [
            ["Lisez ensemble la marge d'erreur d'un sondage dans les nouvelles.", "Read a poll's margin of error together in the news."],
            ["Demandez de dessiner la courbe et d'ombrer la zone cherchée.", "Ask your teen to sketch the curve and shade the area wanted."],
          ],
        }),
        chapter("quadratics-20-2", ["Fonctions quadratiques (20-2)", "Quadratic functions (20-2)"], ["Décrire les caractéristiques d'une parabole et résoudre des problèmes quadratiques.", "Describe a parabola's features and solve quadratic problems."], {
          summary: ["Une fonction y = ax² + bx + c donne une parabole. On en décrit le sommet, l'axe de symétrie, les zéros, l'ordonnée à l'origine, le domaine et l'image, souvent à l'aide d'une calculatrice graphique.", "A function y = ax² + bx + c graphs as a parabola. Students describe its vertex, axis of symmetry, zeros, y-intercept, domain and range, often with a graphing calculator."],
          mustKnow: [
            ["Axe de symétrie : x = −b/(2a).", "Axis of symmetry: x = −b/(2a)."],
            ["Ordonnée à l'origine : c.", "y-intercept: c."],
            ["Forme factorisée y = a(x − r)(x − s) : zéros r et s.", "Factored form y = a(x − r)(x − s): zeros r and s."],
          ],
          explanation: [
            ["Le sommet est à mi-chemin entre les deux zéros.", "The vertex is halfway between the two zeros."],
            ["Dans un problème de hauteur, le sommet donne la hauteur maximale.", "In a height problem, the vertex gives the maximum height."],
          ],
          examples: [
            { problem: ["Sommet de y = x² − 4x − 5", "Vertex of y = x² − 4x − 5"], steps: [same("x = 4/2 = 2; y = 4 − 8 − 5 = −9")], answer: same("(2, −9)") },
            { problem: ["h = −5t² + 20t : hauteur maximale?", "h = −5t² + 20t: maximum height?"], steps: [same("t = −20/(−10) = 2; h = −20 + 40")], answer: same("20 m") },
          ],
          mistakes: [
            ["Oublier le signe moins dans −b/(2a).", "Forgetting the minus in −b/(2a)."],
            ["Donner l'image comme tous les réels.", "Giving the range as all real numbers."],
          ],
          practice: [
            [["Zéros de y = (x − 1)(x + 5)", "Zeros of y = (x − 1)(x + 5)"], ["1 et −5", "1 and −5"]],
            [["Axe de y = 2x² + 8x", "Axis of y = 2x² + 8x"], same("x = −2")],
            [["Ordonnée à l'origine de y = −x² + 3x + 7", "y-intercept of y = −x² + 3x + 7"], same("7")],
            [["Image de y = (x − 3)² + 1", "Range of y = (x − 3)² + 1"], same("y ≥ 1")],
            [same("x² − 9 = 0"), same("x = ±3")],
          ],
          tips: [
            ["Utilisez des exemples sportifs (trajectoire d'un ballon).", "Use sports examples (a ball's path)."],
            ["Demandez d'interpréter chaque caractéristique avec des mots.", "Ask your teen to explain each feature in words."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath302 = course({
  slug: "math-30-2",
  subject: "math",
  grade: 12,
  title: ["Mathématiques 30-2", "Mathematics 30-2"],
  level: ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"],
  officialName: same("Mathematics 30-2 (MAT3792)"),
  officialStatus: [hsStatus[0] + " Examen de diplôme provincial.", hsStatus[1] + " Provincial diploma exam."],
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Logique et probabilité", "Logic and probability"],
      chapters: [
        chapter("set-theory-logic", ["Ensembles et raisonnement logique", "Sets and logical reasoning"], ["Utiliser la théorie des ensembles, les diagrammes de Venn et les énoncés conditionnels.", "Use set theory, Venn diagrams and conditional statements."], {
          summary: ["Un ensemble est une collection d'éléments. L'union (A ∪ B), l'intersection (A ∩ B) et le complément se représentent avec des diagrammes de Venn. Un énoncé « si p, alors q » a une réciproque, une contraposée et une inverse.", "A set is a collection of elements. Union (A ∪ B), intersection (A ∩ B) and complement are shown with Venn diagrams. A statement “if p, then q” has a converse, a contrapositive and an inverse."],
          mustKnow: [
            ["n(A ∪ B) = n(A) + n(B) − n(A ∩ B).", "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)."],
            ["Réciproque : si q, alors p. Contraposée : si non q, alors non p.", "Converse: if q, then p. Contrapositive: if not q, then not p."],
            ["Un énoncé et sa contraposée ont toujours la même valeur de vérité.", "A statement and its contrapositive always have the same truth value."],
          ],
          explanation: [
            ["On commence le diagramme de Venn par l'intersection, puis on complète.", "Fill the Venn diagram starting with the intersection."],
            ["Un seul contre-exemple suffit pour montrer qu'un énoncé est faux.", "One counterexample is enough to show a statement is false."],
          ],
          examples: [
            { problem: ["30 élèves : 18 font du soccer, 12 du hockey, 5 les deux. Combien ne font ni l'un ni l'autre?", "30 students: 18 play soccer, 12 hockey, 5 both. How many play neither?"], steps: [same("18 + 12 − 5 = 25"), same("30 − 25 = 5")], answer: same("5") },
            { problem: ["Contraposée de « S'il pleut, la route est mouillée »", "Contrapositive of “If it rains, the road is wet”"], steps: [["On nie et on inverse.", "Negate and swap."]], answer: ["Si la route n'est pas mouillée, il ne pleut pas.", "If the road is not wet, it is not raining."] },
          ],
          mistakes: [
            ["Compter deux fois l'intersection.", "Counting the intersection twice."],
            ["Croire que la réciproque d'un énoncé vrai est vraie.", "Believing the converse of a true statement is true."],
          ],
          practice: [
            [["A = {1, 2, 3, 4}, B = {3, 4, 5} : A ∩ B?", "A = {1, 2, 3, 4}, B = {3, 4, 5}: A ∩ B?"], same("{3, 4}")],
            [["Même ensembles : A ∪ B?", "Same sets: A ∪ B?"], same("{1, 2, 3, 4, 5}")],
            [["n(A) = 10, n(B) = 7, n(A ∩ B) = 3 : n(A ∪ B)?", "n(A) = 10, n(B) = 7, n(A ∩ B) = 3: n(A ∪ B)?"], same("14")],
            [["Réciproque de « Si c'est un carré, c'est un rectangle ». Vraie?", "Converse of “If it is a square, it is a rectangle”. True?"], ["« Si c'est un rectangle, c'est un carré » : fausse.", "“If it is a rectangle, it is a square”: false."]],
            [["Contre-exemple à « Tout nombre premier est impair »", "Counterexample to “Every prime is odd”"], same("2")],
          ],
          tips: [
            ["Jouez à trouver des contre-exemples à des affirmations du quotidien.", "Play at finding counterexamples to everyday claims."],
            ["Faites dessiner un diagramme de Venn pour chaque problème.", "Have your teen draw a Venn diagram for every problem."],
          ],
        }),
        chapter("probability-30-2", ["Probabilités et dénombrement", "Probability and counting"], ["Calculer des probabilités d'événements indépendants, dépendants et mutuellement exclusifs, et les cotes.", "Calculate probabilities of independent, dependent and mutually exclusive events, and odds."], {
          summary: ["La probabilité d'un événement est entre 0 et 1. On distingue les événements indépendants (l'un n'influence pas l'autre) et dépendants, et on exprime aussi les chances sous forme de cotes.", "The probability of an event is between 0 and 1. Students distinguish independent events (one does not affect the other) from dependent ones, and also express chances as odds."],
          mustKnow: [
            ["Indépendants : P(A et B) = P(A) × P(B).", "Independent: P(A and B) = P(A) × P(B)."],
            ["P(A ou B) = P(A) + P(B) − P(A et B).", "P(A or B) = P(A) + P(B) − P(A and B)."],
            ["Cote pour = favorables : défavorables.", "Odds in favour = favourable : unfavourable."],
          ],
          explanation: [
            ["Tirer sans remise rend les événements dépendants : le deuxième tirage a un total diminué.", "Drawing without replacement makes events dependent: the second draw has a smaller total."],
            ["Une cote de 1 : 4 correspond à une probabilité de 1/5.", "Odds of 1:4 correspond to a probability of 1/5."],
          ],
          examples: [
            { problem: ["Deux as de suite dans un jeu de 52 cartes, sans remise?", "Two aces in a row from 52 cards, without replacement?"], steps: [same("4/52 × 3/51 = 12/2652")], answer: ["≈ 0,0045", "≈ 0.0045"] },
            { problem: ["P(pluie) = 0,3. Cote contre la pluie?", "P(rain) = 0.3. Odds against rain?"], steps: [["0,7 : 0,3 = 7 : 3", "0.7 : 0.3 = 7 : 3"]], answer: same("7 : 3") },
          ],
          mistakes: [
            ["Multiplier des probabilités d'événements dépendants sans ajuster.", "Multiplying dependent probabilities without adjusting."],
            ["Confondre cote et probabilité.", "Confusing odds with probability."],
          ],
          practice: [
            [["P(face, puis 6) avec pièce et dé", "P(tails, then a 6) with a coin and a die"], same("1/12")],
            [["P(cœur ou roi) avec 52 cartes", "P(heart or king) from 52 cards"], same("16/52 = 4/13")],
            [["Cote pour obtenir un 6 avec un dé", "Odds in favour of rolling a 6"], same("1 : 5")],
            [["Cote 3 : 2 pour. Probabilité?", "Odds 3:2 in favour. Probability?"], same("3/5")],
            [["Sac : 5 rouges, 3 bleues. Deux rouges sans remise?", "Bag: 5 red, 3 blue. Two reds without replacement?"], same("5/8 × 4/7 = 5/14")],
          ],
          tips: [
            ["Discutez des probabilités dans la météo et les assurances.", "Discuss probability in weather forecasts and insurance."],
            ["Un arbre de probabilités clarifie les problèmes à étapes.", "A tree diagram clarifies multi-step problems."],
          ],
        }),
      ],
    },
    {
      title: ["Relations et fonctions", "Relations and functions"],
      chapters: [
        chapter("functions-30-2", ["Fonctions exponentielles, logarithmiques et sinusoïdales", "Exponential, logarithmic and sinusoidal functions"], ["Modéliser des situations avec des fonctions polynomiales, exponentielles, logarithmiques et sinusoïdales.", "Model situations with polynomial, exponential, logarithmic and sinusoidal functions."], {
          summary: ["En 30-2, on choisit le type de fonction qui décrit le mieux des données : croissance exponentielle (population), logarithme (échelles), sinusoïde (phénomènes périodiques). La calculatrice graphique sert à trouver l'équation de régression.", "In 30-2, students choose the function type that best fits data: exponential growth (population), logarithm (scales), sinusoid (periodic phenomena). A graphing calculator finds the regression equation."],
          mustKnow: [
            ["Exponentielle y = a·bˣ : b > 1 croissance, 0 < b < 1 décroissance.", "Exponential y = a·bˣ: b > 1 growth, 0 < b < 1 decay."],
            ["Sinusoïde : amplitude, période, axe médian.", "Sinusoid: amplitude, period, midline."],
            ["Le logarithme est l'inverse de l'exponentielle.", "The logarithm is the inverse of the exponential."],
          ],
          explanation: [
            ["On regarde l'allure du nuage de points avant de choisir une régression.", "Look at the scatter plot shape before choosing a regression."],
            ["L'équation de régression permet d'interpoler et d'extrapoler, avec prudence.", "The regression equation allows interpolation and extrapolation, with care."],
          ],
          examples: [
            { problem: ["Un placement de 1 000 $ rapporte 5 % par an. Valeur après 10 ans?", "$1,000 invested at 5% a year. Value after 10 years?"], steps: [["1 000 × 1,05¹⁰", "1,000 × 1.05¹⁰"]], answer: ["≈ 1 628,89 $", "≈ $1,628.89"] },
            { problem: ["Une marée varie entre 1 m et 5 m toutes les 12 h. Amplitude et axe?", "A tide varies between 1 m and 5 m every 12 h. Amplitude and midline?"], steps: [same("(5 − 1)/2 = 2; (5 + 1)/2 = 3")], answer: ["Amplitude 2 m, axe y = 3", "Amplitude 2 m, midline y = 3"] },
          ],
          mistakes: [
            ["Utiliser 5 au lieu de 1,05 comme base.", "Using 5 instead of 1.05 as the base."],
            ["Extrapoler très loin hors des données.", "Extrapolating far beyond the data."],
          ],
          practice: [
            [["y = 200(0,9)ˣ : croissance ou décroissance?", "y = 200(0.9)ˣ: growth or decay?"], ["Décroissance", "Decay"]],
            [["Valeur initiale de y = 3(2)ˣ", "Initial value of y = 3(2)ˣ"], same("3")],
            [["Période d'un cycle qui se répète toutes les 24 h", "Period of a cycle repeating every 24 h"], same("24 h")],
            [["log 1 000", "log 1,000"], same("3")],
            [["Une voiture de 30 000 $ perd 15 % par an. Valeur après 3 ans?", "A $30,000 car loses 15% a year. Value after 3 years?"], ["≈ 18 423,75 $", "≈ $18,423.75"]],
          ],
          tips: [
            ["Utilisez des données réelles (prix, températures) pour faire des régressions.", "Use real data (prices, temperatures) for regressions."],
            ["Demandez d'expliquer ce que représente chaque paramètre.", "Ask your teen what each parameter represents."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath31 = course({
  slug: "math-31",
  subject: "math",
  grade: 12,
  title: ["Mathématiques 31 (calcul)", "Mathematics 31 (calculus)"],
  level: ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"],
  officialName: same("Mathematics 31 (MAT3211)"),
  officialStatus: ["Cours d'introduction au calcul différentiel et intégral (préalable : Math 30-1 ou en parallèle).", "Introductory calculus course (prerequisite: Math 30-1 or concurrent)."],
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Limites et dérivées", "Limits and derivatives"],
      chapters: [
        chapter("limits", ["Les limites", "Limits"], ["Évaluer des limites algébriquement et graphiquement.", "Evaluate limits algebraically and graphically."], {
          summary: ["La limite de f(x) quand x tend vers a est la valeur dont f(x) se rapproche. Elle sert à définir la continuité et la dérivée.", "The limit of f(x) as x approaches a is the value f(x) gets close to. It is used to define continuity and the derivative."],
          mustKnow: [
            ["Si f est continue en a, lim f(x) = f(a).", "If f is continuous at a, lim f(x) = f(a)."],
            ["Forme 0/0 : factoriser, simplifier ou rationaliser.", "0/0 form: factor, simplify or rationalize."],
            ["Limite à l'infini d'un quotient de polynômes : comparer les degrés.", "Limit at infinity of a rational function: compare degrees."],
          ],
          explanation: [
            ["La limite existe si les limites à gauche et à droite sont égales.", "The limit exists if the left and right limits are equal."],
            ["lim (sin x)/x = 1 quand x → 0 (en radians).", "lim (sin x)/x = 1 as x → 0 (in radians)."],
          ],
          examples: [
            { problem: same("lim (x² − 4)/(x − 2), x → 2"), steps: [same("(x − 2)(x + 2)/(x − 2) = x + 2")], answer: same("4") },
            { problem: same("lim (3x² + 1)/(x² − 5), x → ∞"), steps: [["Même degré : rapport des coefficients dominants.", "Same degree: ratio of leading coefficients."]], answer: same("3") },
          ],
          mistakes: [
            ["Conclure que la limite n'existe pas dès qu'on obtient 0/0.", "Concluding the limit does not exist as soon as 0/0 appears."],
            ["Ignorer les limites unilatérales différentes.", "Ignoring different one-sided limits."],
          ],
          practice: [
            [same("lim (2x + 3), x → 1"), same("5")],
            [same("lim (x² − 9)/(x + 3), x → −3"), same("−6")],
            [same("lim (√x − 2)/(x − 4), x → 4"), same("1/4")],
            [same("lim 5/x, x → ∞"), same("0")],
            [same("lim (x³ + 1)/(2x³), x → ∞"), same("1/2")],
          ],
          tips: [
            ["Faites tester des valeurs proches de a à la calculatrice pour « voir » la limite.", "Have your teen test values near a on a calculator to “see” the limit."],
            ["Une révision solide de la factorisation aide énormément en Math 31.", "Solid factoring review helps a lot in Math 31."],
          ],
        }),
        chapter("derivatives", ["Les dérivées et leurs règles", "Derivatives and their rules"], ["Dériver avec les règles de la puissance, du produit, du quotient et de la chaîne.", "Differentiate with the power, product, quotient and chain rules."], {
          summary: ["La dérivée f'(x) donne la pente de la tangente, c'est-à-dire le taux de variation instantané. Des règles permettent de dériver rapidement sans repasser par la limite.", "The derivative f'(x) gives the slope of the tangent, the instantaneous rate of change. Rules let you differentiate quickly without going back to the limit."],
          mustKnow: [
            ["Puissance : (xⁿ)' = n xⁿ⁻¹.", "Power: (xⁿ)' = n xⁿ⁻¹."],
            ["Produit : (uv)' = u'v + uv'; quotient : (u/v)' = (u'v − uv')/v².", "Product: (uv)' = u'v + uv'; quotient: (u/v)' = (u'v − uv')/v²."],
            ["Chaîne : (f(g(x)))' = f'(g(x)) · g'(x).", "Chain: (f(g(x)))' = f'(g(x)) · g'(x)."],
          ],
          explanation: [
            ["Définition : f'(x) = lim (f(x + h) − f(x))/h quand h → 0.", "Definition: f'(x) = lim (f(x + h) − f(x))/h as h → 0."],
            ["La dérivée de la position est la vitesse; celle de la vitesse est l'accélération.", "The derivative of position is velocity; that of velocity is acceleration."],
          ],
          examples: [
            { problem: same("f(x) = 4x³ − 5x + 2"), steps: [same("12x² − 5")], answer: same("f'(x) = 12x² − 5") },
            { problem: same("f(x) = (2x + 1)⁵"), steps: [same("5(2x + 1)⁴ × 2")], answer: same("f'(x) = 10(2x + 1)⁴") },
          ],
          mistakes: [
            ["Oublier de multiplier par la dérivée intérieure (règle de chaîne).", "Forgetting to multiply by the inner derivative (chain rule)."],
            ["Inverser l'ordre dans la règle du quotient.", "Reversing the order in the quotient rule."],
          ],
          practice: [
            [same("(x⁶)'"), same("6x⁵")],
            [same("(3x² + 7x)'"), same("6x + 7")],
            [same("(x² · sin x)'"), same("2x sin x + x² cos x")],
            [same("(√x)'"), same("1/(2√x)")],
            [["Pente de y = x² en x = 3", "Slope of y = x² at x = 3"], same("6")],
          ],
          tips: [
            ["Faites une fiche avec toutes les règles et un exemple pour chacune.", "Make a sheet with every rule and one example each."],
            ["Faites vérifier une dérivée avec un logiciel graphique.", "Check a derivative with graphing software."],
          ],
        }),
        chapter("applications-integrals", ["Applications des dérivées et intégrales", "Applications of derivatives and integrals"], ["Optimiser, étudier des courbes et calculer des aires avec l'intégrale.", "Optimize, analyze curves and find areas with the integral."], {
          summary: ["La dérivée permet de trouver les maximums et minimums (optimisation) et d'étudier la forme d'une courbe. L'intégrale, inverse de la dérivée, calcule des aires sous une courbe.", "The derivative finds maximums and minimums (optimization) and describes a curve's shape. The integral, the reverse of the derivative, finds areas under a curve."],
          mustKnow: [
            ["Points critiques : f'(x) = 0 ou non définie.", "Critical points: f'(x) = 0 or undefined."],
            ["f'' > 0 : concave vers le haut (minimum); f'' < 0 : vers le bas (maximum).", "f'' > 0: concave up (minimum); f'' < 0: concave down (maximum)."],
            ["∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C; aire = F(b) − F(a).", "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C; area = F(b) − F(a)."],
          ],
          explanation: [
            ["Optimisation : écrire la quantité à optimiser en une variable, dériver, poser = 0, vérifier.", "Optimization: write the quantity in one variable, differentiate, set = 0, check."],
            ["Le théorème fondamental relie dérivée et intégrale.", "The fundamental theorem links derivative and integral."],
          ],
          examples: [
            { problem: ["Rectangle de périmètre 40 m : aire maximale?", "Rectangle with perimeter 40 m: maximum area?"], steps: [same("A = x(20 − x); A' = 20 − 2x = 0 → x = 10")], answer: ["100 m² (carré 10 × 10)", "100 m² (square 10 × 10)"] },
            { problem: ["Aire sous y = x² de 0 à 3", "Area under y = x² from 0 to 3"], steps: [["[x³/3] de 0 à 3 = 9", "[x³/3] de 0 to 3 = 9"]], answer: same("9") },
          ],
          mistakes: [
            ["Ne pas vérifier qu'un point critique est bien un maximum.", "Not checking a critical point is really a maximum."],
            ["Oublier la constante C dans une intégrale indéfinie.", "Forgetting the constant C in an indefinite integral."],
          ],
          practice: [
            [["Points critiques de f(x) = x² − 6x", "Critical points of f(x) = x² − 6x"], same("x = 3")],
            [same("∫ 6x² dx"), same("2x³ + C")],
            [["Aire sous y = 2x de 0 à 4", "Area under y = 2x from 0 to 4"], same("16")],
            [["Minimum de f(x) = x² + 4x + 7", "Minimum of f(x) = x² + 4x + 7"], ["3 (en x = −2)", "3 (at x = −2)"]],
            [["s(t) = t³ − 3t : vitesse à t = 2", "s(t) = t³ − 3t: velocity at t = 2"], same("9")],
          ],
          tips: [
            ["Faites relier chaque problème d'optimisation à un dessin.", "Have your teen link every optimization problem to a sketch."],
            ["Le calcul est la base de nombreux programmes universitaires : un tuteur peut aider à consolider.", "Calculus underpins many university programs: a tutor can help consolidate."],
          ],
        }),
      ],
    },
  ],
});
