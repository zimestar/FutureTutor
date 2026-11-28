import { chapter, course, gradeLevel, LEARNALBERTA_HOME, same, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";

/** LIBRARY-3 — Alberta Science 7–9 (program of studies, 2003; five units per grade). Draft sheets. */

const status: Pair = ["Programme de sciences de 7e à 9e année en vigueur (2003), organisé en cinq unités par année.", "Grades 7–9 science program in force (2003), organized in five units per grade."];

function science(grade: number, chapters: LibraryChapter[]) {
  return course({
    slug: `science-${grade}`,
    subject: "science",
    grade,
    title: [`Sciences ${gradeLevel(grade)[0]}`, `Grade ${grade} Science`],
    level: gradeLevel(grade),
    officialName: [`Science ${grade}`, `Science ${grade}`],
    officialStatus: status,
    officialUrl: LEARNALBERTA_HOME,
    strands: [{ title: ["Les cinq unités de l'année", "The five units of the year"], chapters }],
  });
}

export const albertaScience7 = science(7, [
  chapter("interactions-ecosystems", ["Interactions et écosystèmes", "Interactions and ecosystems"], ["Décrire les relations dans un écosystème et l'impact humain.", "Describe relationships in an ecosystem and human impact."], {
    summary: ["Un écosystème regroupe les êtres vivants (biotiques) et leur milieu (abiotique). Les réseaux alimentaires, le cycle de la matière et la succession écologique montrent comment tout est lié; les activités humaines peuvent perturber cet équilibre.", "An ecosystem includes living (biotic) and non-living (abiotic) parts. Food webs, nutrient cycles and succession show how everything is linked; human activity can upset the balance."],
    mustKnow: [
      ["Relations : prédation, compétition, symbiose (mutualisme, commensalisme, parasitisme).", "Relationships: predation, competition, symbiosis (mutualism, commensalism, parasitism)."],
      ["Producteurs, consommateurs et décomposeurs recyclent la matière.", "Producers, consumers and decomposers recycle matter."],
      ["Succession : une communauté change avec le temps après une perturbation (feu).", "Succession: a community changes over time after a disturbance (fire)."],
    ],
    explanation: [
      ["Un réseau alimentaire relie plusieurs chaînes : un animal peut manger plusieurs espèces.", "A food web links many chains: one animal can eat several species."],
      ["Une étude d'impact environnemental évalue un projet avant sa réalisation.", "An environmental impact assessment evaluates a project before it is built."],
    ],
    examples: [
      { problem: ["L'abeille et la fleur : quelle relation?", "Bee and flower: which relationship?"], steps: [["Les deux en profitent.", "Both benefit."]], answer: ["Mutualisme", "Mutualism"] },
      { problem: ["Après un feu de forêt, quelles plantes reviennent d'abord?", "After a wildfire, which plants return first?"], steps: [["Les espèces pionnières.", "Pioneer species."]], answer: ["Herbes et petites plantes (puis trembles, puis conifères)", "Grasses and small plants (then aspen, then conifers)"] },
    ],
    mistakes: [
      ["Oublier les facteurs abiotiques (eau, sol, température).", "Forgetting abiotic factors (water, soil, temperature)."],
      ["Confondre commensalisme et parasitisme.", "Confusing commensalism with parasitism."],
    ],
    practice: [
      [["La tique et le chevreuil?", "Tick and deer?"], ["Parasitisme", "Parasitism"]],
      [["Facteur abiotique d'un lac?", "An abiotic factor in a lake?"], ["La température de l'eau", "Water temperature"]],
      [["Rôle du champignon dans une forêt?", "A fungus's role in a forest?"], ["Décomposeur", "Decomposer"]],
      [["Deux loups pour la même proie?", "Two wolves after the same prey?"], ["Compétition", "Competition"]],
      [["Nomme un impact humain sur un écosystème.", "Name a human impact on an ecosystem."], ["Pollution, déforestation, urbanisation", "Pollution, deforestation, urban growth"]],
    ],
    tips: [["Discutez d'un projet local (route, mine) et de ses effets.", "Discuss a local project (road, mine) and its effects."], ["Dessinez un réseau alimentaire d'un parc albertain.", "Draw a food web for an Alberta park."]],
  }),
  chapter("plants-food-fibre", ["Plantes pour l'alimentation et les fibres", "Plants for food and fibre"], ["Expliquer la structure et les besoins des plantes cultivées et les pratiques agricoles durables.", "Explain the structure and needs of crop plants and sustainable farming practices."], {
    summary: ["Les plantes fournissent nourriture, fibres (coton, lin) et matériaux. On étudie leurs structures, la photosynthèse, la reproduction, et les pratiques agricoles (irrigation, engrais, lutte antiparasitaire) avec leurs avantages et risques.", "Plants provide food, fibre (cotton, flax) and materials. Students study plant structures, photosynthesis, reproduction and farming practices (irrigation, fertilizer, pest control) with their benefits and risks."],
    mustKnow: [
      ["Photosynthèse : CO₂ + eau + lumière → glucose + oxygène.", "Photosynthesis: CO₂ + water + light → glucose + oxygen."],
      ["Reproduction sexuée (graines) et asexuée (boutures, tubercules).", "Sexual (seeds) and asexual (cuttings, tubers) reproduction."],
      ["Les sols ont besoin d'azote, de phosphore et de potassium (N-P-K).", "Soils need nitrogen, phosphorus and potassium (N-P-K)."],
    ],
    explanation: [
      ["La rotation des cultures préserve la fertilité du sol.", "Crop rotation keeps soil fertile."],
      ["La sélection et le génie génétique modifient les caractéristiques des plantes.", "Selective breeding and genetic engineering change plant traits."],
    ],
    examples: [
      { problem: ["Pourquoi le canola est-il important en Alberta?", "Why is canola important in Alberta?"], steps: [["Culture d'huile développée au Canada.", "An oil crop developed in Canada."]], answer: ["Grande culture d'exportation (huile, tourteau)", "A major export crop (oil, meal)"] },
      { problem: ["Une pomme de terre qui germe : quel type de reproduction?", "A sprouting potato: which type of reproduction?"], steps: [["Pas de graine ni de fécondation.", "No seed or fertilization."]], answer: ["Asexuée", "Asexual"] },
    ],
    mistakes: [["Croire que les plantes prennent leur masse du sol (elle vient surtout du CO₂).", "Thinking plants get their mass from soil (it is mostly from CO₂)."], ["Ignorer les effets des pesticides sur les pollinisateurs.", "Ignoring pesticide effects on pollinators."]],
    practice: [
      [["Gaz absorbé pendant la photosynthèse?", "Gas taken in during photosynthesis?"], same("CO₂")],
      [["Organe qui absorbe l'eau?", "Organ that absorbs water?"], ["La racine", "The root"]],
      [["Nomme une plante à fibres.", "Name a fibre plant."], ["Le lin, le coton", "Flax, cotton"]],
      [["Que signifie N-P-K?", "What does N-P-K mean?"], ["Azote, phosphore, potassium", "Nitrogen, phosphorus, potassium"]],
      [["Avantage de la rotation des cultures?", "Benefit of crop rotation?"], ["Garde le sol fertile, réduit les ravageurs", "Keeps soil fertile, reduces pests"]],
    ],
    tips: [["Visitez un marché fermier et parlez de la provenance des produits.", "Visit a farmers' market and talk about where food comes from."], ["Faites pousser des fines herbes à la maison.", "Grow herbs at home."]],
  }),
  chapter("heat-temperature", ["Chaleur et température", "Heat and temperature"], ["Expliquer la chaleur avec la théorie particulaire et les modes de transfert.", "Explain heat with the particle model and the ways it transfers."], {
    summary: ["Selon la théorie particulaire, la matière est faite de particules en mouvement. La température mesure leur énergie moyenne; la chaleur est l'énergie qui passe d'un corps chaud à un corps froid par conduction, convection ou rayonnement.", "In the particle model, matter is made of moving particles. Temperature measures their average energy; heat is energy moving from hot to cold by conduction, convection or radiation."],
    mustKnow: [
      ["Conduction : par contact (cuillère dans la soupe).", "Conduction: by contact (spoon in soup)."],
      ["Convection : par des courants dans un fluide (air chaud qui monte).", "Convection: by currents in a fluid (rising warm air)."],
      ["Rayonnement : sans contact (chaleur du Soleil).", "Radiation: without contact (the Sun's heat)."],
    ],
    explanation: [
      ["Chauffer une substance fait bouger ses particules plus vite et les écarte (dilatation).", "Heating makes particles move faster and spread out (expansion)."],
      ["Les isolants (laine, styromousse) ralentissent le transfert de chaleur.", "Insulators (wool, foam) slow heat transfer."],
    ],
    examples: [
      { problem: ["Pourquoi les rails de train ont-ils des espaces?", "Why do train rails have gaps?"], steps: [["Le métal se dilate quand il fait chaud.", "Metal expands in the heat."]], answer: ["Pour la dilatation", "To allow for expansion"] },
      { problem: ["Mode de transfert dans un four à convection?", "Transfer mode in a convection oven?"], steps: [["Un ventilateur fait circuler l'air chaud.", "A fan circulates hot air."]], answer: ["Convection", "Convection"] },
    ],
    mistakes: [["Confondre chaleur et température.", "Confusing heat and temperature."], ["Croire que le froid « entre » (c'est la chaleur qui sort).", "Thinking cold “gets in” (heat gets out)."]],
    practice: [
      [["Toucher une poêle chaude : mode?", "Touching a hot pan: mode?"], ["Conduction", "Conduction"]],
      [["Chaleur d'un feu de camp sur le visage?", "Campfire heat on your face?"], ["Rayonnement", "Radiation"]],
      [["Pourquoi un thermos garde-t-il chaud?", "Why does a thermos keep things hot?"], ["Il limite les trois modes de transfert", "It limits all three modes"]],
      [["Que font les particules quand on chauffe?", "What do particles do when heated?"], ["Elles bougent plus vite et s'écartent", "They move faster and spread out"]],
      [["Un bon isolant?", "A good insulator?"], ["La laine, l'air emprisonné", "Wool, trapped air"]],
    ],
    tips: [["Comparez la vitesse de refroidissement de tasses de matériaux différents.", "Compare how fast mugs of different materials cool."], ["Parlez de l'isolation de la maison en hiver.", "Talk about home insulation in winter."]],
  }),
  chapter("structures-forces", ["Structures et forces", "Structures and forces"], ["Analyser les types de structures, les forces qui agissent sur elles et leur stabilité.", "Analyze structure types, the forces acting on them and their stability."], {
    summary: ["Une structure supporte une charge. Elle peut être pleine (barrage), à charpente (pont, squelette) ou à coque (œuf, dôme). Elle subit des forces internes (compression, tension, cisaillement, torsion) et externes.", "A structure supports a load. It can be solid (dam), frame (bridge, skeleton) or shell (egg, dome). It undergoes internal forces (compression, tension, shear, torsion) and external forces."],
    mustKnow: [
      ["Compression : écrase; tension : étire; torsion : tord; cisaillement : glisse.", "Compression squeezes; tension stretches; torsion twists; shear slides."],
      ["Le triangle est la forme la plus rigide dans une charpente.", "The triangle is the most rigid shape in a frame."],
      ["Un centre de gravité bas augmente la stabilité.", "A low centre of gravity increases stability."],
    ],
    explanation: [
      ["Les poutres en I résistent bien à la flexion en utilisant peu de matériau.", "I-beams resist bending well with little material."],
      ["Un facteur de sécurité prévoit plus de résistance que nécessaire.", "A safety factor builds in more strength than needed."],
    ],
    examples: [
      { problem: ["Un câble de pont suspendu subit…", "A suspension bridge cable undergoes…"], steps: [["Il est étiré par le poids du tablier.", "It is stretched by the deck's weight."]], answer: ["de la tension", "tension"] },
      { problem: ["Quel type de structure est un casque de vélo?", "What type of structure is a bike helmet?"], steps: [["Mince, courbée, creuse.", "Thin, curved, hollow."]], answer: ["Une coque", "A shell"] },
    ],
    mistakes: [["Croire que plus de matériau rend toujours une structure plus forte.", "Thinking more material always makes a structure stronger."], ["Confondre tension et compression.", "Mixing up tension and compression."]],
    practice: [
      [["Les pattes d'une chaise subissent…", "Chair legs undergo…"], ["de la compression", "compression"]],
      [["Tordre une serviette mouillée?", "Wringing a wet towel?"], ["Torsion", "Torsion"]],
      [["Forme la plus rigide?", "Most rigid shape?"], ["Le triangle", "The triangle"]],
      [["Type de structure : la tour Eiffel?", "Structure type: the Eiffel Tower?"], ["Charpente", "Frame"]],
      [["Comment rendre une tour plus stable?", "How to make a tower more stable?"], ["Base large, centre de gravité bas", "Wide base, low centre of gravity"]],
    ],
    tips: [["Construisez un pont en spaghettis et testez sa charge.", "Build a spaghetti bridge and test its load."], ["Repérez les triangles dans les ponts et pylônes.", "Spot triangles in bridges and towers."]],
  }),
  chapter("planet-earth", ["La planète Terre", "Planet Earth"], ["Décrire les roches, le cycle des roches, la tectonique des plaques et les fossiles.", "Describe rocks, the rock cycle, plate tectonics and fossils."], {
    summary: ["La croûte terrestre est faite de roches ignées, sédimentaires et métamorphiques qui se transforment lentement (cycle des roches). Les plaques tectoniques bougent, créant montagnes, séismes et volcans. Les fossiles racontent l'histoire de la Terre — l'Alberta en est riche (dinosaures de Drumheller).", "Earth's crust is made of igneous, sedimentary and metamorphic rocks that slowly change (rock cycle). Tectonic plates move, building mountains and causing earthquakes and volcanoes. Fossils tell Earth's story — Alberta is rich in them (Drumheller dinosaurs)."],
    mustKnow: [
      ["Ignée : magma refroidi; sédimentaire : couches compactées; métamorphique : chaleur et pression.", "Igneous: cooled magma; sedimentary: compacted layers; metamorphic: heat and pressure."],
      ["Les Rocheuses se sont formées par la collision de plaques.", "The Rockies formed from colliding plates."],
      ["Les fossiles se trouvent surtout dans les roches sédimentaires.", "Fossils are found mainly in sedimentary rock."],
    ],
    explanation: [
      ["Les couches les plus basses sont en général les plus anciennes.", "Lower layers are usually older."],
      ["L'érosion et l'altération transforment le paysage sur des millions d'années.", "Erosion and weathering shape the land over millions of years."],
    ],
    examples: [
      { problem: ["Le granite est quel type de roche?", "Granite is which rock type?"], steps: [["Il vient du magma refroidi lentement.", "It comes from slowly cooled magma."]], answer: ["Ignée", "Igneous"] },
      { problem: ["Pourquoi trouve-t-on des fossiles marins dans les Rocheuses?", "Why are marine fossils found in the Rockies?"], steps: [["Ces roches se sont formées au fond d'une mer ancienne, puis ont été soulevées.", "The rocks formed under an ancient sea, then were pushed up."]], answer: ["Soulèvement par la tectonique", "Uplift by tectonics"] },
    ],
    mistakes: [["Croire que les roches ne changent jamais.", "Thinking rocks never change."], ["Confondre minéral et roche.", "Confusing mineral and rock."]],
    practice: [
      [["Le grès est…", "Sandstone is…"], ["sédimentaire", "sedimentary"]],
      [["Le marbre vient du calcaire transformé. Type?", "Marble comes from changed limestone. Type?"], ["Métamorphique", "Metamorphic"]],
      [["Que crée la collision de deux plaques?", "What do colliding plates create?"], ["Des montagnes", "Mountains"]],
      [["Où voir des fossiles de dinosaures en Alberta?", "Where to see dinosaur fossils in Alberta?"], ["Drumheller (musée Royal Tyrrell)", "Drumheller (Royal Tyrrell Museum)"]],
      [["Couche la plus ancienne?", "Oldest layer?"], ["Celle du bas", "The bottom one"]],
    ],
    tips: [["Visitez le musée Royal Tyrrell ou un site virtuel.", "Visit the Royal Tyrrell Museum or its virtual tour."], ["Classez des roches de votre cour selon leur type.", "Sort backyard rocks by type."]],
  }),
]);

export const albertaScience8 = science(8, [
  chapter("mix-flow-matter", ["Mélange et écoulement de la matière", "Mix and flow of matter"], ["Utiliser la théorie particulaire pour expliquer fluides, solutions, densité et viscosité.", "Use the particle model to explain fluids, solutions, density and viscosity."], {
    summary: ["Les fluides (liquides et gaz) s'écoulent. Leur viscosité mesure la résistance à l'écoulement; leur densité est la masse par volume. On peut comprimer les gaz mais très peu les liquides — principe utilisé en hydraulique et pneumatique.", "Fluids (liquids and gases) flow. Viscosity measures resistance to flow; density is mass per volume. Gases compress but liquids barely do — used in hydraulics and pneumatics."],
    mustKnow: [
      ["Densité = masse ÷ volume (g/mL).", "Density = mass ÷ volume (g/mL)."],
      ["Un objet moins dense que l'eau (1 g/mL) flotte.", "An object less dense than water (1 g/mL) floats."],
      ["Concentration et solubilité décrivent les solutions.", "Concentration and solubility describe solutions."],
    ],
    explanation: [
      ["Le miel est plus visqueux que l'eau; chauffer réduit la viscosité.", "Honey is more viscous than water; heating lowers viscosity."],
      ["Un système hydraulique transmet une force à l'aide d'un liquide incompressible.", "A hydraulic system transmits force through an incompressible liquid."],
    ],
    examples: [
      { problem: ["Masse 30 g, volume 15 mL : densité?", "Mass 30 g, volume 15 mL: density?"], steps: [same("30 ÷ 15")], answer: same("2 g/mL") },
      { problem: ["Cet objet flotte-t-il dans l'eau?", "Does this object float in water?"], steps: [same("2 > 1")], answer: ["Non, il coule", "No, it sinks"] },
    ],
    mistakes: [["Croire que les objets lourds coulent toujours (un navire flotte).", "Thinking heavy objects always sink (a ship floats)."], ["Confondre densité et viscosité.", "Confusing density and viscosity."]],
    practice: [
      [["Masse 50 g, volume 25 mL : densité?", "Mass 50 g, volume 25 mL: density?"], same("2 g/mL")],
      [["L'huile flotte sur l'eau : pourquoi?", "Oil floats on water: why?"], ["Elle est moins dense", "It is less dense"]],
      [["Fluide le plus visqueux : eau ou sirop?", "More viscous: water or syrup?"], ["Le sirop", "Syrup"]],
      [["Un frein de voiture utilise…", "A car brake uses…"], ["l'hydraulique", "hydraulics"]],
      [["Qu'est-ce qu'une solution saturée?", "What is a saturated solution?"], ["Elle ne peut plus dissoudre de soluté", "It cannot dissolve more solute"]],
    ],
    tips: [["Faites une tour de densité (miel, eau, huile).", "Make a density tower (honey, water, oil)."], ["Chronométrez l'écoulement de liquides sur une plaque inclinée.", "Time liquids flowing down a tilted tray."]],
  }),
  chapter("cells-systems", ["Cellules et systèmes", "Cells and systems"], ["Décrire la cellule, ses organites et les systèmes du corps humain.", "Describe the cell, its organelles and the systems of the human body."], {
    summary: ["La cellule est l'unité de base du vivant. Les cellules forment des tissus, les tissus des organes, les organes des systèmes (digestif, circulatoire, respiratoire, nerveux) qui travaillent ensemble.", "The cell is the basic unit of life. Cells form tissues, tissues form organs, organs form systems (digestive, circulatory, respiratory, nervous) that work together."],
    mustKnow: [
      ["Noyau (contrôle), membrane (entrées et sorties), cytoplasme, mitochondries (énergie).", "Nucleus (control), membrane (in and out), cytoplasm, mitochondria (energy)."],
      ["Les cellules végétales ont en plus une paroi et des chloroplastes.", "Plant cells also have a cell wall and chloroplasts."],
      ["Diffusion et osmose : déplacement vers la zone moins concentrée.", "Diffusion and osmosis: movement toward lower concentration."],
    ],
    explanation: [
      ["Le microscope a permis la théorie cellulaire.", "The microscope made cell theory possible."],
      ["Les systèmes coopèrent : le sang transporte l'oxygène des poumons aux cellules.", "Systems cooperate: blood carries oxygen from the lungs to the cells."],
    ],
    examples: [
      { problem: ["Organite absent des cellules animales?", "Organelle missing from animal cells?"], steps: [["Il sert à la photosynthèse.", "It is used for photosynthesis."]], answer: ["Le chloroplaste", "The chloroplast"] },
      { problem: ["Quel système apporte l'oxygène dans le sang?", "Which system brings oxygen into the blood?"], steps: [["Les poumons.", "The lungs."]], answer: ["Respiratoire", "Respiratory"] },
    ],
    mistakes: [["Confondre tissu et organe.", "Confusing tissue and organ."], ["Croire que les plantes n'ont pas de mitochondries.", "Thinking plants have no mitochondria."]],
    practice: [
      [["Centre de contrôle de la cellule?", "Control centre of the cell?"], ["Le noyau", "The nucleus"]],
      [["Niveaux : cellule → … → organe → système", "Levels: cell → … → organ → system"], ["tissu", "tissue"]],
      [["Rôle du cœur?", "Role of the heart?"], ["Pomper le sang", "Pump blood"]],
      [["L'eau entre dans une cellule par…", "Water enters a cell by…"], ["osmose", "osmosis"]],
      [["Organe principal du système nerveux?", "Main organ of the nervous system?"], ["Le cerveau", "The brain"]],
    ],
    tips: [["Observez une pelure d'oignon au microscope ou en ligne.", "Look at onion skin under a microscope or online."], ["Faites un schéma de cellule « en ville » (noyau = mairie).", "Draw a cell as a “city” (nucleus = city hall)."]],
  }),
  chapter("light-optics", ["Lumière et systèmes optiques", "Light and optical systems"], ["Expliquer la réflexion, la réfraction, les lentilles et l'œil.", "Explain reflection, refraction, lenses and the eye."], {
    summary: ["La lumière se réfléchit sur un miroir (angle d'incidence = angle de réflexion) et se réfracte (dévie) en changeant de milieu. Les lentilles convergentes et divergentes forment des images dans les appareils photo, les lunettes et l'œil.", "Light reflects off mirrors (angle of incidence = angle of reflection) and refracts (bends) when changing medium. Converging and diverging lenses form images in cameras, glasses and the eye."],
    mustKnow: [
      ["Loi de la réflexion : angles égaux par rapport à la normale.", "Law of reflection: equal angles with the normal."],
      ["Lentille convergente (convexe) : rassemble les rayons; divergente (concave) : les écarte.", "Converging (convex) lens gathers rays; diverging (concave) spreads them."],
      ["La lumière fait partie du spectre électromagnétique.", "Light is part of the electromagnetic spectrum."],
    ],
    explanation: [
      ["Une paille semble cassée dans l'eau à cause de la réfraction.", "A straw looks bent in water because of refraction."],
      ["La myopie se corrige avec une lentille divergente.", "Near-sightedness is corrected with a diverging lens."],
    ],
    examples: [
      { problem: ["Angle d'incidence 35° : angle de réflexion?", "Angle of incidence 35°: angle of reflection?"], steps: [["Loi de la réflexion.", "Law of reflection."]], answer: same("35°") },
      { problem: ["Quelle lentille dans une loupe?", "Which lens is in a magnifier?"], steps: [["Elle grossit en rassemblant la lumière.", "It magnifies by gathering light."]], answer: ["Convergente", "Converging"] },
    ],
    mistakes: [["Mesurer l'angle à partir de la surface au lieu de la normale.", "Measuring the angle from the surface instead of the normal."], ["Confondre réflexion et réfraction.", "Confusing reflection and refraction."]],
    practice: [
      [["Le cristallin de l'œil est une lentille…", "The eye's lens is…"], ["convergente", "converging"]],
      [["Pourquoi un arc-en-ciel?", "Why a rainbow?"], ["Réfraction et dispersion de la lumière dans les gouttes", "Light refracts and disperses in droplets"]],
      [["Onde plus énergétique : radio ou rayons X?", "More energetic wave: radio or X-rays?"], ["Rayons X", "X-rays"]],
      [["Partie de l'œil qui capte l'image?", "Part of the eye that captures the image?"], ["La rétine", "The retina"]],
      [["Miroir qui agrandit le champ de vision (rétroviseur)?", "Mirror giving a wider view (car mirror)?"], ["Convexe", "Convex"]],
    ],
    tips: [["Faites l'expérience du crayon dans un verre d'eau.", "Try the pencil-in-water experiment."], ["Démontez un vieil appareil photo jetable (sans pile).", "Take apart an old disposable camera (no battery)."]],
  }),
  chapter("mechanical-systems", ["Systèmes mécaniques", "Mechanical systems"], ["Analyser machines, avantage mécanique, travail et efficacité.", "Analyze machines, mechanical advantage, work and efficiency."], {
    summary: ["Un système mécanique combine des machines simples (leviers, engrenages, poulies). L'avantage mécanique compare la force de sortie à la force d'entrée. Le travail est une force sur une distance (W = F × d) et aucune machine n'est efficace à 100 %.", "A mechanical system combines simple machines (levers, gears, pulleys). Mechanical advantage compares output force to input force. Work is force over distance (W = F × d) and no machine is 100% efficient."],
    mustKnow: [
      ["W = F × d (joules = newtons × mètres).", "W = F × d (joules = newtons × metres)."],
      ["AM = force de sortie ÷ force d'entrée.", "MA = output force ÷ input force."],
      ["Efficacité = travail de sortie ÷ travail d'entrée × 100 %.", "Efficiency = output work ÷ input work × 100%."],
    ],
    explanation: [
      ["Un petit engrenage qui entraîne un grand augmente la force mais réduit la vitesse.", "A small gear driving a large one increases force but lowers speed."],
      ["Le frottement transforme une partie de l'énergie en chaleur.", "Friction turns some energy into heat."],
    ],
    examples: [
      { problem: ["Force 50 N sur 4 m : travail?", "Force 50 N over 4 m: work?"], steps: [same("50 × 4")], answer: same("200 J") },
      { problem: ["Entrée 20 N, sortie 80 N : AM?", "Input 20 N, output 80 N: MA?"], steps: [same("80 ÷ 20")], answer: same("4") },
    ],
    mistakes: [["Croire qu'une machine crée de l'énergie.", "Thinking a machine creates energy."], ["Oublier les unités (N, m, J).", "Forgetting units (N, m, J)."]],
    practice: [
      [["F = 10 N, d = 3 m : W?", "F = 10 N, d = 3 m: W?"], same("30 J")],
      [["Sortie 150 J, entrée 200 J : efficacité?", "Output 150 J, input 200 J: efficiency?"], ["75 %", "75%"]],
      [["Nomme un système hydraulique.", "Name a hydraulic system."], ["Pelle mécanique, freins", "Excavator, brakes"]],
      [["Pourquoi huiler une chaîne de vélo?", "Why oil a bike chain?"], ["Réduire le frottement", "Reduce friction"]],
      [["AM d'une poulie simple fixe?", "MA of a single fixed pulley?"], same("1")],
    ],
    tips: [["Examinez les vitesses d'un vélo ensemble.", "Look at bike gears together."], ["Discutez de l'évolution d'une machine (de la charrue au tracteur).", "Discuss how a machine evolved (plough to tractor)."]],
  }),
  chapter("freshwater-saltwater", ["Systèmes d'eau douce et d'eau salée", "Freshwater and saltwater systems"], ["Décrire la répartition de l'eau sur Terre, les glaciers, les océans et la qualité de l'eau.", "Describe water distribution on Earth, glaciers, oceans and water quality."], {
    summary: ["97 % de l'eau sur Terre est salée; la majeure partie de l'eau douce est gelée dans les glaciers. L'eau façonne le paysage (érosion, glaciers) et ses qualités influencent les êtres vivants.", "97% of Earth's water is salt water; most fresh water is frozen in glaciers. Water shapes the land (erosion, glaciers) and its quality affects living things."],
    mustKnow: [
      ["Eau douce disponible : moins de 1 % de toute l'eau.", "Available fresh water: under 1% of all water."],
      ["Les glaciers des Rocheuses alimentent les rivières de l'Alberta.", "Rocky Mountain glaciers feed Alberta's rivers."],
      ["Indicateurs de qualité : oxygène dissous, pH, température, organismes indicateurs.", "Quality indicators: dissolved oxygen, pH, temperature, indicator organisms."],
    ],
    explanation: [
      ["Les marées sont causées par l'attraction de la Lune.", "Tides are caused by the Moon's pull."],
      ["Un bassin versant est la zone dont l'eau s'écoule vers une même rivière.", "A watershed is the area draining into one river."],
    ],
    examples: [
      { problem: ["Où est la plus grande réserve d'eau douce?", "Where is the largest fresh water reserve?"], steps: [["Glaces polaires et glaciers.", "Ice caps and glaciers."]], answer: ["Dans les glaciers", "In glaciers"] },
      { problem: ["Beaucoup de larves de perles (insectes) dans une rivière indiquent…", "Many stonefly larvae in a river indicate…"], steps: [["Elles exigent une eau propre.", "They need clean water."]], answer: ["une bonne qualité d'eau", "good water quality"] },
    ],
    mistakes: [["Croire que l'eau douce est inépuisable.", "Thinking fresh water is unlimited."], ["Confondre marée et vague.", "Confusing tides and waves."]],
    practice: [
      [["Pourcentage d'eau salée sur Terre?", "Percent of Earth's water that is salty?"], ["≈ 97 %", "≈ 97%"]],
      [["Glacier albertain célèbre?", "Famous Alberta glacier?"], ["Le glacier Athabasca", "Athabasca Glacier"]],
      [["Cause des marées?", "Cause of tides?"], ["L'attraction de la Lune", "The Moon's pull"]],
      [["Qu'est-ce qu'un bassin versant?", "What is a watershed?"], ["La zone qui draine l'eau vers une rivière", "The area draining into a river"]],
      [["Un pH de 7 est…", "A pH of 7 is…"], ["neutre", "neutral"]],
    ],
    tips: [["Calculez votre consommation d'eau en une journée.", "Track your family's water use for a day."], ["Visitez une rivière et observez les insectes sous les roches.", "Visit a river and look at insects under rocks."]],
  }),
]);

export const albertaScience9 = science(9, [
  chapter("biological-diversity", ["Diversité biologique", "Biological diversity"], ["Expliquer la biodiversité, la reproduction, l'ADN et l'hérédité.", "Explain biodiversity, reproduction, DNA and inheritance."], {
    summary: ["La biodiversité est la variété des êtres vivants. Elle dépend de la reproduction sexuée (variation) et asexuée (clones), de l'ADN qui porte les gènes, et des choix humains (sélection, conservation).", "Biodiversity is the variety of living things. It depends on sexual reproduction (variation) and asexual reproduction (clones), DNA that carries genes, and human choices (breeding, conservation)."],
    mustKnow: [
      ["Mitose : copies identiques; méiose : cellules sexuelles avec la moitié des chromosomes.", "Mitosis: identical copies; meiosis: sex cells with half the chromosomes."],
      ["Allèles dominants et récessifs déterminent certains caractères.", "Dominant and recessive alleles determine some traits."],
      ["Variation continue (taille) et discontinue (groupe sanguin).", "Continuous (height) and discrete (blood type) variation."],
    ],
    explanation: [
      ["La reproduction sexuée mélange les gènes des deux parents : plus de diversité.", "Sexual reproduction mixes both parents' genes: more diversity."],
      ["La perte d'habitat est la principale menace à la biodiversité.", "Habitat loss is the main threat to biodiversity."],
    ],
    examples: [
      { problem: ["Les fraises qui poussent par stolons : reproduction?", "Strawberries growing from runners: reproduction?"], steps: [["Un seul parent, copie identique.", "One parent, identical copy."]], answer: ["Asexuée", "Asexual"] },
      { problem: ["Parents Bb × Bb (B = yeux bruns dominant). Probabilité yeux bleus?", "Parents Bb × Bb (B = brown, dominant). Chance of blue eyes?"], steps: [["Tableau de Punnett : BB, Bb, Bb, bb.", "Punnett square: BB, Bb, Bb, bb."]], answer: ["1/4 (25 %)", "1/4 (25%)"] },
    ],
    mistakes: [["Croire qu'un caractère dominant est plus fréquent.", "Thinking dominant traits are more common."], ["Confondre gène et chromosome.", "Confusing gene and chromosome."]],
    practice: [
      [["Chromosomes dans une cellule humaine?", "Chromosomes in a human cell?"], same("46")],
      [["Dans un spermatozoïde?", "In a sperm cell?"], same("23")],
      [["Molécule qui porte l'information génétique?", "Molecule carrying genetic information?"], ["ADN (DNA)", "DNA"]],
      [["Avantage de la reproduction asexuée?", "Advantage of asexual reproduction?"], ["Rapide, un seul parent", "Fast, one parent"]],
      [["Nomme une mesure de conservation.", "Name a conservation measure."], ["Parcs protégés, banques de semences", "Protected parks, seed banks"]],
    ],
    tips: [["Comparez des caractères familiaux (lobe d'oreille, langue roulée).", "Compare family traits (earlobes, tongue rolling)."], ["Visitez un parc provincial et comptez les espèces vues.", "Visit a provincial park and count species seen."]],
  }),
  chapter("matter-chemical-change", ["Matière et changements chimiques", "Matter and chemical change"], ["Utiliser le tableau périodique, nommer des composés et reconnaître les réactions chimiques.", "Use the periodic table, name compounds and recognize chemical reactions."], {
    summary: ["Le tableau périodique classe les éléments selon leur numéro atomique. Les éléments se combinent en composés ioniques (métal + non-métal) ou moléculaires (non-métaux). Une réaction chimique produit de nouvelles substances et conserve la masse.", "The periodic table orders elements by atomic number. Elements combine into ionic compounds (metal + non-metal) or molecular compounds (non-metals). A chemical reaction makes new substances and conserves mass."],
    mustKnow: [
      ["Atome : protons (+), neutrons (0) dans le noyau; électrons (−) autour.", "Atom: protons (+) and neutrons (0) in the nucleus; electrons (−) around it."],
      ["NaCl : chlorure de sodium (ionique); CO₂ : dioxyde de carbone (moléculaire).", "NaCl: sodium chloride (ionic); CO₂: carbon dioxide (molecular)."],
      ["Indices de réaction : gaz, précipité, changement de couleur, chaleur ou lumière.", "Signs of reaction: gas, precipitate, colour change, heat or light."],
    ],
    explanation: [
      ["Loi de conservation de la masse : masse des réactifs = masse des produits.", "Conservation of mass: mass of reactants = mass of products."],
      ["Les métaux sont à gauche du tableau; les non-métaux à droite.", "Metals are on the left of the table; non-metals on the right."],
    ],
    examples: [
      { problem: ["Nomme MgO.", "Name MgO."], steps: [["Métal + non-métal : ionique, terminaison « -ure » ou « oxyde ».", "Metal + non-metal: ionic, ends in “-ide”."]], answer: ["Oxyde de magnésium", "Magnesium oxide"] },
      { problem: ["10 g de réactifs donnent combien de produits (système fermé)?", "10 g of reactants give how much product (closed system)?"], steps: [["La masse est conservée.", "Mass is conserved."]], answer: same("10 g") },
    ],
    mistakes: [["Confondre changement physique (fonte) et chimique (combustion).", "Confusing physical (melting) and chemical (burning) change."], ["Ignorer les gaz quand on mesure la masse.", "Ignoring gases when measuring mass."]],
    practice: [
      [["Symbole du sodium?", "Symbol for sodium?"], same("Na")],
      [["H₂O est ionique ou moléculaire?", "Is H₂O ionic or molecular?"], ["Moléculaire", "Molecular"]],
      [["Rouille : changement physique ou chimique?", "Rusting: physical or chemical change?"], ["Chimique", "Chemical"]],
      [["Charge d'un électron?", "Charge of an electron?"], ["Négative", "Negative"]],
      [["Nomme KCl.", "Name KCl."], ["Chlorure de potassium", "Potassium chloride"]],
    ],
    tips: [["Faites réagir vinaigre et bicarbonate dans un sac fermé, puis pesez.", "React vinegar and baking soda in a sealed bag, then weigh it."], ["Utilisez une appli de tableau périodique interactif.", "Use an interactive periodic table app."]],
  }),
  chapter("environmental-chemistry", ["Chimie de l'environnement", "Environmental chemistry"], ["Évaluer les substances dans l'environnement, les acides et bases et la pollution.", "Assess substances in the environment, acids and bases and pollution."], {
    summary: ["Les substances chimiques circulent dans l'air, l'eau et le sol. Le pH mesure l'acidité. Certains polluants (pluies acides, pesticides, métaux lourds) s'accumulent dans les chaînes alimentaires (bioamplification).", "Chemicals move through air, water and soil. pH measures acidity. Some pollutants (acid rain, pesticides, heavy metals) build up in food chains (biomagnification)."],
    mustKnow: [
      ["pH < 7 acide; 7 neutre; > 7 basique.", "pH < 7 acidic; 7 neutral; > 7 basic."],
      ["Neutralisation : acide + base → sel + eau.", "Neutralization: acid + base → salt + water."],
      ["Bioamplification : concentration qui augmente à chaque niveau trophique.", "Biomagnification: concentration rising at each trophic level."],
    ],
    explanation: [
      ["Les émissions de SO₂ et NOₓ forment des pluies acides.", "SO₂ and NOₓ emissions form acid rain."],
      ["La dose et la toxicité (DL50) déterminent le danger d'une substance.", "Dose and toxicity (LD50) determine a substance's danger."],
    ],
    examples: [
      { problem: ["Le vinaigre a un pH de 3. Il est…", "Vinegar has a pH of 3. It is…"], steps: [same("3 < 7")], answer: ["acide", "acidic"] },
      { problem: ["Pourquoi les aigles étaient-ils touchés par le DDT?", "Why were eagles affected by DDT?"], steps: [["Au sommet de la chaîne, le DDT s'y concentre.", "At the top of the chain, DDT concentrates."]], answer: ["Bioamplification", "Biomagnification"] },
    ],
    mistakes: [["Croire qu'un produit naturel est toujours sans danger.", "Thinking natural products are always safe."], ["Penser qu'un pH de 1 est plus basique que 6.", "Thinking pH 1 is more basic than 6."]],
    practice: [
      [["pH de l'eau pure?", "pH of pure water?"], same("7")],
      [["Le savon est plutôt…", "Soap is usually…"], ["basique", "basic"]],
      [["Comment réduire l'acidité d'un lac?", "How to reduce a lake's acidity?"], ["Ajouter du calcaire (chaux)", "Add limestone (lime)"]],
      [["Gaz responsables des pluies acides?", "Gases causing acid rain?"], same("SO₂, NOₓ")],
      [["Organisme le plus touché par la bioamplification?", "Organism most affected by biomagnification?"], ["Le prédateur au sommet", "The top predator"]],
    ],
    tips: [["Testez le pH de liquides avec du jus de chou rouge.", "Test the pH of liquids with red cabbage juice."], ["Lisez ensemble les symboles de danger des produits ménagers.", "Read hazard symbols on household products together."]],
  }),
  chapter("electrical-principles", ["Principes électriques et technologies", "Electrical principles and technologies"], ["Utiliser la loi d'Ohm, analyser des circuits et l'efficacité énergétique.", "Use Ohm's law, analyze circuits and energy efficiency."], {
    summary: ["Le courant (I, en ampères) circule quand une tension (V, en volts) pousse les électrons à travers une résistance (R, en ohms). La loi d'Ohm relie les trois : V = I × R. La puissance (P = V × I) et l'énergie consommée déterminent le coût.", "Current (I, amperes) flows when voltage (V, volts) pushes electrons through resistance (R, ohms). Ohm's law links them: V = I × R. Power (P = V × I) and energy used determine cost."],
    mustKnow: [
      ["V = I × R.", "V = I × R."],
      ["P = V × I (watts); E = P × t (kWh).", "P = V × I (watts); E = P × t (kWh)."],
      ["Efficacité = énergie utile ÷ énergie fournie.", "Efficiency = useful energy ÷ energy input."],
    ],
    explanation: [
      ["En série, les résistances s'additionnent; en parallèle, la résistance totale diminue.", "In series resistances add; in parallel total resistance drops."],
      ["Une ampoule DEL est plus efficace qu'une incandescente (moins de chaleur perdue).", "An LED bulb is more efficient than incandescent (less heat lost)."],
    ],
    examples: [
      { problem: ["I = 2 A, R = 6 Ω : V?", "I = 2 A, R = 6 Ω: V?"], steps: [same("V = 2 × 6")], answer: same("12 V") },
      { problem: ["Un appareil de 1 500 W fonctionne 2 h. Énergie?", "A 1,500 W device runs 2 h. Energy?"], steps: [["1,5 kW × 2 h", "1.5 kW × 2 h"]], answer: same("3 kWh") },
    ],
    mistakes: [["Mélanger W et kWh.", "Mixing up W and kWh."], ["Croire que le courant est « consommé » dans le circuit.", "Thinking current is “used up” in the circuit."]],
    practice: [
      [["V = 9 V, R = 3 Ω : I?", "V = 9 V, R = 3 Ω: I?"], same("3 A")],
      [["V = 120 V, I = 0,5 A : P?", "V = 120 V, I = 0.5 A: P?"], same("60 W")],
      [["Résistances 4 Ω et 6 Ω en série : total?", "4 Ω and 6 Ω in series: total?"], same("10 Ω")],
      [["Énergie utile 30 J sur 100 J : efficacité?", "30 J useful of 100 J: efficiency?"], ["30 %", "30%"]],
      [["Nomme une source d'électricité renouvelable en Alberta.", "Name a renewable electricity source in Alberta."], ["Éolien, solaire", "Wind, solar"]],
    ],
    tips: [["Lisez une facture d'électricité ensemble (kWh).", "Read an electricity bill together (kWh)."], ["Comparez la puissance d'appareils de la maison.", "Compare the wattage of home appliances."]],
  }),
  chapter("space-exploration", ["L'exploration spatiale", "Space exploration"], ["Décrire l'univers, les technologies spatiales et les défis de l'exploration.", "Describe the universe, space technologies and the challenges of exploration."], {
    summary: ["L'univers contient des galaxies, des étoiles et des planètes. Les humains l'explorent avec des télescopes, des sondes, des satellites et des missions habitées. Le Canada y contribue (Canadarm, astronautes, satellites RADARSAT).", "The universe holds galaxies, stars and planets. Humans explore it with telescopes, probes, satellites and crewed missions. Canada contributes (Canadarm, astronauts, RADARSAT satellites)."],
    mustKnow: [
      ["Année-lumière : distance parcourue par la lumière en un an.", "Light-year: the distance light travels in a year."],
      ["Cycle de vie des étoiles : nébuleuse → étoile → géante → naine blanche ou supernova.", "Star life cycle: nebula → star → giant → white dwarf or supernova."],
      ["Satellites : communication, GPS, météo, observation de la Terre.", "Satellites: communication, GPS, weather, Earth observation."],
    ],
    explanation: [
      ["Dans l'espace, il faut protéger les astronautes du vide, des radiations et de l'apesanteur.", "In space, astronauts must be protected from vacuum, radiation and weightlessness."],
      ["La triangulation et la parallaxe permettent de mesurer des distances.", "Triangulation and parallax measure distances."],
    ],
    examples: [
      { problem: ["Pourquoi utilise-t-on les années-lumière?", "Why use light-years?"], steps: [["Les distances sont immenses.", "Distances are huge."]], answer: ["Les kilomètres seraient trop grands", "Kilometres would be too large"] },
      { problem: ["Contribution canadienne à la Station spatiale?", "Canada's contribution to the Space Station?"], steps: [["Un bras robotisé.", "A robotic arm."]], answer: same("Canadarm2") },
    ],
    mistakes: [["Confondre système solaire et galaxie.", "Confusing solar system and galaxy."], ["Croire qu'il n'y a aucune gravité dans l'espace.", "Thinking there is no gravity in space."]],
    practice: [
      [["Notre galaxie?", "Our galaxy?"], ["La Voie lactée", "The Milky Way"]],
      [["Instrument pour voir les étoiles lointaines?", "Tool to see distant stars?"], ["Le télescope", "The telescope"]],
      [["Un usage du GPS?", "A use of GPS?"], ["Navigation", "Navigation"]],
      [["Fin d'une étoile très massive?", "End of a very massive star?"], ["Supernova (puis étoile à neutrons ou trou noir)", "Supernova (then neutron star or black hole)"]],
      [["Un défi des longues missions?", "A challenge of long missions?"], ["Perte osseuse, radiations, isolement", "Bone loss, radiation, isolation"]],
    ],
    tips: [["Observez le ciel loin des lumières de la ville (aurores!).", "Stargaze away from city lights (auroras!)."], ["Suivez la Station spatiale avec une appli.", "Track the Space Station with an app."]],
  }),
]);
