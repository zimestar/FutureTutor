import { chapter, same } from "@/content/librarySheetBuilder";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — senior high mathematics: the remaining units of 20-1, 20-2,
 * 30-1, 30-2 and 31. Drafts until a tutor reviews them.
 */

export const mathHighAdditions: CourseAdditions = {
  "math-20-1": [
    {
      strand: ["Algèbre et nombre", "Algebra and number"],
      chapters: [
        chapter("rational-expressions-20-1", ["Expressions et équations rationnelles", "Rational expressions and equations"], ["Simplifier, additionner, multiplier des expressions rationnelles et résoudre des équations rationnelles.", "Simplify, add and multiply rational expressions and solve rational equations."], {
          summary: ["Une expression rationnelle est une fraction de polynômes. On la simplifie en factorisant, on note les valeurs non permises (dénominateur nul) et on résout les équations en multipliant par le dénominateur commun, puis en rejetant les solutions non permises.", "A rational expression is a fraction of polynomials. Simplify it by factoring, state the non-permissible values (zero denominator), and solve equations by multiplying by the common denominator, then rejecting non-permissible solutions."],
          mustKnow: [["Valeurs non permises : celles qui annulent un dénominateur.", "Non-permissible values: those that make a denominator zero."], ["On ne simplifie que des facteurs, jamais des termes.", "Only cancel factors, never terms."], ["Diviser = multiplier par l'inverse.", "Divide = multiply by the reciprocal."]],
          explanation: [["Pour additionner, on trouve le plus petit dénominateur commun.", "To add, find the lowest common denominator."], ["Une solution extrinsèque est une solution algébrique interdite par les restrictions.", "An extraneous root is an algebraic solution ruled out by the restrictions."]],
          examples: [
            { problem: same("(x² − 9)/(x² + x − 6)"), steps: [same("(x − 3)(x + 3) / ((x + 3)(x − 2))"), ["x ≠ −3, 2.", "x ≠ −3, 2."]], answer: same("(x − 3)/(x − 2), x ≠ −3, 2") },
            { problem: same("2/x + 1/(x − 1) = 2"), steps: [["× x(x − 1) : 2(x − 1) + x = 2x(x − 1).", "× x(x − 1): 2(x − 1) + x = 2x(x − 1)."], same("2x² − 5x + 2 = 0 → (2x − 1)(x − 2) = 0")], answer: same("x = 1/2 or x = 2") },
          ],
          mistakes: [["Simplifier x dans (x + 3)/x.", "Cancelling x in (x + 3)/x."], ["Oublier de vérifier les valeurs non permises.", "Forgetting to check non-permissible values."]],
          practice: [[same("(4x)/(8x²)"), same("1/(2x), x ≠ 0")], [same("3/x + 2/x"), same("5/x, x ≠ 0")], [same("(x + 2)/3 · 6/(x² − 4)"), same("2/(x − 2), x ≠ ±2")], [same("x/(x − 3) = 3/(x − 3)"), ["Aucune solution (x = 3 interdit)", "No solution (x = 3 not allowed)"]], [same("1/x + 1/2 = 3/4"), same("x = 4")]],
          tips: [["Insistez pour que les restrictions soient écrites dès la première ligne.", "Insist on writing restrictions on the first line."], ["Vérifiez chaque solution dans l'équation originale.", "Check each solution in the original equation."]],
        }),
      ],
    },
    {
      strand: ["Relations, fonctions et trigonométrie", "Relations, functions and trigonometry"],
      chapters: [
        chapter("absolute-value-reciprocal", ["Valeur absolue et fonctions inverses", "Absolute value and reciprocal functions"], ["Représenter et résoudre des fonctions de valeur absolue et tracer des fonctions inverses (1/f).", "Graph and solve absolute value functions and sketch reciprocal functions (1/f)."], {
          summary: ["La valeur absolue est une distance à zéro, toujours positive : son graphique « replie » vers le haut la partie sous l'axe des x. La fonction inverse y = 1/f(x) a des asymptotes verticales là où f(x) = 0 et des points invariants là où f(x) = ±1.", "Absolute value is a distance from zero, always positive: its graph “folds” up the part below the x-axis. The reciprocal y = 1/f(x) has vertical asymptotes where f(x) = 0 and invariant points where f(x) = ±1."],
          mustKnow: [["|a| = a si a ≥ 0, −a si a < 0.", "|a| = a if a ≥ 0, −a if a < 0."], ["Résoudre |x − 2| = 5 : x − 2 = 5 ou x − 2 = −5.", "Solve |x − 2| = 5: x − 2 = 5 or x − 2 = −5."], ["1/f : asymptote verticale aux zéros de f; points invariants à y = ±1.", "1/f: vertical asymptote at zeros of f; invariant points at y = ±1."]],
          explanation: [["Pour une équation avec valeur absolue, on traite deux cas, puis on vérifie.", "For an absolute value equation, solve two cases, then check."], ["Quand f grandit, 1/f s'approche de 0 (asymptote horizontale y = 0).", "As f grows, 1/f approaches 0 (horizontal asymptote y = 0)."]],
          examples: [
            { problem: same("|2x − 1| = 7"), steps: [same("2x − 1 = 7 → x = 4"), same("2x − 1 = −7 → x = −3")], answer: same("x = 4 or x = −3") },
            { problem: ["Asymptotes de y = 1/(x² − 4)?", "Asymptotes of y = 1/(x² − 4)?"], steps: [["x² − 4 = 0 → x = ±2.", "x² − 4 = 0 → x = ±2."]], answer: same("x = −2, x = 2, y = 0") },
          ],
          mistakes: [["Ne résoudre qu'un seul cas.", "Solving only one case."], ["Accepter une solution de |x| = −3.", "Accepting a solution of |x| = −3."]],
          practice: [[same("|−8| + |3|"), same("11")], [same("|x + 4| = 10"), same("x = 6 or x = −14")], [same("|x| = −2"), ["Aucune solution", "No solution"]], [["Asymptote verticale de y = 1/(x − 5)?", "Vertical asymptote of y = 1/(x − 5)?"], same("x = 5")], [["Points invariants de y = 1/x?", "Invariant points of y = 1/x?"], same("(1, 1), (−1, −1)")]],
          tips: [["Parlez de distance : |x − 3| = distance entre x et 3.", "Talk about distance: |x − 3| = distance between x and 3."], ["Tracez f et 1/f sur Desmos pour comparer.", "Graph f and 1/f on Desmos to compare."]],
        }),
        chapter("systems-linear-quadratic", ["Systèmes linéaires-quadratiques", "Linear-quadratic systems"], ["Résoudre des systèmes formés d'une droite et d'une parabole, ou de deux paraboles.", "Solve systems of a line and a parabola, or two parabolas."], {
          summary: ["Un système linéaire-quadratique peut avoir 0, 1 ou 2 solutions (points d'intersection). On le résout par substitution, puis par factorisation ou formule quadratique, ou graphiquement.", "A linear-quadratic system can have 0, 1 or 2 solutions (intersection points). Solve it by substitution, then factoring or the quadratic formula, or graphically."],
          mustKnow: [["Substitution : remplacer y d'une équation dans l'autre.", "Substitution: replace y from one equation into the other."], ["Le discriminant b² − 4ac indique le nombre de solutions.", "The discriminant b² − 4ac tells the number of solutions."], ["Chaque x trouvé donne un point (x, y).", "Each x found gives a point (x, y)."]],
          explanation: [["Deux paraboles peuvent avoir 0, 1, 2 ou une infinité de points communs.", "Two parabolas can share 0, 1, 2 or infinitely many points."], ["On remplace dans l'équation linéaire pour trouver y.", "Substitute into the linear equation to find y."]],
          examples: [
            { problem: same("y = x² − 1 and y = x + 1"), steps: [same("x² − 1 = x + 1 → x² − x − 2 = 0"), same("(x − 2)(x + 1) = 0")], answer: same("(2, 3) and (−1, 0)") },
            { problem: ["Combien de solutions : y = x² et y = −1?", "How many solutions: y = x² and y = −1?"], steps: [["x² = −1 n'a pas de solution réelle.", "x² = −1 has no real solution."]], answer: same("0") },
          ],
          mistakes: [["Oublier de calculer y.", "Forgetting to find y."], ["Perdre une solution en divisant par x.", "Losing a solution by dividing by x."]],
          practice: [[same("y = x², y = 4"), same("(2, 4), (−2, 4)")], [same("y = x² + 2x, y = 3"), same("(1, 3), (−3, 3)")], [["Discriminant négatif après substitution : solutions?", "Negative discriminant after substitution: solutions?"], same("0")], [same("y = x² − 4, y = 0"), same("(2, 0), (−2, 0)")], [same("y = 2x², y = x² + 9"), same("(3, 18), (−3, 18)")]],
          tips: [["Vérifiez les points sur un graphique.", "Check the points on a graph."], ["Modélisez un ballon (parabole) qui croise une rampe (droite).", "Model a ball (parabola) crossing a ramp (line)."]],
        }),
        chapter("quadratic-inequalities", ["Inéquations quadratiques", "Quadratic inequalities"], ["Résoudre des inéquations du second degré à une et deux variables.", "Solve quadratic inequalities in one and two variables."], {
          summary: ["Pour résoudre x² − x − 6 > 0, on trouve les zéros (−2 et 3), puis on teste un point dans chaque intervalle. À deux variables, on trace la parabole (pleine ou pointillée) et on ombre la région solution.", "To solve x² − x − 6 > 0, find the zeros (−2 and 3), then test a point in each interval. In two variables, graph the parabola (solid or dashed) and shade the solution region."],
          mustKnow: [["Zéros → intervalles → test d'un point par intervalle.", "Zeros → intervals → test one point per interval."], ["≤ ou ≥ : bornes incluses (courbe pleine).", "≤ or ≥: endpoints included (solid curve)."], ["< ou > : bornes exclues (courbe pointillée).", "< or >: endpoints excluded (dashed curve)."]],
          explanation: [["Si a > 0, la parabole est positive à l'extérieur des zéros.", "If a > 0, the parabola is positive outside the zeros."], ["Le point (0, 0) est un bon point test s'il n'est pas sur la courbe.", "(0, 0) is a good test point if it is not on the curve."]],
          examples: [
            { problem: same("x² − x − 6 > 0"), steps: [same("(x − 3)(x + 2) = 0 → x = −2, 3"), ["Test x = 0 : −6 > 0 faux.", "Test x = 0: −6 > 0 false."]], answer: same("x < −2 or x > 3") },
            { problem: same("x² ≤ 9"), steps: [same("x = ±3; test 0: 0 ≤ 9 true")], answer: same("−3 ≤ x ≤ 3") },
          ],
          mistakes: [["Diviser par une expression qui peut être négative.", "Dividing by an expression that may be negative."], ["Inverser les intervalles solution.", "Choosing the wrong intervals."]],
          practice: [[same("x² − 4 < 0"), same("−2 < x < 2")], [same("x² − 5x ≥ 0"), same("x ≤ 0 or x ≥ 5")], [same("x² + 1 > 0"), ["Tous les réels", "All real numbers"]], [same("(x − 1)(x − 4) ≤ 0"), same("1 ≤ x ≤ 4")], [["y > x² : courbe pleine ou pointillée?", "y > x²: solid or dashed curve?"], ["Pointillée", "Dashed"]]],
          tips: [["Dessinez toujours une droite numérique avec les signes.", "Always draw a number line with the signs."], ["Utilisez un graphique pour confirmer la région.", "Use a graph to confirm the region."]],
        }),
      ],
    },
  ],

  "math-20-2": [
    {
      strand: ["Mesure, géométrie et raisonnement", "Measurement, geometry and reasoning"],
      chapters: [
        chapter("inductive-deductive-reasoning", ["Raisonnement inductif et déductif", "Inductive and deductive reasoning"], ["Formuler des conjectures, les prouver ou les réfuter par un contre-exemple.", "Make conjectures, prove them or disprove them with a counterexample."], {
          summary: ["Le raisonnement inductif part d'exemples pour formuler une conjecture; le déductif part de faits reconnus pour prouver une conclusion. Un seul contre-exemple suffit à réfuter une conjecture.", "Inductive reasoning moves from examples to a conjecture; deductive reasoning moves from accepted facts to prove a conclusion. One counterexample is enough to disprove a conjecture."],
          mustKnow: [["Conjecture : énoncé probable, non prouvé.", "Conjecture: a likely statement, not yet proven."], ["Contre-exemple : un cas où la conjecture est fausse.", "Counterexample: one case where the conjecture is false."], ["Preuve déductive : chaque étape est justifiée.", "Deductive proof: every step is justified."]],
          explanation: [["Plusieurs exemples ne prouvent rien; ils rendent seulement une conjecture plausible.", "Many examples prove nothing; they only make a conjecture plausible."], ["En algèbre, on représente un entier pair par 2n et un impair par 2n + 1.", "In algebra, an even integer is 2n and an odd one is 2n + 1."]],
          examples: [
            { problem: ["Prouve : la somme de deux impairs est paire.", "Prove: the sum of two odd numbers is even."], steps: [same("(2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1)")], answer: ["Multiple de 2, donc pair", "A multiple of 2, so even"] },
            { problem: ["Conjecture : tout nombre premier est impair.", "Conjecture: every prime number is odd."], steps: [["Chercher un contre-exemple.", "Look for a counterexample."]], answer: ["Faux : 2 est premier et pair", "False: 2 is prime and even"] },
          ],
          mistakes: [["Croire que 3 exemples prouvent une règle.", "Believing 3 examples prove a rule."], ["Sauter une étape non justifiée dans une preuve.", "Skipping an unjustified step in a proof."]],
          practice: [[["Contre-exemple : « x² > x pour tout x »?", "Counterexample: “x² > x for all x”?"], same("x = 1/2")], [["Inductif ou déductif : 5 matins de pluie, donc il pleuvra demain?", "Inductive or deductive: rain 5 mornings, so it will rain tomorrow?"], ["Inductif", "Inductive"]], [["Écris un entier pair en algèbre.", "Write an even integer algebraically."], same("2n")], [["Prouve : pair × impair est pair.", "Prove: even × odd is even."], same("2m(2n + 1) = 2[m(2n + 1)]")], [["Combien de contre-exemples pour réfuter?", "How many counterexamples to disprove?"], same("1")]],
          tips: [["Jouez aux énigmes logiques (sudoku, KenKen).", "Play logic puzzles (sudoku, KenKen)."], ["Demandez « pourquoi est-ce toujours vrai? » plutôt que « est-ce vrai? ».", "Ask “why is it always true?” rather than “is it true?”."]],
        }),
        chapter("angles-polygons-20-2", ["Angles, droites parallèles et polygones", "Angles, parallel lines and polygons"], ["Prouver des propriétés d'angles formés par des parallèles et calculer les angles des polygones.", "Prove angle properties with parallel lines and find polygon angles."], {
          summary: ["Une sécante qui coupe deux parallèles forme des angles correspondants égaux, alternes-internes égaux et intérieurs du même côté supplémentaires. La somme des angles intérieurs d'un polygone à n côtés vaut 180°(n − 2).", "A transversal crossing two parallel lines forms equal corresponding angles, equal alternate interior angles and supplementary same-side interior angles. The interior angles of an n-sided polygon add up to 180°(n − 2)."],
          mustKnow: [["Correspondants et alternes-internes : égaux.", "Corresponding and alternate interior: equal."], ["Somme des angles intérieurs : 180°(n − 2).", "Interior angle sum: 180°(n − 2)."], ["Somme des angles extérieurs d'un polygone convexe : 360°.", "Exterior angles of a convex polygon sum to 360°."]],
          explanation: [["On justifie chaque égalité d'angle par sa propriété.", "Justify each angle equality with its property."], ["Polygone régulier : angle intérieur = 180°(n − 2)/n.", "Regular polygon: interior angle = 180°(n − 2)/n."]],
          examples: [
            { problem: ["Angle intérieur d'un octogone régulier?", "Interior angle of a regular octagon?"], steps: [["180 × 6 / 8.", "180 × 6 / 8."]], answer: same("135°") },
            { problem: ["Un angle correspondant vaut 72°. L'angle intérieur du même côté?", "A corresponding angle is 72°. The same-side interior angle?"], steps: [["Supplémentaire : 180 − 72.", "Supplementary: 180 − 72."]], answer: same("108°") },
          ],
          mistakes: [["Appliquer les propriétés sans droites parallèles.", "Using the properties when the lines are not parallel."], ["Utiliser 180n au lieu de 180(n − 2).", "Using 180n instead of 180(n − 2)."]],
          practice: [[["Somme des angles d'un hexagone?", "Angle sum of a hexagon?"], same("720°")], [["Angle extérieur d'un polygone régulier à 10 côtés?", "Exterior angle of a regular 10-gon?"], same("36°")], [["Alternes-internes : 55° et ?", "Alternate interior: 55° and ?"], same("55°")], [["Polygone dont la somme vaut 1 080°?", "Polygon with angle sum 1,080°?"], ["8 côtés", "8 sides"]], [["Angles d'un triangle : 50°, 60°, ?", "Triangle angles: 50°, 60°, ?"], same("70°")]],
          tips: [["Repérez les parallèles et sécantes sur un plan de ville.", "Spot parallels and transversals on a city map."], ["Mesurez les angles d'un panneau d'arrêt (octogone).", "Measure the angles of a stop sign (octagon)."]],
        }),
        chapter("radicals-20-2", ["Les radicaux", "Radicals"], ["Simplifier et effectuer des opérations sur des radicaux et résoudre des équations simples.", "Simplify and operate with radicals and solve simple radical equations."], {
          summary: ["On simplifie un radical en sortant les carrés parfaits (√50 = 5√2). On additionne seulement les radicaux semblables, on multiplie les coefficients et les radicandes séparément, et on résout une équation en isolant le radical puis en élevant au carré.", "Simplify a radical by taking out perfect squares (√50 = 5√2). Only like radicals can be added; multiply coefficients and radicands separately; solve an equation by isolating the radical, then squaring."],
          mustKnow: [["√(ab) = √a · √b.", "√(ab) = √a · √b."], ["3√2 + 5√2 = 8√2, mais √2 + √3 ne se simplifie pas.", "3√2 + 5√2 = 8√2, but √2 + √3 does not simplify."], ["Radicande ≥ 0 pour une racine carrée réelle.", "Radicand ≥ 0 for a real square root."]],
          explanation: [["Élever au carré peut créer des solutions extrinsèques : on vérifie toujours.", "Squaring can create extraneous roots: always check."], ["Rationaliser : multiplier par √a/√a pour enlever un radical du dénominateur.", "Rationalize: multiply by √a/√a to remove a radical from the denominator."]],
          examples: [
            { problem: same("√72"), steps: [same("√(36 × 2) = 6√2")], answer: same("6√2") },
            { problem: same("√(x + 3) = 5"), steps: [same("x + 3 = 25")], answer: same("x = 22") },
          ],
          mistakes: [["Écrire √9 + √16 = √25.", "Writing √9 + √16 = √25."], ["Ne pas vérifier une solution après avoir élevé au carré.", "Not checking a solution after squaring."]],
          practice: [[same("√48"), same("4√3")], [same("2√5 + 7√5"), same("9√5")], [same("√3 · √12"), same("6")], [same("√(2x) = 4"), same("x = 8")], [same("6/√3"), same("2√3")]],
          tips: [["Faites mémoriser les carrés parfaits jusqu'à 144.", "Have your teen memorize perfect squares up to 144."], ["Vérifiez les simplifications à la calculatrice.", "Check simplifications on a calculator."]],
        }),
      ],
    },
    {
      strand: ["Statistique et fonctions", "Statistics and functions"],
      chapters: [
        chapter("standard-deviation-20-2", ["Écart type et intervalles de confiance", "Standard deviation and confidence intervals"], ["Calculer l'écart type et interpréter les intervalles de confiance et marges d'erreur.", "Calculate standard deviation and interpret confidence intervals and margins of error."], {
          summary: ["L'écart type mesure la dispersion des données autour de la moyenne. Un sondage annonce souvent un résultat « à ± 3 %, 19 fois sur 20 » : c'est une marge d'erreur et un niveau de confiance de 95 %.", "Standard deviation measures how spread out data is around the mean. Polls often report a result “± 3%, 19 times out of 20”: that is a margin of error with a 95% confidence level."],
          mustKnow: [["Petit écart type = données regroupées; grand = dispersées.", "Small standard deviation = clustered data; large = spread out."], ["Intervalle de confiance = résultat ± marge d'erreur.", "Confidence interval = result ± margin of error."], ["Un échantillon plus grand réduit la marge d'erreur.", "A larger sample reduces the margin of error."]],
          explanation: [["On calcule l'écart type avec la calculatrice (σ).", "Calculate standard deviation with a calculator (σ)."], ["« 19 fois sur 20 » = niveau de confiance de 95 %.", "“19 times out of 20” = 95% confidence level."]],
          examples: [
            { problem: ["Sondage : 42 % ± 3 %. Intervalle?", "Poll: 42% ± 3%. Interval?"], steps: [["42 − 3 et 42 + 3.", "42 − 3 and 42 + 3."]], answer: ["39 % – 45 %", "39% – 45%"] },
            { problem: ["Classe A : σ = 4; classe B : σ = 12. Plus homogène?", "Class A: σ = 4; class B: σ = 12. More consistent?"], steps: [["Plus petit écart type.", "Smaller standard deviation."]], answer: ["Classe A", "Class A"] },
          ],
          mistakes: [["Croire que la marge d'erreur couvre les biais d'un sondage.", "Believing the margin of error covers survey bias."], ["Confondre moyenne et écart type.", "Mixing up mean and standard deviation."]],
          practice: [[["Résultat 60 % ± 4 % : intervalle?", "Result 60% ± 4%: interval?"], ["56 % – 64 %", "56% – 64%"]], [["Que signifie 19 fois sur 20?", "What does 19 times out of 20 mean?"], ["Confiance de 95 %", "95% confidence"]], [["Données 5, 5, 5, 5 : écart type?", "Data 5, 5, 5, 5: standard deviation?"], same("0")], [["Pour réduire la marge d'erreur?", "To reduce the margin of error?"], ["Augmenter l'échantillon", "Increase the sample size"]], [["Deux candidats 48 % et 46 %, marge ± 3 % : qui gagne?", "Two candidates 48% and 46%, margin ± 3%: who wins?"], ["Impossible à dire (égalité statistique)", "Can't tell (statistical tie)"]]],
          tips: [["Lisez la marge d'erreur des sondages électoraux ensemble.", "Read the margin of error in election polls together."], ["Comparez la régularité de deux joueurs avec l'écart type.", "Compare two players' consistency using standard deviation."]],
        }),
      ],
    },
  ],

  "math-30-1": [
    {
      strand: ["Relations et fonctions", "Relations and functions"],
      chapters: [
        chapter("radical-rational-functions", ["Fonctions racines et rationnelles", "Radical and rational functions"], ["Tracer et analyser y = √f(x) et des fonctions rationnelles (asymptotes, discontinuités).", "Graph and analyze y = √f(x) and rational functions (asymptotes, holes)."], {
          summary: ["La fonction racine y = √f(x) n'existe que là où f(x) ≥ 0. Une fonction rationnelle a des asymptotes verticales aux zéros du dénominateur non annulés, et un « trou » (point de discontinuité) quand un facteur se simplifie.", "y = √f(x) exists only where f(x) ≥ 0. A rational function has vertical asymptotes at zeros of the denominator that do not cancel, and a “hole” (point of discontinuity) when a factor cancels."],
          mustKnow: [["Domaine de √f(x) : f(x) ≥ 0.", "Domain of √f(x): f(x) ≥ 0."], ["Facteur simplifié → trou; facteur restant au dénominateur → asymptote.", "Cancelled factor → hole; remaining denominator factor → asymptote."], ["Points invariants de √f : là où f(x) = 0 ou 1.", "Invariant points of √f: where f(x) = 0 or 1."]],
          explanation: [["Les zéros de la fonction rationnelle sont les zéros du numérateur non simplifiés.", "Zeros of a rational function are numerator zeros that do not cancel."], ["Le degré du numérateur et du dénominateur donne l'asymptote horizontale.", "Degrees of numerator and denominator give the horizontal asymptote."]],
          examples: [
            { problem: same("y = (x² − 1)/(x − 1)"), steps: [same("(x − 1)(x + 1)/(x − 1) = x + 1, x ≠ 1")], answer: ["Trou en (1, 2)", "Hole at (1, 2)"] },
            { problem: ["Domaine de y = √(4 − x)?", "Domain of y = √(4 − x)?"], steps: [same("4 − x ≥ 0")], answer: same("x ≤ 4") },
          ],
          mistakes: [["Mettre une asymptote là où il y a un trou.", "Drawing an asymptote where there is a hole."], ["Oublier que √f n'existe pas où f < 0.", "Forgetting √f is undefined where f < 0."]],
          practice: [[["Asymptote verticale de y = 3/(x + 2)?", "Vertical asymptote of y = 3/(x + 2)?"], same("x = −2")], [["Domaine de y = √(x − 5)?", "Domain of y = √(x − 5)?"], same("x ≥ 5")], [["y = (x − 3)/((x − 3)(x + 1)) : trou?", "y = (x − 3)/((x − 3)(x + 1)): hole?"], same("x = 3")], [["Asymptote horizontale de y = (2x)/(x + 1)?", "Horizontal asymptote of y = (2x)/(x + 1)?"], same("y = 2")], [["Zéro de y = (x − 4)/(x + 1)?", "Zero of y = (x − 4)/(x + 1)?"], same("x = 4")]],
          tips: [["Tracez toujours f et √f ensemble pour comparer.", "Always graph f and √f together to compare."], ["Utilisez la fonction « table » de la calculatrice près des asymptotes.", "Use the calculator's table near asymptotes."]],
        }),
        chapter("function-operations", ["Opérations et composition de fonctions", "Function operations and composition"], ["Additionner, soustraire, multiplier, diviser et composer des fonctions.", "Add, subtract, multiply, divide and compose functions."], {
          summary: ["On combine des fonctions comme des nombres : (f + g)(x) = f(x) + g(x). La composition f(g(x)) applique d'abord g, puis f. Le domaine de la combinaison tient compte des deux fonctions.", "Functions combine like numbers: (f + g)(x) = f(x) + g(x). Composition f(g(x)) applies g first, then f. The domain of the combination accounts for both functions."],
          mustKnow: [["f(g(x)) ≠ g(f(x)) en général.", "f(g(x)) ≠ g(f(x)) in general."], ["(f/g)(x) : g(x) ≠ 0.", "(f/g)(x): g(x) ≠ 0."], ["Domaine de f(g(x)) : x dans le domaine de g et g(x) dans celui de f.", "Domain of f(g(x)): x in the domain of g and g(x) in the domain of f."]],
          explanation: [["On évalue une composition de l'intérieur vers l'extérieur.", "Evaluate a composition from the inside out."], ["Un graphique de f + g s'obtient en additionnant les ordonnées.", "The graph of f + g comes from adding y-values."]],
          examples: [
            { problem: same("f(x) = x², g(x) = x + 3: f(g(2))"), steps: [same("g(2) = 5"), same("f(5) = 25")], answer: same("25") },
            { problem: same("f(x) = 2x − 1, g(x) = x²: g(f(x))"), steps: [same("(2x − 1)²")], answer: same("4x² − 4x + 1") },
          ],
          mistakes: [["Multiplier au lieu de composer.", "Multiplying instead of composing."], ["Oublier la restriction du dénominateur pour f/g.", "Forgetting the denominator restriction for f/g."]],
          practice: [[same("f(x) = x + 1, g(x) = 3x: (f + g)(2)"), same("9")], [same("f(x) = x², g(x) = x − 4: f(g(1))"), same("9")], [same("f(x) = √x, g(x) = x + 5: domain of f(g(x))"), same("x ≥ −5")], [same("f(x) = x − 2, g(x) = x + 2: (f·g)(x)"), same("x² − 4")], [same("f(x) = 1/x: f(f(x))"), same("x, x ≠ 0")]],
          tips: [["Comparez la composition à une chaîne d'usines.", "Compare composition to a chain of factories."], ["Vérifiez les compositions avec des valeurs numériques.", "Check compositions with numbers."]],
        }),
      ],
    },
    {
      strand: ["Trigonométrie et combinatoire", "Trigonometry and combinatorics"],
      chapters: [
        chapter("trig-equations-identities", ["Équations et identités trigonométriques", "Trigonometric equations and identities"], ["Résoudre des équations trigonométriques en radians et prouver des identités.", "Solve trigonometric equations in radians and prove identities."], {
          summary: ["Une identité est vraie pour toutes les valeurs permises (sin²x + cos²x = 1). Une équation n'est vraie que pour certaines valeurs : on les trouve sur le cercle trigonométrique, dans l'intervalle demandé, puis on écrit la solution générale.", "An identity is true for every permissible value (sin²x + cos²x = 1). An equation is true only for certain values: find them on the unit circle, in the requested interval, then write the general solution."],
          mustKnow: [["sin²x + cos²x = 1; tan x = sin x / cos x.", "sin²x + cos²x = 1; tan x = sin x / cos x."], ["sin(2x) = 2 sin x cos x; cos(2x) = cos²x − sin²x.", "sin(2x) = 2 sin x cos x; cos(2x) = cos²x − sin²x."], ["Solution générale : ajouter 2πn (ou πn pour tan).", "General solution: add 2πn (or πn for tan)."]],
          explanation: [["Pour prouver une identité, on travaille un côté à la fois.", "To prove an identity, work on one side at a time."], ["On factorise les équations du 2e degré en sin ou cos.", "Factor quadratic equations in sin or cos."]],
          examples: [
            { problem: same("2 sin x − 1 = 0, 0 ≤ x < 2π"), steps: [same("sin x = 1/2"), ["Quadrants I et II.", "Quadrants I and II."]], answer: same("x = π/6, 5π/6") },
            { problem: ["Prouve : (1 − cos²x)/sin x = sin x", "Prove: (1 − cos²x)/sin x = sin x"], steps: [same("1 − cos²x = sin²x"), same("sin²x / sin x = sin x")], answer: ["Identité vraie (sin x ≠ 0)", "Identity holds (sin x ≠ 0)"] },
          ],
          mistakes: [["Diviser par sin x et perdre des solutions.", "Dividing by sin x and losing solutions."], ["Mélanger degrés et radians.", "Mixing degrees and radians."]],
          practice: [[same("cos x = 0, 0 ≤ x < 2π"), same("π/2, 3π/2")], [same("tan x = 1, 0 ≤ x < 2π"), same("π/4, 5π/4")], [same("sin²x = 1/4, 0 ≤ x < 2π"), same("π/6, 5π/6, 7π/6, 11π/6")], [["Simplifie sin x cot x.", "Simplify sin x cot x."], same("cos x")], [same("2cos²x − cos x − 1 = 0, 0 ≤ x < 2π"), same("0, 2π/3, 4π/3")]],
          tips: [["Faites dessiner le cercle trigonométrique de mémoire chaque semaine.", "Have your teen draw the unit circle from memory weekly."], ["Vérifiez les solutions sur Desmos.", "Check solutions on Desmos."]],
        }),
      ],
    },
  ],

  "math-30-2": [
    {
      strand: ["Logique et probabilité", "Logic and probability"],
      chapters: [
        chapter("counting-30-2", ["Principe de dénombrement, permutations, combinaisons", "Counting, permutations and combinations"], ["Dénombrer avec le principe fondamental, les permutations et les combinaisons.", "Count using the fundamental counting principle, permutations and combinations."], {
          summary: ["Le principe fondamental multiplie les choix à chaque étape. Une permutation compte des arrangements où l'ordre compte; une combinaison compte des choix où l'ordre ne compte pas.", "The fundamental counting principle multiplies the choices at each step. A permutation counts arrangements where order matters; a combination counts selections where order does not."],
          mustKnow: [["n! = n × (n − 1) × … × 1; 0! = 1.", "n! = n × (n − 1) × … × 1; 0! = 1."], ["nPr = n!/(n − r)!; nCr = n!/(r!(n − r)!).", "nPr = n!/(n − r)!; nCr = n!/(r!(n − r)!)."], ["Objets identiques : diviser par les factorielles des répétitions.", "Identical objects: divide by the factorials of repeats."]],
          explanation: [["Question clé : l'ordre change-t-il le résultat?", "Key question: does order change the outcome?"], ["Un comité = combinaison; un podium = permutation.", "A committee = combination; a podium = permutation."]],
          examples: [
            { problem: ["Podium de 3 parmi 8 coureurs?", "Podium of 3 from 8 runners?"], steps: [same("8P3 = 8 × 7 × 6")], answer: same("336") },
            { problem: ["Comité de 3 parmi 8 personnes?", "Committee of 3 from 8 people?"], steps: [same("8C3 = 336/6")], answer: same("56") },
          ],
          mistakes: [["Utiliser une permutation pour un comité.", "Using a permutation for a committee."], ["Oublier les lettres répétées (MISSISSIPPI).", "Forgetting repeated letters (MISSISSIPPI)."]],
          practice: [[same("5!"), same("120")], [same("6P2"), same("30")], [same("7C3"), same("35")], [["Arrangements des lettres de BOOK?", "Arrangements of the letters of BOOK?"], same("12")], [["Tenues : 4 chandails et 3 pantalons?", "Outfits: 4 shirts and 3 pants?"], same("12")]],
          tips: [["Comptez les tenues possibles dans la garde-robe.", "Count possible outfits in the closet."], ["Faites expliquer pourquoi l'ordre compte ou non.", "Ask your teen to explain why order matters or not."]],
        }),
      ],
    },
    {
      strand: ["Relations et fonctions", "Relations and functions"],
      chapters: [
        chapter("rational-expressions-30-2", ["Expressions et équations rationnelles", "Rational expressions and equations"], ["Simplifier et opérer sur des expressions rationnelles, résoudre des équations rationnelles.", "Simplify and operate on rational expressions and solve rational equations."], {
          summary: ["Comme en 20-1, on factorise pour simplifier et on note les valeurs non permises. Les équations rationnelles modélisent des situations de travail ou de vitesse (deux personnes qui remplissent une piscine).", "As in 20-1, factor to simplify and state non-permissible values. Rational equations model work and speed situations (two people filling a pool)."],
          mustKnow: [["Dénominateur ≠ 0.", "Denominator ≠ 0."], ["Travail : 1/a + 1/b = 1/t.", "Work: 1/a + 1/b = 1/t."], ["Vérifier toutes les solutions.", "Check every solution."]],
          explanation: [["Multiplier chaque terme par le dénominateur commun élimine les fractions.", "Multiplying each term by the common denominator clears the fractions."], ["Une solution qui annule un dénominateur est rejetée.", "A solution that makes a denominator zero is rejected."]],
          examples: [
            { problem: ["Ana peint une pièce en 3 h, Ben en 6 h. Ensemble?", "Ana paints a room in 3 h, Ben in 6 h. Together?"], steps: [same("1/3 + 1/6 = 1/t → 1/2 = 1/t")], answer: same("2 h") },
            { problem: same("(x² − 4)/(x + 2)"), steps: [same("(x − 2)(x + 2)/(x + 2)")], answer: same("x − 2, x ≠ −2") },
          ],
          mistakes: [["Simplifier des termes au lieu de facteurs.", "Cancelling terms instead of factors."], ["Additionner les temps (3 + 6 h).", "Adding the times (3 + 6 h)."]],
          practice: [[same("(6x²)/(3x)"), same("2x, x ≠ 0")], [same("1/x + 1/(2x)"), same("3/(2x), x ≠ 0")], [same("5/x = 10"), same("x = 1/2")], [["Deux robinets : 4 h et 4 h. Ensemble?", "Two taps: 4 h and 4 h. Together?"], same("2 h")], [same("(x + 1)/(x² − 1)"), same("1/(x − 1), x ≠ ±1")]],
          tips: [["Inventez des problèmes de travail à partir de tâches ménagères.", "Make up work problems from household chores."], ["Écrire les restrictions dès le départ.", "Write restrictions at the start."]],
        }),
        chapter("polynomial-functions-30-2", ["Fonctions polynomiales", "Polynomial functions"], ["Reconnaître et interpréter des fonctions polynomiales de degré 3 ou moins, et des régressions.", "Recognize and interpret polynomial functions of degree 3 or less, including regressions."], {
          summary: ["Le degré d'un polynôme détermine sa forme : droite (1), parabole (2), courbe en S (3). On lit le terme constant (ordonnée à l'origine), le comportement aux extrémités et les zéros, et on utilise la régression pour modéliser des données.", "A polynomial's degree sets its shape: line (1), parabola (2), S-curve (3). Read the constant term (y-intercept), end behaviour and zeros, and use regression to model data."],
          mustKnow: [["Coefficient dominant positif, degré impair : de bas en haut.", "Positive leading coefficient, odd degree: falls left, rises right."], ["Degré pair, coefficient positif : les deux bouts en haut.", "Even degree, positive coefficient: both ends up."], ["Nombre maximal de zéros = degré.", "Maximum number of zeros = degree."]],
          explanation: [["La calculatrice trouve la meilleure courbe (régression cubique).", "The calculator finds the best curve (cubic regression)."], ["On interpole avec prudence et on extrapole encore plus prudemment.", "Interpolate carefully, extrapolate even more carefully."]],
          examples: [
            { problem: ["y = −2x³ + x : comportement aux extrémités?", "y = −2x³ + x: end behaviour?"], steps: [["Degré 3, coefficient négatif.", "Degree 3, negative coefficient."]], answer: ["Monte à gauche, descend à droite", "Rises left, falls right"] },
            { problem: ["Ordonnée à l'origine de y = x³ − 4x + 7?", "y-intercept of y = x³ − 4x + 7?"], steps: [same("x = 0")], answer: same("7") },
          ],
          mistakes: [["Confondre degré et nombre de termes.", "Confusing degree and number of terms."], ["Extrapoler loin des données.", "Extrapolating far from the data."]],
          practice: [[["Degré de y = 4x² − x³ + 2?", "Degree of y = 4x² − x³ + 2?"], same("3")], [["Zéros maximum d'une cubique?", "Maximum zeros of a cubic?"], same("3")], [["y = x² − 9 : zéros?", "y = x² − 9: zeros?"], same("±3")], [["y = 2x + 5 : type?", "y = 2x + 5: type?"], ["Linéaire", "Linear"]], [["Quadratique avec a < 0 : ouverture?", "Quadratic with a < 0: opening?"], ["Vers le bas", "Downward"]]],
          tips: [["Modélisez des données réelles (ventes saisonnières) avec une régression.", "Model real data (seasonal sales) with a regression."], ["Discutez des limites des modèles.", "Discuss the limits of models."]],
        }),
      ],
    },
  ],

  "math-31": [
    {
      strand: ["Limites et dérivées", "Limits and derivatives"],
      chapters: [
        chapter("curve-sketching", ["Étude de courbes", "Curve sketching"], ["Utiliser f′ et f″ pour trouver extremums, intervalles de croissance et concavité.", "Use f′ and f″ to find extrema, intervals of increase and concavity."], {
          summary: ["La dérivée première dit où la fonction monte (f′ > 0) ou descend (f′ < 0) et où sont les maximums et minimums (f′ = 0). La dérivée seconde dit la concavité et les points d'inflexion.", "The first derivative shows where a function rises (f′ > 0) or falls (f′ < 0) and where the maxima and minima are (f′ = 0). The second derivative shows concavity and points of inflection."],
          mustKnow: [["Point critique : f′(x) = 0 ou non définie.", "Critical point: f′(x) = 0 or undefined."], ["f″ > 0 : concave vers le haut (minimum); f″ < 0 : vers le bas (maximum).", "f″ > 0: concave up (minimum); f″ < 0: concave down (maximum)."], ["Point d'inflexion : f″ change de signe.", "Point of inflection: f″ changes sign."]],
          explanation: [["Un tableau de signes de f′ organise l'étude.", "A sign chart of f′ organizes the analysis."], ["On ajoute zéros, asymptotes et ordonnée à l'origine pour tracer.", "Add zeros, asymptotes and y-intercept to sketch."]],
          examples: [
            { problem: same("f(x) = x³ − 3x"), steps: [same("f′(x) = 3x² − 3 = 0 → x = ±1"), same("f″(x) = 6x: f″(−1) < 0, f″(1) > 0")], answer: ["Max en (−1, 2), min en (1, −2)", "Max at (−1, 2), min at (1, −2)"] },
            { problem: ["Point d'inflexion de x³ − 3x?", "Inflection point of x³ − 3x?"], steps: [same("6x = 0")], answer: same("(0, 0)") },
          ],
          mistakes: [["Conclure à un extremum sans vérifier le changement de signe.", "Concluding an extremum without checking the sign change."], ["Confondre f′ = 0 et f = 0.", "Confusing f′ = 0 with f = 0."]],
          practice: [[["Points critiques de x² − 4x?", "Critical points of x² − 4x?"], same("x = 2")], [["x² − 4x : min ou max en x = 2?", "x² − 4x: min or max at x = 2?"], ["Minimum", "Minimum"]], [["f′(x) > 0 sur un intervalle : la fonction…", "f′(x) > 0 on an interval: the function…"], ["Croît", "Increases"]], [["Concavité de x² partout?", "Concavity of x² everywhere?"], ["Vers le haut", "Up"]], [["Point d'inflexion de x³?", "Inflection point of x³?"], same("(0, 0)")]],
          tips: [["Tracez la fonction et sa dérivée ensemble sur Desmos.", "Graph a function and its derivative together on Desmos."], ["Expliquez une courbe en mots : « elle monte, puis… ».", "Describe a curve in words: “it rises, then…”."]],
        }),
        chapter("optimization-related-rates", ["Optimisation et taux liés", "Optimization and related rates"], ["Résoudre des problèmes d'optimisation et de taux de variation liés.", "Solve optimization and related rates problems."], {
          summary: ["L'optimisation cherche la valeur maximale ou minimale d'une quantité (aire, coût) sous une contrainte. Les taux liés relient la vitesse de changement de plusieurs quantités dans le temps (un ballon qui se gonfle).", "Optimization finds the maximum or minimum of a quantity (area, cost) under a constraint. Related rates connect how fast several quantities change over time (a balloon inflating)."],
          mustKnow: [["Optimisation : fonction à une variable, dérivée = 0, vérifier les bornes.", "Optimization: one-variable function, derivative = 0, check endpoints."], ["Taux liés : dériver une équation par rapport au temps t.", "Related rates: differentiate an equation with respect to time t."], ["Substituer les valeurs numériques après avoir dérivé.", "Substitute numbers after differentiating."]],
          explanation: [["On commence toujours par un dessin et la liste des variables.", "Always start with a sketch and a list of variables."], ["La contrainte permet d'éliminer une variable.", "The constraint lets you eliminate a variable."]],
          examples: [
            { problem: ["Enclos rectangulaire, 40 m de clôture. Aire maximale?", "Rectangular pen, 40 m of fence. Maximum area?"], steps: [same("A = x(20 − x); A′ = 20 − 2x = 0 → x = 10")], answer: same("100 m²") },
            { problem: ["Rayon d'un cercle croît de 2 cm/s. dA/dt quand r = 5?", "A circle's radius grows 2 cm/s. dA/dt when r = 5?"], steps: [same("dA/dt = 2πr · dr/dt = 2π(5)(2)")], answer: same("20π cm²/s") },
          ],
          mistakes: [["Substituer avant de dériver dans un problème de taux liés.", "Substituting before differentiating in related rates."], ["Oublier de vérifier les bornes de l'intervalle.", "Forgetting to check the interval endpoints."]],
          practice: [[["Deux nombres de somme 20, produit maximal?", "Two numbers summing to 20, maximum product?"], same("100")], [["Carré de côté x, dx/dt = 3. dA/dt quand x = 4?", "Square side x, dx/dt = 3. dA/dt when x = 4?"], same("24")], [["Volume sphère V = 4/3 πr³ : dV/dt?", "Sphere volume V = 4/3 πr³: dV/dt?"], same("4πr² dr/dt")], [["Rectangle de périmètre 100 : aire max?", "Rectangle with perimeter 100: max area?"], same("625")], [["Première étape d'un problème d'optimisation?", "First step in an optimization problem?"], ["Dessin et variables", "Sketch and variables"]]],
          tips: [["Cherchez des situations réelles : boîte au volume maximal.", "Find real situations: a box with maximum volume."], ["Faites expliquer chaque étape à voix haute.", "Ask your teen to explain each step aloud."]],
        }),
      ],
    },
  ],
};
