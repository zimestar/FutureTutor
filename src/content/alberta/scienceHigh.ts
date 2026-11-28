import { chapter, course, LEARNALBERTA_HOME, same, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter, LibrarySubject } from "@/content/library";

/** LIBRARY-3 — Alberta senior high sciences: Science 10, Biology, Chemistry and Physics 20/30. Draft sheets. */

const g10: Pair = ["10e année (secondaire 2e cycle)", "Grade 10 (senior high)"];
const g11: Pair = ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"];
const g12: Pair = ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"];
const s20: Pair = ["Programme du secondaire 2e cycle en vigueur (2007, mis à jour en 2014), quatre unités.", "Senior high program in force (2007, updated 2014), four units."];
const s30: Pair = ["Programme du secondaire 2e cycle en vigueur (2007, mis à jour en 2014), quatre unités. Examen de diplôme provincial.", "Senior high program in force (2007, updated 2014), four units. Provincial diploma exam."];

function hs(slug: string, subject: LibrarySubject, grade: number, title: Pair, level: Pair, official: string, status: Pair, chapters: LibraryChapter[]) {
  return course({ slug, subject, grade, title, level, officialName: same(official), officialStatus: status, officialUrl: LEARNALBERTA_HOME, strands: [{ title: ["Les quatre unités", "The four units"], chapters }] });
}

export const albertaScience10 = hs("science-10", "science", 10, ["Sciences 10", "Science 10"], g10, "Science 10", s20, [
  chapter("energy-matter-chemical-change", ["Énergie et matière dans les changements chimiques", "Energy and matter in chemical change"], ["Nommer des composés, équilibrer des équations et classer des réactions.", "Name compounds, balance equations and classify reactions."], {
    summary: ["On nomme les composés ioniques et moléculaires, on écrit des équations chimiques équilibrées et on reconnaît cinq types de réactions : synthèse, décomposition, déplacement simple, double déplacement et combustion. La mole relie les particules à la masse.", "Students name ionic and molecular compounds, write balanced equations and recognize five reaction types: formation, decomposition, single replacement, double replacement and combustion. The mole links particles to mass."],
    mustKnow: [["Une équation équilibrée a le même nombre d'atomes de chaque élément des deux côtés.", "A balanced equation has the same number of each atom on both sides."], ["1 mol = 6,02 × 10²³ particules; n = m/M.", "1 mol = 6.02 × 10²³ particles; n = m/M."], ["Combustion d'un hydrocarbure : + O₂ → CO₂ + H₂O.", "Hydrocarbon combustion: + O₂ → CO₂ + H₂O."]],
    explanation: [["On équilibre en changeant les coefficients, jamais les indices.", "Balance by changing coefficients, never subscripts."], ["Les acides font virer le tournesol au rouge; les bases au bleu.", "Acids turn litmus red; bases turn it blue."]],
    examples: [
      { problem: same("H₂ + O₂ → H₂O"), steps: [same("2 H₂ + O₂ → 2 H₂O")], answer: same("2 H₂ + O₂ → 2 H₂O") },
      { problem: ["Nombre de moles dans 36 g d'eau (M = 18 g/mol)", "Moles in 36 g of water (M = 18 g/mol)"], steps: [same("36 ÷ 18")], answer: same("2 mol") },
    ],
    mistakes: [["Changer un indice pour équilibrer (H₂O → H₂O₂).", "Changing a subscript to balance (H₂O → H₂O₂)."], ["Oublier les éléments diatomiques (H₂, O₂, N₂, Cl₂…).", "Forgetting diatomic elements (H₂, O₂, N₂, Cl₂…)."]],
    practice: [
      [same("N₂ + H₂ → NH₃"), same("N₂ + 3 H₂ → 2 NH₃")],
      [["Type : 2 KClO₃ → 2 KCl + 3 O₂", "Type: 2 KClO₃ → 2 KCl + 3 O₂"], ["Décomposition", "Decomposition"]],
      [["Nomme CaCl₂", "Name CaCl₂"], ["Chlorure de calcium", "Calcium chloride"]],
      [["Masse de 3 mol de CO₂ (44 g/mol)", "Mass of 3 mol of CO₂ (44 g/mol)"], same("132 g")],
      [same("CH₄ + O₂ → ?"), same("CH₄ + 2 O₂ → CO₂ + 2 H₂O")],
    ],
    tips: [["Faites une fiche des ions polyatomiques courants.", "Make a sheet of common polyatomic ions."], ["Équilibrez une équation par jour pendant deux semaines.", "Balance one equation a day for two weeks."]],
  }),
  chapter("energy-flow-technological", ["Flux d'énergie dans les systèmes technologiques", "Energy flow in technological systems"], ["Décrire le mouvement, le travail, l'énergie et l'efficacité des machines.", "Describe motion, work, energy and machine efficiency."], {
    summary: ["On décrit le mouvement uniforme (v = d/t) et accéléré, le travail (W = Fd), l'énergie cinétique et potentielle, et la conservation de l'énergie. Les machines thermiques transforment l'énergie avec une efficacité limitée.", "Students describe uniform (v = d/t) and accelerated motion, work (W = Fd), kinetic and potential energy, and energy conservation. Heat engines transform energy with limited efficiency."],
    mustKnow: [["Eₖ = ½mv²; Eₚ = mgh.", "Eₖ = ½mv²; Eₚ = mgh."], ["W = F × d = ΔE.", "W = F × d = ΔE."], ["Efficacité = énergie utile ÷ énergie totale × 100 %.", "Efficiency = useful ÷ total energy × 100%."]],
    explanation: [["Sans frottement, Eₖ + Eₚ reste constante (énergie mécanique).", "Without friction, Eₖ + Eₚ stays constant (mechanical energy)."], ["Un graphique distance-temps : la pente est la vitesse.", "A distance–time graph: the slope is velocity."]],
    examples: [
      { problem: ["Eₖ d'une balle de 2 kg à 3 m/s", "Eₖ of a 2 kg ball at 3 m/s"], steps: [same("½ × 2 × 3²")], answer: same("9 J") },
      { problem: ["Eₚ d'un objet de 5 kg à 10 m (g = 9,81 m/s²)", "Eₚ of a 5 kg object at 10 m (g = 9.81 m/s²)"], steps: [["5 × 9,81 × 10", "5 × 9.81 × 10"]], answer: ["490,5 J", "490.5 J"] },
    ],
    mistakes: [["Oublier de mettre la vitesse au carré.", "Forgetting to square the speed."], ["Mélanger les unités (g et kg, km/h et m/s).", "Mixing units (g and kg, km/h and m/s)."]],
    practice: [
      [["100 m en 20 s : vitesse?", "100 m in 20 s: speed?"], same("5 m/s")],
      [["F = 40 N sur 3 m : W?", "F = 40 N over 3 m: W?"], same("120 J")],
      [["Un moteur fournit 800 J utiles sur 2 000 J : efficacité?", "An engine gives 800 J useful of 2,000 J: efficiency?"], ["40 %", "40%"]],
      [["Convertis 72 km/h en m/s", "Convert 72 km/h to m/s"], same("20 m/s")],
      [["Une balle tombe de 5 m sans frottement. Vitesse en bas? (g = 9,81)", "A ball drops 5 m without friction. Speed at the bottom? (g = 9.81)"], ["≈ 9,9 m/s", "≈ 9.9 m/s"]],
    ],
    tips: [["Demandez toujours les unités avant le calcul.", "Always ask for units before calculating."], ["Parlez de l'efficacité d'une voiture ou d'une ampoule.", "Talk about the efficiency of a car or a light bulb."]],
  }),
  chapter("cycling-matter-living", ["Cycle de la matière dans les systèmes vivants", "Cycling of matter in living systems"], ["Expliquer la théorie cellulaire, le transport membranaire et les systèmes des plantes.", "Explain cell theory, membrane transport and plant systems."], {
    summary: ["Toutes les cellules viennent d'autres cellules. La membrane contrôle les échanges (diffusion, osmose, transport actif). Chez les plantes, les feuilles échangent les gaz par les stomates, et le xylème et le phloème transportent eau et sucres.", "All cells come from other cells. The membrane controls exchange (diffusion, osmosis, active transport). In plants, leaves exchange gases through stomata, and xylem and phloem carry water and sugars."],
    mustKnow: [["Transport passif : sans énergie, vers moins concentré; actif : avec énergie (ATP).", "Passive transport: no energy, toward lower concentration; active: uses energy (ATP)."], ["Xylème : eau vers le haut; phloème : sucres partout.", "Xylem: water upward; phloem: sugars everywhere."], ["Le rapport surface/volume limite la taille des cellules.", "Surface-to-volume ratio limits cell size."]],
    explanation: [["Une cellule dans de l'eau salée perd de l'eau (milieu hypertonique).", "A cell in salt water loses water (hypertonic solution)."], ["La transpiration tire l'eau des racines vers les feuilles.", "Transpiration pulls water from roots to leaves."]],
    examples: [
      { problem: ["Un globule rouge dans de l'eau pure :", "A red blood cell in pure water:"], steps: [["L'eau entre par osmose.", "Water enters by osmosis."]], answer: ["Il gonfle (et peut éclater)", "It swells (and may burst)"] },
      { problem: ["Pourquoi les cellules sont-elles petites?", "Why are cells small?"], steps: [["Un grand rapport surface/volume facilite les échanges.", "A high surface-to-volume ratio aids exchange."]], answer: ["Pour échanger efficacement", "To exchange efficiently"] },
    ],
    mistakes: [["Confondre diffusion et osmose (l'osmose concerne l'eau).", "Confusing diffusion and osmosis (osmosis is water)."], ["Inverser les rôles du xylème et du phloème.", "Swapping xylem and phloem."]],
    practice: [
      [["Organite de la photosynthèse?", "Organelle of photosynthesis?"], ["Le chloroplaste", "Chloroplast"]],
      [["Ouvertures des feuilles pour les gaz?", "Leaf openings for gases?"], ["Les stomates", "Stomata"]],
      [["Transport qui nécessite de l'ATP?", "Transport needing ATP?"], ["Transport actif", "Active transport"]],
      [["Solution où une cellule garde sa forme?", "Solution where a cell keeps its shape?"], ["Isotonique", "Isotonic"]],
      [["Qui a montré que la vie ne naît pas spontanément?", "Who showed life does not arise spontaneously?"], ["Louis Pasteur", "Louis Pasteur"]],
    ],
    tips: [["Faites l'expérience de l'œuf dans le vinaigre puis le sirop.", "Try the egg in vinegar then syrup experiment."], ["Mettez une branche de céleri dans de l'eau colorée.", "Put celery in coloured water."]],
  }),
  chapter("energy-flow-global", ["Flux d'énergie dans les systèmes planétaires", "Energy flow in global systems"], ["Expliquer le bilan radiatif de la Terre, les biomes et les changements climatiques.", "Explain Earth's energy budget, biomes and climate change."], {
    summary: ["La Terre reçoit l'énergie du Soleil, en réfléchit une partie (albédo) et en retient une partie grâce à l'effet de serre. L'inégalité de chauffage crée vents et courants et explique les biomes. Les activités humaines augmentent les gaz à effet de serre.", "Earth receives solar energy, reflects some (albedo) and keeps some through the greenhouse effect. Uneven heating drives winds and currents and explains biomes. Human activity increases greenhouse gases."],
    mustKnow: [["Gaz à effet de serre : CO₂, CH₄, vapeur d'eau, N₂O.", "Greenhouse gases: CO₂, CH₄, water vapour, N₂O."], ["La glace et la neige ont un albédo élevé.", "Ice and snow have high albedo."], ["Chaleur spécifique : l'eau se réchauffe lentement (Q = mcΔT).", "Specific heat: water warms slowly (Q = mcΔT)."]],
    explanation: [["Les régions près de l'équateur reçoivent plus d'énergie par m².", "Regions near the equator get more energy per m²."], ["Les carottes de glace révèlent les climats passés.", "Ice cores reveal past climates."]],
    examples: [
      { problem: ["Énergie pour chauffer 2 kg d'eau de 10 °C (c = 4,19 kJ/kg·°C)", "Energy to warm 2 kg of water by 10 °C (c = 4.19 kJ/kg·°C)"], steps: [["Q = 2 × 4,19 × 10", "Q = 2 × 4.19 × 10"]], answer: ["83,8 kJ", "83.8 kJ"] },
      { problem: ["Pourquoi la fonte de l'Arctique accélère-t-elle le réchauffement?", "Why does Arctic melting speed up warming?"], steps: [["Moins de glace = albédo plus faible = plus d'absorption.", "Less ice = lower albedo = more absorption."]], answer: ["Rétroaction positive", "Positive feedback"] },
    ],
    mistakes: [["Confondre effet de serre (naturel) et son renforcement.", "Confusing the greenhouse effect (natural) with its enhancement."], ["Confondre météo et climat.", "Confusing weather with climate."]],
    practice: [
      [["Biome du nord de l'Alberta?", "Biome of northern Alberta?"], ["Forêt boréale", "Boreal forest"]],
      [["Biome du sud-est de l'Alberta?", "Biome of southeastern Alberta?"], ["Prairie", "Grassland"]],
      [["Surface au plus faible albédo : neige ou asphalte?", "Lowest albedo: snow or asphalt?"], ["Asphalte", "Asphalt"]],
      [["Nomme un gaz à effet de serre.", "Name a greenhouse gas."], same("CO₂")],
      [["Accord international sur le climat (2015)?", "International climate agreement (2015)?"], ["Accord de Paris", "Paris Agreement"]],
    ],
    tips: [["Comparez la température au soleil sur un t-shirt noir et un blanc.", "Compare sun temperatures on a black vs white T-shirt."], ["Discutez de sources d'information fiables sur le climat.", "Discuss reliable climate information sources."]],
  }),
]);

export const albertaBiology20 = hs("biology-20", "biology", 11, ["Biologie 20", "Biology 20"], g11, "Biology 20", s20, [
  chapter("biosphere-energy", ["Échanges d'énergie et de matière dans la biosphère", "Energy and matter exchange in the biosphere"], ["Expliquer les cycles biogéochimiques et les pyramides écologiques.", "Explain biogeochemical cycles and ecological pyramids."], {
    summary: ["L'énergie circule dans la biosphère (elle n'est pas recyclée) tandis que la matière (eau, carbone, azote) suit des cycles. À chaque niveau trophique, environ 90 % de l'énergie est perdue sous forme de chaleur.", "Energy flows through the biosphere (it is not recycled) while matter (water, carbon, nitrogen) cycles. At each trophic level about 90% of energy is lost as heat."],
    mustKnow: [["Règle des 10 % entre niveaux trophiques.", "10% rule between trophic levels."], ["Cycle de l'azote : fixation, nitrification, dénitrification.", "Nitrogen cycle: fixation, nitrification, denitrification."], ["Photosynthèse et respiration cellulaire relient le cycle du carbone.", "Photosynthesis and cellular respiration link the carbon cycle."]],
    explanation: [["Les bactéries des nodules des légumineuses fixent l'azote.", "Bacteria in legume nodules fix nitrogen."], ["Les pyramides d'énergie ne sont jamais inversées.", "Energy pyramids are never inverted."]],
    examples: [
      { problem: ["Producteurs : 10 000 kJ. Énergie aux consommateurs secondaires?", "Producers: 10,000 kJ. Energy to secondary consumers?"], steps: [["10 000 → 1 000 → 100", "10,000 → 1,000 → 100"]], answer: same("≈ 100 kJ") },
      { problem: ["Rôle de la combustion des combustibles fossiles dans le cycle du carbone?", "Role of burning fossil fuels in the carbon cycle?"], steps: [["Libère du carbone stocké depuis longtemps.", "Releases long-stored carbon."]], answer: ["Ajoute du CO₂ à l'atmosphère", "Adds CO₂ to the atmosphere"] },
    ],
    mistakes: [["Dire que l'énergie est recyclée.", "Saying energy is recycled."], ["Oublier le rôle des bactéries dans le cycle de l'azote.", "Forgetting bacteria in the nitrogen cycle."]],
    practice: [
      [["Forme d'azote utilisable par les plantes?", "Form of nitrogen plants use?"], ["Nitrates (NO₃⁻)", "Nitrates (NO₃⁻)"]],
      [["Processus qui retire le CO₂ de l'air?", "Process removing CO₂ from air?"], ["Photosynthèse", "Photosynthesis"]],
      [["Pourquoi les chaînes ont-elles rarement plus de 5 niveaux?", "Why do chains rarely exceed 5 levels?"], ["Trop peu d'énergie reste", "Too little energy remains"]],
      [["Transpiration : quel cycle?", "Transpiration: which cycle?"], ["Cycle de l'eau", "Water cycle"]],
      [["Pyramide qui peut être inversée?", "Pyramid that can be inverted?"], ["De nombre ou de biomasse", "Numbers or biomass"]],
    ],
    tips: [["Dessinez les cycles de mémoire pour réviser.", "Draw the cycles from memory to review."], ["Reliez au compostage à la maison.", "Connect to home composting."]],
  }),
  chapter("ecosystems-population", ["Écosystèmes et évolution des populations", "Ecosystems and population change"], ["Expliquer la classification, l'adaptation, la sélection naturelle et l'évolution.", "Explain classification, adaptation, natural selection and evolution."], {
    summary: ["Les espèces sont classées (domaine → espèce, nomenclature binominale). Les variations héréditaires, combinées à la sélection naturelle, font évoluer les populations au fil des générations.", "Species are classified (domain → species, binomial names). Heritable variation plus natural selection make populations evolve over generations."],
    mustKnow: [["Darwin : variation, surproduction, compétition, survie des mieux adaptés.", "Darwin: variation, overproduction, competition, survival of the fittest."], ["Nom scientifique : Genre espèce (Ursus arctos).", "Scientific name: Genus species (Ursus arctos)."], ["Facteurs biotiques et abiotiques limitent les populations.", "Biotic and abiotic factors limit populations."]],
    explanation: [["Les bactéries résistantes aux antibiotiques illustrent la sélection naturelle.", "Antibiotic-resistant bacteria show natural selection."], ["Les fossiles, l'anatomie comparée et l'ADN appuient l'évolution.", "Fossils, comparative anatomy and DNA support evolution."]],
    examples: [
      { problem: ["Pourquoi des papillons foncés devinrent-ils fréquents près des usines?", "Why did dark moths become common near factories?"], steps: [["Mieux camouflés sur les arbres noircis, ils survivaient davantage.", "Better camouflaged on sooty trees, they survived more."]], answer: ["Sélection naturelle", "Natural selection"] },
      { problem: ["Ordre des niveaux de classification", "Order of classification levels"], steps: [same("Domaine, règne, embranchement, classe, ordre, famille, genre, espèce")], answer: ["D-R-E-C-O-F-G-E", "D-K-P-C-O-F-G-S"] },
    ],
    mistakes: [["Croire qu'un individu évolue pendant sa vie.", "Thinking an individual evolves in its lifetime."], ["Dire que les organismes « veulent » s'adapter.", "Saying organisms “want” to adapt."]],
    practice: [
      [["Structures homologues : exemple?", "Homologous structures: example?"], ["Bras humain et aile de chauve-souris", "Human arm and bat wing"]],
      [["Qui évolue : l'individu ou la population?", "Who evolves: individual or population?"], ["La population", "The population"]],
      [["Écris correctement le nom du loup.", "Write the wolf's name correctly."], ["Canis lupus (en italique)", "Canis lupus (italics)"]],
      [["Facteur limitant abiotique?", "An abiotic limiting factor?"], ["Température, eau", "Temperature, water"]],
      [["Spéciation : définition?", "Speciation: definition?"], ["Formation d'une nouvelle espèce", "Formation of a new species"]],
    ],
    tips: [["Regardez un documentaire sur les pinsons de Darwin.", "Watch a documentary on Darwin's finches."], ["Faites une clé dichotomique avec des objets de cuisine.", "Make a dichotomous key with kitchen items."]],
  }),
  chapter("photosynthesis-respiration", ["Photosynthèse et respiration cellulaire", "Photosynthesis and cellular respiration"], ["Décrire les étapes de la photosynthèse et de la respiration cellulaire.", "Describe the stages of photosynthesis and cellular respiration."], {
    summary: ["La photosynthèse (chloroplastes) capte l'énergie lumineuse pour fabriquer du glucose. La respiration cellulaire (mitochondries) libère l'énergie du glucose sous forme d'ATP. Les deux processus sont complémentaires.", "Photosynthesis (chloroplasts) captures light energy to make glucose. Cellular respiration (mitochondria) releases glucose energy as ATP. The two processes complement each other."],
    mustKnow: [["Photosynthèse : 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂.", "Photosynthesis: 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂."], ["Respiration aérobie : glycolyse → cycle de Krebs → chaîne de transport d'électrons (≈ 36 ATP).", "Aerobic respiration: glycolysis → Krebs cycle → electron transport chain (≈ 36 ATP)."], ["Fermentation : sans oxygène, 2 ATP (lactique ou alcoolique).", "Fermentation: no oxygen, 2 ATP (lactic or alcoholic)."]],
    explanation: [["Phase lumineuse (thylakoïdes) puis cycle de Calvin (stroma).", "Light reactions (thylakoids) then Calvin cycle (stroma)."], ["L'oxygène est l'accepteur final d'électrons de la respiration.", "Oxygen is the final electron acceptor in respiration."]],
    examples: [
      { problem: ["Où se déroule la glycolyse?", "Where does glycolysis happen?"], steps: [["Avant l'entrée dans la mitochondrie.", "Before entering the mitochondrion."]], answer: ["Dans le cytoplasme", "In the cytoplasm"] },
      { problem: ["Pourquoi les muscles brûlent-ils lors d'un sprint?", "Why do muscles burn during a sprint?"], steps: [["Manque d'oxygène : fermentation lactique.", "Lack of oxygen: lactic fermentation."]], answer: ["Accumulation d'acide lactique", "Lactic acid build-up"] },
    ],
    mistakes: [["Croire que les plantes ne respirent pas.", "Thinking plants do not respire."], ["Confondre les lieux des étapes.", "Mixing up where each stage happens."]],
    practice: [
      [["Produit de la phase lumineuse libéré dans l'air?", "Light-reaction product released to air?"], same("O₂")],
      [["Molécule d'énergie de la cellule?", "Cell's energy molecule?"], same("ATP")],
      [["Lieu du cycle de Krebs?", "Site of the Krebs cycle?"], ["Matrice de la mitochondrie", "Mitochondrial matrix"]],
      [["Fermentation de la levure produit…", "Yeast fermentation produces…"], ["éthanol et CO₂", "ethanol and CO₂"]],
      [["Pigment principal de la photosynthèse?", "Main photosynthetic pigment?"], ["Chlorophylle", "Chlorophyll"]],
    ],
    tips: [["Faites un tableau comparatif des deux processus.", "Make a comparison table of both processes."], ["Observez la levure gonfler un ballon sur une bouteille d'eau sucrée.", "Watch yeast inflate a balloon on a bottle of sugar water."]],
  }),
  chapter("human-systems", ["Les systèmes humains", "Human systems"], ["Expliquer les systèmes digestif, respiratoire, circulatoire, immunitaire, excréteur et moteur.", "Explain the digestive, respiratory, circulatory, immune, excretory and motor systems."], {
    summary: ["Les systèmes du corps maintiennent l'homéostasie : la digestion décompose les aliments, la respiration échange les gaz, la circulation transporte, le système immunitaire défend, les reins filtrent et les muscles permettent le mouvement.", "Body systems maintain homeostasis: digestion breaks down food, respiration exchanges gases, circulation transports, the immune system defends, kidneys filter and muscles allow movement."],
    mustKnow: [["Enzymes : amylase (amidon), pepsine (protéines), lipase (lipides).", "Enzymes: amylase (starch), pepsin (proteins), lipase (fats)."], ["Alvéoles : échanges gazeux; néphron : unité du rein.", "Alveoli: gas exchange; nephron: kidney unit."], ["Le sang : globules rouges (O₂), blancs (défense), plaquettes (coagulation), plasma.", "Blood: red cells (O₂), white cells (defence), platelets (clotting), plasma."]],
    explanation: [["Le cœur a quatre cavités; le sang passe deux fois par le cœur (double circulation).", "The heart has four chambers; blood passes through it twice (double circulation)."], ["Les vaccins entraînent le système immunitaire à reconnaître un antigène.", "Vaccines train the immune system to recognize an antigen."]],
    examples: [
      { problem: ["Où se fait l'absorption de la plupart des nutriments?", "Where are most nutrients absorbed?"], steps: [["Les villosités augmentent la surface.", "Villi increase the surface area."]], answer: ["Dans l'intestin grêle", "In the small intestine"] },
      { problem: ["Rôle de l'ADH?", "Role of ADH?"], steps: [["Hormone qui agit sur les reins.", "A hormone acting on the kidneys."]], answer: ["Augmente la réabsorption d'eau", "Increases water reabsorption"] },
    ],
    mistakes: [["Croire que les artères contiennent toujours du sang oxygéné (artère pulmonaire).", "Thinking arteries always carry oxygenated blood (pulmonary artery)."], ["Confondre digestion mécanique et chimique.", "Confusing mechanical and chemical digestion."]],
    practice: [
      [["Vaisseaux qui ramènent le sang au cœur?", "Vessels returning blood to the heart?"], ["Les veines", "Veins"]],
      [["Où commence la digestion de l'amidon?", "Where does starch digestion begin?"], ["Dans la bouche", "In the mouth"]],
      [["Muscle qui fait respirer?", "Muscle that drives breathing?"], ["Le diaphragme", "The diaphragm"]],
      [["Cellules qui produisent les anticorps?", "Cells that make antibodies?"], ["Lymphocytes B", "B lymphocytes"]],
      [["Protéine contractile du muscle avec l'actine?", "Muscle contractile protein with actin?"], ["La myosine", "Myosin"]],
    ],
    tips: [["Prenez le pouls avant et après l'exercice.", "Take a pulse before and after exercise."], ["Faites un schéma du trajet d'un repas.", "Draw a meal's journey through the body."]],
  }),
]);

export const albertaBiology30 = hs("biology-30", "biology", 12, ["Biologie 30", "Biology 30"], g12, "Biology 30", s30, [
  chapter("nervous-endocrine", ["Systèmes nerveux et endocrinien", "Nervous and endocrine systems"], ["Expliquer l'influx nerveux, les sens et la régulation hormonale.", "Explain nerve impulses, the senses and hormonal regulation."], {
    summary: ["Le système nerveux transmet des signaux électriques rapides (neurones, synapses); le système endocrinien utilise des hormones plus lentes mais durables. Ensemble, ils maintiennent l'homéostasie par rétroaction négative.", "The nervous system sends fast electrical signals (neurons, synapses); the endocrine system uses slower but longer-lasting hormones. Together they maintain homeostasis by negative feedback."],
    mustKnow: [["Potentiel de repos −70 mV; dépolarisation par entrée de Na⁺.", "Resting potential −70 mV; depolarization by Na⁺ influx."], ["Insuline baisse la glycémie; glucagon l'augmente.", "Insulin lowers blood sugar; glucagon raises it."], ["L'hypophyse contrôle plusieurs autres glandes.", "The pituitary controls several other glands."]],
    explanation: [["À la synapse, un neurotransmetteur (acétylcholine) transmet le signal.", "At the synapse, a neurotransmitter (acetylcholine) passes the signal."], ["Rétroaction négative : la réponse réduit le stimulus initial.", "Negative feedback: the response reduces the original stimulus."]],
    examples: [
      { problem: ["Après un repas, quelle hormone augmente?", "After a meal, which hormone rises?"], steps: [["La glycémie monte.", "Blood sugar rises."]], answer: ["L'insuline", "Insulin"] },
      { problem: ["Rôle de la gaine de myéline?", "Role of the myelin sheath?"], steps: [["Conduction saltatoire entre les nœuds de Ranvier.", "Saltatory conduction between nodes of Ranvier."]], answer: ["Accélérer l'influx", "Speed up the impulse"] },
    ],
    mistakes: [["Confondre rétroaction négative et positive.", "Confusing negative and positive feedback."], ["Inverser les rôles de Na⁺ et K⁺.", "Swapping the roles of Na⁺ and K⁺."]],
    practice: [
      [["Glande qui produit l'adrénaline?", "Gland producing adrenaline?"], ["La médullosurrénale", "Adrenal medulla"]],
      [["Partie de l'œil qui ajuste la quantité de lumière?", "Part of the eye adjusting light?"], ["L'iris", "The iris"]],
      [["Hormone de croissance : glande?", "Growth hormone: gland?"], ["Hypophyse antérieure", "Anterior pituitary"]],
      [["Réflexe : passe-t-il par le cerveau d'abord?", "Does a reflex go to the brain first?"], ["Non, par la moelle épinière", "No, through the spinal cord"]],
      [["Hormone de la thyroïde qui règle le métabolisme?", "Thyroid hormone setting metabolism?"], ["La thyroxine", "Thyroxine"]],
    ],
    tips: [["Faites un schéma de boucle de rétroaction pour chaque hormone.", "Draw a feedback loop for each hormone."], ["Testez le temps de réaction avec une règle qui tombe.", "Test reaction time with a falling ruler."]],
  }),
  chapter("reproduction-development", ["Reproduction et développement", "Reproduction and development"], ["Décrire les systèmes reproducteurs, leur régulation hormonale et le développement embryonnaire.", "Describe reproductive systems, their hormonal control and embryonic development."], {
    summary: ["Les hormones (FSH, LH, œstrogène, progestérone, testostérone) contrôlent la production de gamètes et le cycle menstruel. Après la fécondation, le zygote se développe en embryon puis en fœtus.", "Hormones (FSH, LH, estrogen, progesterone, testosterone) control gamete production and the menstrual cycle. After fertilization, the zygote develops into an embryo, then a fetus."],
    mustKnow: [["Le pic de LH déclenche l'ovulation (vers le jour 14).", "The LH surge triggers ovulation (around day 14)."], ["Progestérone maintient l'endomètre.", "Progesterone maintains the endometrium."], ["hCG maintient le corps jaune au début de la grossesse.", "hCG maintains the corpus luteum in early pregnancy."]],
    explanation: [["Le cycle comprend les phases folliculaire, ovulation, lutéale et menstruation.", "The cycle has follicular, ovulation, luteal and menstrual phases."], ["Les trois feuillets embryonnaires forment tous les tissus.", "The three germ layers form all tissues."]],
    examples: [
      { problem: ["Hormone détectée par un test de grossesse?", "Hormone detected by a pregnancy test?"], steps: [["Produite par l'embryon.", "Made by the embryo."]], answer: same("hCG") },
      { problem: ["Où a lieu la fécondation?", "Where does fertilization happen?"], steps: [["Avant l'implantation.", "Before implantation."]], answer: ["Dans la trompe de Fallope (oviducte)", "In the oviduct (Fallopian tube)"] },
    ],
    mistakes: [["Confondre FSH et LH.", "Confusing FSH and LH."], ["Situer la fécondation dans l'utérus.", "Placing fertilization in the uterus."]],
    practice: [
      [["Gamète femelle?", "Female gamete?"], ["L'ovule", "The egg (ovum)"]],
      [["Lieu de production des spermatozoïdes?", "Where is sperm made?"], ["Les tubules séminifères", "Seminiferous tubules"]],
      [["Hormone qui chute et déclenche les menstruations?", "Hormone whose drop triggers menstruation?"], ["La progestérone", "Progesterone"]],
      [["Organe d'échange mère-fœtus?", "Mother–fetus exchange organ?"], ["Le placenta", "The placenta"]],
      [["Feuillet qui forme le système nerveux?", "Germ layer forming the nervous system?"], ["L'ectoderme", "Ectoderm"]],
    ],
    tips: [["Faites un graphique des hormones sur 28 jours.", "Graph hormone levels over 28 days."], ["Utilisez des cartes mémoire hormone → glande → effet.", "Use flash cards: hormone → gland → effect."]],
  }),
  chapter("genetics-molecular", ["Division cellulaire, génétique et biologie moléculaire", "Cell division, genetics and molecular biology"], ["Expliquer mitose, méiose, lois de Mendel, ADN, synthèse des protéines et mutations.", "Explain mitosis, meiosis, Mendel's laws, DNA, protein synthesis and mutations."], {
    summary: ["La méiose produit des gamètes variés; les lois de Mendel prédisent la transmission des caractères. L'ADN se réplique et est transcrit en ARNm puis traduit en protéines; une mutation modifie cette information.", "Meiosis makes varied gametes; Mendel's laws predict inheritance. DNA replicates and is transcribed into mRNA, then translated into proteins; a mutation changes this information."],
    mustKnow: [["Appariement : A-T, C-G (ADN); A-U dans l'ARN.", "Pairing: A-T, C-G (DNA); A-U in RNA."], ["Croisement Aa × Aa : rapport phénotypique 3 : 1.", "Aa × Aa cross: 3:1 phenotypic ratio."], ["Hérédité liée au sexe : gènes sur le chromosome X.", "Sex-linked inheritance: genes on the X chromosome."]],
    explanation: [["Un codon (3 bases) code un acide aminé.", "A codon (3 bases) codes for one amino acid."], ["Le crossing-over en méiose augmente la variation.", "Crossing over in meiosis increases variation."]],
    examples: [
      { problem: ["Brin d'ADN : ATG CCA. ARNm?", "DNA strand: ATG CCA. mRNA?"], steps: [["Complémentaire, U au lieu de T.", "Complementary, U instead of T."]], answer: same("UAC GGU") },
      { problem: ["Mère porteuse du daltonisme (XᴮXᵇ), père normal : fils daltonien?", "Carrier mother (XᴮXᵇ), normal father: colour-blind son?"], steps: [["Les fils reçoivent un X de leur mère.", "Sons get an X from their mother."]], answer: ["1 sur 2 parmi les fils", "1 in 2 of sons"] },
    ],
    mistakes: [["Oublier de remplacer T par U dans l'ARN.", "Forgetting to replace T with U in RNA."], ["Confondre génotype et phénotype.", "Confusing genotype and phenotype."]],
    practice: [
      [["Brin complémentaire de GATTC", "Complementary strand of GATTC"], same("CTAAG")],
      [["Croisement AA × aa : génotype des enfants?", "AA × aa cross: offspring genotype?"], ["Aa (100 %)", "Aa (100%)"]],
      [["Rapport d'un dihybride AaBb × AaBb?", "Ratio of a dihybrid AaBb × AaBb?"], same("9 : 3 : 3 : 1")],
      [["Lieu de la traduction?", "Site of translation?"], ["Les ribosomes", "Ribosomes"]],
      [["Mutation qui décale le cadre de lecture?", "Mutation shifting the reading frame?"], ["Insertion ou délétion", "Insertion or deletion"]],
    ],
    tips: [["Faites des tableaux de Punnett avec des pièces de monnaie.", "Do Punnett squares with coins."], ["Construisez un modèle d'ADN avec des bonbons.", "Build a DNA model with candy."]],
  }),
  chapter("population-community", ["Dynamique des populations et des communautés", "Population and community dynamics"], ["Utiliser Hardy-Weinberg, la croissance des populations et les interactions entre espèces.", "Use Hardy-Weinberg, population growth and species interactions."], {
    summary: ["L'équilibre de Hardy-Weinberg (p² + 2pq + q² = 1) décrit les fréquences alléliques d'une population qui n'évolue pas. Les populations croissent de façon exponentielle ou logistique jusqu'à la capacité de charge.", "Hardy-Weinberg equilibrium (p² + 2pq + q² = 1) describes allele frequencies in a non-evolving population. Populations grow exponentially or logistically up to carrying capacity."],
    mustKnow: [["p + q = 1; p² + 2pq + q² = 1.", "p + q = 1; p² + 2pq + q² = 1."], ["Croissance : r = (natalité + immigration) − (mortalité + émigration).", "Growth: r = (births + immigration) − (deaths + emigration)."], ["Stratèges r (beaucoup de petits) et K (peu, soins parentaux).", "r-strategists (many offspring) and K-strategists (few, parental care)."]],
    explanation: [["Conditions Hardy-Weinberg : grande population, pas de mutation, de migration ni de sélection, accouplement aléatoire.", "Hardy-Weinberg conditions: large population, no mutation, migration or selection, random mating."], ["Cycle lynx-lièvre : exemple de relation prédateur-proie.", "Lynx–hare cycle: a predator–prey example."]],
    examples: [
      { problem: ["16 % de la population est homozygote récessive. Fréquence de q?", "16% of the population is homozygous recessive. Frequency of q?"], steps: [["q² = 0,16 → q = 0,4", "q² = 0.16 → q = 0.4"]], answer: ["q = 0,4", "q = 0.4"] },
      { problem: ["Fréquence des hétérozygotes (même population)?", "Heterozygote frequency (same population)?"], steps: [["p = 0,6; 2pq = 2(0,6)(0,4)", "p = 0.6; 2pq = 2(0.6)(0.4)"]], answer: ["0,48 (48 %)", "0.48 (48%)"] },
    ],
    mistakes: [["Prendre q² pour q.", "Taking q² as q."], ["Confondre densité et taille d'une population.", "Confusing population density and size."]],
    practice: [
      [["p = 0,7 : q?", "p = 0.7: q?"], ["0,3", "0.3"]],
      [["p = 0,7 : fréquence p²?", "p = 0.7: frequency of p²?"], ["0,49", "0.49"]],
      [["Courbe en S : type de croissance?", "S-shaped curve: growth type?"], ["Logistique", "Logistic"]],
      [["Nomme un stratège K.", "Name a K-strategist."], ["L'éléphant, l'humain", "Elephant, human"]],
      [["Succession sur roche nue : primaire ou secondaire?", "Succession on bare rock: primary or secondary?"], ["Primaire", "Primary"]],
    ],
    tips: [["Faites varier p dans un tableur pour voir l'effet.", "Vary p in a spreadsheet to see the effect."], ["Revoir les examens de diplôme passés publiés par la province aide beaucoup.", "Reviewing released past diploma exams helps a lot."]],
  }),
]);

export const albertaChemistry20 = hs("chemistry-20", "chemistry", 11, ["Chimie 20", "Chemistry 20"], g11, "Chemistry 20", s20, [
  chapter("bonding", ["Diversité de la matière et liaisons chimiques", "Diversity of matter and chemical bonding"], ["Expliquer les liaisons ioniques et covalentes, la polarité et les forces intermoléculaires.", "Explain ionic and covalent bonds, polarity and intermolecular forces."], {
    summary: ["Les atomes se lient pour atteindre une configuration stable : transfert d'électrons (ionique) ou partage (covalente). La forme (VSEPR) et l'électronégativité déterminent la polarité, qui explique les forces intermoléculaires et les points d'ébullition.", "Atoms bond to reach a stable configuration: electron transfer (ionic) or sharing (covalent). Shape (VSEPR) and electronegativity determine polarity, which explains intermolecular forces and boiling points."],
    mustKnow: [["Δ électronégativité > 1,7 : plutôt ionique.", "Electronegativity difference > 1.7: mostly ionic."], ["Forces : London < dipôle-dipôle < liaisons hydrogène.", "Forces: London < dipole–dipole < hydrogen bonds."], ["H₂O est coudée et polaire; CO₂ est linéaire et non polaire.", "H₂O is bent and polar; CO₂ is linear and non-polar."]],
    explanation: [["Les diagrammes de Lewis montrent les électrons de valence.", "Lewis diagrams show valence electrons."], ["Les liaisons hydrogène expliquent le point d'ébullition élevé de l'eau.", "Hydrogen bonds explain water's high boiling point."]],
    examples: [
      { problem: ["Forme de NH₃?", "Shape of NH₃?"], steps: [["3 liaisons + 1 doublet libre.", "3 bonds + 1 lone pair."]], answer: ["Pyramidale", "Pyramidal"] },
      { problem: ["Pourquoi l'huile ne se mélange-t-elle pas à l'eau?", "Why does oil not mix with water?"], steps: [["« Qui se ressemble s'assemble ».", "“Like dissolves like”."]], answer: ["L'huile est non polaire, l'eau polaire", "Oil is non-polar, water is polar"] },
    ],
    mistakes: [["Juger la polarité sans considérer la forme.", "Judging polarity without considering shape."], ["Confondre liaison intramoléculaire et force intermoléculaire.", "Confusing intramolecular bonds with intermolecular forces."]],
    practice: [
      [["Forme de CH₄?", "Shape of CH₄?"], ["Tétraédrique", "Tetrahedral"]],
      [["NaCl : type de liaison?", "NaCl: bond type?"], ["Ionique", "Ionic"]],
      [["CCl₄ est-il polaire?", "Is CCl₄ polar?"], ["Non (symétrique)", "No (symmetrical)"]],
      [["Force présente dans HF liquide?", "Force present in liquid HF?"], ["Liaison hydrogène", "Hydrogen bonding"]],
      [["Électrons de valence de l'oxygène?", "Valence electrons of oxygen?"], same("6")],
    ],
    tips: [["Construisez des modèles moléculaires avec des cure-dents et de la pâte.", "Build molecular models with toothpicks and clay."], ["Révisez un tableau VSEPR jusqu'à le connaître par cœur.", "Review a VSEPR chart until it is memorized."]],
  }),
  chapter("gases", ["Les gaz", "Gases"], ["Utiliser les lois des gaz et la loi des gaz parfaits.", "Use the gas laws and the ideal gas law."], {
    summary: ["Les gaz obéissent à des lois qui relient pression, volume, température (en kelvins) et quantité. La loi des gaz parfaits, PV = nRT, les réunit.", "Gases follow laws linking pressure, volume, temperature (in kelvin) and amount. The ideal gas law, PV = nRT, combines them."],
    mustKnow: [["T(K) = T(°C) + 273,15.", "T(K) = T(°C) + 273.15."], ["Loi combinée : P₁V₁/T₁ = P₂V₂/T₂.", "Combined law: P₁V₁/T₁ = P₂V₂/T₂."], ["PV = nRT, R = 8,314 kPa·L/(mol·K).", "PV = nRT, R = 8.314 kPa·L/(mol·K)."]],
    explanation: [["Boyle : à T constante, P et V varient inversement.", "Boyle: at constant T, P and V vary inversely."], ["Charles : à P constante, V et T varient directement.", "Charles: at constant P, V and T vary directly."]],
    examples: [
      { problem: ["2,0 L à 100 kPa compressé à 250 kPa (T const.) : V?", "2.0 L at 100 kPa compressed to 250 kPa (constant T): V?"], steps: [["V₂ = 100 × 2,0 / 250", "V₂ = 100 × 2.0 / 250"]], answer: ["0,80 L", "0.80 L"] },
      { problem: ["Moles dans 10,0 L à 101,3 kPa et 273 K", "Moles in 10.0 L at 101.3 kPa and 273 K"], steps: [["n = PV/RT = 101,3 × 10,0 / (8,314 × 273)", "n = PV/RT = 101.3 × 10.0 / (8.314 × 273)"]], answer: ["≈ 0,446 mol", "≈ 0.446 mol"] },
    ],
    mistakes: [["Utiliser des °C au lieu des kelvins.", "Using °C instead of kelvin."], ["Mélanger kPa et atm sans convertir.", "Mixing kPa and atm without converting."]],
    practice: [
      [["25 °C en kelvins", "25 °C in kelvin"], same("298 K")],
      [["V = 3 L à 300 K, chauffé à 400 K (P const.) : V?", "V = 3 L at 300 K, heated to 400 K (const. P): V?"], same("4 L")],
      [["Pression standard (TPN)?", "Standard pressure (STP)?"], ["101,325 kPa", "101.325 kPa"]],
      [["Volume molaire à TPN?", "Molar volume at STP?"], ["22,4 L/mol", "22.4 L/mol"]],
      [["Pourquoi un ballon rétrécit au froid?", "Why does a balloon shrink in the cold?"], ["V diminue avec T (loi de Charles)", "V drops with T (Charles's law)"]],
    ],
    tips: [["Mettez un ballon au congélateur et mesurez-le.", "Put a balloon in the freezer and measure it."], ["Faites une fiche unique « unités et constantes ».", "Make one “units and constants” sheet."]],
  }),
  chapter("solutions-acids-bases", ["Solutions, acides et bases", "Solutions, acids and bases"], ["Calculer des concentrations, préparer des dilutions et décrire acides et bases.", "Calculate concentrations, prepare dilutions and describe acids and bases."], {
    summary: ["La concentration molaire c = n/V se mesure en mol/L. La dilution suit c₁V₁ = c₂V₂. Selon Arrhenius, un acide libère H⁺ et une base OH⁻; le pH = −log[H⁺].", "Molar concentration c = n/V is in mol/L. Dilution follows c₁V₁ = c₂V₂. In Arrhenius theory, an acid releases H⁺ and a base OH⁻; pH = −log[H⁺]."],
    mustKnow: [["c = n/V.", "c = n/V."], ["c₁V₁ = c₂V₂.", "c₁V₁ = c₂V₂."], ["pH = −log[H₃O⁺]; pH + pOH = 14.", "pH = −log[H₃O⁺]; pH + pOH = 14."]],
    explanation: [["Un acide fort s'ionise complètement (HCl); un acide faible partiellement (CH₃COOH).", "A strong acid ionizes completely (HCl); a weak acid partly (CH₃COOH)."], ["Chaque unité de pH correspond à un facteur 10 de [H⁺].", "Each pH unit is a factor of 10 in [H⁺]."]],
    examples: [
      { problem: ["0,50 mol dans 250 mL : c?", "0.50 mol in 250 mL: c?"], steps: [["0,50 / 0,250", "0.50 / 0.250"]], answer: ["2,0 mol/L", "2.0 mol/L"] },
      { problem: ["[H⁺] = 1,0 × 10⁻³ mol/L : pH?", "[H⁺] = 1.0 × 10⁻³ mol/L: pH?"], steps: [same("−log(10⁻³)")], answer: ["3,00", "3.00"] },
    ],
    mistakes: [["Oublier de convertir mL en L.", "Forgetting to convert mL to L."], ["Croire qu'un pH de 2 est deux fois plus acide qu'un pH de 4 (c'est 100 fois).", "Thinking pH 2 is twice as acidic as pH 4 (it is 100 times)."]],
    practice: [
      [["Diluer 50 mL de 6,0 mol/L à 300 mL : c?", "Dilute 50 mL of 6.0 mol/L to 300 mL: c?"], ["1,0 mol/L", "1.0 mol/L"]],
      [["pH = 11 : pOH?", "pH = 11: pOH?"], same("3")],
      [["Masse de NaCl (58,44 g/mol) pour 1,00 L à 0,100 mol/L", "Mass of NaCl (58.44 g/mol) for 1.00 L at 0.100 mol/L"], ["5,84 g", "5.84 g"]],
      [["HCl est un acide fort ou faible?", "Is HCl strong or weak?"], ["Fort", "Strong"]],
      [["Couleur du bleu de bromothymol en milieu acide?", "Bromothymol blue colour in acid?"], ["Jaune", "Yellow"]],
    ],
    tips: [["Exercez-vous avec la calculatrice sur les logarithmes.", "Practise logarithms on the calculator."], ["Mesurez le pH de produits ménagers avec du papier indicateur.", "Test household products with pH paper."]],
  }),
  chapter("stoichiometry", ["Stœchiométrie", "Stoichiometry"], ["Prédire les quantités de réactifs et de produits, réactif limitant et titrage.", "Predict amounts of reactants and products, limiting reagent and titration."], {
    summary: ["La stœchiométrie utilise les coefficients d'une équation équilibrée pour convertir entre quantités : masse → moles → rapport molaire → moles → masse. Le réactif limitant s'épuise en premier; le titrage détermine une concentration inconnue.", "Stoichiometry uses a balanced equation's coefficients to convert amounts: mass → moles → mole ratio → moles → mass. The limiting reagent runs out first; titration finds an unknown concentration."],
    mustKnow: [["n = m/M; n = cV.", "n = m/M; n = cV."], ["Rapport molaire = coefficients de l'équation.", "Mole ratio = equation coefficients."], ["Rendement en % = réel ÷ théorique × 100.", "Percent yield = actual ÷ theoretical × 100."]],
    explanation: [["On choisit toujours une équation équilibrée comme point de départ.", "Always start from a balanced equation."], ["Au point d'équivalence, les moles d'acide et de base sont dans le rapport de l'équation.", "At equivalence, acid and base moles are in the equation ratio."]],
    examples: [
      { problem: ["Masse d'eau produite par 4,0 g de H₂ (2 H₂ + O₂ → 2 H₂O)", "Mass of water from 4.0 g of H₂ (2 H₂ + O₂ → 2 H₂O)"], steps: [["n(H₂) = 2,0 mol → n(H₂O) = 2,0 mol", "n(H₂) = 2.0 mol → n(H₂O) = 2.0 mol"], ["m = 2,0 × 18,02", "m = 2.0 × 18.02"]], answer: same("36 g") },
      { problem: ["25,0 mL de NaOH titré par 20,0 mL de HCl 0,100 mol/L : c(NaOH)?", "25.0 mL NaOH titrated by 20.0 mL of 0.100 mol/L HCl: c(NaOH)?"], steps: [["n(HCl) = 0,00200 mol = n(NaOH)", "n(HCl) = 0.00200 mol = n(NaOH)"], ["c = 0,00200 / 0,0250", "c = 0.00200 / 0.0250"]], answer: ["0,0800 mol/L", "0.0800 mol/L"] },
    ],
    mistakes: [["Utiliser des masses au lieu des moles dans le rapport.", "Using masses instead of moles in the ratio."], ["Oublier d'identifier le réactif limitant.", "Forgetting to identify the limiting reagent."]],
    practice: [
      [["Moles dans 88 g de CO₂ (44 g/mol)", "Moles in 88 g of CO₂ (44 g/mol)"], ["2,0 mol", "2.0 mol"]],
      [["N₂ + 3 H₂ → 2 NH₃ : moles de NH₃ à partir de 6 mol de H₂", "N₂ + 3 H₂ → 2 NH₃: moles of NH₃ from 6 mol H₂"], same("4 mol")],
      [["Théorique 50 g, obtenu 40 g : rendement?", "Theoretical 50 g, actual 40 g: yield?"], ["80 %", "80%"]],
      [["2 mol de N₂ et 3 mol de H₂ : limitant?", "2 mol N₂ and 3 mol H₂: limiting?"], same("H₂")],
      [["n de NaOH dans 50,0 mL à 0,200 mol/L", "n of NaOH in 50.0 mL at 0.200 mol/L"], ["0,0100 mol", "0.0100 mol"]],
    ],
    tips: [["Faites écrire chaque conversion avec ses unités (méthode des facteurs).", "Have your teen write every conversion with units (factor-label)."], ["Pratiquez avec des recettes (rapport des ingrédients).", "Practise with recipes (ingredient ratios)."]],
  }),
]);

export const albertaChemistry30 = hs("chemistry-30", "chemistry", 12, ["Chimie 30", "Chemistry 30"], g12, "Chemistry 30", s30, [
  chapter("thermochemistry", ["Changements thermochimiques", "Thermochemical changes"], ["Calculer des enthalpies avec la calorimétrie, la loi de Hess et les enthalpies de formation.", "Calculate enthalpy changes with calorimetry, Hess's law and enthalpies of formation."], {
    summary: ["Une réaction exothermique libère de l'énergie (ΔH < 0); endothermique, elle en absorbe (ΔH > 0). On mesure ΔH par calorimétrie (Q = mcΔT) ou on le calcule par la loi de Hess.", "An exothermic reaction releases energy (ΔH < 0); an endothermic one absorbs it (ΔH > 0). ΔH is measured by calorimetry (Q = mcΔT) or calculated with Hess's law."],
    mustKnow: [["Q = mcΔT; ΔH = Q/n.", "Q = mcΔT; ΔH = Q/n."], ["ΔH°réaction = Σ nΔH°f(produits) − Σ nΔH°f(réactifs).", "ΔH°rxn = Σ nΔH°f(products) − Σ nΔH°f(reactants)."], ["Un catalyseur abaisse l'énergie d'activation sans changer ΔH.", "A catalyst lowers activation energy without changing ΔH."]],
    explanation: [["Loi de Hess : ΔH ne dépend que de l'état initial et final.", "Hess's law: ΔH depends only on initial and final states."], ["Diagramme d'énergie : produits plus bas que réactifs = exothermique.", "Energy diagram: products lower than reactants = exothermic."]],
    examples: [
      { problem: ["100 g d'eau chauffés de 20 à 30 °C (c = 4,19 J/g·°C) : Q?", "100 g of water warmed 20 to 30 °C (c = 4.19 J/g·°C): Q?"], steps: [["100 × 4,19 × 10", "100 × 4.19 × 10"]], answer: ["4 190 J = 4,19 kJ", "4,190 J = 4.19 kJ"] },
      { problem: ["Combustion du méthane : ΔH négatif ou positif?", "Combustion of methane: ΔH negative or positive?"], steps: [["Elle libère de la chaleur.", "It releases heat."]], answer: ["Négatif (exothermique)", "Negative (exothermic)"] },
    ],
    mistakes: [["Oublier le signe de ΔH.", "Forgetting the sign of ΔH."], ["Ne pas inverser le signe quand on inverse une équation (Hess).", "Not flipping the sign when reversing an equation (Hess)."]],
    practice: [
      [["La photosynthèse est…", "Photosynthesis is…"], ["endothermique", "endothermic"]],
      [["ΔH°f d'un élément dans son état standard?", "ΔH°f of an element in its standard state?"], same("0")],
      [["Q = 8,38 kJ pour 0,100 mol : ΔH (exothermique)?", "Q = 8.38 kJ for 0.100 mol: ΔH (exothermic)?"], ["−83,8 kJ/mol", "−83.8 kJ/mol"]],
      [["Effet d'un catalyseur sur ΔH?", "Catalyst effect on ΔH?"], ["Aucun", "None"]],
      [["Inverser A → B (ΔH = −50 kJ) donne…", "Reversing A → B (ΔH = −50 kJ) gives…"], same("B → A, ΔH = +50 kJ")],
    ],
    tips: [["Utilisez le livret de données de l'examen dès le début pour s'y habituer.", "Use the diploma data booklet from the start."], ["Faites un calorimètre maison avec des gobelets en styromousse.", "Make a coffee-cup calorimeter at home."]],
  }),
  chapter("electrochemistry", ["Changements électrochimiques", "Electrochemical changes"], ["Équilibrer des réactions d'oxydoréduction et analyser les piles électrochimiques et électrolytiques.", "Balance redox reactions and analyze electrochemical and electrolytic cells."], {
    summary: ["L'oxydation est une perte d'électrons, la réduction un gain. Une pile voltaïque produit de l'électricité à partir d'une réaction spontanée; une cellule électrolytique utilise l'électricité pour forcer une réaction.", "Oxidation is loss of electrons, reduction is gain. A voltaic cell produces electricity from a spontaneous reaction; an electrolytic cell uses electricity to force a reaction."],
    mustKnow: [["« PERO » : Perte = Oxydation (anode), gain = réduction (cathode).", "“LEO says GER”: Lose Electrons Oxidation (anode), Gain Electrons Reduction (cathode)."], ["E°cellule = E°cathode − E°anode; > 0 : spontanée.", "E°cell = E°cathode − E°anode; > 0: spontaneous."], ["Loi de Faraday : q = It; n(e⁻) = It/F.", "Faraday's law: q = It; n(e⁻) = It/F."]],
    explanation: [["Le tableau des potentiels de réduction indique les agents oxydants les plus forts en haut à gauche.", "The reduction potential table lists the strongest oxidizing agents at the top left."], ["La corrosion du fer est une oxydoréduction; la galvanisation la prévient.", "Iron corrosion is redox; galvanizing prevents it."]],
    examples: [
      { problem: ["Pile Zn/Cu : E° (Cu²⁺/Cu = +0,34 V; Zn²⁺/Zn = −0,76 V)", "Zn/Cu cell: E° (Cu²⁺/Cu = +0.34 V; Zn²⁺/Zn = −0.76 V)"], steps: [["0,34 − (−0,76)", "0.34 − (−0.76)"]], answer: ["+1,10 V", "+1.10 V"] },
      { problem: ["Masse de Cu déposée par 2,00 A pendant 965 s", "Mass of Cu deposited by 2.00 A for 965 s"], steps: [["n(e⁻) = 2,00 × 965 / 96 500 = 0,0200 mol", "n(e⁻) = 2.00 × 965 / 96,500 = 0.0200 mol"], ["n(Cu) = 0,0100 mol × 63,55 g/mol", "n(Cu) = 0.0100 mol × 63.55 g/mol"]], answer: ["0,636 g", "0.636 g"] },
    ],
    mistakes: [["Inverser anode et cathode.", "Swapping anode and cathode."], ["Multiplier E° par les coefficients (il ne faut pas).", "Multiplying E° by coefficients (do not)."]],
    practice: [
      [["Fe → Fe²⁺ + 2e⁻ : oxydation ou réduction?", "Fe → Fe²⁺ + 2e⁻: oxidation or reduction?"], ["Oxydation", "Oxidation"]],
      [["Où se produit la réduction?", "Where does reduction occur?"], ["À la cathode", "At the cathode"]],
      [["E°cellule négatif signifie…", "Negative E°cell means…"], ["non spontanée", "non-spontaneous"]],
      [["Constante de Faraday?", "Faraday constant?"], ["96 500 C/mol", "96,500 C/mol"]],
      [["Nombre d'oxydation de S dans SO₄²⁻", "Oxidation number of S in SO₄²⁻"], same("+6")],
    ],
    tips: [["Fabriquez une pile au citron avec un clou galvanisé et un sou.", "Make a lemon battery with a galvanized nail and a coin."], ["Faites une liste des moyens mnémotechniques.", "Make a list of memory aids."]],
  }),
  chapter("organic-chemistry", ["Chimie organique", "Organic chemistry"], ["Nommer des composés organiques et décrire leurs réactions.", "Name organic compounds and describe their reactions."], {
    summary: ["La chimie organique étudie les composés du carbone. On nomme alcanes, alcènes, alcynes, alcools, acides carboxyliques et esters selon les règles UICPA, et on décrit les réactions : addition, substitution, élimination, estérification, combustion, polymérisation.", "Organic chemistry studies carbon compounds. Students name alkanes, alkenes, alkynes, alcohols, carboxylic acids and esters with IUPAC rules, and describe reactions: addition, substitution, elimination, esterification, combustion, polymerization."],
    mustKnow: [["Préfixes : méth-, éth-, prop-, but-, pent-, hex-…", "Prefixes: meth-, eth-, prop-, but-, pent-, hex-…"], ["Alcool -ol; acide -oïque; ester : acide + alcool.", "Alcohol -ol; acid -oic acid; ester: acid + alcohol."], ["Le raffinage du pétrole sépare les hydrocarbures par distillation fractionnée.", "Oil refining separates hydrocarbons by fractional distillation."]],
    explanation: [["Addition : un alcène gagne des atomes sur sa double liaison.", "Addition: an alkene gains atoms across its double bond."], ["Les polymères (plastiques) sont de longues chaînes de monomères.", "Polymers (plastics) are long chains of monomers."]],
    examples: [
      { problem: same("CH₃CH₂CH₂OH"), steps: [["3 carbones, groupe -OH en bout de chaîne.", "3 carbons, -OH at the end."]], answer: ["Propan-1-ol", "Propan-1-ol"] },
      { problem: ["Éthène + H₂ → ?", "Ethene + H₂ → ?"], steps: [["Addition sur la double liaison.", "Addition across the double bond."]], answer: ["Éthane", "Ethane"] },
    ],
    mistakes: [["Ne pas choisir la chaîne la plus longue.", "Not choosing the longest chain."], ["Numéroter du mauvais côté.", "Numbering from the wrong end."]],
    practice: [
      [["C₄H₁₀ s'appelle…", "C₄H₁₀ is called…"], ["Butane", "Butane"]],
      [["Groupe fonctionnel de l'éthanol?", "Functional group of ethanol?"], ["Hydroxyle (-OH)", "Hydroxyl (-OH)"]],
      [["Acide + alcool → ?", "Acid + alcohol → ?"], ["Ester + eau", "Ester + water"]],
      [["Formule générale des alcènes?", "General formula of alkenes?"], same("CₙH₂ₙ")],
      [["Monomère du polyéthylène?", "Monomer of polyethylene?"], ["L'éthène", "Ethene"]],
    ],
    tips: [["Utilisez un logiciel gratuit de dessin de molécules.", "Use free molecule-drawing software."], ["Les esters donnent des odeurs de fruits : faites le lien.", "Esters smell fruity: make the connection."]],
  }),
  chapter("equilibrium-acid-base", ["Équilibre chimique (acides et bases)", "Chemical equilibrium (acid-base systems)"], ["Utiliser le principe de Le Chatelier, Kc, Ka, Kb et les tampons.", "Use Le Chatelier's principle, Kc, Ka, Kb and buffers."], {
    summary: ["À l'équilibre, les réactions directe et inverse ont la même vitesse. Kc exprime le rapport des concentrations; Le Chatelier prédit le déplacement de l'équilibre. Selon Brønsted-Lowry, un acide donne un proton et une base l'accepte.", "At equilibrium, forward and reverse reactions run at the same rate. Kc expresses the concentration ratio; Le Chatelier predicts how equilibrium shifts. In Brønsted–Lowry theory, an acid donates a proton and a base accepts it."],
    mustKnow: [["Kc = [produits]ᶜᵒᵉᶠ / [réactifs]ᶜᵒᵉᶠ (sans solides ni liquides purs).", "Kc = [products]^coef / [reactants]^coef (no pure solids or liquids)."], ["Ka × Kb = Kw = 1,0 × 10⁻¹⁴ (25 °C).", "Ka × Kb = Kw = 1.0 × 10⁻¹⁴ (25 °C)."], ["Tampon : acide faible + sa base conjuguée.", "Buffer: weak acid + its conjugate base."]],
    explanation: [["Ajouter un réactif déplace l'équilibre vers les produits.", "Adding a reactant shifts equilibrium toward products."], ["Seule la température change la valeur de K.", "Only temperature changes the value of K."]],
    examples: [
      { problem: ["N₂ + 3 H₂ ⇌ 2 NH₃ + chaleur : effet d'une hausse de température?", "N₂ + 3 H₂ ⇌ 2 NH₃ + heat: effect of raising temperature?"], steps: [["La chaleur est un « produit ».", "Heat acts as a “product”."]], answer: ["Déplacement vers les réactifs", "Shift toward reactants"] },
      { problem: ["Base conjuguée de HSO₄⁻", "Conjugate base of HSO₄⁻"], steps: [["Retirer un H⁺.", "Remove one H⁺."]], answer: same("SO₄²⁻") },
    ],
    mistakes: [["Inclure l'eau liquide dans Kc.", "Including liquid water in Kc."], ["Croire qu'un catalyseur déplace l'équilibre.", "Thinking a catalyst shifts equilibrium."]],
    practice: [
      [["Effet d'augmenter la pression sur N₂ + 3 H₂ ⇌ 2 NH₃?", "Effect of raising pressure on N₂ + 3 H₂ ⇌ 2 NH₃?"], ["Vers les produits (moins de moles de gaz)", "Toward products (fewer gas moles)"]],
      [["Acide conjugué de NH₃", "Conjugate acid of NH₃"], same("NH₄⁺")],
      [["Ka = 1,8 × 10⁻⁵ : Kb de la base conjuguée?", "Ka = 1.8 × 10⁻⁵: Kb of conjugate base?"], ["≈ 5,6 × 10⁻¹⁰", "≈ 5.6 × 10⁻¹⁰"]],
      [["K > 1 signifie…", "K > 1 means…"], ["produits favorisés", "products favoured"]],
      [["Amphiprotique : exemple?", "Amphiprotic: example?"], ["H₂O, HCO₃⁻", "H₂O, HCO₃⁻"]],
    ],
    tips: [["Révisez avec les examens de diplôme publiés.", "Review with released diploma exams."], ["Faites une carte « stress → déplacement » pour Le Chatelier.", "Make a “stress → shift” card for Le Chatelier."]],
  }),
]);

export const albertaPhysics20 = hs("physics-20", "physics", 11, ["Physique 20", "Physics 20"], g11, "Physics 20", s20, [
  chapter("kinematics", ["Cinématique", "Kinematics"], ["Décrire le mouvement en une et deux dimensions avec vecteurs et graphiques.", "Describe motion in one and two dimensions with vectors and graphs."], {
    summary: ["La cinématique décrit le mouvement : déplacement, vitesse et accélération, qui sont des vecteurs. Les équations du mouvement uniformément accéléré et l'analyse des graphiques permettent de prédire la position d'un objet, y compris pour un projectile.", "Kinematics describes motion: displacement, velocity and acceleration, which are vectors. Equations of uniformly accelerated motion and graph analysis predict an object's position, including projectiles."],
    mustKnow: [["v = Δd/Δt; a = Δv/Δt.", "v = Δd/Δt; a = Δv/Δt."], ["d = v₁t + ½at²; v₂² = v₁² + 2ad.", "d = v₁t + ½at²; v₂² = v₁² + 2ad."], ["Projectile : mouvement horizontal uniforme, vertical accéléré (g = 9,81 m/s²).", "Projectile: uniform horizontal motion, accelerated vertical motion (g = 9.81 m/s²)."]],
    explanation: [["Pente d'un graphique position-temps = vitesse; aire sous vitesse-temps = déplacement.", "Slope of position–time = velocity; area under velocity–time = displacement."], ["On décompose les vecteurs en composantes x et y.", "Resolve vectors into x and y components."]],
    examples: [
      { problem: ["Une voiture passe de 0 à 27 m/s en 9,0 s : a?", "A car goes from 0 to 27 m/s in 9.0 s: a?"], steps: [["27 / 9,0", "27 / 9.0"]], answer: ["3,0 m/s²", "3.0 m/s²"] },
      { problem: ["Objet lâché de 20 m : temps de chute?", "Object dropped from 20 m: fall time?"], steps: [["20 = ½ × 9,81 × t²", "20 = ½ × 9.81 × t²"]], answer: ["≈ 2,0 s", "≈ 2.0 s"] },
    ],
    mistakes: [["Confondre distance et déplacement.", "Confusing distance and displacement."], ["Oublier le signe de g selon le sens choisi.", "Forgetting g's sign for the chosen direction."]],
    practice: [
      [["90 km/h en m/s", "90 km/h in m/s"], same("25 m/s")],
      [["v₁ = 5 m/s, a = 2 m/s², t = 3 s : v₂?", "v₁ = 5 m/s, a = 2 m/s², t = 3 s: v₂?"], same("11 m/s")],
      [["3 m est + 4 m nord : déplacement?", "3 m east + 4 m north: displacement?"], same("5 m [N 37° E]")],
      [["Projectile horizontal : accélération horizontale?", "Horizontal projectile: horizontal acceleration?"], same("0")],
      [["Freinage de 20 m/s à 0 sur 40 m : a?", "Braking 20 m/s to 0 over 40 m: a?"], same("−5 m/s²")],
    ],
    tips: [["Filmez une balle qui roule et analysez la vidéo image par image.", "Film a rolling ball and analyze it frame by frame."], ["Faites lister « connus / inconnu » avant chaque problème.", "List “knowns / unknown” before each problem."]],
  }),
  chapter("dynamics", ["Dynamique", "Dynamics"], ["Appliquer les lois de Newton, le frottement et la gravitation universelle.", "Apply Newton's laws, friction and universal gravitation."], {
    summary: ["Les lois de Newton relient les forces au mouvement : inertie, F = ma, action-réaction. Le frottement s'oppose au mouvement; la gravitation universelle explique le poids et les orbites.", "Newton's laws link forces to motion: inertia, F = ma, action–reaction. Friction opposes motion; universal gravitation explains weight and orbits."],
    mustKnow: [["F_net = ma.", "F_net = ma."], ["F_f = μF_N.", "F_f = μF_N."], ["F_g = Gm₁m₂/r²; G = 6,67 × 10⁻¹¹ N·m²/kg².", "F_g = Gm₁m₂/r²; G = 6.67 × 10⁻¹¹ N·m²/kg²."]],
    explanation: [["Un diagramme de corps libre montre toutes les forces sur un objet.", "A free-body diagram shows all forces on an object."], ["Doubler la distance réduit la gravitation au quart.", "Doubling the distance cuts gravity to a quarter."]],
    examples: [
      { problem: ["F_net = 30 N sur 5 kg : a?", "F_net = 30 N on 5 kg: a?"], steps: [same("30 / 5")], answer: same("6 m/s²") },
      { problem: ["Bloc de 10 kg, μ = 0,3, sur sol horizontal : frottement?", "10 kg block, μ = 0.3, on a level floor: friction?"], steps: [["F_N = 98,1 N; F_f = 0,3 × 98,1", "F_N = 98.1 N; F_f = 0.3 × 98.1"]], answer: same("≈ 29 N") },
    ],
    mistakes: [["Oublier une force dans le diagramme.", "Leaving a force out of the diagram."], ["Penser qu'un mouvement constant exige une force nette.", "Thinking constant motion needs a net force."]],
    practice: [
      [["Poids d'une personne de 60 kg (g = 9,81)", "Weight of a 60 kg person (g = 9.81)"], same("≈ 589 N")],
      [["a = 2 m/s², m = 1 200 kg : F_net?", "a = 2 m/s², m = 1,200 kg: F_net?"], ["2 400 N", "2,400 N"]],
      [["3e loi : la Terre attire une pomme, la pomme…", "3rd law: Earth pulls an apple, the apple…"], ["attire la Terre avec la même force", "pulls Earth with the same force"]],
      [["Distance triplée : F_g devient…", "Distance tripled: F_g becomes…"], same("1/9")],
      [["Vitesse constante : force nette?", "Constant velocity: net force?"], same("0 N")],
    ],
    tips: [["Dessinez un diagramme de corps libre pour chaque problème, même simple.", "Draw a free-body diagram for every problem, even easy ones."], ["Parlez de la ceinture de sécurité et de l'inertie.", "Talk about seat belts and inertia."]],
  }),
  chapter("circular-work-energy", ["Mouvement circulaire, travail et énergie", "Circular motion, work and energy"], ["Analyser le mouvement circulaire uniforme, les orbites, le travail et la conservation de l'énergie.", "Analyze uniform circular motion, orbits, work and energy conservation."], {
    summary: ["Un objet en mouvement circulaire subit une accélération centripète dirigée vers le centre. Le travail transfère de l'énergie; l'énergie mécanique se conserve dans un système isolé.", "An object in circular motion has centripetal acceleration toward the centre. Work transfers energy; mechanical energy is conserved in an isolated system."],
    mustKnow: [["a_c = v²/r = 4π²r/T².", "a_c = v²/r = 4π²r/T²."], ["W = Fd cos θ; P = W/t.", "W = Fd cos θ; P = W/t."], ["E_m = E_k + E_p constante sans frottement.", "E_m = E_k + E_p constant without friction."]],
    explanation: [["La force centripète n'est pas une nouvelle force : c'est la tension, la gravité ou le frottement qui joue ce rôle.", "Centripetal force is not a new force: tension, gravity or friction plays that role."], ["Les lois de Kepler décrivent les orbites planétaires.", "Kepler's laws describe planetary orbits."]],
    examples: [
      { problem: ["Voiture à 20 m/s dans un virage de 50 m : a_c?", "Car at 20 m/s on a 50 m curve: a_c?"], steps: [same("400 / 50")], answer: same("8 m/s²") },
      { problem: ["Pendule lâché de 0,45 m : vitesse au bas?", "Pendulum released from 0.45 m: speed at bottom?"], steps: [["v = √(2 × 9,81 × 0,45)", "v = √(2 × 9.81 × 0.45)"]], answer: ["≈ 3,0 m/s", "≈ 3.0 m/s"] },
    ],
    mistakes: [["Croire qu'une force « centrifuge » pousse vers l'extérieur.", "Believing a “centrifugal” force pushes outward."], ["Utiliser W = Fd quand la force est oblique.", "Using W = Fd when the force is at an angle."]],
    practice: [
      [["T = 2 s, r = 1 m : a_c?", "T = 2 s, r = 1 m: a_c?"], ["≈ 9,9 m/s²", "≈ 9.9 m/s²"]],
      [["F = 50 N, d = 10 m, θ = 0° : W?", "F = 50 N, d = 10 m, θ = 0°: W?"], same("500 J")],
      [["500 J en 10 s : puissance?", "500 J in 10 s: power?"], same("50 W")],
      [["Direction de a_c?", "Direction of a_c?"], ["Vers le centre", "Toward the centre"]],
      [["Force qui garde la Lune en orbite?", "Force keeping the Moon in orbit?"], ["La gravité", "Gravity"]],
    ],
    tips: [["Faites tourner un seau d'eau (dehors!) pour sentir la force centripète.", "Swing a bucket of water (outside!) to feel centripetal force."], ["Comparez la puissance de deux personnes qui montent un escalier.", "Compare two people's power climbing stairs."]],
  }),
  chapter("oscillations-waves", ["Oscillations et ondes mécaniques", "Oscillatory motion and mechanical waves"], ["Décrire le mouvement harmonique simple, les ondes, la réflexion, l'interférence et l'effet Doppler.", "Describe simple harmonic motion, waves, reflection, interference and the Doppler effect."], {
    summary: ["Un ressort ou un pendule oscille autour d'une position d'équilibre (mouvement harmonique simple). Une onde transporte de l'énergie sans transporter de matière; ses propriétés sont la longueur d'onde, la fréquence et la vitesse.", "A spring or pendulum oscillates around equilibrium (simple harmonic motion). A wave carries energy without carrying matter; its properties are wavelength, frequency and speed."],
    mustKnow: [["v = fλ.", "v = fλ."], ["Loi de Hooke : F = −kx.", "Hooke's law: F = −kx."], ["T pendule = 2π√(L/g); T ressort = 2π√(m/k).", "T pendulum = 2π√(L/g); T spring = 2π√(m/k)."]],
    explanation: [["Interférence constructive : les crêtes s'additionnent; destructive : elles s'annulent.", "Constructive interference: crests add; destructive: they cancel."], ["Doppler : la fréquence perçue augmente quand la source s'approche.", "Doppler: perceived frequency rises as the source approaches."]],
    examples: [
      { problem: ["f = 5 Hz, λ = 2 m : v?", "f = 5 Hz, λ = 2 m: v?"], steps: [same("5 × 2")], answer: same("10 m/s") },
      { problem: ["Pendule de 1,0 m : période?", "1.0 m pendulum: period?"], steps: [["2π√(1,0/9,81)", "2π√(1.0/9.81)"]], answer: ["≈ 2,0 s", "≈ 2.0 s"] },
    ],
    mistakes: [["Croire que la masse change la période d'un pendule.", "Thinking mass changes a pendulum's period."], ["Confondre amplitude et longueur d'onde.", "Confusing amplitude and wavelength."]],
    practice: [
      [["k = 200 N/m, x = 0,1 m : F?", "k = 200 N/m, x = 0.1 m: F?"], same("20 N")],
      [["Son à 340 m/s, f = 170 Hz : λ?", "Sound at 340 m/s, f = 170 Hz: λ?"], same("2 m")],
      [["Fréquence d'une période de 0,5 s?", "Frequency of a 0.5 s period?"], same("2 Hz")],
      [["Onde où les particules bougent parallèlement à la propagation?", "Wave with particles moving parallel to travel?"], ["Longitudinale", "Longitudinal"]],
      [["Sirène qui s'éloigne : son plus aigu ou plus grave?", "Siren moving away: higher or lower pitch?"], ["Plus grave", "Lower"]],
    ],
    tips: [["Faites osciller un ressort-jouet pour voir les ondes.", "Use a toy spring to see waves."], ["Écoutez l'effet Doppler d'une voiture qui passe.", "Listen for the Doppler effect of a passing car."]],
  }),
]);

export const albertaPhysics30 = hs("physics-30", "physics", 12, ["Physique 30", "Physics 30"], g12, "Physics 30", s30, [
  chapter("momentum-impulse", ["Quantité de mouvement et impulsion", "Momentum and impulse"], ["Appliquer la conservation de la quantité de mouvement en une et deux dimensions.", "Apply conservation of momentum in one and two dimensions."], {
    summary: ["La quantité de mouvement p = mv est conservée dans un système isolé. L'impulsion FΔt égale la variation de quantité de mouvement; les collisions élastiques conservent aussi l'énergie cinétique.", "Momentum p = mv is conserved in an isolated system. Impulse FΔt equals the change in momentum; elastic collisions also conserve kinetic energy."],
    mustKnow: [["p = mv (kg·m/s).", "p = mv (kg·m/s)."], ["FΔt = Δp.", "FΔt = Δp."], ["Σp avant = Σp après.", "Σp before = Σp after."]],
    explanation: [["Un coussin gonflable allonge Δt pour réduire la force.", "An airbag lengthens Δt to reduce force."], ["En 2D, on conserve séparément les composantes x et y.", "In 2D, conserve x and y components separately."]],
    examples: [
      { problem: ["2 kg à 3 m/s heurte 1 kg au repos; ils restent collés. v finale?", "2 kg at 3 m/s hits 1 kg at rest; they stick. Final v?"], steps: [same("6 = 3v")], answer: same("2 m/s") },
      { problem: ["Balle de 0,15 kg passant de +30 à −20 m/s en 0,01 s : force moyenne?", "0.15 kg ball from +30 to −20 m/s in 0.01 s: average force?"], steps: [["Δp = 0,15 × (−50) = −7,5", "Δp = 0.15 × (−50) = −7.5"], ["F = −7,5/0,01", "F = −7.5/0.01"]], answer: same("−750 N") },
    ],
    mistakes: [["Oublier le signe de la vitesse (direction).", "Forgetting the velocity sign (direction)."], ["Supposer que l'énergie cinétique est toujours conservée.", "Assuming kinetic energy is always conserved."]],
    practice: [
      [["p d'une voiture de 1 000 kg à 20 m/s", "p of a 1,000 kg car at 20 m/s"], ["20 000 kg·m/s", "20,000 kg·m/s"]],
      [["Impulsion de 50 N pendant 0,2 s", "Impulse of 50 N for 0.2 s"], same("10 N·s")],
      [["Recul d'un canon de 100 kg qui tire 1 kg à 200 m/s", "Recoil of a 100 kg cannon firing 1 kg at 200 m/s"], same("2 m/s")],
      [["Collision parfaitement inélastique : objets…", "Perfectly inelastic collision: objects…"], ["restent collés", "stick together"]],
      [["Pourquoi plier les genoux en sautant?", "Why bend your knees when landing?"], ["Allonger Δt, réduire F", "Lengthen Δt, reduce F"]],
    ],
    tips: [["Analysez une collision au billard.", "Analyze a pool-ball collision."], ["Dessinez des diagrammes vectoriels avant/après.", "Draw before/after vector diagrams."]],
  }),
  chapter("forces-fields", ["Forces et champs", "Forces and fields"], ["Décrire les champs électriques et magnétiques, la loi de Coulomb et l'induction.", "Describe electric and magnetic fields, Coulomb's law and induction."], {
    summary: ["Les charges créent des champs électriques (loi de Coulomb); les courants créent des champs magnétiques. Une charge en mouvement dans un champ magnétique subit une force; un champ magnétique variable induit un courant (générateurs).", "Charges create electric fields (Coulomb's law); currents create magnetic fields. A moving charge in a magnetic field feels a force; a changing magnetic field induces a current (generators)."],
    mustKnow: [["F = kq₁q₂/r²; k = 8,99 × 10⁹ N·m²/C².", "F = kq₁q₂/r²; k = 8.99 × 10⁹ N·m²/C²."], ["E = F/q; E = kq/r².", "E = F/q; E = kq/r²."], ["F_m = qvB (perpendiculaire); F = BIL.", "F_m = qvB (perpendicular); F = BIL."]],
    explanation: [["Règles de la main (gauche ou droite selon la convention) pour la direction des forces magnétiques.", "Hand rules (left or right by convention) give magnetic force direction."], ["Les moteurs transforment l'électricité en mouvement; les générateurs font l'inverse.", "Motors turn electricity into motion; generators do the reverse."]],
    examples: [
      { problem: ["Deux charges de 1,0 µC à 0,10 m : F?", "Two 1.0 µC charges 0.10 m apart: F?"], steps: [["8,99 × 10⁹ × (1,0 × 10⁻⁶)² / 0,010", "8.99 × 10⁹ × (1.0 × 10⁻⁶)² / 0.010"]], answer: ["≈ 0,90 N", "≈ 0.90 N"] },
      { problem: ["Distance doublée : F devient…", "Distance doubled: F becomes…"], steps: [["Loi en carré inverse.", "Inverse square law."]], answer: same("F/4") },
    ],
    mistakes: [["Oublier de convertir µC en C.", "Forgetting to convert µC to C."], ["Utiliser la mauvaise règle de la main.", "Using the wrong hand rule."]],
    practice: [
      [["Charges de même signe :", "Like charges:"], ["se repoussent", "repel"]],
      [["E = 500 N/C sur q = 2 × 10⁻⁶ C : F?", "E = 500 N/C on q = 2 × 10⁻⁶ C: F?"], same("1 × 10⁻³ N")],
      [["Charge de l'électron?", "Electron charge?"], ["−1,60 × 10⁻¹⁹ C", "−1.60 × 10⁻¹⁹ C"]],
      [["Ce qui induit un courant dans une bobine?", "What induces current in a coil?"], ["Un flux magnétique variable", "A changing magnetic flux"]],
      [["Unité du champ magnétique?", "Unit of magnetic field?"], ["Le tesla (T)", "Tesla (T)"]],
    ],
    tips: [["Démontez un petit moteur de jouet.", "Take apart a small toy motor."], ["Faites une fiche des règles de la main avec dessins.", "Make a hand-rule sheet with drawings."]],
  }),
  chapter("electromagnetic-radiation", ["Rayonnement électromagnétique", "Electromagnetic radiation"], ["Décrire le spectre, la vitesse de la lumière, la réfraction, la diffraction et l'effet photoélectrique.", "Describe the spectrum, speed of light, refraction, diffraction and the photoelectric effect."], {
    summary: ["La lumière est une onde électromagnétique (c = 3,00 × 10⁸ m/s) qui montre réflexion, réfraction (loi de Snell), diffraction et interférence. L'effet photoélectrique révèle aussi sa nature corpusculaire (photons).", "Light is an electromagnetic wave (c = 3.00 × 10⁸ m/s) showing reflection, refraction (Snell's law), diffraction and interference. The photoelectric effect also reveals its particle nature (photons)."],
    mustKnow: [["c = fλ; E = hf.", "c = fλ; E = hf."], ["n₁ sin θ₁ = n₂ sin θ₂.", "n₁ sin θ₁ = n₂ sin θ₂."], ["E_k max = hf − W (travail d'extraction).", "E_k max = hf − W (work function)."]],
    explanation: [["Expérience des fentes de Young : franges d'interférence, λ = xd/(nL).", "Young's double slit: interference fringes, λ = xd/(nL)."], ["Sous la fréquence seuil, aucun électron n'est éjecté, quelle que soit l'intensité.", "Below threshold frequency, no electrons are emitted, whatever the intensity."]],
    examples: [
      { problem: ["λ = 500 nm : fréquence?", "λ = 500 nm: frequency?"], steps: [["3,00 × 10⁸ / 5,00 × 10⁻⁷", "3.00 × 10⁸ / 5.00 × 10⁻⁷"]], answer: ["6,00 × 10¹⁴ Hz", "6.00 × 10¹⁴ Hz"] },
      { problem: ["Lumière de l'air (n = 1,00) dans l'eau (n = 1,33) à 30° : angle réfracté?", "Light from air (n = 1.00) into water (n = 1.33) at 30°: refracted angle?"], steps: [["sin θ₂ = 0,5 / 1,33", "sin θ₂ = 0.5 / 1.33"]], answer: same("≈ 22°") },
    ],
    mistakes: [["Penser qu'une lumière plus intense éjecte des électrons plus rapides.", "Thinking brighter light ejects faster electrons."], ["Mesurer les angles depuis la surface.", "Measuring angles from the surface."]],
    practice: [
      [["Ondes les plus énergétiques du spectre?", "Most energetic waves?"], ["Rayons gamma", "Gamma rays"]],
      [["Constante de Planck?", "Planck's constant?"], ["6,63 × 10⁻³⁴ J·s", "6.63 × 10⁻³⁴ J·s"]],
      [["Lumière qui ralentit en entrant dans le verre : elle se rapproche ou s'éloigne de la normale?", "Light slowing into glass bends toward or away from the normal?"], ["Elle se rapproche", "Toward"]],
      [["Énergie d'un photon de 5,0 × 10¹⁴ Hz", "Energy of a 5.0 × 10¹⁴ Hz photon"], ["≈ 3,3 × 10⁻¹⁹ J", "≈ 3.3 × 10⁻¹⁹ J"]],
      [["Phénomène qui fait étaler la lumière derrière une fente?", "Light spreading after a slit?"], ["La diffraction", "Diffraction"]],
    ],
    tips: [["Observez un CD sous la lumière : réseau de diffraction!", "Look at a CD under light: a diffraction grating!"], ["Reliez E = hf aux coups de soleil (UV).", "Link E = hf to sunburns (UV)."]],
  }),
  chapter("atomic-physics", ["Physique atomique", "Atomic physics"], ["Décrire les modèles atomiques, les spectres, la radioactivité et les réactions nucléaires.", "Describe atomic models, spectra, radioactivity and nuclear reactions."], {
    summary: ["Du modèle de Thomson à celui de Bohr, les expériences (Rutherford, spectres) ont précisé la structure de l'atome. Les noyaux instables se désintègrent (α, β, γ) avec une demi-vie caractéristique; fission et fusion libèrent de l'énergie (E = mc²).", "From Thomson's model to Bohr's, experiments (Rutherford, spectra) refined atomic structure. Unstable nuclei decay (α, β, γ) with a characteristic half-life; fission and fusion release energy (E = mc²)."],
    mustKnow: [["α : noyau d'hélium; β⁻ : électron; γ : photon.", "α: helium nucleus; β⁻: electron; γ: photon."], ["N = N₀(1/2)^(t/T½).", "N = N₀(1/2)^(t/T½)."], ["E = Δm c².", "E = Δm c²."]],
    explanation: [["Les raies spectrales correspondent à des transitions entre niveaux d'énergie.", "Spectral lines correspond to transitions between energy levels."], ["Dans une équation nucléaire, nombres de masse et numéros atomiques se conservent.", "In nuclear equations, mass and atomic numbers are conserved."]],
    examples: [
      { problem: ["800 g d'un isotope, T½ = 5 ans. Reste après 15 ans?", "800 g of an isotope, T½ = 5 years. Left after 15 years?"], steps: [same("800 → 400 → 200 → 100")], answer: same("100 g") },
      { problem: ["²³⁸U émet une particule α : produit?", "²³⁸U emits an alpha particle: product?"], steps: [same("A − 4 = 234; Z − 2 = 90")], answer: same("²³⁴Th") },
    ],
    mistakes: [["Soustraire la demi-vie au lieu de diviser par 2.", "Subtracting the half-life instead of halving."], ["Oublier de conserver le numéro atomique.", "Forgetting to conserve atomic number."]],
    practice: [
      [["Rayonnement arrêté par une feuille de papier?", "Radiation stopped by paper?"], ["Alpha", "Alpha"]],
      [["Fusion ou fission dans le Soleil?", "Fusion or fission in the Sun?"], ["Fusion", "Fusion"]],
      [["1/8 restant : combien de demi-vies?", "1/8 remaining: how many half-lives?"], same("3")],
      [["Expérience qui a révélé le noyau?", "Experiment revealing the nucleus?"], ["Feuille d'or de Rutherford", "Rutherford's gold foil"]],
      [["β⁻ : le numéro atomique…", "β⁻: atomic number…"], ["augmente de 1", "increases by 1"]],
    ],
    tips: [["Simulez la demi-vie avec des pièces lancées (retirer les « faces »).", "Simulate half-life by flipping coins (remove tails)."], ["Discutez des usages médicaux (imagerie, radiothérapie).", "Discuss medical uses (imaging, radiotherapy)."]],
  }),
]);
