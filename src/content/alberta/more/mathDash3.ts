import { chapter, course, LEARNALBERTA_MATH, same, type Pair } from "@/content/librarySheetBuilder";

/**
 * LIBRARY-4 — Alberta Mathematics 10-3, 20-3, 30-3 (workplace and
 * apprenticeship stream). Paraphrased in FutureTutor's own words; drafts
 * until a tutor reviews them.
 */

const status: Pair = ["Programme de mathématiques du secondaire 2e cycle en vigueur (2008), séquence -3 (milieu de travail et apprentissage d'un métier).", "Senior high mathematics program in force (2008), -3 sequence (workplace and apprenticeship)."];

export const albertaMath103 = course({
  slug: "math-10-3",
  subject: "math",
  grade: 10,
  title: ["Mathématiques 10-3", "Mathematics 10-3"],
  level: ["10e année (secondaire 2e cycle)", "Grade 10 (senior high)"],
  officialName: same("Mathematics 10-3 (MAT1793)"),
  officialStatus: status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Mesure", "Measurement"],
      chapters: [
        chapter("si-imperial-10-3", ["Unités SI et impériales", "SI and imperial units"], ["Mesurer et convertir entre unités du Système international et unités impériales.", "Measure and convert between SI and imperial units."], {
          summary: ["Au travail, on utilise encore les deux systèmes : mètres et centimètres (SI), pieds et pouces (impérial). L'élève apprend à mesurer avec précision et à convertir d'un système à l'autre.", "At work, both systems are still used: metres and centimetres (SI), feet and inches (imperial). Students learn to measure precisely and convert between the systems."],
          mustKnow: [["1 pouce = 2,54 cm.", "1 inch = 2.54 cm."], ["1 pied = 12 pouces; 1 verge = 3 pieds.", "1 foot = 12 inches; 1 yard = 3 feet."], ["1 mille ≈ 1,6 km.", "1 mile ≈ 1.6 km."]],
          explanation: [["On multiplie pour passer à une unité plus petite, on divise pour une plus grande.", "Multiply to go to a smaller unit, divide to go to a larger one."], ["Les rubans à mesurer impériaux se lisent en fractions de pouce (1/16).", "Imperial tape measures read in fractions of an inch (1/16)."]],
          examples: [
            { problem: ["Convertis 5 pi 8 po en pouces.", "Convert 5 ft 8 in to inches."], steps: [same("5 × 12 + 8")], answer: ["68 po", "68 in"] },
            { problem: ["Convertis 30 cm en pouces.", "Convert 30 cm to inches."], steps: [["30 ÷ 2,54.", "30 ÷ 2.54."]], answer: ["≈ 11,8 po", "≈ 11.8 in"] },
          ],
          mistakes: [["Utiliser 10 pouces par pied.", "Using 10 inches per foot."], ["Lire 1/8 po comme 0,8 po.", "Reading 1/8 in as 0.8 in."]],
          practice: [[["Pouces dans 3 pieds?", "Inches in 3 feet?"], same("36")], [["10 po en cm?", "10 in to cm?"], ["25,4 cm", "25.4 cm"]], [["2 verges en pieds?", "2 yards in feet?"], same("6")], [["100 km en milles (environ)?", "100 km in miles (about)?"], same("62")], [["48 po en pieds?", "48 in in feet?"], same("4")]],
          tips: [["Mesurez des meubles avec un ruban à double échelle.", "Measure furniture with a dual-scale tape."], ["Comparez les panneaux de vitesse au Canada et aux États-Unis.", "Compare speed signs in Canada and the US."]],
        }),
        chapter("area-volume-10-3", ["Aire et volume au quotidien", "Area and volume at work"], ["Calculer l'aire de surfaces et le volume de solides dans des contextes de métiers.", "Calculate surface area and volume in trade contexts."], {
          summary: ["Combien de peinture pour un mur? Combien de béton pour une dalle? L'élève calcule des aires et des volumes simples et ajoute une marge pour les pertes.", "How much paint for a wall? How much concrete for a slab? Students calculate simple areas and volumes and add an allowance for waste."],
          mustKnow: [["Aire d'un rectangle = longueur × largeur.", "Rectangle area = length × width."], ["Volume d'un prisme = aire de la base × hauteur.", "Prism volume = base area × height."], ["Toutes les mesures dans la même unité avant de calculer.", "All measurements in the same unit before calculating."]],
          explanation: [["On retire portes et fenêtres de l'aire d'un mur.", "Subtract doors and windows from a wall's area."], ["On arrondit toujours vers le haut pour acheter du matériel.", "Always round up when buying materials."]],
          examples: [
            { problem: ["Mur 4 m × 2,5 m, une porte 0,9 × 2 m. Aire à peindre?", "Wall 4 m × 2.5 m, a door 0.9 × 2 m. Area to paint?"], steps: [["10 − 1,8.", "10 − 1.8."]], answer: ["8,2 m²", "8.2 m²"] },
            { problem: ["Dalle 3 m × 2 m × 0,1 m. Volume de béton?", "Slab 3 m × 2 m × 0.1 m. Concrete volume?"], steps: [["3 × 2 × 0,1.", "3 × 2 × 0.1."]], answer: ["0,6 m³", "0.6 m³"] },
          ],
          mistakes: [["Mélanger cm et m dans un même calcul.", "Mixing cm and m in the same calculation."], ["Arrondir vers le bas la quantité à acheter.", "Rounding down the amount to buy."]],
          practice: [[["Plancher 5 m × 4 m : aire?", "Floor 5 m × 4 m: area?"], same("20 m²")], [["Boîte 2 × 1 × 0,5 m : volume?", "Box 2 × 1 × 0.5 m: volume?"], ["1 m³", "1 m³"]], [["1 L de peinture couvre 10 m². Pour 25 m²?", "1 L of paint covers 10 m². For 25 m²?"], ["3 L (arrondi)", "3 L (rounded up)"]], [["Clôture autour d'un terrain 20 m × 15 m?", "Fence around a 20 m × 15 m lot?"], same("70 m")], [["50 cm en m?", "50 cm in m?"], ["0,5 m", "0.5 m"]]],
          tips: [["Calculez ensemble la peinture d'une pièce à rénover.", "Work out the paint for a room you are redoing."], ["Visitez une quincaillerie et lisez les couvertures de produits.", "Visit a hardware store and read product coverage labels."]],
        }),
      ],
    },
    {
      title: ["Géométrie", "Geometry"],
      chapters: [
        chapter("pythagoras-trig-10-3", ["Pythagore et rapports trigonométriques", "Pythagoras and trigonometric ratios"], ["Utiliser le théorème de Pythagore et sin, cos, tan dans des triangles rectangles.", "Use the Pythagorean theorem and sin, cos, tan in right triangles."], {
          summary: ["Pour vérifier qu'un coin est d'équerre ou calculer la longueur d'une échelle, on utilise a² + b² = c². Les rapports trigonométriques (SOH CAH TOA) trouvent des côtés et des angles.", "To check a corner is square or find a ladder's length, use a² + b² = c². Trigonometric ratios (SOH CAH TOA) find sides and angles."],
          mustKnow: [["c est l'hypoténuse, face à l'angle droit.", "c is the hypotenuse, across from the right angle."], ["Règle 3-4-5 : un triangle de côtés 3, 4, 5 est rectangle.", "3-4-5 rule: a 3, 4, 5 triangle is a right triangle."], ["sin = opp/hyp; cos = adj/hyp; tan = opp/adj.", "sin = opp/hyp; cos = adj/hyp; tan = opp/adj."]],
          explanation: [["Les charpentiers utilisent 3-4-5 (ou 6-8-10) pour tracer un angle droit.", "Carpenters use 3-4-5 (or 6-8-10) to lay out a right angle."], ["La calculatrice doit être en degrés.", "The calculator must be in degrees."]],
          examples: [
            { problem: ["Échelle : pied à 2 m du mur, hauteur 6 m. Longueur?", "Ladder: foot 2 m from the wall, height 6 m. Length?"], steps: [same("√(2² + 6²) = √40")], answer: ["≈ 6,3 m", "≈ 6.3 m"] },
            { problem: ["Rampe : 5 m de long, angle 10°. Hauteur?", "Ramp: 5 m long, 10° angle. Height?"], steps: [same("5 × sin 10°")], answer: ["≈ 0,87 m", "≈ 0.87 m"] },
          ],
          mistakes: [["Additionner a + b au lieu de a² + b².", "Adding a + b instead of a² + b²."], ["Calculatrice en radians.", "Calculator in radians."]],
          practice: [[["Côtés 6 et 8 : hypoténuse?", "Legs 6 and 8: hypotenuse?"], same("10")], [["Hypoténuse 13, côté 5 : autre côté?", "Hypotenuse 13, leg 5: other leg?"], same("12")], [["Côtés 5, 12, 14 : rectangle?", "Sides 5, 12, 14: right triangle?"], ["Non", "No"]], [["tan 45°?", "tan 45°?"], same("1")], [["Opposé 3, hypoténuse 6 : angle?", "Opposite 3, hypotenuse 6: angle?"], same("30°")]],
          tips: [["Vérifiez l'équerrage d'un coin de pièce avec un ruban (3-4-5).", "Check a room corner is square with a tape (3-4-5)."], ["Mesurez l'angle d'une rampe d'accès.", "Measure the angle of an access ramp."]],
        }),
      ],
    },
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("unit-price-currency-10-3", ["Prix unitaires et taux de change", "Unit prices and currency exchange"], ["Comparer des prix, calculer des taxes et convertir des devises.", "Compare prices, calculate taxes and convert currencies."], {
          summary: ["Pour faire de bons achats, on compare le prix par unité, on calcule les rabais et la TPS (5 % en Alberta) et on convertit les dollars canadiens en d'autres devises selon le taux de change.", "To shop well, compare price per unit, calculate discounts and GST (5% in Alberta) and convert Canadian dollars to other currencies using exchange rates."],
          mustKnow: [["Prix unitaire = prix ÷ quantité.", "Unit price = price ÷ quantity."], ["En Alberta, seule la TPS de 5 % s'applique (pas de taxe provinciale).", "Alberta has only the 5% GST (no provincial sales tax)."], ["Une banque achète une devise moins cher qu'elle ne la vend.", "A bank buys a currency for less than it sells it."]],
          explanation: [["Rabais de 25 % : on paie 75 % du prix.", "25% off: you pay 75% of the price."], ["Pour convertir, on multiplie par le taux de change du jour.", "To convert, multiply by the day's exchange rate."]],
          examples: [
            { problem: ["Article de 80 $, rabais 25 %, TPS 5 %. Total?", "$80 item, 25% off, 5% GST. Total?"], steps: [["80 × 0,75 = 60.", "80 × 0.75 = 60."], ["60 × 1,05 = 63.", "60 × 1.05 = 63."]], answer: ["63 $", "$63"] },
            { problem: ["200 $ CA en $ US à 0,73.", "C$200 to US$ at 0.73."], steps: [["200 × 0,73.", "200 × 0.73."]], answer: ["146 $ US", "US$146"] },
          ],
          mistakes: [["Additionner les pourcentages (rabais et taxe).", "Adding the percentages (discount and tax)."], ["Diviser au lieu de multiplier par le taux.", "Dividing instead of multiplying by the rate."]],
          practice: [[["2 L à 3,50 $ ou 4 L à 6,40 $?", "2 L for $3.50 or 4 L for $6.40?"], ["4 L (1,60 $/L)", "4 L ($1.60/L)"]], [["TPS sur 40 $?", "GST on $40?"], ["2 $", "$2"]], [["Rabais de 30 % sur 50 $ : prix?", "30% off $50: price?"], ["35 $", "$35"]], [["100 $ CA en euros à 0,68?", "C$100 to euros at 0.68?"], same("68 €")], [["Prix à 1,05 = 21 $. Prix avant taxe?", "Price × 1.05 = $21. Pre-tax price?"], ["20 $", "$20"]]],
          tips: [["Faites calculer le total avant la caisse.", "Have your teen work out the total before checkout."], ["Consultez un convertisseur de devises avant un voyage.", "Check a currency converter before a trip."]],
        }),
        chapter("income-10-3", ["Revenus et fiche de paie", "Income and pay stubs"], ["Calculer un salaire (horaire, temps supplémentaire, commission) et lire une fiche de paie.", "Calculate pay (hourly, overtime, commission) and read a pay stub."], {
          summary: ["Le salaire brut dépend du mode de paie : horaire, salaire fixe, commission ou à la pièce. Des retenues (impôt, RPC, AE) donnent le salaire net. En Alberta, le temps supplémentaire est payé 1,5 fois le taux.", "Gross pay depends on how you are paid: hourly, salary, commission or piecework. Deductions (income tax, CPP, EI) give net pay. In Alberta, overtime is paid at 1.5 times the rate."],
          mustKnow: [["Brut = avant retenues; net = ce qu'on reçoit.", "Gross = before deductions; net = what you receive."], ["Temps supplémentaire : taux × 1,5.", "Overtime: rate × 1.5."], ["Commission = pourcentage des ventes.", "Commission = a percentage of sales."]],
          explanation: [["Retenues obligatoires : impôt sur le revenu, RPC (pension), AE (assurance-emploi).", "Mandatory deductions: income tax, CPP (pension), EI (employment insurance)."], ["Le salaire minimum de l'Alberta est fixé par la province.", "Alberta's minimum wage is set by the province."]],
          examples: [
            { problem: ["44 h à 18 $/h, temps supplémentaire après 40 h. Brut?", "44 h at $18/h, overtime after 40 h. Gross?"], steps: [["40 × 18 = 720.", "40 × 18 = 720."], ["4 × 27 = 108.", "4 × 27 = 108."]], answer: ["828 $", "$828"] },
            { problem: ["Commission de 6 % sur 12 000 $ de ventes?", "6% commission on $12,000 of sales?"], steps: [["0,06 × 12 000.", "0.06 × 12,000."]], answer: ["720 $", "$720"] },
          ],
          mistakes: [["Payer toutes les heures au taux supplémentaire.", "Paying all hours at the overtime rate."], ["Confondre brut et net.", "Confusing gross and net."]],
          practice: [[["30 h à 16 $/h?", "30 h at $16/h?"], ["480 $", "$480"]], [["Taux supplémentaire si taux = 20 $/h?", "Overtime rate if the rate is $20/h?"], ["30 $/h", "$30/h"]], [["Commission 5 % sur 8 000 $?", "5% commission on $8,000?"], ["400 $", "$400"]], [["Brut 900 $, retenues 180 $. Net?", "Gross $900, deductions $180. Net?"], ["720 $", "$720"]], [["Nomme une retenue obligatoire.", "Name a mandatory deduction."], ["RPC, AE ou impôt", "CPP, EI or income tax"]]],
          tips: [["Lisez ensemble la fiche de paie d'un premier emploi.", "Read a first job's pay stub together."], ["Discutez de la différence entre brut et net avant d'accepter un emploi.", "Discuss gross vs net before accepting a job."]],
        }),
      ],
    },
  ],
});

export const albertaMath203 = course({
  slug: "math-20-3",
  subject: "math",
  grade: 11,
  title: ["Mathématiques 20-3", "Mathematics 20-3"],
  level: ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"],
  officialName: same("Mathematics 20-3 (MAT2793)"),
  officialStatus: status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Mesure et géométrie", "Measurement and geometry"],
      chapters: [
        chapter("scale-drawings-20-3", ["Plans et dessins à l'échelle", "Scale drawings and plans"], ["Lire et produire des dessins à l'échelle et calculer des dimensions réelles.", "Read and make scale drawings and find real dimensions."], {
          summary: ["Un plan de maison ou une carte réduit la réalité selon une échelle (1 : 50). L'élève passe des mesures du plan aux mesures réelles et inversement, et comprend l'effet d'une échelle sur l'aire et le volume.", "A house plan or map shrinks reality by a scale (1:50). Students go from plan measurements to real ones and back, and see how a scale affects area and volume."],
          mustKnow: [["Échelle 1 : 50 : 1 cm sur le plan = 50 cm en réalité.", "Scale 1:50: 1 cm on the plan = 50 cm in reality."], ["Facteur d'échelle k : les aires sont multipliées par k², les volumes par k³.", "Scale factor k: areas multiply by k², volumes by k³."], ["Réduction : k < 1; agrandissement : k > 1.", "Reduction: k < 1; enlargement: k > 1."]],
          explanation: [["On mesure sur le plan, puis on multiplie par l'échelle.", "Measure on the plan, then multiply by the scale."], ["Doubler les dimensions d'une boîte multiplie son volume par 8.", "Doubling a box's dimensions multiplies its volume by 8."]],
          examples: [
            { problem: ["Pièce de 8 cm sur un plan au 1 : 50. Longueur réelle?", "A room is 8 cm on a 1:50 plan. Real length?"], steps: [same("8 × 50 = 400 cm")], answer: same("4 m") },
            { problem: ["Un modèle à k = 3 : effet sur l'aire?", "A model with k = 3: effect on area?"], steps: [same("3² = 9")], answer: ["Aire × 9", "Area × 9"] },
          ],
          mistakes: [["Multiplier l'aire par k au lieu de k².", "Multiplying area by k instead of k²."], ["Oublier de convertir les unités finales.", "Forgetting to convert final units."]],
          practice: [[["Plan 1 : 100, mur de 6 cm. Réel?", "Plan 1:100, wall 6 cm. Real?"], same("6 m")], [["Carte 1 : 25 000, 4 cm. Réel?", "Map 1:25,000, 4 cm. Real?"], same("1 km")], [["Volume × ? si k = 2?", "Volume × ? if k = 2?"], same("8")], [["Mur réel 5 m, échelle 1 : 50. Plan?", "Real wall 5 m, scale 1:50. Plan?"], same("10 cm")], [["k = 0,5 : agrandissement ou réduction?", "k = 0.5: enlargement or reduction?"], ["Réduction", "Reduction"]]],
          tips: [["Dessinez le plan de sa chambre à l'échelle.", "Draw a scale plan of your teen's bedroom."], ["Utilisez une carte topographique pour mesurer une distance.", "Use a topographic map to measure a distance."]],
        }),
        chapter("trig-problems-20-3", ["Trigonométrie appliquée", "Applied trigonometry"], ["Résoudre des problèmes à deux triangles rectangles (angles d'élévation et de dépression).", "Solve problems with two right triangles (angles of elevation and depression)."], {
          summary: ["Les métiers de la construction et de l'arpentage utilisent les angles d'élévation (regarder vers le haut) et de dépression (vers le bas) pour calculer des hauteurs et des distances inaccessibles.", "Construction and surveying trades use angles of elevation (looking up) and depression (looking down) to find heights and distances you cannot measure directly."],
          mustKnow: [["Angle d'élévation : entre l'horizontale et la ligne de vue vers le haut.", "Angle of elevation: between the horizontal and the line of sight upward."], ["Angle de dépression = angle d'élévation correspondant (angles alternes).", "Angle of depression = matching angle of elevation (alternate angles)."], ["Toujours dessiner le schéma.", "Always draw the diagram."]],
          explanation: [["Avec deux triangles, on calcule un côté commun dans le premier, puis on l'utilise dans le second.", "With two triangles, find a shared side in the first, then use it in the second."], ["La pente d'un toit s'exprime souvent en rapport (4 : 12).", "Roof pitch is often given as a ratio (4:12)."]],
          examples: [
            { problem: ["À 30 m d'un édifice, angle d'élévation 40°. Hauteur?", "30 m from a building, angle of elevation 40°. Height?"], steps: [same("30 × tan 40°")], answer: ["≈ 25,2 m", "≈ 25.2 m"] },
            { problem: ["Phare de 50 m, angle de dépression 12° vers un bateau. Distance?", "50 m lighthouse, 12° angle of depression to a boat. Distance?"], steps: [same("50 ÷ tan 12°")], answer: ["≈ 235 m", "≈ 235 m"] },
          ],
          mistakes: [["Placer l'angle de dépression à l'intérieur du triangle au mauvais endroit.", "Placing the angle of depression in the wrong spot in the triangle."], ["Oublier la hauteur des yeux de l'observateur quand elle est donnée.", "Forgetting the observer's eye height when given."]],
          practice: [[["Distance 20 m, élévation 45°. Hauteur?", "Distance 20 m, elevation 45°. Height?"], same("20 m")], [["Hauteur 10 m, dépression 30°. Distance horizontale?", "Height 10 m, depression 30°. Horizontal distance?"], ["≈ 17,3 m", "≈ 17.3 m"]], [["Pente 6 : 12 : angle?", "Pitch 6:12: angle?"], ["≈ 26,6°", "≈ 26.6°"]], [["Rapport pour opposé et adjacent?", "Ratio for opposite and adjacent?"], same("tan")], [["Première étape d'un problème de trigonométrie?", "First step in a trig problem?"], ["Faire un schéma", "Draw a diagram"]]],
          tips: [["Estimez la hauteur d'un arbre avec une application d'inclinomètre.", "Estimate a tree's height with an inclinometer app."], ["Parlez avec un pro de la construction de la pente des toits.", "Talk with a builder about roof pitch."]],
        }),
      ],
    },
    {
      title: ["Le nombre et l'algèbre", "Number and algebra"],
      chapters: [
        chapter("budget-credit-20-3", ["Budget, crédit et intérêt composé", "Budgets, credit and compound interest"], ["Créer un budget personnel et comparer des options de crédit et d'épargne.", "Create a personal budget and compare credit and savings options."], {
          summary: ["Un budget mensuel liste revenus nets et dépenses fixes et variables. Le crédit (carte, prêt) coûte de l'intérêt, souvent composé : les intérêts s'ajoutent au solde et produisent eux-mêmes des intérêts.", "A monthly budget lists net income and fixed and variable expenses. Credit (cards, loans) costs interest, often compound: interest is added to the balance and earns interest itself."],
          mustKnow: [["Intérêt composé : A = P(1 + i)ⁿ.", "Compound interest: A = P(1 + i)ⁿ."], ["Les cartes de crédit ont souvent environ 20 % d'intérêt par an.", "Credit cards often charge about 20% interest a year."], ["Payer seulement le minimum allonge beaucoup la dette.", "Paying only the minimum makes debt last much longer."]],
          explanation: [["Dépenses fixes : loyer, assurance; variables : épicerie, loisirs.", "Fixed expenses: rent, insurance; variable: groceries, entertainment."], ["La règle de 72 estime le temps de doublement : 72 ÷ taux.", "The rule of 72 estimates doubling time: 72 ÷ rate."]],
          examples: [
            { problem: ["1 000 $ à 6 % composé annuellement, 3 ans?", "$1,000 at 6% compounded yearly, 3 years?"], steps: [same("1000 × 1.06³")], answer: ["≈ 1 191,02 $", "≈ $1,191.02"] },
            { problem: ["Revenu net 2 400 $; dépenses 2 650 $. Situation?", "Net income $2,400; expenses $2,650. Situation?"], steps: [["Déficit de 250 $.", "Deficit of $250."]], answer: ["Réduire des dépenses variables", "Cut variable expenses"] },
          ],
          mistakes: [["Utiliser le revenu brut dans le budget.", "Using gross income in the budget."], ["Ignorer l'intérêt dans le coût d'un achat à crédit.", "Ignoring interest in the cost of a credit purchase."]],
          practice: [[["Temps de doublement à 8 % (règle de 72)?", "Doubling time at 8% (rule of 72)?"], ["9 ans", "9 years"]], [["Loyer : fixe ou variable?", "Rent: fixed or variable?"], ["Fixe", "Fixed"]], [["500 $ à 10 % composé, 2 ans?", "$500 at 10% compounded, 2 years?"], ["605 $", "$605"]], [["Intérêt simple de 1 000 $ à 5 % sur 2 ans?", "Simple interest on $1,000 at 5% over 2 years?"], ["100 $", "$100"]], [["Pourquoi éviter le paiement minimum?", "Why avoid minimum payments?"], ["Plus d'intérêts payés", "More interest paid"]]],
          tips: [["Faites un budget réel pour un premier appartement.", "Build a real budget for a first apartment."], ["Lisez un relevé de carte de crédit ensemble.", "Read a credit card statement together."]],
        }),
        chapter("formulas-20-3", ["Utiliser des formules", "Working with formulas"], ["Substituer des valeurs dans des formules et les réarranger pour isoler une variable.", "Substitute values into formulas and rearrange them to isolate a variable."], {
          summary: ["Les métiers utilisent des formules : conversion de températures, calcul de pente, puissance électrique (P = VI). L'élève remplace des valeurs et réarrange une formule pour trouver l'inconnue.", "Trades use formulas: temperature conversion, slope, electric power (P = VI). Students substitute values and rearrange a formula to find the unknown."],
          mustKnow: [["Substituer, puis respecter la priorité des opérations.", "Substitute, then follow the order of operations."], ["Isoler une variable avec les opérations inverses.", "Isolate a variable with inverse operations."], ["°F = 1,8 × °C + 32.", "°F = 1.8 × °C + 32."]],
          explanation: [["On garde les unités pour vérifier la cohérence.", "Keep units to check consistency."], ["On réarrange avant de substituer si on fait plusieurs calculs.", "Rearrange before substituting when doing several calculations."]],
          examples: [
            { problem: ["Convertis 20 °C en °F.", "Convert 20 °C to °F."], steps: [["1,8 × 20 + 32.", "1.8 × 20 + 32."]], answer: same("68 °F") },
            { problem: ["P = VI : isole I.", "P = VI: isolate I."], steps: [same("I = P/V")], answer: same("I = P/V") },
          ],
          mistakes: [["Additionner 32 avant de multiplier.", "Adding 32 before multiplying."], ["Faire l'opération inverse d'un seul côté.", "Applying the inverse operation to one side only."]],
          practice: [[["−10 °C en °F?", "−10 °C in °F?"], same("14 °F")], [["P = VI, V = 120, I = 10. P?", "P = VI, V = 120, I = 10. P?"], same("1200 W")], [["A = lw : isole w.", "A = lw: isolate w."], same("w = A/l")], [["d = vt, v = 90 km/h, t = 2,5 h. d?", "d = vt, v = 90 km/h, t = 2.5 h. d?"], same("225 km")], [["C = (F − 32)/1,8 pour F = 50?", "C = (F − 32)/1.8 for F = 50?"], same("10 °C")]],
          tips: [["Cherchez les formules utilisées dans un métier qui intéresse votre ado.", "Look up formulas used in a trade your teen likes."], ["Convertissez les températures d'une recette américaine.", "Convert temperatures in a US recipe."]],
        }),
      ],
    },
    {
      title: ["Statistique", "Statistics"],
      chapters: [
        chapter("graphs-central-tendency-20-3", ["Graphiques et mesures de tendance centrale", "Graphs and measures of central tendency"], ["Interpréter des graphiques et calculer moyenne, médiane, mode et moyenne pondérée.", "Interpret graphs and calculate mean, median, mode and weighted mean."], {
          summary: ["On résume des données par la moyenne, la médiane ou le mode, et on choisit la mesure la plus juste (la médiane résiste aux valeurs extrêmes). La moyenne pondérée donne plus de poids à certaines valeurs (notes d'un cours).", "Data is summarized by the mean, median or mode, choosing the fairest measure (the median resists extreme values). A weighted mean gives some values more weight (course marks)."],
          mustKnow: [["Médiane : valeur du milieu des données ordonnées.", "Median: middle value of ordered data."], ["Mode : valeur la plus fréquente.", "Mode: most frequent value."], ["Moyenne pondérée = Σ(valeur × poids) ÷ Σ poids.", "Weighted mean = Σ(value × weight) ÷ Σ weights."]],
          explanation: [["Les salaires se décrivent mieux par la médiane.", "Salaries are better described by the median."], ["Les pourcentages de trimestre sont des poids.", "Term percentages are weights."]],
          examples: [
            { problem: ["Médiane de 3, 9, 4, 12, 7?", "Median of 3, 9, 4, 12, 7?"], steps: [same("3, 4, 7, 9, 12")], answer: same("7") },
            { problem: ["Devoirs 80 % (poids 40 %), examen 70 % (poids 60 %).", "Assignments 80% (weight 40%), exam 70% (weight 60%)."], steps: [same("0.4 × 80 + 0.6 × 70 = 32 + 42")], answer: ["74 %", "74%"] },
          ],
          mistakes: [["Chercher la médiane sans ordonner.", "Finding the median without ordering."], ["Faire une moyenne simple quand les poids diffèrent.", "Using a simple mean when weights differ."]],
          practice: [[["Moyenne de 10, 20, 30?", "Mean of 10, 20, 30?"], same("20")], [["Mode de 2, 3, 3, 5, 3, 8?", "Mode of 2, 3, 3, 5, 3, 8?"], same("3")], [["Médiane de 1, 4, 6, 9?", "Median of 1, 4, 6, 9?"], same("5")], [["Salaires 30 k, 32 k, 35 k, 400 k : meilleure mesure?", "Salaries 30k, 32k, 35k, 400k: best measure?"], ["Médiane", "Median"]], [["Note 90 % (poids 1) et 60 % (poids 2) : moyenne pondérée?", "Mark 90% (weight 1) and 60% (weight 2): weighted mean?"], ["70 %", "70%"]]],
          tips: [["Calculez la note pondérée d'un bulletin avec votre ado.", "Calculate a report-card weighted mark together."], ["Discutez des statistiques sportives (moyenne au bâton).", "Discuss sports stats (batting average)."]],
        }),
      ],
    },
  ],
});

export const albertaMath303 = course({
  slug: "math-30-3",
  subject: "math",
  grade: 12,
  title: ["Mathématiques 30-3", "Mathematics 30-3"],
  level: ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"],
  officialName: same("Mathematics 30-3 (MAT3793)"),
  officialStatus: status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Mesure et géométrie", "Measurement and geometry"],
      chapters: [
        chapter("precision-tolerance-30-3", ["Précision, exactitude et tolérance", "Precision, accuracy and tolerance"], ["Comprendre les limites des mesures et calculer des tolérances.", "Understand the limits of measurement and calculate tolerances."], {
          summary: ["Aucune mesure n'est parfaite. La précision dépend de la plus petite graduation de l'instrument; l'exactitude, de la proximité avec la vraie valeur. Dans l'industrie, une pièce est acceptée si elle respecte une tolérance (±).", "No measurement is perfect. Precision depends on the smallest unit of the instrument; accuracy on how close it is to the true value. In industry, a part is accepted if it meets a tolerance (±)."],
          mustKnow: [["Tolérance 25 ± 0,2 mm : acceptable entre 24,8 et 25,2 mm.", "Tolerance 25 ± 0.2 mm: acceptable from 24.8 to 25.2 mm."], ["Incertitude d'un instrument : souvent la moitié de sa plus petite graduation.", "An instrument's uncertainty: often half its smallest unit."], ["Précis ≠ exact.", "Precise ≠ accurate."]],
          explanation: [["Une balance mal calibrée peut être précise mais inexacte.", "A miscalibrated scale can be precise but inaccurate."], ["Les machinistes travaillent souvent au millième de pouce.", "Machinists often work to a thousandth of an inch."]],
          examples: [
            { problem: ["Spécification 40 ± 0,5 mm. Une pièce de 40,6 mm est-elle acceptée?", "Spec 40 ± 0.5 mm. Is a 40.6 mm part accepted?"], steps: [["Maximum 40,5 mm.", "Maximum 40.5 mm."]], answer: ["Non", "No"] },
            { problem: ["Règle graduée au mm : incertitude?", "Ruler marked in mm: uncertainty?"], steps: [["Moitié de 1 mm.", "Half of 1 mm."]], answer: ["± 0,5 mm", "± 0.5 mm"] },
          ],
          mistakes: [["Confondre précision et exactitude.", "Confusing precision and accuracy."], ["Calculer la tolérance d'un seul côté.", "Applying the tolerance on one side only."]],
          practice: [[["10 ± 0,1 cm : intervalle?", "10 ± 0.1 cm: range?"], ["9,9 à 10,1 cm", "9.9 to 10.1 cm"]], [["Plus précis : règle au mm ou au cm?", "More precise: ruler in mm or cm?"], ["Au mm", "In mm"]], [["Pièce 74,8 mm, spec 75 ± 0,3. Acceptée?", "Part 74.8 mm, spec 75 ± 0.3. Accepted?"], ["Oui", "Yes"]], [["Tolérance totale de 50 ± 0,25?", "Total tolerance of 50 ± 0.25?"], ["0,5", "0.5"]], [["Une montre qui avance de 5 min mais toujours pareil : précise ou exacte?", "A watch always 5 min fast: precise or accurate?"], ["Précise, pas exacte", "Precise, not accurate"]]],
          tips: [["Mesurez le même objet avec deux outils et comparez.", "Measure the same object with two tools and compare."], ["Visitez un atelier et observez un pied à coulisse.", "Visit a shop and look at a caliper."]],
        }),
        chapter("transformations-polygons-30-3", ["Polygones et transformations", "Polygons and transformations"], ["Analyser les propriétés des polygones et les transformations (design, carrelage, logos).", "Analyze polygon properties and transformations (design, tiling, logos)."], {
          summary: ["Les designers et carreleurs utilisent les propriétés des triangles, quadrilatères et polygones réguliers, ainsi que les translations, réflexions, rotations et agrandissements pour créer des motifs.", "Designers and tilers use the properties of triangles, quadrilaterals and regular polygons, as well as translations, reflections, rotations and dilations to create patterns."],
          mustKnow: [["Somme des angles intérieurs : 180°(n − 2).", "Interior angle sum: 180°(n − 2)."], ["Rotation, réflexion, translation conservent la taille; l'homothétie la change.", "Rotation, reflection and translation keep size; dilation changes it."], ["Un parallélogramme a ses côtés opposés parallèles et égaux.", "A parallelogram has opposite sides parallel and equal."]],
          explanation: [["Un motif répété (frise) combine translation et réflexion.", "A repeating border combines translation and reflection."], ["On décrit une rotation par son centre, son angle et son sens.", "A rotation is described by its centre, angle and direction."]],
          examples: [
            { problem: ["Angle intérieur d'un pentagone régulier?", "Interior angle of a regular pentagon?"], steps: [same("540 ÷ 5")], answer: same("108°") },
            { problem: ["Logo agrandi de 4 cm à 10 cm : facteur?", "Logo enlarged from 4 cm to 10 cm: factor?"], steps: [same("10 ÷ 4")], answer: ["2,5", "2.5"] },
          ],
          mistakes: [["Croire que tout quadrilatère à 4 côtés égaux est un carré.", "Thinking any quadrilateral with 4 equal sides is a square."], ["Oublier le sens d'une rotation.", "Forgetting a rotation's direction."]],
          practice: [[["Somme des angles d'un pentagone?", "Angle sum of a pentagon?"], same("540°")], [["Losange : côtés?", "Rhombus: sides?"], ["4 côtés égaux", "4 equal sides"]], [["Transformation qui change la taille?", "Transformation that changes size?"], ["Homothétie (agrandissement)", "Dilation"]], [["Rotation d'un quart de tour?", "A quarter-turn rotation?"], same("90°")], [["Facteur 0,5 sur 12 cm?", "Factor 0.5 on 12 cm?"], same("6 cm")]],
          tips: [["Créez une frise ou un motif de carrelage sur papier quadrillé.", "Design a border or tile pattern on grid paper."], ["Analysez la symétrie d'un logo connu.", "Analyze the symmetry of a well-known logo."]],
        }),
      ],
    },
    {
      title: ["Le nombre et l'algèbre", "Number and algebra"],
      chapters: [
        chapter("buy-lease-rent-30-3", ["Acheter, louer ou louer à bail", "Buying, renting or leasing"], ["Comparer les coûts d'acheter, de louer et de louer à bail un véhicule ou un logement.", "Compare the costs of buying, renting and leasing a vehicle or a home."], {
          summary: ["Avant une grande décision (auto, logement), on compare le coût total : mise de fonds, paiements, intérêts, entretien, valeur à la fin. Acheter bâtit un actif; louer à bail donne des paiements plus bas mais rien à la fin.", "Before a big decision (car, home), compare the total cost: down payment, payments, interest, maintenance, value at the end. Buying builds an asset; leasing has lower payments but nothing at the end."],
          mustKnow: [["Coût total = mise de fonds + somme des paiements + frais.", "Total cost = down payment + sum of payments + fees."], ["Dépréciation : une auto perd de la valeur chaque année.", "Depreciation: a car loses value every year."], ["Propriétaire : taxes foncières et entretien en plus de l'hypothèque.", "Homeowner: property tax and maintenance on top of the mortgage."]],
          explanation: [["On compare sur la même durée.", "Compare over the same time period."], ["Une option peut être moins chère mais moins flexible : on pèse aussi les besoins.", "One option can be cheaper but less flexible: needs matter too."]],
          examples: [
            { problem: ["Bail : 0 $ comptant, 350 $/mois pendant 48 mois. Coût?", "Lease: $0 down, $350/month for 48 months. Cost?"], steps: [same("350 × 48")], answer: ["16 800 $", "$16,800"] },
            { problem: ["Achat : 3 000 $ comptant + 480 $/mois × 48, valeur finale 12 000 $. Coût net?", "Buy: $3,000 down + $480/month × 48, final value $12,000. Net cost?"], steps: [same("3000 + 23 040 − 12 000")], answer: ["14 040 $", "$14,040"] },
          ],
          mistakes: [["Comparer seulement les paiements mensuels.", "Comparing only monthly payments."], ["Oublier les frais d'entretien et d'assurance.", "Forgetting maintenance and insurance costs."]],
          practice: [[["Loyer 1 200 $/mois sur 1 an?", "Rent $1,200/month for 1 year?"], ["14 400 $", "$14,400"]], [["Auto de 25 000 $, perte de 15 % la 1re année. Valeur?", "$25,000 car, 15% loss in year 1. Value?"], ["21 250 $", "$21,250"]], [["Qui paie les taxes foncières : locataire ou propriétaire?", "Who pays property tax: tenant or owner?"], ["Propriétaire", "Owner"]], [["Avantage d'un bail?", "Advantage of a lease?"], ["Paiements plus bas", "Lower payments"]], [["Avantage d'acheter?", "Advantage of buying?"], ["On possède un actif", "You own an asset"]]],
          tips: [["Comparez deux annonces de location et d'achat d'auto.", "Compare a car lease ad and a purchase ad."], ["Discutez du premier logement : colocation, loyer, charges.", "Discuss a first home: roommates, rent, utilities."]],
        }),
        chapter("linear-relations-30-3", ["Relations linéaires au travail", "Linear relations at work"], ["Représenter des situations par des graphiques, tableaux et équations linéaires.", "Represent situations with linear graphs, tables and equations."], {
          summary: ["Le coût d'un plombier (frais fixes + tarif horaire) ou d'un forfait téléphonique se modélise par une droite. On lit le graphique pour comparer des offres et trouver le point où elles coûtent pareil.", "A plumber's cost (fixed fee + hourly rate) or a phone plan can be modelled by a line. Read the graph to compare offers and find where they cost the same."],
          mustKnow: [["y = mx + b : m = taux, b = frais fixes.", "y = mx + b: m = rate, b = fixed fee."], ["Point d'intersection : les deux offres coûtent pareil.", "Intersection: both offers cost the same."], ["Taux de variation = variation de y ÷ variation de x.", "Rate of change = change in y ÷ change in x."]],
          explanation: [["Avant l'intersection, une offre est moins chère; après, c'est l'autre.", "Before the intersection, one offer is cheaper; after, the other one."], ["Un tableau de valeurs aide à tracer la droite.", "A table of values helps draw the line."]],
          examples: [
            { problem: ["Plombier A : 80 $ + 60 $/h; B : 120 $ + 40 $/h. Coût égal à?", "Plumber A: $80 + $60/h; B: $120 + $40/h. Equal cost at?"], steps: [same("80 + 60h = 120 + 40h → 20h = 40")], answer: same("2 h") },
            { problem: ["Taux de y = 15x + 30?", "Rate of y = 15x + 30?"], steps: [same("m = 15")], answer: ["15 $/unité", "$15/unit"] },
          ],
          mistakes: [["Confondre frais fixes et taux.", "Confusing fixed fee and rate."], ["Conclure qu'une offre est toujours moins chère.", "Concluding one offer is always cheaper."]],
          practice: [[["y = 25x + 50 pour x = 4?", "y = 25x + 50 for x = 4?"], same("150")], [["Frais fixes de y = 10x + 35?", "Fixed fee in y = 10x + 35?"], same("35")], [["Offre A 20 + 5x; B 10x. Égales à?", "Offer A 20 + 5x; B 10x. Equal at?"], same("x = 4")], [["Pour 6 h, A (80 + 60h) ou B (120 + 40h)?", "For 6 h, A (80 + 60h) or B (120 + 40h)?"], ["B (360 $ vs 440 $)", "B ($360 vs $440)"]], [["Taux entre (0, 10) et (5, 35)?", "Rate between (0, 10) and (5, 35)?"], same("5")]],
          tips: [["Comparez deux forfaits cellulaires avec un graphique.", "Compare two phone plans with a graph."], ["Demandez des soumissions et modélisez-les.", "Get quotes and model them."]],
        }),
      ],
    },
    {
      title: ["Statistique et probabilité", "Statistics and probability"],
      chapters: [
        chapter("probability-odds-30-3", ["Probabilité et cotes", "Probability and odds"], ["Calculer probabilités et cotes, et analyser leur usage (météo, assurances, jeux).", "Calculate probability and odds and analyze how they are used (weather, insurance, games)."], {
          summary: ["La probabilité compare les cas favorables à tous les cas; la cote compare les cas favorables aux défavorables. Les jeux de hasard sont conçus pour que la maison gagne à long terme.", "Probability compares favourable outcomes to all outcomes; odds compare favourable to unfavourable outcomes. Games of chance are designed so the house wins in the long run."],
          mustKnow: [["Probabilité = favorables ÷ total.", "Probability = favourable ÷ total."], ["Cote pour = favorables : défavorables.", "Odds for = favourable : unfavourable."], ["Probabilité de 1/4 ⇔ cote de 1 : 3.", "Probability of 1/4 ⇔ odds of 1:3."]],
          explanation: [["Valeur espérée : gain moyen par partie sur le long terme.", "Expected value: average gain per game in the long run."], ["Événements mutuellement exclusifs : P(A ou B) = P(A) + P(B).", "Mutually exclusive events: P(A or B) = P(A) + P(B)."]],
          examples: [
            { problem: ["Cote d'obtenir un 6 avec un dé?", "Odds of rolling a 6?"], steps: [["1 favorable, 5 défavorables.", "1 favourable, 5 unfavourable."]], answer: same("1 : 5") },
            { problem: ["Cote 2 : 3 : probabilité?", "Odds 2:3: probability?"], steps: [same("2 ÷ (2 + 3)")], answer: same("2/5") },
          ],
          mistakes: [["Confondre cote et probabilité.", "Confusing odds and probability."], ["Croire qu'on « doit » gagner après plusieurs pertes.", "Believing you are “due” to win after losses."]],
          practice: [[["P(pile) avec une pièce?", "P(tails) with a coin?"], same("1/2")], [["Cote de tirer un as dans 52 cartes?", "Odds of drawing an ace from 52 cards?"], same("1 : 12")], [["P = 0,2 : cote?", "P = 0.2: odds?"], same("1 : 4")], [["Cote 3 : 1 : probabilité?", "Odds 3:1: probability?"], same("3/4")], [["Qui gagne à long terme à la loterie?", "Who wins long-term in a lottery?"], ["L'organisateur", "The organizer"]]],
          tips: [["Discutez des probabilités réelles de gagner à la loterie.", "Discuss the real odds of winning a lottery."], ["Lisez une prévision météo en pourcentage ensemble.", "Read a percentage weather forecast together."]],
        }),
      ],
    },
  ],
});
