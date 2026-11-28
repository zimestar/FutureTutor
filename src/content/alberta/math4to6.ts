import { chapter, course, gradeLevel, LEARNALBERTA_MATH, same } from "@/content/librarySheetBuilder";

/** LIBRARY-3 — Alberta Mathematics, Grades 4–6 (new K–6 program, 2022). Draft sheets. */

const k6Status: [string, string] = [
  "Nouveau programme de mathématiques de la maternelle à la 6e année, en vigueur depuis septembre 2022.",
  "New Kindergarten to Grade 6 mathematics program, in force since September 2022.",
];

export const albertaMath4 = course({
  slug: "math-4",
  subject: "math",
  grade: 4,
  title: ["Mathématiques 4e année", "Grade 4 Mathematics"],
  level: gradeLevel(4),
  officialName: ["Mathematics (K–6), Grade 4", "Mathematics (K–6), Grade 4"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("multi-digit-multiplication", ["Multiplier et diviser de plus grands nombres", "Multiplying and dividing larger numbers"], ["Multiplier un nombre à plusieurs chiffres par un chiffre et diviser avec reste.", "Multiply multi-digit numbers by one digit and divide with remainders."], {
          summary: ["En 4e année, l'élève connaît ses tables jusqu'à 10 × 10 et s'en sert pour multiplier de plus grands nombres (par exemple 324 × 3) et pour diviser, parfois avec un reste.", "In Grade 4, students know facts to 10 × 10 and use them to multiply larger numbers (for example 324 × 3) and to divide, sometimes with a remainder."],
          mustKnow: [
            ["On décompose : 324 × 3 = 300 × 3 + 20 × 3 + 4 × 3.", "Break apart: 324 × 3 = 300 × 3 + 20 × 3 + 4 × 3."],
            ["Un reste est ce qui reste quand on ne peut plus former de groupe complet : 17 ÷ 5 = 3 reste 2.", "A remainder is what is left when no full group can be made: 17 ÷ 5 = 3 R 2."],
            ["Le reste est toujours plus petit que le diviseur.", "The remainder is always smaller than the divisor."],
          ],
          explanation: [
            ["Le modèle d'aire (un rectangle découpé) montre chaque produit partiel.", "The area model (a split rectangle) shows each partial product."],
            ["Dans un problème, il faut décider quoi faire du reste : l'ignorer, l'arrondir vers le haut ou le partager.", "In a problem, decide what to do with the remainder: drop it, round up or share it."],
          ],
          examples: [
            { problem: same("216 × 4"), steps: [same("200 × 4 = 800; 10 × 4 = 40; 6 × 4 = 24"), same("800 + 40 + 24 = 864")], answer: same("864") },
            { problem: ["26 élèves, 4 par voiture. Combien de voitures?", "26 students, 4 per car. How many cars?"], steps: [["26 ÷ 4 = 6 reste 2.", "26 ÷ 4 = 6 R 2."], ["Les 2 élèves restants ont besoin d'une voiture de plus.", "The 2 extra students need one more car."]], answer: ["7 voitures", "7 cars"] },
          ],
          mistakes: [
            ["Oublier un produit partiel (multiplier seulement les unités).", "Forgetting a partial product (multiplying only the ones)."],
            ["Avoir un reste plus grand que le diviseur.", "Having a remainder larger than the divisor."],
          ],
          practice: [
            [same("7 × 8"), same("56")],
            [same("132 × 3"), same("396")],
            [same("45 ÷ 6"), ["7 reste 3", "7 R 3"]],
            [same("508 × 2"), ["1 016", "1,016"]],
            [["Des biscuits en boîtes de 6 : combien de boîtes pleines avec 50 biscuits?", "Cookies in boxes of 6: how many full boxes from 50 cookies?"], ["8 boîtes (il reste 2 biscuits)", "8 boxes (2 cookies left over)"]],
          ],
          tips: [
            ["Révisez une table par semaine en jouant (dés, cartes).", "Review one times table a week through games (dice, cards)."],
            ["Demandez d'estimer d'abord : 216 × 4, c'est environ 200 × 4 = 800.", "Ask for an estimate first: 216 × 4 is about 200 × 4 = 800."],
          ],
        }),
        chapter("fractions-decimals-4", ["Fractions équivalentes et nombres décimaux", "Equivalent fractions and decimals"], ["Reconnaître des fractions équivalentes et relier dixièmes et centièmes aux nombres décimaux.", "Recognize equivalent fractions and relate tenths and hundredths to decimals."], {
          summary: ["Des fractions équivalentes représentent la même quantité (1/2 = 2/4 = 5/10). Les dixièmes et les centièmes s'écrivent aussi en nombres décimaux : 3/10 = 0,3.", "Equivalent fractions show the same amount (1/2 = 2/4 = 5/10). Tenths and hundredths can also be written as decimals: 3/10 = 0.3."],
          mustKnow: [
            ["On obtient une fraction équivalente en multipliant le haut et le bas par le même nombre.", "Get an equivalent fraction by multiplying top and bottom by the same number."],
            ["0,7 = 7/10 et 0,25 = 25/100.", "0.7 = 7/10 and 0.25 = 25/100."],
            ["L'argent aide : 0,25 $ = 25 ¢ = 25/100 de dollar.", "Money helps: $0.25 = 25¢ = 25/100 of a dollar."],
          ],
          explanation: [
            ["Sur une grille de 100 cases, colorier 40 cases ou 4 colonnes de 10 donne la même surface : 40/100 = 4/10.", "On a 100-square grid, shading 40 squares or 4 columns of 10 covers the same area: 40/100 = 4/10."],
            ["Le premier chiffre après la virgule est celui des dixièmes, le deuxième celui des centièmes.", "The first digit after the decimal point is tenths, the second is hundredths."],
          ],
          examples: [
            { problem: ["Complète : 3/4 = ?/8", "Complete: 3/4 = ?/8"], steps: [["4 × 2 = 8, donc 3 × 2 = 6.", "4 × 2 = 8, so 3 × 2 = 6."]], answer: same("6/8") },
            { problem: ["Écris 0,6 en fraction.", "Write 0.6 as a fraction."], steps: [["6 dixièmes.", "6 tenths."]], answer: same("6/10") },
          ],
          mistakes: [
            ["Additionner le même nombre en haut et en bas (1/2 → 2/3) au lieu de multiplier.", "Adding the same number top and bottom (1/2 → 2/3) instead of multiplying."],
            ["Lire 0,5 comme « 5 centièmes ».", "Reading 0.5 as “5 hundredths”."],
          ],
          practice: [
            [["1/3 = ?/6", "1/3 = ?/6"], same("2/6")],
            [["Écris 0,09 en fraction.", "Write 0.09 as a fraction."], same("9/100")],
            [["Écris 7/10 en décimal.", "Write 7/10 as a decimal."], ["0,7", "0.7"]],
            [["2/5 = ?/10", "2/5 = ?/10"], same("4/10")],
            [["Combien de cents dans 0,75 $?", "How many cents in $0.75?"], same("75 ¢")],
          ],
          tips: [
            ["Comptez la monnaie ensemble en l'écrivant en dollars (1,35 $).", "Count change together and write it in dollars ($1.35)."],
            ["Coupez un sandwich en 2, puis en 4 : montrez que 1/2 = 2/4.", "Cut a sandwich in 2, then in 4: show that 1/2 = 2/4."],
          ],
        }),
      ],
    },
    {
      title: ["Géométrie, mesure et données", "Geometry, measurement and data"],
      chapters: [
        chapter("area-4", ["L'aire", "Area"], ["Mesurer l'aire en unités carrées et calculer l'aire d'un rectangle.", "Measure area in square units and find the area of a rectangle."], {
          summary: ["L'aire est la surface couverte par une figure. On la mesure en unités carrées, comme le centimètre carré (cm²). Pour un rectangle, aire = longueur × largeur.", "Area is the surface a shape covers. It is measured in square units, such as the square centimetre (cm²). For a rectangle, area = length × width."],
          mustKnow: [
            ["Aire du rectangle = longueur × largeur.", "Area of a rectangle = length × width."],
            ["L'aire s'exprime en unités carrées (cm², m²).", "Area is given in square units (cm², m²)."],
            ["Deux figures différentes peuvent avoir la même aire.", "Two different shapes can have the same area."],
          ],
          explanation: [
            ["Un rectangle de 4 rangées de 6 carrés contient 24 carrés : 4 × 6 = 24.", "A rectangle of 4 rows of 6 squares holds 24 squares: 4 × 6 = 24."],
            ["L'aire mesure l'intérieur; le périmètre mesure le tour.", "Area measures the inside; perimeter measures the distance around."],
          ],
          examples: [
            { problem: ["Rectangle de 7 cm sur 3 cm : aire?", "Rectangle 7 cm by 3 cm: area?"], steps: [same("7 × 3 = 21")], answer: same("21 cm²") },
            { problem: ["Un tapis a une aire de 12 m² et une largeur de 3 m. Sa longueur?", "A rug has an area of 12 m² and a width of 3 m. Its length?"], steps: [same("12 ÷ 3 = 4")], answer: same("4 m") },
          ],
          mistakes: [
            ["Confondre aire et périmètre.", "Mixing up area and perimeter."],
            ["Écrire cm au lieu de cm² pour une aire.", "Writing cm instead of cm² for an area."],
          ],
          practice: [
            [["Carré de 5 cm de côté : aire?", "Square with 5 cm sides: area?"], same("25 cm²")],
            [["Rectangle 9 m × 2 m : aire?", "Rectangle 9 m × 2 m: area?"], same("18 m²")],
            [["Rectangle 6 cm × 4 cm : périmètre et aire?", "Rectangle 6 cm × 4 cm: perimeter and area?"], ["Périmètre 20 cm, aire 24 cm²", "Perimeter 20 cm, area 24 cm²"]],
            [["Aire 30 cm², longueur 10 cm : largeur?", "Area 30 cm², length 10 cm: width?"], same("3 cm")],
            [["Trouve deux rectangles d'aire 16 cm².", "Find two rectangles with area 16 cm²."], ["Par exemple 4 × 4 et 8 × 2.", "For example 4 × 4 and 8 × 2."]],
          ],
          tips: [
            ["Calculez l'aire d'une chambre pour choisir un tapis.", "Find the area of a bedroom to choose a rug."],
            ["Utilisez du papier quadrillé pour dessiner des rectangles.", "Use grid paper to draw rectangles."],
          ],
        }),
        chapter("data-4", ["Données et diagrammes", "Data and graphs"], ["Recueillir des données et les représenter dans des diagrammes avec correspondance multiple.", "Collect data and display it in graphs with many-to-one correspondence."], {
          summary: ["L'élève construit et lit des diagrammes où un symbole représente plusieurs données (par exemple un ☺ = 5 élèves).", "Students build and read graphs where one symbol stands for several data values (for example one ☺ = 5 students)."],
          mustKnow: [
            ["La légende indique la valeur d'un symbole.", "The key tells the value of one symbol."],
            ["Une demi-icône représente la moitié de la valeur.", "Half a symbol stands for half the value."],
            ["Un diagramme à bandes a une échelle régulière.", "A bar graph has an even scale."],
          ],
          explanation: [
            ["Si ☺ = 4 et qu'une ligne a 3 ☺ et demi, elle vaut 3 × 4 + 2 = 14.", "If ☺ = 4 and a row has 3 and a half ☺, it is 3 × 4 + 2 = 14."],
            ["On choisit une échelle qui permet de représenter toutes les données sans dépasser.", "Choose a scale that fits all the data."],
          ],
          examples: [
            { problem: ["Légende ★ = 10. Une ligne a 4 ★. Combien?", "Key ★ = 10. A row has 4 ★. How many?"], steps: [same("4 × 10 = 40")], answer: same("40") },
            { problem: ["Légende ● = 2. Comment représenter 7?", "Key ● = 2. How do you show 7?"], steps: [["7 = 3 × 2 + 1, soit 3 ● et une demi-●.", "7 = 3 × 2 + 1, so 3 ● and half a ●."]], answer: ["3 ● et demi", "3 and a half ●"] },
          ],
          mistakes: [
            ["Compter les symboles sans tenir compte de la légende.", "Counting symbols without using the key."],
            ["Utiliser une échelle irrégulière (0, 5, 20, 25…).", "Using an uneven scale (0, 5, 20, 25…)."],
          ],
          practice: [
            [["■ = 5, 6 ■ : combien?", "■ = 5, 6 ■: how many?"], same("30")],
            [["■ = 4, 2 ■ et demi : combien?", "■ = 4, 2 and a half ■: how many?"], same("10")],
            [["▲ = 3, combien de ▲ pour 18?", "▲ = 3, how many ▲ for 18?"], same("6")],
            [["Hockey 12, soccer 8 : différence?", "Hockey 12, soccer 8: difference?"], same("4")],
            [["Quel titre pour un diagramme des sports préférés de la classe?", "What title for a graph of the class's favourite sports?"], ["« Sports préférés des élèves de 4e année »", "“Favourite sports of Grade 4 students”"]],
          ],
          tips: [
            ["Faites tenir un tableau de la météo pendant un mois.", "Keep a weather chart for a month."],
            ["Lisez ensemble des graphiques dans les journaux ou les applis sportives.", "Read graphs together in newspapers or sports apps."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath5 = course({
  slug: "math-5",
  subject: "math",
  grade: 5,
  title: ["Mathématiques 5e année", "Grade 5 Mathematics"],
  level: gradeLevel(5),
  officialName: ["Mathematics (K–6), Grade 5", "Mathematics (K–6), Grade 5"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("long-multiplication", ["Multiplication à 2 chiffres et division", "2-digit multiplication and division"], ["Multiplier des nombres à 2 chiffres et diviser par un nombre à 1 chiffre.", "Multiply 2-digit numbers and divide by a 1-digit number."], {
          summary: ["L'élève multiplie deux nombres à deux chiffres (par exemple 34 × 26) à l'aide de produits partiels ou de l'algorithme, et divise des nombres à 3 chiffres par un chiffre.", "Students multiply two 2-digit numbers (for example 34 × 26) with partial products or the standard algorithm, and divide 3-digit numbers by one digit."],
          mustKnow: [
            ["34 × 26 = 34 × 20 + 34 × 6.", "34 × 26 = 34 × 20 + 34 × 6."],
            ["Estimer d'abord : 34 × 26 ≈ 30 × 30 = 900.", "Estimate first: 34 × 26 ≈ 30 × 30 = 900."],
            ["Division : on partage les centaines, puis les dizaines, puis les unités.", "Division: share the hundreds, then the tens, then the ones."],
          ],
          explanation: [
            ["Le modèle d'aire découpe 34 × 26 en quatre rectangles : 30 × 20, 30 × 6, 4 × 20 et 4 × 6.", "The area model splits 34 × 26 into four rectangles: 30 × 20, 30 × 6, 4 × 20 and 4 × 6."],
            ["On vérifie une division par une multiplication : quotient × diviseur + reste = dividende.", "Check a division with multiplication: quotient × divisor + remainder = dividend."],
          ],
          examples: [
            { problem: same("34 × 26"), steps: [same("34 × 20 = 680"), same("34 × 6 = 204"), same("680 + 204 = 884")], answer: same("884") },
            { problem: same("372 ÷ 4"), steps: [same("360 ÷ 4 = 90"), same("12 ÷ 4 = 3"), same("90 + 3 = 93")], answer: same("93") },
          ],
          mistakes: [
            ["Oublier de mettre le zéro quand on multiplie par les dizaines.", "Forgetting the zero when multiplying by the tens."],
            ["Ne pas vérifier si la réponse est proche de l'estimation.", "Not checking the answer against the estimate."],
          ],
          practice: [
            [same("23 × 14"), same("322")],
            [same("45 × 32"), ["1 440", "1,440"]],
            [same("156 ÷ 6"), same("26")],
            [same("245 ÷ 7"), same("35")],
            [["Un autobus transporte 48 élèves. Combien pour 12 autobus?", "A bus carries 48 students. How many for 12 buses?"], same("576")],
          ],
          tips: [
            ["Faites calculer le coût d'une sortie familiale (billets × personnes).", "Have your child work out the cost of a family outing (tickets × people)."],
            ["Félicitez une bonne estimation autant qu'un calcul exact.", "Praise a good estimate as much as an exact calculation."],
          ],
        }),
        chapter("fractions-5", ["Additionner et soustraire des fractions", "Adding and subtracting fractions"], ["Additionner et soustraire des fractions de même dénominateur et comparer des fractions.", "Add and subtract fractions with like denominators and compare fractions."], {
          summary: ["Quand deux fractions ont le même dénominateur, on additionne ou soustrait les numérateurs et on garde le dénominateur. L'élève compare aussi des fractions à l'aide de repères comme 1/2.", "When two fractions have the same denominator, add or subtract the numerators and keep the denominator. Students also compare fractions using benchmarks such as 1/2."],
          mustKnow: [
            ["2/7 + 3/7 = 5/7 : le dénominateur ne change pas.", "2/7 + 3/7 = 5/7: the denominator does not change."],
            ["Une fraction comme 7/4 est plus grande que 1 : 7/4 = 1 3/4.", "A fraction such as 7/4 is greater than 1: 7/4 = 1 3/4."],
            ["Comparer à 1/2 : 3/8 < 1/2 < 5/8.", "Compare to 1/2: 3/8 < 1/2 < 5/8."],
          ],
          explanation: [
            ["Des septièmes plus des septièmes donnent des septièmes, comme 2 pommes + 3 pommes = 5 pommes.", "Sevenths plus sevenths make sevenths, just as 2 apples + 3 apples = 5 apples."],
            ["Pour simplifier un résultat, on divise le haut et le bas par le même nombre : 4/8 = 1/2.", "To simplify a result, divide top and bottom by the same number: 4/8 = 1/2."],
          ],
          examples: [
            { problem: same("5/8 + 2/8"), steps: [same("5 + 2 = 7")], answer: same("7/8") },
            { problem: same("9/10 − 4/10"), steps: [same("9 − 4 = 5"), ["5/10 se simplifie en 1/2.", "5/10 simplifies to 1/2."]], answer: same("5/10 = 1/2") },
          ],
          mistakes: [
            ["Additionner aussi les dénominateurs (2/7 + 3/7 = 5/14).", "Adding the denominators too (2/7 + 3/7 = 5/14)."],
            ["Penser que 7/4 est impossible parce que le haut est plus grand.", "Thinking 7/4 is impossible because the top is larger."],
          ],
          practice: [
            [same("1/5 + 3/5"), same("4/5")],
            [same("7/9 − 2/9"), same("5/9")],
            [["Écris 9/4 en nombre fractionnaire.", "Write 9/4 as a mixed number."], same("2 1/4")],
            [same("3/6 + 2/6"), same("5/6")],
            [["Range : 1/2, 3/8, 7/8", "Order: 1/2, 3/8, 7/8"], same("3/8, 1/2, 7/8")],
          ],
          tips: [
            ["Utilisez des tasses à mesurer pour additionner des fractions en cuisinant.", "Use measuring cups to add fractions while cooking."],
            ["Dessinez des barres de fractions plutôt que d'appliquer une règle sans comprendre.", "Draw fraction bars rather than applying a rule without understanding."],
          ],
        }),
        chapter("decimals-5", ["Les nombres décimaux", "Decimals"], ["Lire, comparer, additionner et soustraire des nombres décimaux jusqu'aux millièmes.", "Read, compare, add and subtract decimals to thousandths."], {
          summary: ["L'élève travaille avec les dixièmes, les centièmes et les millièmes. Il additionne et soustrait des décimaux en alignant les virgules.", "Students work with tenths, hundredths and thousandths. They add and subtract decimals by lining up the decimal points."],
          mustKnow: [
            ["0,375 = 3 dixièmes, 7 centièmes, 5 millièmes.", "0.375 = 3 tenths, 7 hundredths, 5 thousandths."],
            ["On aligne les virgules pour additionner ou soustraire.", "Line up the decimal points to add or subtract."],
            ["0,5 = 0,50 = 0,500 : ajouter des zéros à droite ne change pas la valeur.", "0.5 = 0.50 = 0.500: adding zeros on the right does not change the value."],
          ],
          explanation: [
            ["Pour comparer 0,6 et 0,58, on écrit 0,60 et 0,58 : 60 centièmes > 58 centièmes.", "To compare 0.6 and 0.58, write 0.60 and 0.58: 60 hundredths > 58 hundredths."],
            ["L'argent et les mesures (mètres, litres) utilisent les décimaux tous les jours.", "Money and measurements (metres, litres) use decimals every day."],
          ],
          examples: [
            { problem: ["3,45 + 2,7", "3.45 + 2.7"], steps: [["On aligne : 3,45 + 2,70.", "Line up: 3.45 + 2.70."], ["= 6,15", "= 6.15"]], answer: ["6,15", "6.15"] },
            { problem: ["Range : 0,4; 0,35; 0,405", "Order: 0.4, 0.35, 0.405"], steps: [["0,400; 0,350; 0,405", "0.400, 0.350, 0.405"]], answer: ["0,35 < 0,4 < 0,405", "0.35 < 0.4 < 0.405"] },
          ],
          mistakes: [
            ["Croire que 0,58 > 0,6 parce que 58 > 6.", "Believing 0.58 > 0.6 because 58 > 6."],
            ["Aligner les chiffres à droite au lieu des virgules.", "Lining up the digits on the right instead of the decimal points."],
          ],
          practice: [
            [["4,2 + 1,35 = ?", "4.2 + 1.35 = ?"], ["5,55", "5.55"]],
            [["10 − 3,6 = ?", "10 − 3.6 = ?"], ["6,4", "6.4"]],
            [["Compare 0,7 et 0,69.", "Compare 0.7 and 0.69."], ["0,7 > 0,69", "0.7 > 0.69"]],
            [["Écris 0,042 en fraction.", "Write 0.042 as a fraction."], same("42/1000")],
            [["Un sac pèse 2,35 kg et un autre 1,8 kg. Total?", "One bag weighs 2.35 kg and another 1.8 kg. Total?"], ["4,15 kg", "4.15 kg"]],
          ],
          tips: [
            ["Comparez les prix au litre ou au kilo à l'épicerie.", "Compare prices per litre or per kilo at the grocery store."],
            ["Notez des temps de course au centième de seconde.", "Record race times to the hundredth of a second."],
          ],
        }),
      ],
    },
    {
      title: ["Géométrie et statistique", "Geometry and statistics"],
      chapters: [
        chapter("volume-5", ["Volume et capacité", "Volume and capacity"], ["Calculer le volume d'un prisme rectangulaire et relier volume et capacité.", "Find the volume of a rectangular prism and relate volume to capacity."], {
          summary: ["Le volume est l'espace occupé par un objet, mesuré en unités cubes (cm³, m³). Pour une boîte : volume = longueur × largeur × hauteur. La capacité est ce qu'un contenant peut contenir (mL, L).", "Volume is the space an object takes up, measured in cubic units (cm³, m³). For a box: volume = length × width × height. Capacity is how much a container holds (mL, L)."],
          mustKnow: [
            ["V = l × L × h pour un prisme rectangulaire.", "V = l × w × h for a rectangular prism."],
            ["1 cm³ contient 1 mL; 1 000 cm³ = 1 L.", "1 cm³ holds 1 mL; 1,000 cm³ = 1 L."],
            ["Le volume s'écrit en unités cubes.", "Volume is written in cubic units."],
          ],
          explanation: [
            ["On remplit la base de cubes (l × L), puis on empile autant de couches que la hauteur.", "Fill the base with cubes (l × w), then stack as many layers as the height."],
            ["Deux boîtes de formes différentes peuvent avoir le même volume.", "Two boxes of different shapes can have the same volume."],
          ],
          examples: [
            { problem: ["Boîte de 5 cm × 4 cm × 3 cm : volume?", "Box 5 cm × 4 cm × 3 cm: volume?"], steps: [same("5 × 4 = 20; 20 × 3 = 60")], answer: same("60 cm³") },
            { problem: ["Un aquarium de 2 000 cm³ contient combien de litres?", "A 2,000 cm³ tank holds how many litres?"], steps: [["1 000 cm³ = 1 L.", "1,000 cm³ = 1 L."]], answer: same("2 L") },
          ],
          mistakes: [
            ["Additionner les dimensions au lieu de les multiplier.", "Adding the dimensions instead of multiplying them."],
            ["Écrire cm² pour un volume.", "Writing cm² for a volume."],
          ],
          practice: [
            [["Cube de 3 cm d'arête : volume?", "Cube with 3 cm edges: volume?"], same("27 cm³")],
            [["Boîte 10 × 2 × 5 cm : volume?", "Box 10 × 2 × 5 cm: volume?"], same("100 cm³")],
            [["Combien de mL dans 1,5 L?", "How many mL in 1.5 L?"], ["1 500 mL", "1,500 mL"]],
            [["Volume 48 cm³, base 4 × 3 cm : hauteur?", "Volume 48 cm³, base 4 × 3 cm: height?"], same("4 cm")],
            [["Lequel est plus grand : 750 mL ou 1 L?", "Which is more: 750 mL or 1 L?"], same("1 L")],
          ],
          tips: [
            ["Comparez des boîtes de céréales : laquelle contient le plus?", "Compare cereal boxes: which holds more?"],
            ["Remplissez une bouteille de 1 L avec un verre gradué.", "Fill a 1 L bottle with a measuring cup."],
          ],
        }),
      ],
    },
  ],
});

export const albertaMath6 = course({
  slug: "math-6",
  subject: "math",
  grade: 6,
  title: ["Mathématiques 6e année", "Grade 6 Mathematics"],
  level: gradeLevel(6),
  officialName: ["Mathematics (K–6), Grade 6", "Mathematics (K–6), Grade 6"],
  officialStatus: k6Status,
  officialUrl: LEARNALBERTA_MATH,
  strands: [
    {
      title: ["Le nombre", "Number"],
      chapters: [
        chapter("ratios-percents", ["Rapports et pourcentages", "Ratios and percents"], ["Exprimer des rapports et des pourcentages et passer de l'un à l'autre.", "Express ratios and percents and move between them."], {
          summary: ["Un rapport compare deux quantités (3 pommes pour 2 oranges, soit 3 : 2). Un pourcentage est un rapport sur 100 : 25 % signifie 25 sur 100.", "A ratio compares two quantities (3 apples to 2 oranges, or 3:2). A percent is a ratio out of 100: 25% means 25 out of 100."],
          mustKnow: [
            ["Un rapport peut s'écrire 3 : 2, 3 pour 2 ou 3/2.", "A ratio can be written 3:2, 3 to 2 or 3/2."],
            ["Rapports équivalents : 3 : 2 = 6 : 4 = 9 : 6.", "Equivalent ratios: 3:2 = 6:4 = 9:6."],
            ["50 % = 1/2 = 0,5; 25 % = 1/4 = 0,25; 10 % = 1/10 = 0,1.", "50% = 1/2 = 0.5; 25% = 1/4 = 0.25; 10% = 1/10 = 0.1."],
          ],
          explanation: [
            ["L'ordre compte : le rapport garçons : filles n'est pas le même que filles : garçons.", "Order matters: the ratio boys to girls is not the same as girls to boys."],
            ["Pour trouver 10 % d'un nombre, on le divise par 10; 20 %, c'est le double.", "To find 10% of a number, divide by 10; 20% is double that."],
          ],
          examples: [
            { problem: ["Une recette demande 2 tasses de farine pour 3 œufs. Combien de farine pour 9 œufs?", "A recipe uses 2 cups of flour for 3 eggs. How much flour for 9 eggs?"], steps: [["9 = 3 × 3, donc 2 × 3 = 6.", "9 = 3 × 3, so 2 × 3 = 6."]], answer: ["6 tasses", "6 cups"] },
            { problem: ["Trouve 30 % de 80.", "Find 30% of 80."], steps: [["10 % = 8", "10% = 8"], ["30 % = 3 × 8 = 24", "30% = 3 × 8 = 24"]], answer: same("24") },
          ],
          mistakes: [
            ["Inverser les termes du rapport.", "Reversing the terms of the ratio."],
            ["Additionner au lieu de multiplier pour obtenir un rapport équivalent (3 : 2 → 4 : 3).", "Adding instead of multiplying to get an equivalent ratio (3:2 → 4:3)."],
          ],
          practice: [
            [["Simplifie 8 : 12.", "Simplify 8:12."], same("2 : 3")],
            [["Écris 3/5 en pourcentage.", "Write 3/5 as a percent."], ["60 %", "60%"]],
            [["25 % de 60?", "25% of 60?"], same("15")],
            [["5 chats pour 2 chiens. Combien de chats pour 8 chiens?", "5 cats for 2 dogs. How many cats for 8 dogs?"], same("20")],
            [["Un chandail de 40 $ est en solde à 10 %. Rabais?", "A $40 sweater is 10% off. Discount?"], ["4 $", "$4"]],
          ],
          tips: [
            ["Calculez les rabais en magasin avec votre enfant.", "Work out store discounts with your child."],
            ["Doublez ou triplez une recette ensemble.", "Double or triple a recipe together."],
          ],
        }),
        chapter("integers-6", ["Les entiers relatifs", "Integers"], ["Situer, comparer et ordonner des entiers positifs et négatifs.", "Place, compare and order positive and negative integers."], {
          summary: ["Les entiers relatifs incluent les nombres négatifs : −3 est trois unités sous zéro. En 6e année, on les place sur une droite numérique et on les compare.", "Integers include negative numbers: −3 is three units below zero. In Grade 6, students place them on a number line and compare them."],
          mustKnow: [
            ["Sur la droite numérique, plus on va à droite, plus le nombre est grand.", "On a number line, numbers get greater to the right."],
            ["−2 > −5, car −2 est plus près de zéro (plus à droite).", "−2 > −5, because −2 is closer to zero (farther right)."],
            ["Chaque entier a un opposé : +4 et −4.", "Every integer has an opposite: +4 and −4."],
          ],
          explanation: [
            ["Un thermomètre est une droite numérique verticale : −10 °C est plus froid que −2 °C.", "A thermometer is a vertical number line: −10 °C is colder than −2 °C."],
            ["Zéro n'est ni positif ni négatif.", "Zero is neither positive nor negative."],
          ],
          examples: [
            { problem: ["Range : 3, −4, 0, −1", "Order: 3, −4, 0, −1"], steps: [["De gauche à droite sur la droite numérique.", "Left to right on the number line."]], answer: same("−4, −1, 0, 3") },
            { problem: ["Il fait −6 °C le matin et −1 °C l'après-midi. Quand fait-il le plus froid?", "It is −6 °C in the morning and −1 °C in the afternoon. When is it colder?"], steps: [same("−6 < −1")], answer: ["Le matin", "In the morning"] },
          ],
          mistakes: [
            ["Penser que −8 > −3 parce que 8 > 3.", "Thinking −8 > −3 because 8 > 3."],
            ["Oublier le signe négatif en écrivant la réponse.", "Forgetting the negative sign in the answer."],
          ],
          practice: [
            [same("−7 ? −2"), same("−7 < −2")],
            [["Opposé de −9?", "Opposite of −9?"], same("+9")],
            [["Range : −3, 5, −10, 2", "Order: −3, 5, −10, 2"], same("−10, −3, 2, 5")],
            [["Quel entier est 4 sous zéro?", "Which integer is 4 below zero?"], same("−4")],
            [["Un plongeur à −12 m remonte à −5 m. Est-il plus profond ou moins profond?", "A diver at −12 m rises to −5 m. Deeper or shallower?"], ["Moins profond", "Shallower"]],
          ],
          tips: [
            ["Suivez la température extérieure pendant une semaine d'hiver.", "Track the outdoor temperature for a winter week."],
            ["Parlez des étages de sous-sol dans un ascenseur.", "Talk about basement levels in an elevator."],
          ],
        }),
      ],
    },
    {
      title: ["Algèbre, géométrie et probabilité", "Algebra, geometry and probability"],
      chapters: [
        chapter("expressions-6", ["Expressions et équations", "Expressions and equations"], ["Utiliser des variables et résoudre des équations simples à une étape.", "Use variables and solve simple one-step equations."], {
          summary: ["Une variable (comme n) représente un nombre inconnu. L'élève écrit des expressions comme n + 4 et résout des équations comme n + 4 = 11.", "A variable (such as n) stands for an unknown number. Students write expressions such as n + 4 and solve equations such as n + 4 = 11."],
          mustKnow: [
            ["3n signifie 3 × n.", "3n means 3 × n."],
            ["Résoudre n + 4 = 11 : on enlève 4 des deux côtés, n = 7.", "Solve n + 4 = 11: take 4 from both sides, n = 7."],
            ["On vérifie en remplaçant n par la réponse.", "Check by replacing n with the answer."],
          ],
          explanation: [
            ["Une équation est comme une balance : on fait la même chose des deux côtés.", "An equation is like a balance: do the same thing to both sides."],
            ["Les mots « de plus que » indiquent une addition; « fois » une multiplication.", "The words “more than” point to addition; “times” to multiplication."],
          ],
          examples: [
            { problem: same("4n = 28"), steps: [["On divise les deux côtés par 4.", "Divide both sides by 4."]], answer: same("n = 7") },
            { problem: ["Écris une expression : « 5 de plus que le double d'un nombre ».", "Write an expression: “5 more than double a number”."], steps: [["Le double de n : 2n; 5 de plus : 2n + 5.", "Double n: 2n; 5 more: 2n + 5."]], answer: same("2n + 5") },
          ],
          mistakes: [
            ["Lire 3n comme 30 + n.", "Reading 3n as 30 + n."],
            ["Ne faire l'opération que d'un côté.", "Doing the operation on one side only."],
          ],
          practice: [
            [same("n − 6 = 9"), same("n = 15")],
            [same("5n = 45"), same("n = 9")],
            [["Évalue 3n + 2 si n = 4.", "Evaluate 3n + 2 when n = 4."], same("14")],
            [same("n ÷ 3 = 8"), same("n = 24")],
            [["Écris : « un nombre moins 7 ».", "Write: “a number minus 7”."], same("n − 7")],
          ],
          tips: [
            ["Jouez aux devinettes de nombres : « J'ajoute 6 et j'obtiens 15 ».", "Play number riddles: “I add 6 and get 15”."],
            ["Demandez toujours la vérification.", "Always ask for a check."],
          ],
        }),
        chapter("probability-6", ["Les probabilités", "Probability"], ["Décrire la probabilité d'un événement et comparer probabilités théoriques et expérimentales.", "Describe the probability of an event and compare theoretical and experimental probability."], {
          summary: ["La probabilité décrit la chance qu'un événement se produise, de impossible (0) à certain (1). On peut la calculer (théorique) ou l'observer en faisant des essais (expérimentale).", "Probability describes how likely an event is, from impossible (0) to certain (1). It can be calculated (theoretical) or observed through trials (experimental)."],
          mustKnow: [
            ["Probabilité théorique = résultats favorables ÷ résultats possibles.", "Theoretical probability = favourable outcomes ÷ possible outcomes."],
            ["Obtenir 3 avec un dé : 1/6.", "Rolling a 3 on a die: 1/6."],
            ["Plus on fait d'essais, plus l'expérimental se rapproche du théorique.", "The more trials, the closer experimental gets to theoretical."],
          ],
          explanation: [
            ["Un sac de 2 billes rouges et 3 bleues : P(rouge) = 2/5.", "A bag with 2 red and 3 blue marbles: P(red) = 2/5."],
            ["Lancer une pièce 10 fois peut donner 7 piles, mais sur 1 000 lancers on approche 1/2.", "Flipping a coin 10 times may give 7 heads, but over 1,000 flips it nears 1/2."],
          ],
          examples: [
            { problem: ["P(nombre pair) avec un dé à 6 faces?", "P(even number) on a 6-sided die?"], steps: [["Pairs : 2, 4, 6 → 3 résultats sur 6.", "Even: 2, 4, 6 → 3 of 6 outcomes."]], answer: same("3/6 = 1/2") },
            { problem: ["Sur 20 lancers, 6 fois « face ». Probabilité expérimentale?", "In 20 flips, 6 tails. Experimental probability?"], steps: [same("6/20")], answer: same("6/20 = 3/10") },
          ],
          mistakes: [
            ["Croire qu'après 3 « piles », « face » est plus probable.", "Believing tails is more likely after 3 heads."],
            ["Oublier de compter tous les résultats possibles.", "Forgetting to count all possible outcomes."],
          ],
          practice: [
            [["P(5) avec un dé?", "P(5) on a die?"], same("1/6")],
            [["Sac : 4 vertes, 1 jaune. P(verte)?", "Bag: 4 green, 1 yellow. P(green)?"], same("4/5")],
            [["P(7) avec un dé à 6 faces?", "P(7) on a 6-sided die?"], ["0 (impossible)", "0 (impossible)"]],
            [["P(nombre plus petit que 7) avec un dé?", "P(number less than 7) on a die?"], ["1 (certain)", "1 (certain)"]],
            [["10 essais, 4 succès : probabilité expérimentale?", "10 trials, 4 successes: experimental probability?"], same("4/10 = 2/5")],
          ],
          tips: [
            ["Faites une expérience de 50 lancers de pièce et comparez avec 1/2.", "Do a 50-flip coin experiment and compare with 1/2."],
            ["Parlez des chances dans les jeux de société.", "Talk about chances in board games."],
          ],
        }),
      ],
    },
  ],
});
