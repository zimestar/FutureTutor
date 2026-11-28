import { chapter, course, gradeLevel, LEARNALBERTA_HOME, same, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";

/**
 * LIBRARY-3 — Alberta Science, Grades 1–6. Alberta is moving elementary
 * science to a new K–6 program; chapter goals stay at the level of ideas both
 * programs share. Draft sheets.
 */

const status: Pair = [
  "Sciences au primaire : l'Alberta déploie un nouveau programme de la maternelle à la 6e année. Vérifiez sur LearnAlberta la version suivie par l'école.",
  "Elementary science: Alberta is rolling out a new Kindergarten to Grade 6 program. Check LearnAlberta for the version your school follows.",
];

function scienceCourse(grade: number, strands: { title: Pair; chapters: LibraryChapter[] }[]) {
  return course({
    slug: `science-${grade}`,
    subject: "science",
    grade,
    title: [`Sciences ${gradeLevel(grade)[0]}`, `Grade ${grade} Science`],
    level: gradeLevel(grade),
    officialName: [`Science (K–6), Grade ${grade}`, `Science (K–6), Grade ${grade}`],
    officialStatus: status,
    officialUrl: LEARNALBERTA_HOME,
    strands,
  });
}

export const albertaScience1 = scienceCourse(1, [
  {
    title: ["Les êtres vivants", "Living things"],
    chapters: [
      chapter("living-things-senses", ["Les êtres vivants et nos sens", "Living things and our senses"], ["Distinguer le vivant du non-vivant et utiliser ses cinq sens pour observer.", "Tell living from non-living things and use the five senses to observe."], {
        summary: ["Un être vivant grandit, a besoin de nourriture, d'eau et d'air, et peut se reproduire. Pour observer le monde, on utilise nos cinq sens : la vue, l'ouïe, le toucher, l'odorat et le goût.", "A living thing grows, needs food, water and air, and can reproduce. To observe the world we use our five senses: sight, hearing, touch, smell and taste."],
        mustKnow: [
          ["Les plantes et les animaux sont vivants; une roche ne l'est pas.", "Plants and animals are living; a rock is not."],
          ["Chaque sens est lié à une partie du corps : yeux, oreilles, peau, nez, langue.", "Each sense is linked to a body part: eyes, ears, skin, nose, tongue."],
          ["On ne goûte jamais une chose inconnue pour l'observer.", "Never taste something unknown to observe it."],
        ],
        explanation: [
          ["Pour décider si une chose est vivante, on se demande : grandit-elle? mange-t-elle? respire-t-elle?", "To decide whether something is alive, ask: does it grow? eat? breathe?"],
          ["Décrire avec ses sens, c'est dire la couleur, la forme, la texture, le son ou l'odeur.", "Describing with the senses means telling colour, shape, texture, sound or smell."],
        ],
        examples: [
          { problem: ["Un arbre est-il vivant?", "Is a tree alive?"], steps: [["Il grandit, a besoin d'eau et de lumière.", "It grows and needs water and light."]], answer: ["Oui", "Yes"] },
          { problem: ["Quel sens utilise-t-on pour savoir si une pomme est lisse?", "Which sense tells whether an apple is smooth?"], steps: [["La texture se sent avec la peau.", "Texture is felt with the skin."]], answer: ["Le toucher", "Touch"] },
        ],
        mistakes: [
          ["Croire qu'une chose qui bouge (une voiture) est vivante.", "Thinking something that moves (a car) is alive."],
          ["Penser que les plantes ne sont pas vivantes parce qu'elles ne bougent pas.", "Thinking plants are not alive because they do not move."],
        ],
        practice: [
          [["Un chat est-il vivant?", "Is a cat alive?"], ["Oui", "Yes"]],
          [["Un nuage est-il vivant?", "Is a cloud alive?"], ["Non", "No"]],
          [["Avec quoi entend-on?", "What do we hear with?"], ["Les oreilles", "Our ears"]],
          [["Nomme deux besoins d'une plante.", "Name two needs of a plant."], ["L'eau et la lumière", "Water and light"]],
          [["Quel sens nous aide à sentir une fleur?", "Which sense helps us smell a flower?"], ["L'odorat", "Smell"]],
        ],
        tips: [
          ["Faites une promenade « cinq sens » et nommez une chose par sens.", "Take a “five senses” walk and name one thing per sense."],
          ["Triez des images en « vivant » et « non vivant ».", "Sort pictures into “living” and “non-living”."],
        ],
      }),
      chapter("seasons-weather", ["Les saisons et la météo", "Seasons and weather"], ["Décrire les changements de saison et de météo et leurs effets sur les êtres vivants.", "Describe seasonal and weather changes and their effects on living things."], {
        summary: ["L'Alberta connaît quatre saisons. La température, la longueur du jour et la météo changent, et les plantes, les animaux et les humains s'adaptent.", "Alberta has four seasons. Temperature, day length and weather change, and plants, animals and people adapt."],
        mustKnow: [
          ["Les quatre saisons : printemps, été, automne, hiver.", "The four seasons: spring, summer, fall, winter."],
          ["La météo décrit le temps qu'il fait aujourd'hui : soleil, pluie, neige, vent.", "Weather describes today's conditions: sun, rain, snow, wind."],
          ["Certains animaux migrent, hibernent ou changent de pelage en hiver.", "Some animals migrate, hibernate or change their coat in winter."],
        ],
        explanation: [
          ["En été les jours sont longs et chauds; en hiver ils sont courts et froids.", "In summer days are long and warm; in winter they are short and cold."],
          ["On s'habille selon la météo pour rester en sécurité.", "We dress for the weather to stay safe."],
        ],
        examples: [
          { problem: ["En quelle saison les feuilles tombent-elles?", "In which season do leaves fall?"], steps: [["Les arbres se préparent pour l'hiver.", "Trees get ready for winter."]], answer: ["L'automne", "Fall"] },
          { problem: ["Que fait l'ours en hiver?", "What does a bear do in winter?"], steps: [["Il dort longtemps dans sa tanière.", "It sleeps for a long time in its den."]], answer: ["Il hiberne", "It hibernates"] },
        ],
        mistakes: [
          ["Confondre une journée de pluie (météo) et une saison.", "Mixing up a rainy day (weather) with a season."],
          ["Croire que tous les oiseaux restent l'hiver.", "Thinking all birds stay for winter."],
        ],
        practice: [
          [["Quelle saison vient après le printemps?", "Which season comes after spring?"], ["L'été", "Summer"]],
          [["Que porte-t-on par −20 °C?", "What do we wear at −20 °C?"], ["Manteau, tuque, mitaines", "Coat, toque, mittens"]],
          [["Nomme un animal qui migre.", "Name an animal that migrates."], ["L'oie du Canada", "The Canada goose"]],
          [["Quand les jours sont-ils les plus longs?", "When are days the longest?"], ["En été", "In summer"]],
          [["Qu'est-ce qu'un thermomètre mesure?", "What does a thermometer measure?"], ["La température", "Temperature"]],
        ],
        tips: [
          ["Tenez un calendrier météo avec des dessins chaque matin.", "Keep a weather calendar with drawings each morning."],
          ["Observez le même arbre à chaque saison et prenez une photo.", "Photograph the same tree each season."],
        ],
      }),
    ],
  },
  {
    title: ["La matière et les objets", "Matter and objects"],
    chapters: [
      chapter("materials", ["Les matériaux et les objets", "Materials and objects"], ["Identifier les matériaux dont sont faits les objets et leurs propriétés.", "Identify what objects are made of and the properties of materials."], {
        summary: ["Les objets sont faits de matériaux comme le bois, le métal, le plastique, le verre ou le tissu. Chaque matériau a des propriétés : dur ou mou, lourd ou léger, transparent ou non, imperméable ou non.", "Objects are made of materials such as wood, metal, plastic, glass or fabric. Each material has properties: hard or soft, heavy or light, see-through or not, waterproof or not."],
        mustKnow: [
          ["On choisit un matériau selon l'usage : un imperméable doit repousser l'eau.", "A material is chosen for its use: a raincoat must keep water out."],
          ["Certains matériaux sont naturels (bois, laine), d'autres fabriqués (plastique).", "Some materials are natural (wood, wool), others are made (plastic)."],
          ["On peut réutiliser et recycler de nombreux matériaux.", "Many materials can be reused and recycled."],
        ],
        explanation: [
          ["On teste un matériau : le plier, le mouiller, regarder à travers.", "Test a material: bend it, wet it, look through it."],
          ["Un même objet peut exister en plusieurs matériaux (cuillère en bois ou en métal).", "The same object can come in several materials (wooden or metal spoon)."],
        ],
        examples: [
          { problem: ["Pourquoi une fenêtre est-elle en verre?", "Why is a window made of glass?"], steps: [["Le verre laisse passer la lumière.", "Glass lets light through."]], answer: ["Parce qu'il est transparent", "Because it is transparent"] },
          { problem: ["Quel matériau est le meilleur pour un bateau-jouet : papier ou plastique?", "Which is best for a toy boat: paper or plastic?"], steps: [["Le papier absorbe l'eau.", "Paper soaks up water."]], answer: ["Le plastique", "Plastic"] },
        ],
        mistakes: [
          ["Confondre l'objet (une chaise) et le matériau (le bois).", "Confusing the object (a chair) with the material (wood)."],
          ["Penser qu'un objet lourd est toujours en métal.", "Thinking heavy objects are always metal."],
        ],
        practice: [
          [["De quoi est fait un chandail de laine?", "What is a wool sweater made of?"], ["De laine (naturelle)", "Wool (natural)"]],
          [["Nomme un matériau transparent.", "Name a see-through material."], ["Le verre", "Glass"]],
          [["Le métal est-il dur ou mou?", "Is metal hard or soft?"], ["Dur", "Hard"]],
          [["Un parapluie doit être…", "An umbrella must be…"], ["imperméable", "waterproof"]],
          [["Nomme un objet qu'on peut recycler.", "Name an object that can be recycled."], ["Une bouteille en plastique, une canette…", "A plastic bottle, a can…"]],
        ],
        tips: [
          ["Faites une chasse aux matériaux dans la maison.", "Go on a materials hunt around the house."],
          ["Testez ensemble quels objets flottent ou coulent.", "Test together which objects float or sink."],
        ],
      }),
    ],
  },
]);

export const albertaScience2 = scienceCourse(2, [
  {
    title: ["La matière et l'énergie", "Matter and energy"],
    chapters: [
      chapter("states-of-water", ["Les états de l'eau", "States of water"], ["Décrire l'eau à l'état solide, liquide et gazeux et ses changements.", "Describe water as a solid, liquid and gas and how it changes."], {
        summary: ["L'eau existe sous trois états : solide (glace), liquide (eau) et gazeux (vapeur). La chaleur la fait fondre ou s'évaporer; le froid la fait geler ou se condenser.", "Water exists in three states: solid (ice), liquid (water) and gas (vapour). Heat makes it melt or evaporate; cold makes it freeze or condense."],
        mustKnow: [
          ["Fusion : solide → liquide. Solidification (gel) : liquide → solide.", "Melting: solid → liquid. Freezing: liquid → solid."],
          ["Évaporation : liquide → gaz. Condensation : gaz → liquide.", "Evaporation: liquid → gas. Condensation: gas → liquid."],
          ["L'eau gèle à 0 °C et bout à 100 °C.", "Water freezes at 0 °C and boils at 100 °C."],
        ],
        explanation: [
          ["Une flaque disparaît au soleil : l'eau s'évapore dans l'air.", "A puddle disappears in the sun: the water evaporates into the air."],
          ["Des gouttes se forment sur un verre froid : la vapeur de l'air se condense.", "Drops form on a cold glass: water vapour in the air condenses."],
        ],
        examples: [
          { problem: ["Un glaçon laissé sur la table devient…", "An ice cube left on the table becomes…"], steps: [["La chaleur de la pièce le fait fondre.", "The room's warmth melts it."]], answer: ["de l'eau liquide", "liquid water"] },
          { problem: ["Pourquoi le miroir de la salle de bain est-il embué?", "Why is the bathroom mirror foggy?"], steps: [["La vapeur chaude touche le miroir froid.", "Warm vapour touches the cold mirror."]], answer: ["Condensation", "Condensation"] },
        ],
        mistakes: [
          ["Croire que l'eau évaporée disparaît pour toujours.", "Thinking evaporated water is gone forever."],
          ["Confondre fusion et évaporation.", "Mixing up melting and evaporation."],
        ],
        practice: [
          [["Glace → eau : comment s'appelle ce changement?", "Ice → water: what is this change called?"], ["La fusion", "Melting"]],
          [["À quelle température l'eau gèle-t-elle?", "At what temperature does water freeze?"], same("0 °C")],
          [["Nomme l'état gazeux de l'eau.", "Name water's gas state."], ["La vapeur d'eau", "Water vapour"]],
          [["Le linge sèche sur la corde grâce à…", "Laundry dries on the line because of…"], ["l'évaporation", "evaporation"]],
          [["Eau → glace : changement?", "Water → ice: change?"], ["La solidification (gel)", "Freezing"]],
        ],
        tips: [
          ["Mettez un verre d'eau au congélateur et observez-le toutes les heures.", "Put a glass of water in the freezer and check it every hour."],
          ["Observez la buée sur une vitre en hiver.", "Look at condensation on a window in winter."],
        ],
      }),
      chapter("magnets", ["Les aimants", "Magnets"], ["Explorer l'attraction et la répulsion des aimants et les objets qu'ils attirent.", "Explore how magnets attract and repel and which objects they attract."], {
        summary: ["Un aimant attire certains métaux comme le fer et l'acier. Chaque aimant a deux pôles, nord et sud : des pôles contraires s'attirent, des pôles pareils se repoussent.", "A magnet attracts some metals such as iron and steel. Every magnet has two poles, north and south: opposite poles attract, like poles repel."],
        mustKnow: [
          ["Les aimants n'attirent pas le bois, le plastique, le papier ni l'aluminium.", "Magnets do not attract wood, plastic, paper or aluminium."],
          ["Nord-sud s'attirent; nord-nord ou sud-sud se repoussent.", "North–south attract; north–north or south–south repel."],
          ["La force magnétique agit à travers certains matériaux, comme le papier.", "Magnetic force works through some materials, such as paper."],
        ],
        explanation: [
          ["Une boussole contient une petite aiguille aimantée qui pointe vers le nord.", "A compass holds a small magnetized needle that points north."],
          ["Plus on est près de l'aimant, plus la force est grande.", "The closer to the magnet, the stronger the force."],
        ],
        examples: [
          { problem: ["Un trombone en acier est-il attiré?", "Is a steel paper clip attracted?"], steps: [["L'acier contient du fer.", "Steel contains iron."]], answer: ["Oui", "Yes"] },
          { problem: ["Deux pôles nord face à face :", "Two north poles facing each other:"], steps: [["Pôles pareils.", "Like poles."]], answer: ["Ils se repoussent", "They repel"] },
        ],
        mistakes: [
          ["Croire que tous les métaux sont attirés (les canettes d'aluminium ne le sont pas).", "Thinking all metals are attracted (aluminium cans are not)."],
          ["Penser que l'aimant ne fonctionne qu'en le touchant.", "Thinking a magnet only works by touching."],
        ],
        practice: [
          [["Un clou en fer est-il attiré?", "Is an iron nail attracted?"], ["Oui", "Yes"]],
          [["Une gomme à effacer est-elle attirée?", "Is an eraser attracted?"], ["Non", "No"]],
          [["Nord et sud :", "North and south:"], ["s'attirent", "attract"]],
          [["Combien de pôles a un aimant?", "How many poles does a magnet have?"], same("2")],
          [["Quel outil utilise un aimant pour s'orienter?", "Which tool uses a magnet to find direction?"], ["La boussole", "A compass"]],
        ],
        tips: [
          ["Faites deviner, puis tester, quels objets sont attirés par un aimant de frigo.", "Have your child predict, then test, which objects a fridge magnet attracts."],
          ["Fabriquez une canne à pêche avec un aimant et des trombones.", "Make a fishing rod with a magnet and paper clips."],
        ],
      }),
    ],
  },
  {
    title: ["Les êtres vivants et la Terre", "Living things and Earth"],
    chapters: [
      chapter("animal-life-cycles", ["Le cycle de vie des animaux", "Animal life cycles"], ["Décrire les étapes de la vie d'animaux comme le papillon et la grenouille.", "Describe the life stages of animals such as the butterfly and frog."], {
        summary: ["Tous les animaux naissent, grandissent, se reproduisent et meurent. Certains changent beaucoup de forme : le papillon passe par l'œuf, la chenille, la chrysalide et l'adulte.", "All animals are born, grow, reproduce and die. Some change shape a lot: a butterfly goes from egg to caterpillar to chrysalis to adult."],
        mustKnow: [
          ["Papillon : œuf → chenille → chrysalide → papillon.", "Butterfly: egg → caterpillar → chrysalis → butterfly."],
          ["Grenouille : œuf → têtard → grenouille.", "Frog: egg → tadpole → frog."],
          ["Les mammifères naissent souvent vivants et boivent le lait de leur mère.", "Mammals are usually born alive and drink their mother's milk."],
        ],
        explanation: [
          ["La métamorphose est un grand changement de forme pendant la vie.", "Metamorphosis is a big change of form during life."],
          ["Un cycle se répète : l'adulte pond des œufs et tout recommence.", "A cycle repeats: the adult lays eggs and it starts again."],
        ],
        examples: [
          { problem: ["Quelle étape vient après le têtard?", "Which stage comes after the tadpole?"], steps: [["Le têtard perd sa queue et a des pattes.", "The tadpole loses its tail and grows legs."]], answer: ["La grenouille", "The frog"] },
          { problem: ["Un chiot naît-il d'un œuf?", "Is a puppy born from an egg?"], steps: [["Le chien est un mammifère.", "A dog is a mammal."]], answer: ["Non, il naît vivant", "No, it is born alive"] },
        ],
        mistakes: [
          ["Mettre la chrysalide avant la chenille.", "Putting the chrysalis before the caterpillar."],
          ["Croire que tous les bébés animaux ressemblent à leurs parents.", "Thinking all baby animals look like their parents."],
        ],
        practice: [
          [["Première étape du papillon?", "First stage of a butterfly?"], ["L'œuf", "The egg"]],
          [["Bébé grenouille?", "Baby frog?"], ["Le têtard", "The tadpole"]],
          [["Nomme un animal qui pond des œufs.", "Name an animal that lays eggs."], ["La poule", "A chicken"]],
          [["Que mange une chenille?", "What does a caterpillar eat?"], ["Des feuilles", "Leaves"]],
          [["Le changement de forme s'appelle…", "The change of form is called…"], ["la métamorphose", "metamorphosis"]],
        ],
        tips: [
          ["Observez des têtards dans un étang au printemps (sans les déranger).", "Watch tadpoles in a pond in spring (without disturbing them)."],
          ["Dessinez ensemble un cycle de vie en cercle.", "Draw a life cycle as a circle together."],
        ],
      }),
    ],
  },
]);

export const albertaScience3 = scienceCourse(3, [
  {
    title: ["Forces et énergie", "Forces and energy"],
    chapters: [
      chapter("forces-motion", ["Forces et mouvement", "Forces and motion"], ["Décrire comment pousser et tirer font bouger, arrêter ou dévier des objets.", "Describe how pushes and pulls make objects move, stop or change direction."], {
        summary: ["Une force est une poussée ou une traction. Elle peut mettre un objet en mouvement, l'arrêter, changer sa direction ou sa forme. La gravité tire tout vers le sol; le frottement ralentit les objets.", "A force is a push or a pull. It can start an object moving, stop it, change its direction or shape. Gravity pulls everything down; friction slows things down."],
        mustKnow: [
          ["Plus la force est grande, plus l'effet est grand.", "The bigger the force, the bigger the effect."],
          ["La gravité attire les objets vers la Terre.", "Gravity pulls objects towards Earth."],
          ["Le frottement est plus grand sur une surface rugueuse.", "Friction is greater on rough surfaces."],
        ],
        explanation: [
          ["Une balle roule plus loin sur la glace que sur l'herbe : moins de frottement.", "A ball rolls farther on ice than on grass: less friction."],
          ["Un objet lourd demande une plus grande force pour bouger.", "A heavy object needs a bigger force to move."],
        ],
        examples: [
          { problem: ["Pourquoi une pomme tombe-t-elle de l'arbre?", "Why does an apple fall from the tree?"], steps: [["La Terre l'attire.", "Earth pulls on it."]], answer: ["La gravité", "Gravity"] },
          { problem: ["Pourquoi met-on du sable sur la glace?", "Why do we put sand on ice?"], steps: [["Le sable rend la surface rugueuse.", "Sand makes the surface rough."]], answer: ["Pour augmenter le frottement", "To increase friction"] },
        ],
        mistakes: [
          ["Croire qu'un objet s'arrête « tout seul » sans force (c'est le frottement qui l'arrête).", "Thinking an object stops “by itself” (friction stops it)."],
          ["Penser que la gravité n'agit que sur les objets lourds.", "Thinking gravity only acts on heavy objects."],
        ],
        practice: [
          [["Ouvrir un tiroir : pousser ou tirer?", "Opening a drawer: push or pull?"], ["Tirer", "Pull"]],
          [["Quelle force ralentit un traîneau?", "Which force slows a sled?"], ["Le frottement", "Friction"]],
          [["Quelle force fait redescendre un ballon lancé?", "Which force brings a thrown ball down?"], ["La gravité", "Gravity"]],
          [["Où une voiture-jouet va-t-elle le plus loin : tapis ou plancher?", "Where does a toy car go farther: carpet or floor?"], ["Le plancher", "The floor"]],
          [["Une force peut-elle changer la forme d'un objet?", "Can a force change an object's shape?"], ["Oui (écraser de la pâte à modeler)", "Yes (squashing play dough)"]],
        ],
        tips: [
          ["Faites des courses de voitures-jouets sur différentes surfaces.", "Race toy cars on different surfaces."],
          ["Demandez « pousser ou tirer? » pendant les tâches ménagères.", "Ask “push or pull?” during chores."],
        ],
      }),
    ],
  },
  {
    title: ["Vivant et Terre", "Living things and Earth"],
    chapters: [
      chapter("plant-growth", ["La croissance des plantes", "Plant growth"], ["Décrire les besoins et les parties des plantes et leur cycle de vie.", "Describe plants' needs, parts and life cycle."], {
        summary: ["Une plante a besoin de lumière, d'eau, d'air et de nutriments du sol. Ses racines absorbent l'eau, la tige la transporte, les feuilles fabriquent la nourriture et la fleur produit des graines.", "A plant needs light, water, air and nutrients from soil. Roots take in water, the stem carries it, leaves make food and the flower makes seeds."],
        mustKnow: [
          ["Parties : racine, tige, feuille, fleur, graine.", "Parts: root, stem, leaf, flower, seed."],
          ["Cycle : graine → germination → plante → fleur → nouvelles graines.", "Cycle: seed → sprout → plant → flower → new seeds."],
          ["Les feuilles utilisent la lumière pour fabriquer la nourriture de la plante.", "Leaves use light to make the plant's food."],
        ],
        explanation: [
          ["Une plante dans le noir devient pâle et faible.", "A plant kept in the dark becomes pale and weak."],
          ["Les abeilles transportent le pollen d'une fleur à l'autre (pollinisation).", "Bees carry pollen from flower to flower (pollination)."],
        ],
        examples: [
          { problem: ["Quelle partie absorbe l'eau?", "Which part takes in water?"], steps: [["Elle est sous la terre.", "It is underground."]], answer: ["Les racines", "The roots"] },
          { problem: ["Une plante placée dans un placard deux semaines :", "A plant kept in a closet for two weeks:"], steps: [["Pas de lumière.", "No light."]], answer: ["Elle jaunit et s'affaiblit", "It turns yellow and weak"] },
        ],
        mistakes: [
          ["Croire que les plantes « mangent » la terre.", "Thinking plants “eat” soil."],
          ["Oublier que l'air est un besoin.", "Forgetting air is a need."],
        ],
        practice: [
          [["Nomme 3 besoins d'une plante.", "Name 3 plant needs."], ["Lumière, eau, air (et nutriments)", "Light, water, air (and nutrients)"]],
          [["Quelle partie produit les graines?", "Which part makes seeds?"], ["La fleur", "The flower"]],
          [["Que transporte la tige?", "What does the stem carry?"], ["L'eau et les nutriments", "Water and nutrients"]],
          [["Comment s'appelle le début de la pousse d'une graine?", "What is a seed starting to grow called?"], ["La germination", "Germination"]],
          [["Quel insecte aide à la pollinisation?", "Which insect helps pollination?"], ["L'abeille", "The bee"]],
        ],
        tips: [
          ["Faites germer un haricot dans un sac transparent avec du coton humide.", "Sprout a bean in a clear bag with damp cotton."],
          ["Comparez deux plantes, l'une au soleil, l'autre à l'ombre.", "Compare two plants, one in the sun, one in the shade."],
        ],
      }),
      chapter("rocks-minerals", ["Roches, minéraux et sols", "Rocks, minerals and soils"], ["Classer des roches et des sols selon leurs propriétés.", "Classify rocks and soils by their properties."], {
        summary: ["Les roches sont faites de minéraux. On les classe par couleur, dureté, texture et brillance. Le sol est un mélange de petits morceaux de roche, d'eau, d'air et de restes de plantes et d'animaux.", "Rocks are made of minerals. They are classified by colour, hardness, texture and lustre. Soil is a mix of tiny rock pieces, water, air and the remains of plants and animals."],
        mustKnow: [
          ["Test de dureté : un minéral dur raye un minéral plus mou.", "Hardness test: a hard mineral scratches a softer one."],
          ["Sable, limon et argile sont des tailles de particules de sol.", "Sand, silt and clay are sizes of soil particles."],
          ["L'humus (matière décomposée) rend le sol fertile.", "Humus (decayed matter) makes soil fertile."],
        ],
        explanation: [
          ["L'eau et le vent cassent lentement les roches : c'est l'érosion.", "Water and wind slowly break rocks down: that is erosion."],
          ["Un sol sableux laisse passer l'eau vite; un sol argileux la garde.", "Sandy soil drains fast; clay soil holds water."],
        ],
        examples: [
          { problem: ["Une roche raye le verre. Est-elle dure ou molle?", "A rock scratches glass. Hard or soft?"], steps: [["Elle est plus dure que le verre.", "It is harder than glass."]], answer: ["Dure", "Hard"] },
          { problem: ["Quel sol est le meilleur pour un jardin?", "Which soil is best for a garden?"], steps: [["Il faut des nutriments et garder un peu d'eau.", "It needs nutrients and to hold some water."]], answer: ["Un sol riche en humus (terreau)", "Soil rich in humus (loam)"] },
        ],
        mistakes: [
          ["Confondre roche et minéral.", "Confusing rock and mineral."],
          ["Penser que le sol n'est que de la « saleté » sans vie.", "Thinking soil is lifeless “dirt”."],
        ],
        practice: [
          [["De quoi sont faites les roches?", "What are rocks made of?"], ["De minéraux", "Minerals"]],
          [["Quel sol garde le plus l'eau?", "Which soil holds the most water?"], ["L'argile", "Clay"]],
          [["Comment appelle-t-on l'usure des roches par l'eau?", "What is wearing away rocks by water called?"], ["L'érosion", "Erosion"]],
          [["Nomme une propriété pour classer des roches.", "Name a property to classify rocks."], ["La couleur, la dureté, la texture", "Colour, hardness, texture"]],
          [["Qu'est-ce que l'humus?", "What is humus?"], ["Des restes de plantes et d'animaux décomposés", "Decayed plant and animal remains"]],
        ],
        tips: [
          ["Commencez une collection de roches avec des étiquettes.", "Start a labelled rock collection."],
          ["Comparez un pot de sable et un pot de terreau sous l'arrosoir.", "Compare a pot of sand and a pot of potting soil under the watering can."],
        ],
      }),
    ],
  },
]);

export const albertaScience4 = scienceCourse(4, [
  {
    title: ["Énergie et machines", "Energy and machines"],
    chapters: [
      chapter("light-4", ["La lumière", "Light"], ["Décrire comment la lumière voyage, se réfléchit et forme des ombres.", "Describe how light travels, reflects and makes shadows."], {
        summary: ["La lumière voyage en ligne droite à partir d'une source (Soleil, lampe). Elle peut être réfléchie (miroir), traverser un objet transparent ou être bloquée par un objet opaque, ce qui crée une ombre.", "Light travels in straight lines from a source (Sun, lamp). It can be reflected (mirror), pass through a transparent object or be blocked by an opaque object, making a shadow."],
        mustKnow: [
          ["Transparent : laisse passer la lumière; translucide : en partie; opaque : pas du tout.", "Transparent: lets light through; translucent: partly; opaque: not at all."],
          ["Une ombre se forme derrière un objet opaque.", "A shadow forms behind an opaque object."],
          ["La lumière blanche contient toutes les couleurs (arc-en-ciel).", "White light contains every colour (rainbow)."],
        ],
        explanation: [
          ["Plus l'objet est près de la lampe, plus l'ombre est grande.", "The closer the object is to the lamp, the bigger the shadow."],
          ["Un prisme sépare la lumière blanche en couleurs.", "A prism splits white light into colours."],
        ],
        examples: [
          { problem: ["Le papier ciré est-il transparent, translucide ou opaque?", "Is wax paper transparent, translucent or opaque?"], steps: [["On voit de la lumière mais pas clairement.", "Light passes but not clearly."]], answer: ["Translucide", "Translucent"] },
          { problem: ["Pourquoi notre ombre est-elle longue le soir?", "Why is our shadow long in the evening?"], steps: [["Le Soleil est bas dans le ciel.", "The Sun is low in the sky."]], answer: ["La lumière arrive de côté", "Light comes in from the side"] },
        ],
        mistakes: [
          ["Croire que la Lune produit sa propre lumière (elle réfléchit celle du Soleil).", "Thinking the Moon makes its own light (it reflects the Sun's)."],
          ["Penser que la lumière contourne les objets.", "Thinking light bends around objects."],
        ],
        practice: [
          [["Nomme une source de lumière.", "Name a light source."], ["Le Soleil, une lampe", "The Sun, a lamp"]],
          [["Un mur de brique est…", "A brick wall is…"], ["opaque", "opaque"]],
          [["Que fait un miroir à la lumière?", "What does a mirror do to light?"], ["Il la réfléchit", "It reflects it"]],
          [["Quel objet sépare la lumière en couleurs?", "Which object splits light into colours?"], ["Un prisme", "A prism"]],
          [["La lumière voyage en ligne…", "Light travels in a…"], ["droite", "straight line"]],
        ],
        tips: [
          ["Faites un théâtre d'ombres avec une lampe de poche.", "Put on a shadow play with a flashlight."],
          ["Mesurez l'ombre d'un bâton le matin, à midi et le soir.", "Measure a stick's shadow morning, noon and evening."],
        ],
      }),
      chapter("simple-machines", ["Les machines simples", "Simple machines"], ["Expliquer comment leviers, poulies, roues et plans inclinés facilitent le travail.", "Explain how levers, pulleys, wheels and ramps make work easier."], {
        summary: ["Une machine simple aide à déplacer ou soulever une charge avec moins d'effort. Le levier, la poulie, la roue et l'essieu, et le plan incliné sont des machines simples.", "A simple machine helps move or lift a load with less effort. The lever, pulley, wheel and axle, and ramp (inclined plane) are simple machines."],
        mustKnow: [
          ["Levier : une barre qui pivote sur un point d'appui (balançoire à bascule).", "Lever: a bar that turns on a fulcrum (seesaw)."],
          ["Plan incliné : une rampe qui demande moins de force mais plus de distance.", "Ramp: needs less force but more distance."],
          ["Poulie : une roue et une corde qui changent la direction de la force.", "Pulley: a wheel and rope that change the direction of a force."],
        ],
        explanation: [
          ["Plus le point d'appui est près de la charge, plus le levier est efficace.", "The closer the fulcrum is to the load, the more effective the lever."],
          ["Les engrenages d'un vélo transmettent le mouvement.", "Bike gears pass on motion."],
        ],
        examples: [
          { problem: ["Quelle machine simple est une rampe pour fauteuil roulant?", "Which simple machine is a wheelchair ramp?"], steps: [["Une surface en pente.", "A sloped surface."]], answer: ["Un plan incliné", "An inclined plane"] },
          { problem: ["Un mât de drapeau utilise…", "A flagpole uses…"], steps: [["Tirer vers le bas fait monter le drapeau.", "Pulling down raises the flag."]], answer: ["une poulie", "a pulley"] },
        ],
        mistakes: [
          ["Croire qu'une machine simple réduit le travail total (elle réduit l'effort).", "Thinking a simple machine reduces total work (it reduces effort)."],
          ["Confondre le point d'appui et la charge.", "Mixing up the fulcrum and the load."],
        ],
        practice: [
          [["Une paire de ciseaux contient des…", "Scissors contain…"], ["leviers", "levers"]],
          [["Une brouette utilise une roue et…", "A wheelbarrow uses a wheel and…"], ["un levier", "a lever"]],
          [["Pourquoi les routes de montagne serpentent-elles?", "Why do mountain roads zigzag?"], ["Ce sont des plans inclinés moins raides", "They are gentler ramps"]],
          [["Nomme une machine simple dans un puits.", "Name a simple machine in a well."], ["La poulie", "The pulley"]],
          [["Le point de pivot d'un levier s'appelle…", "A lever's pivot point is called…"], ["le point d'appui", "the fulcrum"]],
        ],
        tips: [
          ["Construisez un levier avec une règle et un crayon.", "Build a lever with a ruler and a pencil."],
          ["Cherchez les machines simples dans un terrain de jeux.", "Look for simple machines at a playground."],
        ],
      }),
    ],
  },
  {
    title: ["Vivant et environnement", "Living things and environment"],
    chapters: [
      chapter("habitats-food-chains", ["Habitats et chaînes alimentaires", "Habitats and food chains"], ["Décrire comment les êtres vivants dépendent les uns des autres dans un habitat.", "Describe how living things depend on each other in a habitat."], {
        summary: ["Un habitat fournit nourriture, eau, abri et espace. Dans une chaîne alimentaire, l'énergie passe des plantes (producteurs) aux herbivores, puis aux carnivores; les décomposeurs recyclent les restes.", "A habitat provides food, water, shelter and space. In a food chain, energy passes from plants (producers) to herbivores, then carnivores; decomposers recycle remains."],
        mustKnow: [
          ["Producteur → consommateur primaire → consommateur secondaire.", "Producer → primary consumer → secondary consumer."],
          ["Les champignons et les vers sont des décomposeurs.", "Fungi and worms are decomposers."],
          ["Retirer un maillon perturbe toute la chaîne.", "Removing one link disrupts the whole chain."],
        ],
        explanation: [
          ["Exemple albertain : herbe → lièvre → lynx.", "Alberta example: grass → hare → lynx."],
          ["La flèche pointe vers celui qui mange (elle montre le chemin de l'énergie).", "The arrow points to the eater (it shows energy flow)."],
        ],
        examples: [
          { problem: ["Dans herbe → sauterelle → grenouille, qui est le producteur?", "In grass → grasshopper → frog, who is the producer?"], steps: [["Il fabrique sa nourriture avec la lumière.", "It makes its food from light."]], answer: ["L'herbe", "The grass"] },
          { problem: ["S'il n'y a plus de lièvres, que devient le lynx?", "If hares disappear, what happens to the lynx?"], steps: [["Il perd sa nourriture principale.", "It loses its main food."]], answer: ["Sa population diminue", "Its population drops"] },
        ],
        mistakes: [
          ["Dessiner les flèches dans le mauvais sens.", "Drawing the arrows the wrong way."],
          ["Oublier les décomposeurs.", "Forgetting decomposers."],
        ],
        practice: [
          [["Nomme un décomposeur.", "Name a decomposer."], ["Le champignon, le ver de terre", "A mushroom, an earthworm"]],
          [["Un chevreuil est herbivore ou carnivore?", "Is a deer a herbivore or carnivore?"], ["Herbivore", "Herbivore"]],
          [["Quatre besoins d'un habitat?", "Four things a habitat provides?"], ["Nourriture, eau, abri, espace", "Food, water, shelter, space"]],
          [["Complète : plante → souris → …", "Complete: plant → mouse → …"], ["hibou (ou renard)", "owl (or fox)"]],
          [["D'où vient l'énergie de toute chaîne?", "Where does every chain's energy start?"], ["Du Soleil", "The Sun"]],
        ],
        tips: [
          ["Construisez une chaîne alimentaire avec des cartes d'animaux.", "Build a food chain with animal cards."],
          ["Visitez un parc et identifiez des producteurs et consommateurs.", "Visit a park and spot producers and consumers."],
        ],
      }),
    ],
  },
]);

export const albertaScience5 = scienceCourse(5, [
  {
    title: ["Matière et énergie", "Matter and energy"],
    chapters: [
      chapter("electricity-magnetism", ["Électricité et magnétisme", "Electricity and magnetism"], ["Construire des circuits simples et relier électricité et magnétisme.", "Build simple circuits and connect electricity and magnetism."], {
        summary: ["Un circuit électrique est un chemin fermé : une pile, des fils et une ampoule. Le courant ne circule que si le circuit est complet. Un courant dans une bobine de fil crée un électroaimant.", "An electric circuit is a closed path: a battery, wires and a bulb. Current flows only when the circuit is complete. Current in a coil of wire makes an electromagnet."],
        mustKnow: [
          ["Conducteurs (métaux) : laissent passer le courant; isolants (plastique, bois) : non.", "Conductors (metals) let current through; insulators (plastic, wood) do not."],
          ["Circuit en série : un seul chemin; en parallèle : plusieurs chemins.", "Series circuit: one path; parallel: several paths."],
          ["Un interrupteur ouvre ou ferme le circuit.", "A switch opens or closes the circuit."],
        ],
        explanation: [
          ["Dans un circuit en série, si une ampoule grille, toutes s'éteignent.", "In a series circuit, if one bulb burns out, all go out."],
          ["Plus il y a de tours de fil, plus l'électroaimant est fort.", "More coils of wire make a stronger electromagnet."],
        ],
        examples: [
          { problem: ["Une ampoule ne s'allume pas. Que vérifier?", "A bulb will not light. What to check?"], steps: [["Le circuit doit être fermé.", "The circuit must be closed."]], answer: ["Que les fils touchent bien la pile et l'ampoule", "That the wires touch the battery and bulb"] },
          { problem: ["Une cuillère en métal ferme-t-elle un circuit?", "Does a metal spoon close a circuit?"], steps: [["Le métal conduit.", "Metal conducts."]], answer: ["Oui", "Yes"] },
        ],
        mistakes: [
          ["Croire qu'un seul fil suffit.", "Thinking one wire is enough."],
          ["Tester avec des prises murales : danger! On utilise seulement des piles.", "Testing with wall outlets: danger! Use batteries only."],
        ],
        practice: [
          [["Le caoutchouc est conducteur ou isolant?", "Is rubber a conductor or insulator?"], ["Isolant", "Insulator"]],
          [["Que fait un interrupteur?", "What does a switch do?"], ["Il ouvre ou ferme le circuit", "It opens or closes the circuit"]],
          [["Les lumières d'une maison sont en série ou en parallèle?", "Are house lights in series or parallel?"], ["En parallèle", "Parallel"]],
          [["Comment rendre un électroaimant plus fort?", "How to make an electromagnet stronger?"], ["Plus de tours de fil ou une pile plus forte", "More coils or a stronger battery"]],
          [["Nomme un conducteur.", "Name a conductor."], ["Le cuivre", "Copper"]],
        ],
        tips: [
          ["Achetez une trousse de circuits pour enfants (piles seulement).", "Get a kids' circuit kit (batteries only)."],
          ["Rappelez la sécurité : jamais près des prises ni de l'eau.", "Stress safety: never near outlets or water."],
        ],
      }),
      chapter("mixtures-solutions", ["Mélanges et solutions", "Mixtures and solutions"], ["Distinguer mélanges et solutions et les séparer.", "Tell mixtures from solutions and separate them."], {
        summary: ["Un mélange réunit des substances qu'on peut encore distinguer (sable et cailloux). Dans une solution, une substance se dissout complètement dans une autre (sel dans l'eau).", "A mixture combines substances you can still tell apart (sand and pebbles). In a solution, one substance dissolves completely in another (salt in water)."],
        mustKnow: [
          ["Soluté (sel) + solvant (eau) = solution (eau salée).", "Solute (salt) + solvent (water) = solution (salt water)."],
          ["Séparer : tamiser, filtrer, évaporer, aimanter.", "Separate by sieving, filtering, evaporating, using a magnet."],
          ["La chaleur et le brassage accélèrent la dissolution.", "Heat and stirring speed up dissolving."],
        ],
        explanation: [
          ["Un filtre retient le sable mais pas le sel dissous.", "A filter catches sand but not dissolved salt."],
          ["Faire évaporer l'eau salée laisse le sel au fond.", "Evaporating salt water leaves the salt behind."],
        ],
        examples: [
          { problem: ["Comment séparer du sable et de l'eau?", "How to separate sand and water?"], steps: [["Le sable ne se dissout pas.", "Sand does not dissolve."]], answer: ["Filtrer", "Filter it"] },
          { problem: ["Le sucre se dissout-il plus vite dans l'eau chaude ou froide?", "Does sugar dissolve faster in hot or cold water?"], steps: [["La chaleur accélère.", "Heat speeds it up."]], answer: ["Chaude", "Hot"] },
        ],
        mistakes: [
          ["Croire que le sel disparaît dans l'eau (il est toujours là).", "Thinking salt disappears in water (it is still there)."],
          ["Penser qu'on peut filtrer une solution pour en retirer le soluté.", "Thinking a solution can be filtered to remove the solute."],
        ],
        practice: [
          [["Jus de fruits avec pulpe : mélange ou solution?", "Juice with pulp: mixture or solution?"], ["Mélange", "Mixture"]],
          [["Dans l'eau sucrée, le solvant est…", "In sugar water, the solvent is…"], ["l'eau", "water"]],
          [["Comment récupérer le sel de l'eau salée?", "How to get salt back from salt water?"], ["Par évaporation", "By evaporation"]],
          [["Séparer des trombones du sable?", "Separate paper clips from sand?"], ["Avec un aimant", "With a magnet"]],
          [["Nomme une solution du quotidien.", "Name an everyday solution."], ["Le thé sucré, l'eau salée", "Sweet tea, salt water"]],
        ],
        tips: [
          ["Faites des expériences de dissolution dans la cuisine.", "Do dissolving experiments in the kitchen."],
          ["Demandez de prédire avant chaque essai.", "Ask for a prediction before each test."],
        ],
      }),
    ],
  },
  {
    title: ["Terre et environnement", "Earth and environment"],
    chapters: [
      chapter("weather-5", ["La météo", "Weather"], ["Mesurer et expliquer la température, les précipitations, le vent et les nuages.", "Measure and explain temperature, precipitation, wind and clouds."], {
        summary: ["La météo dépend du Soleil qui réchauffe l'air, du cycle de l'eau et des mouvements d'air. On la mesure avec des instruments : thermomètre, pluviomètre, girouette, anémomètre.", "Weather depends on the Sun warming the air, the water cycle and air movement. It is measured with tools: thermometer, rain gauge, wind vane, anemometer."],
        mustKnow: [
          ["Cycle de l'eau : évaporation, condensation (nuages), précipitations.", "Water cycle: evaporation, condensation (clouds), precipitation."],
          ["L'air chaud monte; l'air froid descend : cela crée le vent.", "Warm air rises; cold air sinks: this creates wind."],
          ["Le chinook en Alberta est un vent chaud et sec venant des Rocheuses.", "Alberta's chinook is a warm, dry wind from the Rockies."],
        ],
        explanation: [
          ["Les cumulus sont gonflés (beau temps); les cumulonimbus apportent des orages.", "Cumulus clouds are puffy (fair weather); cumulonimbus bring storms."],
          ["Les prévisions utilisent des mesures prises sur plusieurs jours et dans plusieurs lieux.", "Forecasts use measurements from many days and places."],
        ],
        examples: [
          { problem: ["Quel instrument mesure la vitesse du vent?", "Which tool measures wind speed?"], steps: [["Ses coupelles tournent avec le vent.", "Its cups spin in the wind."]], answer: ["L'anémomètre", "An anemometer"] },
          { problem: ["Comment se forment les nuages?", "How do clouds form?"], steps: [["La vapeur monte, refroidit et se condense en gouttelettes.", "Vapour rises, cools and condenses into droplets."]], answer: ["Par condensation", "By condensation"] },
        ],
        mistakes: [
          ["Confondre météo (court terme) et climat (moyenne sur des années).", "Confusing weather (short term) with climate (average over years)."],
          ["Croire que les nuages sont de la fumée ou de la vapeur chaude.", "Thinking clouds are smoke or hot steam."],
        ],
        practice: [
          [["Instrument pour la pluie?", "Tool for rain?"], ["Le pluviomètre", "A rain gauge"]],
          [["La neige est une forme de…", "Snow is a form of…"], ["précipitation", "precipitation"]],
          [["Qu'indique une girouette?", "What does a wind vane show?"], ["La direction du vent", "Wind direction"]],
          [["L'air chaud monte ou descend?", "Does warm air rise or sink?"], ["Il monte", "It rises"]],
          [["Nomme le vent chaud de l'Alberta.", "Name Alberta's warm wind."], ["Le chinook", "The chinook"]],
        ],
        tips: [
          ["Construisez un pluviomètre avec une bouteille coupée.", "Build a rain gauge from a cut bottle."],
          ["Comparez la prévision et la météo réelle pendant une semaine.", "Compare the forecast with the real weather for a week."],
        ],
      }),
    ],
  },
]);

export const albertaScience6 = scienceCourse(6, [
  {
    title: ["Énergie et espace", "Energy and space"],
    chapters: [
      chapter("air-flight", ["L'air et le vol", "Air and flight"], ["Expliquer les forces du vol : portance, poids, poussée et traînée.", "Explain the forces of flight: lift, weight, thrust and drag."], {
        summary: ["Un avion vole grâce à quatre forces : la portance (vers le haut) contre le poids, et la poussée (vers l'avant) contre la traînée (la résistance de l'air). L'air a une masse et exerce une pression.", "A plane flies thanks to four forces: lift (up) against weight, and thrust (forward) against drag (air resistance). Air has mass and exerts pressure."],
        mustKnow: [
          ["Portance > poids : l'avion monte.", "Lift > weight: the plane climbs."],
          ["Poussée > traînée : l'avion accélère.", "Thrust > drag: the plane speeds up."],
          ["Une forme profilée réduit la traînée.", "A streamlined shape reduces drag."],
        ],
        explanation: [
          ["L'aile est bombée : l'air passe plus vite dessus, ce qui crée une pression plus faible au-dessus.", "The wing is curved: air moves faster over it, creating lower pressure above."],
          ["Les ailerons et la gouverne permettent de diriger l'avion.", "Ailerons and the rudder steer the plane."],
        ],
        examples: [
          { problem: ["Quelle force un moteur fournit-il?", "Which force does an engine provide?"], steps: [["Il pousse l'avion vers l'avant.", "It pushes the plane forward."]], answer: ["La poussée", "Thrust"] },
          { problem: ["Pourquoi un parachute ralentit-il la chute?", "Why does a parachute slow a fall?"], steps: [["Grande surface contre l'air.", "Large surface against the air."]], answer: ["Il augmente la traînée", "It increases drag"] },
        ],
        mistakes: [
          ["Croire que l'air ne pèse rien.", "Thinking air weighs nothing."],
          ["Confondre poussée et portance.", "Mixing up thrust and lift."],
        ],
        practice: [
          [["Force qui tire l'avion vers le bas?", "Force pulling the plane down?"], ["Le poids (gravité)", "Weight (gravity)"]],
          [["Force qui s'oppose au mouvement dans l'air?", "Force opposing motion through air?"], ["La traînée", "Drag"]],
          [["Pourquoi les avions sont-ils pointus à l'avant?", "Why are planes pointed at the front?"], ["Pour réduire la traînée", "To reduce drag"]],
          [["Que produit la forme de l'aile?", "What does the wing's shape produce?"], ["La portance", "Lift"]],
          [["Comment tester la traînée avec du papier?", "How to test drag with paper?"], ["Comparer une feuille plate et une feuille froissée qui tombent", "Compare a flat and a crumpled sheet falling"]],
        ],
        tips: [
          ["Organisez un concours d'avions en papier en changeant un seul détail à la fois.", "Hold a paper plane contest, changing one detail at a time."],
          ["Observez des oiseaux qui planent.", "Watch birds glide."],
        ],
      }),
      chapter("solar-system", ["Le système solaire", "The solar system"], ["Décrire le Soleil, les planètes, la Lune et les mouvements de la Terre.", "Describe the Sun, planets, Moon and Earth's motions."], {
        summary: ["La Terre tourne sur elle-même en 24 h (jour et nuit) et autour du Soleil en un an (saisons). Huit planètes tournent autour du Soleil. La Lune tourne autour de la Terre et change d'apparence (phases).", "Earth spins on its axis in 24 h (day and night) and orbits the Sun in a year (seasons). Eight planets orbit the Sun. The Moon orbits Earth and changes appearance (phases)."],
        mustKnow: [
          ["Planètes : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.", "Planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune."],
          ["Rotation = jour et nuit; révolution = une année.", "Rotation = day and night; revolution = one year."],
          ["Les saisons viennent de l'inclinaison de l'axe de la Terre.", "Seasons come from the tilt of Earth's axis."],
        ],
        explanation: [
          ["La Lune ne brille pas : elle réfléchit la lumière du Soleil.", "The Moon does not shine: it reflects sunlight."],
          ["Les phases dépendent de la partie éclairée que l'on voit depuis la Terre.", "Phases depend on how much of the lit side we see from Earth."],
        ],
        examples: [
          { problem: ["Pourquoi fait-il nuit?", "Why is there night?"], steps: [["Notre côté de la Terre ne fait plus face au Soleil.", "Our side of Earth faces away from the Sun."]], answer: ["À cause de la rotation de la Terre", "Because Earth rotates"] },
          { problem: ["Plus grande planète?", "Largest planet?"], steps: [["Une géante gazeuse.", "A gas giant."]], answer: ["Jupiter", "Jupiter"] },
        ],
        mistakes: [
          ["Croire que les saisons viennent de la distance au Soleil.", "Thinking seasons come from distance to the Sun."],
          ["Penser que la Lune produit sa lumière.", "Thinking the Moon makes its own light."],
        ],
        practice: [
          [["Combien de temps pour un tour du Soleil?", "How long to orbit the Sun?"], ["Environ 365 jours", "About 365 days"]],
          [["Planète la plus proche du Soleil?", "Planet closest to the Sun?"], ["Mercure", "Mercury"]],
          [["La planète rouge?", "The red planet?"], ["Mars", "Mars"]],
          [["Le Soleil est-il une étoile?", "Is the Sun a star?"], ["Oui", "Yes"]],
          [["Comment appelle-t-on la Lune entièrement éclairée?", "What is a fully lit Moon called?"], ["La pleine lune", "A full moon"]],
        ],
        tips: [
          ["Observez la Lune chaque soir pendant un mois et dessinez-la.", "Watch the Moon each night for a month and draw it."],
          ["Utilisez une lampe et une orange pour montrer jour et nuit.", "Use a lamp and an orange to show day and night."],
        ],
      }),
    ],
  },
  {
    title: ["Vivant et environnement", "Living things and environment"],
    chapters: [
      chapter("trees-forests", ["Arbres et forêts", "Trees and forests"], ["Décrire l'écosystème forestier et l'importance des arbres.", "Describe the forest ecosystem and why trees matter."], {
        summary: ["Une forêt est un écosystème où les arbres fournissent abri, nourriture et oxygène. En Alberta, on trouve la forêt boréale (épinettes, pins, trembles). Les forêts captent le carbone et protègent les sols.", "A forest is an ecosystem where trees provide shelter, food and oxygen. Alberta has boreal forest (spruce, pine, aspen). Forests store carbon and protect soil."],
        mustKnow: [
          ["Conifères (aiguilles, cônes) et feuillus (feuilles qui tombent).", "Conifers (needles, cones) and deciduous trees (leaves fall)."],
          ["Les arbres produisent de l'oxygène par la photosynthèse.", "Trees produce oxygen through photosynthesis."],
          ["Les feux de forêt font partie du cycle naturel mais peuvent être dangereux.", "Wildfires are part of the natural cycle but can be dangerous."],
        ],
        explanation: [
          ["Les cernes d'un tronc indiquent l'âge de l'arbre.", "Tree rings show a tree's age."],
          ["Une gestion durable replante et protège les habitats.", "Sustainable management replants and protects habitats."],
        ],
        examples: [
          { problem: ["Un tronc a 40 cernes. Âge?", "A trunk has 40 rings. Age?"], steps: [["Un cerne par année.", "One ring per year."]], answer: ["Environ 40 ans", "About 40 years"] },
          { problem: ["L'épinette est-elle un conifère?", "Is a spruce a conifer?"], steps: [["Elle a des aiguilles et des cônes.", "It has needles and cones."]], answer: ["Oui", "Yes"] },
        ],
        mistakes: [
          ["Croire que tous les arbres perdent leurs feuilles en hiver.", "Thinking all trees lose their leaves in winter."],
          ["Penser que couper un arbre n'a pas d'effet sur les animaux.", "Thinking cutting a tree does not affect animals."],
        ],
        practice: [
          [["Nomme un feuillu de l'Alberta.", "Name an Alberta deciduous tree."], ["Le tremble", "Aspen"]],
          [["Que produisent les arbres pour respirer?", "What do trees give off that we breathe?"], ["L'oxygène", "Oxygen"]],
          [["Comment s'appelle la grande forêt du nord?", "What is the big northern forest called?"], ["La forêt boréale", "The boreal forest"]],
          [["Comment connaître l'âge d'un arbre coupé?", "How to tell a cut tree's age?"], ["Compter les cernes", "Count the rings"]],
          [["Nomme un animal de la forêt boréale.", "Name a boreal forest animal."], ["L'orignal", "The moose"]],
        ],
        tips: [
          ["Faites une sortie en forêt et identifiez trois arbres.", "Go on a forest walk and identify three trees."],
          ["Ramassez des cônes et des feuilles pour les comparer.", "Collect cones and leaves to compare."],
        ],
      }),
    ],
  },
]);
