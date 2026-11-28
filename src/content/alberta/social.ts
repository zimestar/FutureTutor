import { chapter, course, gradeLevel, LEARNALBERTA_HOME, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";

/** LIBRARY-3 — Alberta Social Studies, Grades 1–12 (program of studies, 2005). Draft sheets. */

const status: Pair = [
  "Programme d'études sociales de 2005 en vigueur. Au primaire, un nouveau programme est en cours d'élaboration et de mise à l'essai : vérifiez sur LearnAlberta la version suivie par l'école.",
  "2005 Social Studies program in force. A new elementary program is being developed and piloted: check LearnAlberta for your school's version.",
];

function social(grade: number, theme: Pair, chapters: LibraryChapter[], slug = `social-${grade}`, title?: Pair, level?: Pair) {
  return course({
    slug,
    subject: "social",
    grade,
    title: title ?? [`Études sociales ${gradeLevel(grade)[0]}`, `Grade ${grade} Social Studies`],
    level: level ?? gradeLevel(grade),
    officialName: [`Social Studies ${grade} — ${theme[1]}`, `Social Studies ${grade} — ${theme[1]}`],
    officialStatus: status,
    officialUrl: LEARNALBERTA_HOME,
    strands: [{ title: theme, chapters }],
  });
}

export const albertaSocial1 = social(1, ["Mon monde : maison, école et communauté", "My world: home, school and community"], [
  chapter("belonging-identity", ["Appartenance et identité", "Belonging and identity"], ["Reconnaître ce qui rend chaque personne unique et les groupes auxquels on appartient.", "Recognize what makes each person unique and the groups we belong to."], {
    summary: ["L'enfant découvre qu'il appartient à plusieurs groupes : sa famille, sa classe, ses amis, sa communauté. Chacun a des traditions, des langues et des histoires qui méritent le respect.", "Children discover they belong to many groups: family, class, friends, community. Each has traditions, languages and stories that deserve respect."],
    mustKnow: [["Nos ressemblances et nos différences nous enrichissent.", "Our similarities and differences make us richer."], ["Les familles sont de formes variées.", "Families come in many forms."], ["Le Canada est bilingue (français, anglais) et compte de nombreuses cultures, dont celles des Premières Nations, des Métis et des Inuits.", "Canada is bilingual (French, English) and home to many cultures, including First Nations, Métis and Inuit."]],
    explanation: [["Les traditions familiales (fêtes, repas, histoires) font partie de l'identité.", "Family traditions (celebrations, meals, stories) are part of identity."], ["Être un bon citoyen, c'est respecter les autres et participer.", "Being a good citizen means respecting others and taking part."]],
    examples: [
      { problem: ["Nomme deux groupes auxquels tu appartiens.", "Name two groups you belong to."], steps: [["Pense à la maison et à l'école.", "Think of home and school."]], answer: ["Ma famille, ma classe", "My family, my class"] },
      { problem: ["Comment montrer du respect à un nouvel élève?", "How to show respect to a new student?"], steps: [["Penser à ce qu'on aimerait.", "Think of what you would like."]], answer: ["L'inviter à jouer, apprendre son nom", "Invite them to play, learn their name"] },
    ],
    mistakes: [["Croire qu'une famille n'a qu'une seule forme.", "Thinking families have only one form."], ["Se moquer d'une tradition différente.", "Mocking a different tradition."]],
    practice: [
      [["Deux langues officielles du Canada?", "Canada's two official languages?"], ["Français et anglais", "French and English"]],
      [["Une tradition de ta famille?", "A tradition in your family?"], ["Ex. : un repas de fête", "E.g., a holiday meal"]],
      [["Que veut dire « appartenir »?", "What does “belong” mean?"], ["Faire partie d'un groupe", "Be part of a group"]],
      [["Un geste de bon citoyen à l'école?", "A good-citizen act at school?"], ["Aider, partager, ramasser les déchets", "Help, share, pick up litter"]],
      [["Nomme un peuple autochtone du Canada.", "Name an Indigenous people of Canada."], ["Cris, Pieds-Noirs, Métis, Inuits", "Cree, Blackfoot, Métis, Inuit"]],
    ],
    tips: [["Racontez l'histoire de votre famille avec des photos.", "Tell your family's story with photos."], ["Visitez un festival culturel de votre ville.", "Visit a cultural festival in your city."]],
  }),
  chapter("my-community", ["Ma communauté", "My community"], ["Décrire sa communauté, ses lieux et les personnes qui y travaillent.", "Describe one's community, its places and the people who work there."], {
    summary: ["Une communauté est un endroit où des gens vivent, travaillent et s'entraident. On y trouve des services (école, hôpital, bibliothèque) et des personnes qui les font fonctionner.", "A community is a place where people live, work and help each other. It has services (school, hospital, library) and people who run them."],
    mustKnow: [["Services : pompiers, policiers, médecins, enseignants, bibliothécaires.", "Services: firefighters, police, doctors, teachers, librarians."], ["Une carte montre où sont les lieux.", "A map shows where places are."], ["Les communautés changent avec le temps.", "Communities change over time."]],
    explanation: [["On lit une carte simple avec une légende et des symboles.", "Read a simple map with a legend and symbols."], ["Les photos anciennes montrent comment la communauté a changé.", "Old photos show how the community has changed."]],
    examples: [
      { problem: ["Qui éteint les incendies?", "Who puts out fires?"], steps: [["Un service d'urgence.", "An emergency service."]], answer: ["Les pompiers", "Firefighters"] },
      { problem: ["Où emprunte-t-on des livres?", "Where do we borrow books?"], steps: [["Un lieu public.", "A public place."]], answer: ["À la bibliothèque", "At the library"] },
    ],
    mistakes: [["Penser que la communauté a toujours été pareille.", "Thinking the community has always been the same."], ["Confondre ville et pays.", "Confusing city and country."]],
    practice: [
      [["Qui soigne les malades?", "Who treats sick people?"], ["Médecins et infirmières", "Doctors and nurses"]],
      [["À quoi sert la légende d'une carte?", "What is a map legend for?"], ["Expliquer les symboles", "Explain the symbols"]],
      [["Nomme ta ville.", "Name your town."], ["Ex. : Edmonton, Calgary", "E.g., Edmonton, Calgary"]],
      [["Province où tu habites?", "Your province?"], ["L'Alberta", "Alberta"]],
      [["Un changement dans ta communauté?", "A change in your community?"], ["Nouvelle école, nouveau quartier", "A new school, a new neighbourhood"]],
    ],
    tips: [["Dessinez ensemble une carte du quartier.", "Draw a neighbourhood map together."], ["Visitez une caserne de pompiers lors d'une journée portes ouvertes.", "Visit a fire hall on an open-house day."]],
  }),
]);

export const albertaSocial2 = social(2, ["Les communautés du Canada", "Communities in Canada"], [
  chapter("canadian-communities", ["Trois communautés canadiennes", "Three Canadian communities"], ["Comparer une communauté inuite, une communauté acadienne et une communauté des Prairies.", "Compare an Inuit, an Acadian and a Prairie community."], {
    summary: ["L'élève compare trois communautés : Iqaluit (Nunavut, inuite), une communauté acadienne (comme Saint-Pierre-Jolys ou Meteghan) et une communauté des Prairies (comme Saskatoon). Il observe la géographie, les langues, les traditions et le travail.", "Students compare three communities: Iqaluit (Nunavut, Inuit), an Acadian community (such as Meteghan) and a Prairie community (such as Saskatoon). They look at geography, languages, traditions and work."],
    mustKnow: [["Iqaluit : capitale du Nunavut, langue inuktitut, climat arctique.", "Iqaluit: capital of Nunavut, Inuktitut language, Arctic climate."], ["Les Acadiens sont des francophones aux traditions fortes (Tintamarre, 15 août).", "Acadians are francophones with strong traditions (Tintamarre, August 15)."], ["Les Prairies : agriculture, grands espaces.", "The Prairies: farming, wide open land."]],
    explanation: [["La géographie influence la façon de vivre (vêtements, maisons, nourriture).", "Geography shapes how people live (clothes, homes, food)."], ["Chaque communauté contribue à l'identité canadienne.", "Each community adds to Canadian identity."]],
    examples: [
      { problem: ["Pourquoi les maisons d'Iqaluit sont-elles surélevées?", "Why are Iqaluit houses raised?"], steps: [["Le sol gelé (pergélisol).", "Frozen ground (permafrost)."]], answer: ["Pour ne pas faire fondre le pergélisol", "To avoid thawing the permafrost"] },
      { problem: ["Quelle langue parlent les Acadiens?", "What language do Acadians speak?"], steps: [["Francophones de l'Atlantique.", "Atlantic francophones."]], answer: ["Le français", "French"] },
    ],
    mistakes: [["Croire que tous les Canadiens vivent de la même façon.", "Thinking all Canadians live the same way."], ["Confondre Inuits et Premières Nations.", "Confusing Inuit and First Nations."]],
    practice: [
      [["Territoire d'Iqaluit?", "Territory of Iqaluit?"], ["Le Nunavut", "Nunavut"]],
      [["Fête acadienne bruyante du 15 août?", "Noisy Acadian August 15 celebration?"], ["Le Tintamarre", "Tintamarre"]],
      [["Activité économique des Prairies?", "Prairie economic activity?"], ["L'agriculture", "Farming"]],
      [["Langue des Inuits?", "Inuit language?"], ["L'inuktitut", "Inuktitut"]],
      [["Un point commun aux trois communautés?", "Something all three share?"], ["Ce sont des communautés canadiennes avec des écoles, des familles…", "They are Canadian communities with schools, families…"]],
    ],
    tips: [["Situez les trois communautés sur une carte du Canada.", "Find the three communities on a map of Canada."], ["Écoutez de la musique acadienne et inuite.", "Listen to Acadian and Inuit music."]],
  }),
  chapter("past-present", ["Hier et aujourd'hui", "Past and present"], ["Décrire comment les communautés ont changé et pourquoi.", "Describe how communities have changed and why."], {
    summary: ["Les communautés évoluent : moyens de transport, technologies, métiers. L'élève compare la vie d'autrefois et d'aujourd'hui à l'aide de photos, d'objets et de témoignages d'aînés.", "Communities change: transportation, technology, jobs. Students compare life then and now using photos, objects and Elders' stories."],
    mustKnow: [["Sources : photos, objets, récits d'aînés, documents.", "Sources: photos, objects, Elders' stories, documents."], ["Une ligne du temps place les événements dans l'ordre.", "A timeline places events in order."], ["Certaines choses changent, d'autres restent (valeurs, traditions).", "Some things change, others stay (values, traditions)."]],
    explanation: [["Interroger un grand-parent est une vraie recherche historique.", "Interviewing a grandparent is real historical research."], ["Le chemin de fer a fait naître beaucoup de villes des Prairies.", "The railway created many Prairie towns."]],
    examples: [
      { problem: ["Comment voyageait-on avant les voitures?", "How did people travel before cars?"], steps: [["Pensez aux animaux et à l'eau.", "Think of animals and water."]], answer: ["À cheval, en canot, en train", "By horse, canoe, train"] },
      { problem: ["Place dans l'ordre : téléphone intelligent, lettre, télégraphe", "Order: smartphone, letter, telegraph"], steps: [["Du plus ancien au plus récent.", "Oldest to newest."]], answer: ["Lettre, télégraphe, téléphone intelligent", "Letter, telegraph, smartphone"] },
    ],
    mistakes: [["Croire que « avant » signifie toujours « moins bien ».", "Thinking “the past” always means “worse”."], ["Mélanger l'ordre d'une ligne du temps.", "Mixing up a timeline's order."]],
    practice: [
      [["Qu'est-ce qu'une ligne du temps?", "What is a timeline?"], ["Une ligne qui montre les événements dans l'ordre", "A line showing events in order"]],
      [["Une source pour connaître le passé?", "A source for learning about the past?"], ["Une vieille photo", "An old photo"]],
      [["Qu'est-ce qui a fait grandir les villes des Prairies?", "What made Prairie towns grow?"], ["Le chemin de fer", "The railway"]],
      [["Un objet d'autrefois?", "An object from long ago?"], ["Une lampe à huile", "An oil lamp"]],
      [["Une chose qui n'a pas changé?", "Something that has not changed?"], ["Les fêtes en famille", "Family celebrations"]],
    ],
    tips: [["Interviewez un grand-parent sur son enfance.", "Interview a grandparent about their childhood."], ["Visitez un musée local ou Fort Edmonton Park / Heritage Park.", "Visit a local museum or Fort Edmonton Park / Heritage Park."]],
  }),
]);

export const albertaSocial3 = social(3, ["Les communautés du monde", "Communities in the world"], [
  chapter("world-communities", ["Quatre communautés du monde", "Four world communities"], ["Comparer la qualité de vie dans des communautés de l'Inde, de la Tunisie, de l'Ukraine et du Pérou.", "Compare quality of life in communities in India, Tunisia, Ukraine and Peru."], {
    summary: ["L'élève explore des communautés de quatre pays et compare l'accès à l'eau, la nourriture, l'éducation, le logement et les traditions. Il découvre que les besoins sont les mêmes partout, mais que les façons d'y répondre varient.", "Students explore communities in four countries and compare access to water, food, education, housing and traditions. They learn that needs are the same everywhere, but ways of meeting them vary."],
    mustKnow: [["Besoins essentiels : eau, nourriture, abri, sécurité, éducation.", "Basic needs: water, food, shelter, safety, education."], ["Un globe et une carte du monde situent les continents et les pays.", "A globe and world map locate continents and countries."], ["La citoyenneté mondiale : se soucier des gens d'ailleurs.", "Global citizenship: caring about people elsewhere."]],
    explanation: [["Le climat influence les cultures et les maisons (désert en Tunisie, Andes au Pérou).", "Climate shapes crops and homes (desert in Tunisia, Andes in Peru)."], ["Les organismes et les gestes simples aident d'autres communautés.", "Organizations and simple actions help other communities."]],
    examples: [
      { problem: ["Sur quel continent est le Pérou?", "Which continent is Peru on?"], steps: [["Au sud des États-Unis.", "South of the United States."]], answer: ["Amérique du Sud", "South America"] },
      { problem: ["Pourquoi l'eau est-elle précieuse en Tunisie?", "Why is water precious in Tunisia?"], steps: [["Une partie du pays est désertique.", "Part of the country is desert."]], answer: ["Le climat est sec", "The climate is dry"] },
    ],
    mistakes: [["Juger une autre culture comme « bizarre ».", "Judging another culture as “weird”."], ["Croire qu'un pays entier vit de la même façon.", "Thinking a whole country lives the same way."]],
    practice: [
      [["Continent de l'Inde?", "Continent of India?"], ["L'Asie", "Asia"]],
      [["Continent de l'Ukraine?", "Continent of Ukraine?"], ["L'Europe", "Europe"]],
      [["Nomme un besoin essentiel.", "Name a basic need."], ["L'eau potable", "Clean water"]],
      [["Montagnes du Pérou?", "Mountains of Peru?"], ["Les Andes", "The Andes"]],
      [["Un geste de citoyen du monde?", "A global-citizen action?"], ["Économiser l'eau, appuyer une collecte", "Save water, support a fundraiser"]],
    ],
    tips: [["Cuisinez un plat de l'un des quatre pays.", "Cook a dish from one of the four countries."], ["Repérez les pays sur un globe.", "Find the countries on a globe."]],
  }),
  chapter("maps-globes", ["Cartes et globes", "Maps and globes"], ["Utiliser les points cardinaux, la légende et l'échelle d'une carte.", "Use cardinal directions, the legend and the scale of a map."], {
    summary: ["Une carte représente un lieu vu de haut. On s'y repère avec les points cardinaux (N, S, E, O), la légende (symboles) et l'échelle (distances). Le globe montre la Terre ronde avec l'équateur et les pôles.", "A map shows a place from above. Use cardinal directions (N, S, E, W), the legend (symbols) and scale (distances). A globe shows round Earth with the equator and poles."],
    mustKnow: [["Nord en haut sur la plupart des cartes.", "North is at the top on most maps."], ["L'équateur sépare les hémisphères nord et sud.", "The equator divides the northern and southern hemispheres."], ["7 continents et 5 océans.", "7 continents and 5 oceans."]],
    explanation: [["La rose des vents indique les directions.", "The compass rose shows directions."], ["L'échelle permet de calculer des distances réelles.", "The scale lets you calculate real distances."]],
    examples: [
      { problem: ["L'Alberta est-elle à l'est ou à l'ouest de la Saskatchewan?", "Is Alberta east or west of Saskatchewan?"], steps: [["Regarder la carte du Canada.", "Look at the map of Canada."]], answer: ["À l'ouest", "West"] },
      { problem: ["Échelle 1 cm = 10 km; 3 cm sur la carte = ?", "Scale 1 cm = 10 km; 3 cm on the map = ?"], steps: [["3 × 10", "3 × 10"]], answer: ["30 km", "30 km"] },
    ],
    mistakes: [["Confondre est et ouest.", "Mixing up east and west."], ["Oublier de lire la légende.", "Forgetting to read the legend."]],
    practice: [
      [["Point cardinal opposé au nord?", "Direction opposite north?"], ["Le sud", "South"]],
      [["Plus grand océan?", "Largest ocean?"], ["Le Pacifique", "The Pacific"]],
      [["Combien de continents?", "How many continents?"], ["7", "7"]],
      [["Ligne imaginaire au milieu du globe?", "Imaginary line around the middle?"], ["L'équateur", "The equator"]],
      [["Province à l'ouest de l'Alberta?", "Province west of Alberta?"], ["La Colombie-Britannique", "British Columbia"]],
    ],
    tips: [["Utilisez une carte papier lors d'un trajet en voiture.", "Use a paper map on a car trip."], ["Jouez à retrouver des pays sur un globe.", "Play a find-the-country game on a globe."]],
  }),
]);

export const albertaSocial4 = social(4, ["L'Alberta : le territoire, son histoire et ses récits", "Alberta: the land, histories and stories"], [
  chapter("alberta-geography", ["Les régions de l'Alberta", "Alberta's regions"], ["Décrire les régions naturelles, les ressources et les parcs de l'Alberta.", "Describe Alberta's natural regions, resources and parks."], {
    summary: ["L'Alberta compte six régions naturelles : les Rocheuses, les contreforts, la forêt boréale, la forêt-parc, la prairie et le Bouclier canadien. Ses ressources (pétrole, gaz, agriculture, forêts) et ses parcs (Banff, Jasper, Wood Buffalo) façonnent son économie et son identité.", "Alberta has six natural regions: the Rocky Mountains, foothills, boreal forest, parkland, grassland and Canadian Shield. Its resources (oil, gas, farming, forests) and parks (Banff, Jasper, Wood Buffalo) shape its economy and identity."],
    mustKnow: [["Capitale : Edmonton; plus grande ville : Calgary.", "Capital: Edmonton; largest city: Calgary."], ["Ressources renouvelables (forêts, sol) et non renouvelables (pétrole, charbon).", "Renewable (forests, soil) and non-renewable (oil, coal) resources."], ["Les parcs protègent les paysages et la faune.", "Parks protect landscapes and wildlife."]],
    explanation: [["Le relief et le climat déterminent les activités de chaque région.", "Landforms and climate determine each region's activities."], ["Il faut équilibrer l'exploitation des ressources et la protection de l'environnement.", "Resource use must be balanced with environmental protection."]],
    examples: [
      { problem: ["Région où l'on cultive le blé et élève du bétail?", "Region growing wheat and raising cattle?"], steps: [["Terres plates et fertiles du sud.", "Flat, fertile land in the south."]], answer: ["La prairie", "The grassland"] },
      { problem: ["Le pétrole est-il renouvelable?", "Is oil renewable?"], steps: [["Il met des millions d'années à se former.", "It takes millions of years to form."]], answer: ["Non", "No"] },
    ],
    mistakes: [["Croire que l'Alberta n'est que des Prairies.", "Thinking Alberta is only prairie."], ["Confondre capitale et plus grande ville.", "Confusing capital and largest city."]],
    practice: [
      [["Capitale de l'Alberta?", "Capital of Alberta?"], ["Edmonton", "Edmonton"]],
      [["Parc national près de Banff?", "National park around Banff?"], ["Le parc national Banff", "Banff National Park"]],
      [["Région la plus vaste du nord?", "Largest northern region?"], ["La forêt boréale", "The boreal forest"]],
      [["Une ressource renouvelable?", "A renewable resource?"], ["La forêt", "Forests"]],
      [["Montagnes de l'ouest de l'Alberta?", "Mountains in western Alberta?"], ["Les Rocheuses", "The Rockies"]],
    ],
    tips: [["Planifiez une sortie dans un parc provincial.", "Plan an outing to a provincial park."], ["Marquez sur une carte les lieux visités en famille.", "Mark places you have visited on a map."]],
  }),
  chapter("alberta-history", ["L'histoire de l'Alberta", "Alberta's history"], ["Raconter l'histoire de l'Alberta : Premières Nations, Métis, francophones, traite des fourrures, colonisation.", "Tell Alberta's story: First Nations, Métis, francophones, fur trade, settlement."], {
    summary: ["Les Premières Nations (Pieds-Noirs, Cris, Dénés, Stoneys…) vivent sur ces terres depuis des milliers d'années. Puis viennent la traite des fourrures, les Métis, les missionnaires et colons francophones, les traités, le chemin de fer et, en 1905, la création de la province.", "First Nations (Blackfoot, Cree, Dene, Stoney…) have lived here for thousands of years. Then came the fur trade, the Métis, francophone missionaries and settlers, the treaties, the railway and, in 1905, the creation of the province."],
    mustKnow: [["Traités 6, 7 et 8 couvrent la majeure partie de l'Alberta.", "Treaties 6, 7 and 8 cover most of Alberta."], ["L'Alberta devient une province en 1905.", "Alberta became a province in 1905."], ["Des communautés francophones comme Saint-Paul, Bonnyville, Saint-Albert et Rivière-la-Paix ont marqué l'histoire.", "Francophone communities such as St. Paul, Bonnyville, St. Albert and Peace River shaped history."]],
    explanation: [["Le bison était au cœur de la vie des peuples des Plaines.", "The bison was central to Plains peoples' lives."], ["La Compagnie de la Baie d'Hudson et la Compagnie du Nord-Ouest se disputaient la traite.", "The Hudson's Bay Company and North West Company competed for the fur trade."]],
    examples: [
      { problem: ["Année de création de l'Alberta?", "Year Alberta was created?"], steps: [["Au début du XXe siècle.", "Early 20th century."]], answer: ["1905", "1905"] },
      { problem: ["Qui sont les Métis?", "Who are the Métis?"], steps: [["Peuple né des unions entre Européens et Premières Nations.", "A people from unions of Europeans and First Nations."]], answer: ["Un peuple autochtone distinct", "A distinct Indigenous people"] },
    ],
    mistakes: [["Commencer l'histoire de l'Alberta à l'arrivée des Européens.", "Starting Alberta's history with European arrival."], ["Croire que les traités sont de l'histoire ancienne sans effet aujourd'hui.", "Thinking treaties are ancient history with no effect today."]],
    practice: [
      [["Animal clé des peuples des Plaines?", "Key animal for Plains peoples?"], ["Le bison", "The bison"]],
      [["Traité qui couvre Edmonton?", "Treaty covering Edmonton?"], ["Traité 6", "Treaty 6"]],
      [["Traité qui couvre Calgary?", "Treaty covering Calgary?"], ["Traité 7", "Treaty 7"]],
      [["Nomme une communauté francophone de l'Alberta.", "Name an Alberta francophone community."], ["Saint-Paul, Bonnyville", "St. Paul, Bonnyville"]],
      [["Ce qui a facilité l'arrivée des colons?", "What made settlement easier?"], ["Le chemin de fer", "The railway"]],
    ],
    tips: [["Visitez le Head-Smashed-In Buffalo Jump ou un site historique.", "Visit Head-Smashed-In Buffalo Jump or a historic site."], ["Renseignez-vous sur le territoire de traité où vous vivez.", "Learn which treaty territory you live on."]],
  }),
]);

export const albertaSocial5 = social(5, ["Le Canada : le territoire, son histoire et ses récits", "Canada: the land, histories and stories"], [
  chapter("canada-regions", ["Les régions du Canada", "Canada's regions"], ["Décrire les régions physiques, les provinces et territoires et leurs ressources.", "Describe physical regions, provinces and territories and their resources."], {
    summary: ["Le Canada compte 10 provinces et 3 territoires et plusieurs régions physiques : Cordillère, Plaines intérieures, Bouclier canadien, Basses-terres des Grands Lacs et du Saint-Laurent, Appalaches, Arctique.", "Canada has 10 provinces and 3 territories and several physical regions: Cordillera, Interior Plains, Canadian Shield, Great Lakes–St. Lawrence Lowlands, Appalachians, Arctic."],
    mustKnow: [["Capitale du Canada : Ottawa.", "Capital of Canada: Ottawa."], ["Le Bouclier canadien est la plus grande région.", "The Canadian Shield is the largest region."], ["Chaque région a des ressources propres (pêche, forêts, mines, agriculture).", "Each region has its own resources (fishing, forests, mining, farming)."]],
    explanation: [["La plupart des Canadiens vivent près de la frontière sud.", "Most Canadians live near the southern border."], ["Le relief influence le climat et les activités.", "Landforms influence climate and activities."]],
    examples: [
      { problem: ["Trois territoires du Canada?", "Canada's three territories?"], steps: [["Au nord.", "In the north."]], answer: ["Yukon, Territoires du Nord-Ouest, Nunavut", "Yukon, Northwest Territories, Nunavut"] },
      { problem: ["Région de l'Alberta à l'est des Rocheuses?", "Alberta's region east of the Rockies?"], steps: [["Terres plates.", "Flat land."]], answer: ["Les Plaines intérieures", "Interior Plains"] },
    ],
    mistakes: [["Croire que Toronto est la capitale.", "Thinking Toronto is the capital."], ["Confondre province et territoire.", "Confusing province and territory."]],
    practice: [
      [["Combien de provinces?", "How many provinces?"], ["10", "10"]],
      [["Province francophone majoritaire?", "Majority-francophone province?"], ["Le Québec", "Quebec"]],
      [["Seule province officiellement bilingue?", "Only officially bilingual province?"], ["Le Nouveau-Brunswick", "New Brunswick"]],
      [["Capitale du Canada?", "Capital of Canada?"], ["Ottawa", "Ottawa"]],
      [["Plus grande région physique?", "Largest physical region?"], ["Le Bouclier canadien", "The Canadian Shield"]],
    ],
    tips: [["Faites un casse-tête de la carte du Canada.", "Do a Canada map puzzle."], ["Associez chaque province à une ressource ou un produit.", "Match each province to a resource or product."]],
  }),
  chapter("canada-history", ["Histoire du Canada", "Canadian history"], ["Décrire les peuples autochtones, la Nouvelle-France, le régime britannique et la Confédération.", "Describe Indigenous peoples, New France, British rule and Confederation."], {
    summary: ["L'histoire du Canada commence avec les peuples autochtones. Puis viennent la Nouvelle-France (1608, Québec), la Conquête britannique (1759–1763), l'arrivée des Loyalistes et la Confédération de 1867. Les pensionnats autochtones sont une page douloureuse que le pays s'efforce de reconnaître.", "Canada's history begins with Indigenous peoples. Then came New France (1608, Quebec), the British Conquest (1759–1763), the Loyalists and Confederation in 1867. Residential schools are a painful chapter the country is working to acknowledge."],
    mustKnow: [["1608 : Champlain fonde Québec.", "1608: Champlain founds Quebec."], ["1867 : Confédération (4 provinces au départ).", "1867: Confederation (4 provinces at first)."], ["30 septembre : Journée nationale de la vérité et de la réconciliation.", "September 30: National Day for Truth and Reconciliation."]],
    explanation: [["Les coureurs des bois et les voyageurs ont exploré l'ouest pour la fourrure.", "Coureurs des bois and voyageurs explored the west for furs."], ["Louis Riel a défendu les droits des Métis.", "Louis Riel defended Métis rights."]],
    examples: [
      { problem: ["Quatre provinces de 1867?", "The four 1867 provinces?"], steps: [["Est du Canada.", "Eastern Canada."]], answer: ["Ontario, Québec, Nouvelle-Écosse, Nouveau-Brunswick", "Ontario, Quebec, Nova Scotia, New Brunswick"] },
      { problem: ["Pourquoi porte-t-on un chandail orange le 30 septembre?", "Why wear orange on September 30?"], steps: [["En mémoire des enfants des pensionnats.", "In memory of residential school children."]], answer: ["Pour la vérité et la réconciliation", "For truth and reconciliation"] },
    ],
    mistakes: [["Commencer l'histoire en 1867.", "Starting history in 1867."], ["Oublier le rôle des francophones dans l'ouest.", "Forgetting francophones' role in the west."]],
    practice: [
      [["Fondateur de Québec?", "Founder of Quebec City?"], ["Samuel de Champlain", "Samuel de Champlain"]],
      [["Année de la Confédération?", "Year of Confederation?"], ["1867", "1867"]],
      [["Chef métis du XIXe siècle?", "19th-century Métis leader?"], ["Louis Riel", "Louis Riel"]],
      [["Premier ministre en 1867?", "Prime minister in 1867?"], ["John A. Macdonald", "John A. Macdonald"]],
      [["Couleur du 30 septembre?", "Colour worn on September 30?"], ["Orange", "Orange"]],
    ],
    tips: [["Regardez les « Minutes du patrimoine » ensemble.", "Watch Heritage Minutes together."], ["Lisez un livre jeunesse d'un auteur autochtone.", "Read a children's book by an Indigenous author."]],
  }),
]);

export const albertaSocial6 = social(6, ["Les citoyens participent à la prise de décision", "Citizens participating in decision making"], [
  chapter("democracy-government", ["Démocratie et gouvernements", "Democracy and government"], ["Expliquer la démocratie, les élections et les trois paliers de gouvernement.", "Explain democracy, elections and the three levels of government."], {
    summary: ["Au Canada, les citoyens choisissent leurs représentants lors d'élections. Il existe trois paliers : municipal (maire, conseil), provincial (premier ministre de l'Alberta, députés à Edmonton) et fédéral (premier ministre du Canada, Parlement à Ottawa). La Charte canadienne protège les droits.", "In Canada, citizens choose representatives in elections. There are three levels: municipal (mayor, council), provincial (Alberta's premier, MLAs in Edmonton) and federal (prime minister, Parliament in Ottawa). The Canadian Charter protects rights."],
    mustKnow: [["Municipal : routes locales, parcs, collecte des déchets.", "Municipal: local roads, parks, garbage."], ["Provincial : éducation, santé.", "Provincial: education, health."], ["Fédéral : défense, monnaie, citoyenneté.", "Federal: defence, currency, citizenship."]],
    explanation: [["Démocratie représentative : on élit des personnes qui décident pour nous.", "Representative democracy: we elect people who decide for us."], ["L'Athènes antique et la Confédération haudenosaunee (iroquoise) sont des modèles historiques de prise de décision.", "Ancient Athens and the Haudenosaunee (Iroquois) Confederacy are historical models of decision-making."]],
    examples: [
      { problem: ["Qui s'occupe des écoles?", "Who runs schools?"], steps: [["L'éducation est une compétence provinciale.", "Education is a provincial responsibility."]], answer: ["Le gouvernement provincial", "The provincial government"] },
      { problem: ["Âge pour voter au Canada?", "Voting age in Canada?"], steps: [["Citoyens adultes.", "Adult citizens."]], answer: ["18 ans", "18"] },
    ],
    mistakes: [["Confondre premier ministre provincial et fédéral.", "Confusing premier and prime minister."], ["Croire que seuls les adultes peuvent participer (les jeunes peuvent s'exprimer, pétitionner).", "Thinking only adults can take part (youth can speak up, petition)."]],
    practice: [
      [["Chef d'une ville?", "Head of a city?"], ["Le maire (la mairesse)", "The mayor"]],
      [["Palier responsable de la monnaie?", "Level responsible for currency?"], ["Fédéral", "Federal"]],
      [["Document qui protège les droits?", "Document protecting rights?"], ["La Charte canadienne des droits et libertés", "The Canadian Charter of Rights and Freedoms"]],
      [["Où siège le gouvernement de l'Alberta?", "Where does Alberta's government sit?"], ["À Edmonton (Assemblée législative)", "Edmonton (Legislative Assembly)"]],
      [["Une façon pour un élève de participer?", "A way a student can participate?"], ["Conseil étudiant, pétition, lettre au conseil", "Student council, petition, letter to council"]],
    ],
    tips: [["Visitez l'Assemblée législative ou un conseil municipal.", "Visit the Legislature or a city council meeting."], ["Discutez d'une élection en cours à la maison.", "Discuss a current election at home."]],
  }),
  chapter("rights-responsibilities", ["Droits et responsabilités", "Rights and responsibilities"], ["Relier les droits garantis par la Charte aux responsabilités des citoyens.", "Link Charter rights to citizens' responsibilities."], {
    summary: ["La Charte canadienne garantit des libertés (expression, religion), des droits démocratiques, des droits à l'égalité et des droits linguistiques (écoles de langue française en milieu minoritaire, article 23). Chaque droit vient avec des responsabilités.", "The Canadian Charter guarantees freedoms (expression, religion), democratic rights, equality rights and language rights (French-language minority schools, section 23). Every right comes with responsibilities."],
    mustKnow: [["Article 23 : droit à l'instruction dans la langue de la minorité.", "Section 23: right to minority-language education."], ["Liberté d'expression ≠ droit de blesser ou de mentir sur autrui.", "Freedom of expression ≠ right to harm or lie about others."], ["Responsabilités : voter, respecter les lois et les autres.", "Responsibilities: vote, respect laws and others."]],
    explanation: [["Les écoles francophones de l'Alberta existent grâce à l'article 23.", "Alberta's francophone schools exist thanks to section 23."], ["Les droits peuvent avoir des limites raisonnables.", "Rights can have reasonable limits."]],
    examples: [
      { problem: ["Pourquoi peut-on fréquenter une école francophone en Alberta?", "Why can children attend a francophone school in Alberta?"], steps: [["Droits linguistiques de la Charte.", "Charter language rights."]], answer: ["Article 23 de la Charte", "Section 23 of the Charter"] },
      { problem: ["Une responsabilité liée à la liberté d'expression?", "A responsibility tied to freedom of expression?"], steps: [["Respecter autrui.", "Respect others."]], answer: ["Ne pas diffamer ni harceler", "Not defaming or harassing"] },
    ],
    mistakes: [["Penser qu'un droit est illimité.", "Thinking a right is unlimited."], ["Oublier les responsabilités.", "Forgetting responsibilities."]],
    practice: [
      [["Année de la Charte?", "Year of the Charter?"], ["1982", "1982"]],
      [["Nomme une liberté fondamentale.", "Name a fundamental freedom."], ["La liberté d'expression", "Freedom of expression"]],
      [["Droit démocratique principal?", "Main democratic right?"], ["Voter", "Voting"]],
      [["Une responsabilité de l'élève?", "A student's responsibility?"], ["Respecter les règles de l'école", "Respect school rules"]],
      [["Article sur l'éducation en langue minoritaire?", "Section on minority-language education?"], ["L'article 23", "Section 23"]],
    ],
    tips: [["Lisez ensemble une version jeunesse de la Charte.", "Read a youth version of the Charter together."], ["Discutez d'un conflit entre deux droits.", "Discuss a conflict between two rights."]],
  }),
]);

export const albertaSocial7 = social(7, ["Le Canada : origines, histoires et mouvements de population", "Canada: origins, histories and movement of peoples"], [
  chapter("new-france-british", ["Nouvelle-France et Amérique du Nord britannique", "New France and British North America"], ["Analyser les interactions entre peuples autochtones, Français et Britanniques avant 1867.", "Analyze interactions among Indigenous peoples, French and British before 1867."], {
    summary: ["L'élève étudie la vie en Nouvelle-France (seigneuries, traite des fourrures, alliances autochtones), la Conquête de 1759, la Proclamation royale (1763), l'Acte de Québec (1774), l'arrivée des Loyalistes et la déportation des Acadiens (1755).", "Students study life in New France (seigneuries, fur trade, Indigenous alliances), the 1759 Conquest, the Royal Proclamation (1763), the Quebec Act (1774), the Loyalists and the Acadian deportation (1755)."],
    mustKnow: [["1755 : Grand Dérangement (déportation des Acadiens).", "1755: Great Upheaval (Acadian deportation)."], ["1759 : bataille des plaines d'Abraham.", "1759: Battle of the Plains of Abraham."], ["1774 : l'Acte de Québec protège la langue, la religion et le droit civil français.", "1774: the Quebec Act protects French language, religion and civil law."]],
    explanation: [["Les alliances avec les nations autochtones étaient essentielles à la traite et à la guerre.", "Alliances with Indigenous nations were essential to trade and war."], ["Ces événements expliquent la dualité linguistique du Canada.", "These events explain Canada's linguistic duality."]],
    examples: [
      { problem: ["Pourquoi l'Acte de Québec a-t-il été adopté?", "Why was the Quebec Act passed?"], steps: [["Garder la loyauté des Canadiens français.", "Keep French Canadians loyal."]], answer: ["Pour éviter une révolte et garder la colonie", "To prevent revolt and keep the colony"] },
      { problem: ["Qui étaient les Loyalistes?", "Who were the Loyalists?"], steps: [["Après la Révolution américaine.", "After the American Revolution."]], answer: ["Des colons restés fidèles à la Couronne britannique", "Colonists loyal to the British Crown"] },
    ],
    mistakes: [["Présenter les peuples autochtones comme passifs.", "Portraying Indigenous peoples as passive."], ["Confondre Acadie et Nouvelle-France (colonies distinctes).", "Confusing Acadia and New France (separate colonies)."]],
    practice: [
      [["Système d'organisation des terres en Nouvelle-France?", "Land system in New France?"], ["Le régime seigneurial", "The seigneurial system"]],
      [["Traité qui cède la Nouvelle-France?", "Treaty ceding New France?"], ["Traité de Paris (1763)", "Treaty of Paris (1763)"]],
      [["Année de la déportation des Acadiens?", "Year of the Acadian deportation?"], ["1755", "1755"]],
      [["Général britannique en 1759?", "British general in 1759?"], ["James Wolfe", "James Wolfe"]],
      [["Général français en 1759?", "French general in 1759?"], ["Montcalm", "Montcalm"]],
    ],
    tips: [["Faites une ligne du temps de 1608 à 1867.", "Make a timeline from 1608 to 1867."], ["Comparez les points de vue français, britannique et autochtone d'un même événement.", "Compare French, British and Indigenous views of the same event."]],
  }),
  chapter("confederation-immigration", ["Confédération, expansion et immigration", "Confederation, expansion and immigration"], ["Analyser la Confédération, l'expansion vers l'ouest et les vagues d'immigration.", "Analyze Confederation, westward expansion and waves of immigration."], {
    summary: ["Après 1867, le Canada s'étend vers l'ouest : achat de la Terre de Rupert, création du Manitoba (1870), traités numérotés, chemin de fer, résistances métisses (1869–70, 1885). Des vagues d'immigrants (Ukrainiens, Chinois, Européens, plus tard du monde entier) transforment le pays.", "After 1867, Canada expands west: purchase of Rupert's Land, creation of Manitoba (1870), numbered treaties, the railway, Métis resistances (1869–70, 1885). Waves of immigrants (Ukrainian, Chinese, European, later worldwide) transform the country."],
    mustKnow: [["Le chemin de fer du Canadien Pacifique est achevé en 1885.", "The Canadian Pacific Railway was completed in 1885."], ["La taxe d'entrée imposée aux Chinois est une injustice reconnue.", "The Chinese Head Tax is an acknowledged injustice."], ["Les traités numérotés (1 à 11) ont été signés de 1871 à 1921.", "The numbered treaties (1 to 11) were signed 1871–1921."]],
    explanation: [["Les « Dernier meilleur Ouest » de Clifford Sifton attiraient des colons agricoles.", "Clifford Sifton's “Last Best West” campaign attracted farm settlers."], ["Les perspectives divergent : progrès pour certains, dépossession pour d'autres.", "Perspectives differ: progress for some, dispossession for others."]],
    examples: [
      { problem: ["Pourquoi construire un chemin de fer transcontinental?", "Why build a transcontinental railway?"], steps: [["Promesse à la Colombie-Britannique.", "A promise to British Columbia."]], answer: ["Unir le pays et peupler l'ouest", "Unite the country and settle the west"] },
      { problem: ["Communauté immigrante marquante dans l'est de l'Alberta?", "A major immigrant community in east-central Alberta?"], steps: [["Église à dôme, pysanky.", "Domed churches, pysanky."]], answer: ["Les Ukrainiens", "Ukrainians"] },
    ],
    mistakes: [["Présenter l'expansion uniquement comme un progrès.", "Presenting expansion only as progress."], ["Oublier le rôle des travailleurs chinois dans le chemin de fer.", "Forgetting Chinese workers' role in the railway."]],
    practice: [
      [["Province créée en 1870?", "Province created in 1870?"], ["Le Manitoba", "Manitoba"]],
      [["Année de la résistance du Nord-Ouest?", "Year of the North-West Resistance?"], ["1885", "1885"]],
      [["Ministre de la campagne d'immigration vers l'ouest?", "Minister of the western immigration campaign?"], ["Clifford Sifton", "Clifford Sifton"]],
      [["Territoire acheté à la Compagnie de la Baie d'Hudson?", "Territory bought from the Hudson's Bay Company?"], ["La Terre de Rupert", "Rupert's Land"]],
      [["Une injustice envers les immigrants chinois?", "An injustice toward Chinese immigrants?"], ["La taxe d'entrée", "The Head Tax"]],
    ],
    tips: [["Retracez l'histoire migratoire de votre famille.", "Trace your family's migration story."], ["Visitez le Village culturel ukrainien (près d'Edmonton).", "Visit the Ukrainian Cultural Heritage Village (near Edmonton)."]],
  }),
]);

export const albertaSocial8 = social(8, ["Visions du monde à travers l'histoire", "Historical worldviews examined"], [
  chapter("renaissance", ["La Renaissance européenne", "The European Renaissance"], ["Expliquer comment la Renaissance a changé la vision du monde en Europe.", "Explain how the Renaissance changed Europe's worldview."], {
    summary: ["La Renaissance (XIVe–XVIIe siècles) marque le passage d'une vision centrée sur la religion à l'humanisme. L'imprimerie, les arts (Léonard de Vinci, Michel-Ange), les sciences (Copernic, Galilée) et les grandes explorations transforment la société.", "The Renaissance (14th–17th centuries) shifts Europe from a religion-centred worldview to humanism. Printing, the arts (Leonardo, Michelangelo), science (Copernicus, Galileo) and exploration transform society."],
    mustKnow: [["Humanisme : confiance dans la raison et le potentiel humain.", "Humanism: trust in reason and human potential."], ["Imprimerie de Gutenberg (vers 1450) : diffusion des idées.", "Gutenberg's press (around 1450): ideas spread."], ["Héliocentrisme : la Terre tourne autour du Soleil.", "Heliocentrism: Earth orbits the Sun."]],
    explanation: [["Le mécénat (Médicis) a financé les artistes.", "Patronage (the Medici) funded artists."], ["Les explorations ont aussi entraîné la colonisation et ses conséquences.", "Exploration also led to colonization and its consequences."]],
    examples: [
      { problem: ["Pourquoi l'imprimerie est-elle importante?", "Why was printing important?"], steps: [["Livres moins chers et plus nombreux.", "Cheaper, more numerous books."]], answer: ["Elle diffuse les connaissances", "It spread knowledge"] },
      { problem: ["Qui a défendu l'héliocentrisme devant l'Église?", "Who defended heliocentrism before the Church?"], steps: [["Astronome italien.", "Italian astronomer."]], answer: ["Galilée", "Galileo"] },
    ],
    mistakes: [["Croire que la Renaissance a profité à tous également.", "Thinking the Renaissance benefited everyone equally."], ["Confondre Moyen Âge et Renaissance.", "Confusing the Middle Ages and the Renaissance."]],
    practice: [
      [["Ville berceau de la Renaissance?", "Birthplace city of the Renaissance?"], ["Florence", "Florence"]],
      [["Peintre de la Joconde?", "Painter of the Mona Lisa?"], ["Léonard de Vinci", "Leonardo da Vinci"]],
      [["Famille de mécènes de Florence?", "Patron family of Florence?"], ["Les Médicis", "The Medici"]],
      [["Inventeur de l'imprimerie à caractères mobiles en Europe?", "Inventor of movable-type printing in Europe?"], ["Gutenberg", "Gutenberg"]],
      [["Qu'est-ce que l'humanisme?", "What is humanism?"], ["Mettre l'humain et la raison au centre", "Putting humans and reason at the centre"]],
    ],
    tips: [["Regardez des œuvres de la Renaissance en ligne (musées virtuels).", "View Renaissance art online (virtual museums)."], ["Comparez une carte médiévale et une carte de la Renaissance.", "Compare a medieval and a Renaissance map."]],
  }),
  chapter("japan-aztecs", ["Japon isolé et Empire aztèque", "Isolated Japan and the Aztec Empire"], ["Comparer la vision du monde du Japon d'Edo et des Aztèques face au contact extérieur.", "Compare the worldviews of Edo Japan and the Aztecs facing outside contact."], {
    summary: ["Le Japon de l'époque Edo (1603–1868) choisit l'isolement (sakoku) pour préserver sa culture. L'Empire aztèque, puissant et organisé, est conquis par les Espagnols (Cortés, 1521). Ces deux cas montrent des réactions opposées au contact avec d'autres cultures.", "Edo Japan (1603–1868) chose isolation (sakoku) to protect its culture. The powerful, organized Aztec Empire was conquered by the Spanish (Cortés, 1521). The two cases show opposite reactions to contact with other cultures."],
    mustKnow: [["Shogunat Tokugawa : pouvoir militaire, société hiérarchisée.", "Tokugawa shogunate: military rule, hierarchical society."], ["Tenochtitlan : capitale aztèque sur un lac (Mexico).", "Tenochtitlan: Aztec capital on a lake (Mexico City)."], ["Maladies européennes : cause majeure de la chute aztèque.", "European diseases: a major cause of the Aztec fall."]],
    explanation: [["L'isolement a protégé la culture japonaise mais limité les échanges.", "Isolation protected Japanese culture but limited exchange."], ["La conquête espagnole a imposé une nouvelle vision du monde (religion, langue).", "Spanish conquest imposed a new worldview (religion, language)."]],
    examples: [
      { problem: ["Pourquoi le Japon s'est-il isolé?", "Why did Japan isolate itself?"], steps: [["Peur de l'influence étrangère et du christianisme.", "Fear of foreign influence and Christianity."]], answer: ["Pour préserver sa culture et son pouvoir", "To preserve its culture and power"] },
      { problem: ["Deux causes de la chute des Aztèques?", "Two causes of the Aztec fall?"], steps: [["Pensez santé et alliances.", "Think health and alliances."]], answer: ["Maladies et alliés autochtones de Cortés", "Disease and Cortés's Indigenous allies"] },
    ],
    mistakes: [["Juger une société passée avec nos valeurs actuelles sans contexte.", "Judging a past society by today's values without context."], ["Croire que les Espagnols ont gagné seulement grâce aux armes.", "Thinking the Spanish won only through weapons."]],
    practice: [
      [["Nom de la politique d'isolement japonaise?", "Name of Japan's isolation policy?"], ["Sakoku", "Sakoku"]],
      [["Capitale aztèque?", "Aztec capital?"], ["Tenochtitlan", "Tenochtitlan"]],
      [["Conquérant espagnol des Aztèques?", "Spanish conqueror of the Aztecs?"], ["Hernán Cortés", "Hernán Cortés"]],
      [["Guerriers japonais de la classe supérieure?", "Japanese upper-class warriors?"], ["Les samouraïs", "Samurai"]],
      [["Fin de l'isolement japonais (vers)?", "End of Japanese isolation (around)?"], ["1853–1868 (arrivée de Perry, ère Meiji)", "1853–1868 (Perry's arrival, Meiji era)"]],
    ],
    tips: [["Comparez les deux sociétés dans un tableau.", "Compare the two societies in a table."], ["Discutez : que choisiriez-vous, s'isoler ou s'ouvrir?", "Discuss: would you choose isolation or openness?"]],
  }),
]);

export const albertaSocial9 = social(9, ["Le Canada : possibilités et défis", "Canada: opportunities and challenges"], [
  chapter("governance-rights", ["Gouvernance et droits", "Governance and rights"], ["Expliquer le processus législatif fédéral, le système judiciaire et la Charte.", "Explain the federal law-making process, the justice system and the Charter."], {
    summary: ["L'élève étudie comment une loi est adoptée (Chambre des communes, Sénat, sanction royale), le rôle des tribunaux, la Loi sur le système de justice pénale pour les adolescents et l'influence de la Charte sur les droits collectifs (langues officielles, droits autochtones).", "Students study how a bill becomes law (House of Commons, Senate, royal assent), the role of courts, the Youth Criminal Justice Act and the Charter's effect on collective rights (official languages, Indigenous rights)."],
    mustKnow: [["Projet de loi : 3 lectures aux Communes, 3 au Sénat, sanction royale.", "Bill: 3 readings in the Commons, 3 in the Senate, royal assent."], ["LSJPA : les jeunes de 12 à 17 ans sont jugés différemment des adultes.", "YCJA: youth aged 12–17 are treated differently from adults."], ["Droits collectifs : langues officielles (art. 16–23), droits autochtones (art. 35).", "Collective rights: official languages (s. 16–23), Indigenous rights (s. 35)."]],
    explanation: [["Les groupes de pression et les médias influencent les décisions politiques.", "Lobby groups and media influence political decisions."], ["Le système électoral uninominal majoritaire peut donner une majorité de sièges avec moins de 50 % des votes.", "First-past-the-post can give a seat majority with under 50% of votes."]],
    examples: [
      { problem: ["Qui donne la sanction royale?", "Who gives royal assent?"], steps: [["Représentant de la Couronne.", "The Crown's representative."]], answer: ["Le gouverneur général", "The Governor General"] },
      { problem: ["Objectif principal de la LSJPA?", "Main goal of the YCJA?"], steps: [["Pensez réhabilitation.", "Think rehabilitation."]], answer: ["Réadapter et réinsérer les jeunes", "Rehabilitate and reintegrate youth"] },
    ],
    mistakes: [["Confondre Sénat et Chambre des communes.", "Confusing the Senate and House of Commons."], ["Croire que les droits collectifs s'opposent aux droits individuels.", "Thinking collective rights oppose individual rights."]],
    practice: [
      [["Élus fédéraux siégeant aux Communes?", "Elected federal members in the Commons?"], ["Les députés", "Members of Parliament (MPs)"]],
      [["Membres du Sénat sont élus ou nommés?", "Senators: elected or appointed?"], ["Nommés", "Appointed"]],
      [["Âge visé par la LSJPA?", "Ages covered by the YCJA?"], ["12 à 17 ans", "12 to 17"]],
      [["Article sur les droits autochtones?", "Section on Indigenous rights?"], ["Article 35", "Section 35"]],
      [["Nom du système électoral canadien?", "Canada's electoral system?"], ["Uninominal majoritaire à un tour", "First-past-the-post"]],
    ],
    tips: [["Suivez un projet de loi d'actualité.", "Follow a current bill."], ["Discutez de la place des jeunes dans la justice.", "Discuss youth in the justice system."]],
  }),
  chapter("economics-choices", ["Économie et choix de société", "Economics and societal choices"], ["Comparer économie de marché et économie mixte; analyser consommation et qualité de vie.", "Compare market and mixed economies; analyze consumerism and quality of life."], {
    summary: ["Le Canada a une économie mixte : marché libre, mais aussi programmes publics (santé, éducation). L'élève analyse l'offre et la demande, le consumérisme, la publicité et les choix sur la qualité de vie et l'environnement.", "Canada has a mixed economy: a free market plus public programs (health, education). Students analyze supply and demand, consumerism, advertising and choices about quality of life and the environment."],
    mustKnow: [["Offre et demande déterminent les prix dans un marché.", "Supply and demand set market prices."], ["Économie mixte : rôle du gouvernement (impôts, services, réglementation).", "Mixed economy: government role (taxes, services, regulation)."], ["Consommation responsable : impact sur l'environnement et la société.", "Responsible consumption: impact on environment and society."]],
    explanation: [["Si la demande monte et l'offre reste la même, le prix monte.", "If demand rises and supply stays the same, price rises."], ["Les syndicats, les entreprises et les consommateurs influencent les politiques économiques.", "Unions, businesses and consumers influence economic policy."]],
    examples: [
      { problem: ["Pénurie de consoles de jeux avant Noël : effet sur le prix?", "Game console shortage before the holidays: effect on price?"], steps: [["Demande forte, offre faible.", "High demand, low supply."]], answer: ["Le prix monte", "The price rises"] },
      { problem: ["Un exemple de service public financé par les impôts?", "A tax-funded public service?"], steps: [["Pensez santé.", "Think health."]], answer: ["Les soins de santé", "Health care"] },
    ],
    mistakes: [["Croire que le Canada est une économie de marché pure.", "Thinking Canada is a pure market economy."], ["Ignorer l'effet de la publicité sur nos choix.", "Ignoring advertising's effect on our choices."]],
    practice: [
      [["Qu'est-ce que le consumérisme?", "What is consumerism?"], ["L'idée que consommer plus apporte le bonheur ou la croissance", "The idea that buying more brings happiness or growth"]],
      [["Offre grande, demande faible : prix?", "High supply, low demand: price?"], ["Il baisse", "It drops"]],
      [["Un rôle du gouvernement dans l'économie?", "A government role in the economy?"], ["Réglementer, offrir des services", "Regulate, provide services"]],
      [["Qu'est-ce qu'une économie mixte?", "What is a mixed economy?"], ["Marché + intervention de l'État", "Market + government involvement"]],
      [["Un choix de consommation responsable?", "A responsible consumer choice?"], ["Acheter local, réparer, réutiliser", "Buy local, repair, reuse"]],
    ],
    tips: [["Analysez ensemble un achat important de la famille.", "Analyze a major family purchase together."], ["Comparez prix et qualité de deux produits.", "Compare price and quality of two products."]],
  }),
]);

function seniorSocial(code: string, grade: number, theme: Pair, chapters: LibraryChapter[]) {
  const level: Pair = [`${grade}e année (secondaire 2e cycle)`, `Grade ${grade} (senior high)`];
  return social(grade, theme, chapters, `social-${code}`, [`Études sociales ${code}`, `Social Studies ${code}`], level);
}

const essayMustKnow: Pair[] = [
  ["Réponse à une question d'enjeu : position claire, arguments, preuves, contre-arguments.", "Position paper: clear stance, arguments, evidence, counterarguments."],
  ["Analyser une source : auteur, perspective, but, biais.", "Analyze a source: author, perspective, purpose, bias."],
  ["Utiliser des exemples historiques et contemporains.", "Use historical and current examples."],
];

export const albertaSocial101 = seniorSocial("10-1", 10, ["Perspectives sur la mondialisation", "Perspectives on globalization"], [
  chapter("globalization-identity", ["Mondialisation et identité", "Globalization and identity"], ["Évaluer les effets de la mondialisation sur l'identité, la langue et la culture.", "Assess globalization's effects on identity, language and culture."], {
    summary: ["La mondialisation relie les sociétés par le commerce, la technologie et les médias. Elle offre des possibilités mais menace parfois les langues et cultures minoritaires (homogénéisation, américanisation). Les francophones et les peuples autochtones développent des stratégies de préservation.", "Globalization links societies through trade, technology and media. It creates opportunities but can threaten minority languages and cultures (homogenization, Americanization). Francophones and Indigenous peoples develop preservation strategies."],
    mustKnow: essayMustKnow,
    explanation: [["Hybridation culturelle : mélange de cultures (ex. : musique fusion).", "Cultural hybridization: blending cultures (e.g., fusion music)."], ["Les lois sur le contenu canadien (CRTC) protègent la culture nationale.", "Canadian content rules (CRTC) protect national culture."]],
    examples: [
      { problem: ["Une réaction à la menace contre une langue minoritaire?", "A response to threats to a minority language?"], steps: [["Pensez éducation et médias.", "Think education and media."]], answer: ["Écoles et médias en langue minoritaire", "Minority-language schools and media"] },
      { problem: ["Exemple d'homogénéisation culturelle?", "An example of cultural homogenization?"], steps: [["Mêmes marques partout.", "Same brands everywhere."]], answer: ["Chaînes de restauration rapide mondiales", "Global fast-food chains"] },
    ],
    mistakes: [["Présenter la mondialisation comme entièrement bonne ou mauvaise.", "Presenting globalization as wholly good or bad."], ["Oublier de citer des perspectives multiples.", "Forgetting multiple perspectives."]],
    practice: [
      [["Organisme fédéral qui réglemente le contenu canadien?", "Federal body regulating Canadian content?"], ["Le CRTC", "The CRTC"]],
      [["Qu'est-ce que l'acculturation?", "What is acculturation?"], ["Changement culturel au contact d'une autre culture", "Cultural change through contact"]],
      [["Un effet positif de la mondialisation?", "A positive effect of globalization?"], ["Accès aux idées et produits du monde", "Access to world ideas and goods"]],
      [["Un effet négatif?", "A negative effect?"], ["Perte de langues et de traditions", "Loss of languages and traditions"]],
      [["Qu'est-ce qu'un biais dans une source?", "What is bias in a source?"], ["Un point de vue partial", "A one-sided viewpoint"]],
    ],
    tips: [["Discutez de la musique ou des séries que votre ado consomme : d'où viennent-elles?", "Discuss the music or shows your teen consumes: where do they come from?"], ["Lisez ensemble un article d'opinion et identifiez la perspective.", "Read an opinion piece together and identify the perspective."]],
  }),
  chapter("globalization-history-economy", ["Racines historiques et économie mondiale", "Historical roots and the global economy"], ["Analyser le colonialisme, le commerce mondial, les sociétés transnationales et le développement durable.", "Analyze colonialism, global trade, transnational corporations and sustainability."], {
    summary: ["La mondialisation a des racines historiques (mercantilisme, impérialisme, colonialisme) aux conséquences durables, notamment pour les peuples autochtones. Aujourd'hui, les accords de libre-échange et les sociétés transnationales façonnent l'économie, avec des débats sur le travail, l'environnement et le développement durable.", "Globalization has historical roots (mercantilism, imperialism, colonialism) with lasting consequences, especially for Indigenous peoples. Today, free-trade agreements and transnational corporations shape the economy, with debates on labour, environment and sustainability."],
    mustKnow: essayMustKnow,
    explanation: [["L'ACEUM (successeur de l'ALENA) relie le Canada, les États-Unis et le Mexique.", "CUSMA (NAFTA's successor) links Canada, the US and Mexico."], ["Développement durable : répondre aux besoins d'aujourd'hui sans compromettre ceux de demain.", "Sustainability: meeting today's needs without compromising tomorrow's."]],
    examples: [
      { problem: ["Lien entre colonialisme et mondialisation?", "Link between colonialism and globalization?"], steps: [["Extraction des ressources des colonies.", "Resource extraction from colonies."]], answer: ["Les réseaux commerciaux coloniaux ont préparé l'économie mondiale", "Colonial trade networks laid the groundwork for the global economy"] },
      { problem: ["Un enjeu lié aux sociétés transnationales?", "An issue with transnational corporations?"], steps: [["Pensez aux usines à l'étranger.", "Think offshore factories."]], answer: ["Conditions de travail dans les pays en développement", "Working conditions in developing countries"] },
    ],
    mistakes: [["Ignorer les effets du colonialisme sur les peuples autochtones.", "Ignoring colonialism's effects on Indigenous peoples."], ["Confondre commerce équitable et libre-échange.", "Confusing fair trade and free trade."]],
    practice: [
      [["Accord commercial nord-américain actuel?", "Current North American trade agreement?"], ["L'ACEUM", "CUSMA"]],
      [["Qu'est-ce que le libre-échange?", "What is free trade?"], ["Commerce sans tarifs ni quotas", "Trade without tariffs or quotas"]],
      [["Définition du commerce équitable?", "Fair trade definition?"], ["Prix juste pour les producteurs", "A fair price for producers"]],
      [["Qu'est-ce que le mercantilisme?", "What is mercantilism?"], ["Les colonies enrichissent la métropole", "Colonies enrich the mother country"]],
      [["Un geste de développement durable?", "A sustainable development action?"], ["Énergies renouvelables, consommation réduite", "Renewable energy, reduced consumption"]],
    ],
    tips: [["Regardez d'où viennent les vêtements de la maison (étiquettes).", "Check where household clothes come from (labels)."], ["Entraînez-vous à rédiger une prise de position en 45 minutes.", "Practise writing a position paper in 45 minutes."]],
  }),
]);

export const albertaSocial201 = seniorSocial("20-1", 11, ["Perspectives sur le nationalisme", "Perspectives on nationalism"], [
  chapter("nationalism", ["Nationalisme et identité nationale", "Nationalism and national identity"], ["Analyser les formes de nationalisme et leurs conséquences, au Canada et dans le monde.", "Analyze forms of nationalism and their consequences, in Canada and the world."], {
    summary: ["Le nationalisme est un sentiment d'appartenance à une nation, qui peut unir ou diviser. L'élève étudie la Révolution française, le nationalisme ultranationaliste (Seconde Guerre mondiale, génocides), les nations au sein du Canada (Québec, Premières Nations, Métis, Inuits) et l'internationalisme (ONU, OTAN).", "Nationalism is a sense of belonging to a nation that can unite or divide. Students study the French Revolution, ultranationalism (World War II, genocides), nations within Canada (Quebec, First Nations, Métis, Inuit) and internationalism (UN, NATO)."],
    mustKnow: essayMustKnow,
    explanation: [["Nation ≠ État : une nation partage une identité; un État a un gouvernement et des frontières.", "Nation ≠ state: a nation shares an identity; a state has a government and borders."], ["Internationalisme : coopération entre États (maintien de la paix).", "Internationalism: cooperation among states (peacekeeping)."]],
    examples: [
      { problem: ["Exemple d'ultranationalisme?", "Example of ultranationalism?"], steps: [["Régime des années 1930–40.", "A 1930s–40s regime."]], answer: ["L'Allemagne nazie", "Nazi Germany"] },
      { problem: ["Exemple de nation au sein du Canada?", "Example of a nation within Canada?"], steps: [["Reconnaissance par la Chambre en 2006.", "Recognized by the House in 2006."]], answer: ["Les Québécois", "The Québécois"] },
    ],
    mistakes: [["Confondre patriotisme et ultranationalisme.", "Confusing patriotism and ultranationalism."], ["Négliger les perspectives autochtones sur la nation.", "Neglecting Indigenous perspectives on nationhood."]],
    practice: [
      [["Organisation internationale fondée en 1945?", "International organization founded in 1945?"], ["L'ONU", "The UN"]],
      [["Premier ministre canadien lié au maintien de la paix (prix Nobel)?", "Canadian PM linked to peacekeeping (Nobel)?"], ["Lester B. Pearson", "Lester B. Pearson"]],
      [["Référendums sur la souveraineté du Québec?", "Quebec sovereignty referendums?"], ["1980 et 1995", "1980 and 1995"]],
      [["Différence entre nation et État?", "Nation vs state?"], ["Identité partagée vs entité politique", "Shared identity vs political entity"]],
      [["Un génocide reconnu du XXe siècle?", "A recognized 20th-century genocide?"], ["L'Holocauste, Holodomor, Rwanda", "Holocaust, Holodomor, Rwanda"]],
    ],
    tips: [["Discutez de ce que signifie « être Canadien » pour chacun.", "Discuss what “being Canadian” means to each person."], ["Utilisez des sources primaires (discours, affiches).", "Use primary sources (speeches, posters)."]],
  }),
  chapter("canada-national-unity", ["Unité nationale et vision du Canada", "National unity and visions of Canada"], ["Évaluer les politiques et visions concurrentes de l'unité canadienne.", "Assess competing policies and visions of Canadian unity."], {
    summary: ["Le Canada cherche l'unité malgré la diversité : bilinguisme officiel (1969), multiculturalisme (1971, 1988), rapatriement de la Constitution (1982), accords du lac Meech et de Charlottetown, réconciliation avec les peuples autochtones et aliénation de l'Ouest.", "Canada seeks unity amid diversity: official bilingualism (1969), multiculturalism (1971, 1988), patriation of the Constitution (1982), the Meech Lake and Charlottetown accords, reconciliation with Indigenous peoples and Western alienation."],
    mustKnow: essayMustKnow,
    explanation: [["Le Programme énergétique national (1980) a nourri l'aliénation de l'Ouest en Alberta.", "The National Energy Program (1980) fuelled Western alienation in Alberta."], ["La Commission de vérité et réconciliation (2015) a publié 94 appels à l'action.", "The Truth and Reconciliation Commission (2015) issued 94 Calls to Action."]],
    examples: [
      { problem: ["Pourquoi le lac Meech a-t-il échoué?", "Why did Meech Lake fail?"], steps: [["Ratification manquante (Manitoba, Terre-Neuve).", "Missing ratification (Manitoba, Newfoundland)."]], answer: ["Toutes les provinces ne l'ont pas ratifié", "Not all provinces ratified it"] },
      { problem: ["Loi qui fait du français et de l'anglais les langues officielles?", "Law making French and English official?"], steps: [["1969, gouvernement Trudeau.", "1969, Trudeau government."]], answer: ["Loi sur les langues officielles", "Official Languages Act"] },
    ],
    mistakes: [["Présenter une seule vision du Canada comme « la bonne ».", "Presenting one vision of Canada as “the right one”."], ["Oublier l'Ouest dans les débats d'unité.", "Forgetting the West in unity debates."]],
    practice: [
      [["Année du rapatriement de la Constitution?", "Year of patriation?"], ["1982", "1982"]],
      [["Nombre d'appels à l'action de la CVR?", "Number of TRC Calls to Action?"], ["94", "94"]],
      [["Politique qui a fâché l'Alberta en 1980?", "Policy that angered Alberta in 1980?"], ["Programme énergétique national", "National Energy Program"]],
      [["Année de la Loi sur le multiculturalisme?", "Year of the Multiculturalism Act?"], ["1988", "1988"]],
      [["Accord rejeté par référendum en 1992?", "Accord rejected by referendum in 1992?"], ["Charlottetown", "Charlottetown"]],
    ],
    tips: [["Lisez ensemble quelques appels à l'action de la CVR.", "Read some TRC Calls to Action together."], ["Comparez les points de vue albertain et québécois sur le fédéralisme.", "Compare Albertan and Québécois views on federalism."]],
  }),
]);

export const albertaSocial301 = seniorSocial("30-1", 12, ["Perspectives sur l'idéologie", "Perspectives on ideology"], [
  chapter("liberalism-ideologies", ["Libéralisme et idéologies", "Liberalism and ideologies"], ["Analyser l'individualisme et le collectivisme, le libéralisme classique et ses critiques.", "Analyze individualism and collectivism, classical liberalism and its challenges."], {
    summary: ["Une idéologie est un ensemble de croyances sur la façon d'organiser la société. Le cours oppose individualisme et collectivisme, étudie le libéralisme classique (Locke, Smith, Mill), puis ses remises en question : socialisme, communisme, fascisme, et l'évolution vers le libéralisme moderne (État-providence).", "An ideology is a set of beliefs about how society should be organized. The course contrasts individualism and collectivism, studies classical liberalism (Locke, Smith, Mill), then its challenges: socialism, communism, fascism, and the shift to modern liberalism (welfare state)."],
    mustKnow: essayMustKnow,
    explanation: [["Principes du libéralisme : droits individuels, primauté du droit, économie de marché, propriété privée.", "Liberal principles: individual rights, rule of law, market economy, private property."], ["Spectre politique : gauche (égalité, intervention) – droite (liberté économique, tradition).", "Political spectrum: left (equality, intervention) – right (economic freedom, tradition)."]],
    examples: [
      { problem: ["Auteur de « La Richesse des nations »?", "Author of “The Wealth of Nations”?"], steps: [["Main invisible du marché.", "The invisible hand."]], answer: ["Adam Smith", "Adam Smith"] },
      { problem: ["Valeur collectiviste?", "A collectivist value?"], steps: [["Bien commun avant l'individu.", "Common good before the individual."]], answer: ["Responsabilité collective, coopération", "Collective responsibility, cooperation"] },
    ],
    mistakes: [["Associer automatiquement collectivisme et dictature.", "Automatically linking collectivism to dictatorship."], ["Oublier que le Canada mélange principes individualistes et collectivistes.", "Forgetting Canada blends individualist and collectivist principles."]],
    practice: [
      [["Philosophe des droits naturels (vie, liberté, propriété)?", "Philosopher of natural rights (life, liberty, property)?"], ["John Locke", "John Locke"]],
      [["Idéologie de Marx?", "Marx's ideology?"], ["Le communisme", "Communism"]],
      [["Économiste favorable à l'intervention de l'État en crise?", "Economist favouring state intervention in a crisis?"], ["John Maynard Keynes", "John Maynard Keynes"]],
      [["Qu'est-ce que l'État-providence?", "What is the welfare state?"], ["Un État qui offre des programmes sociaux", "A state providing social programs"]],
      [["Idéologie autoritaire ultranationaliste du XXe siècle?", "20th-century ultranationalist authoritarian ideology?"], ["Le fascisme", "Fascism"]],
    ],
    tips: [["Placez des partis politiques actuels sur un spectre gauche-droite.", "Place current parties on a left–right spectrum."], ["Exercez-vous avec les examens de diplôme publiés.", "Practise with released diploma exams."]],
  }),
  chapter("cold-war-citizenship", ["Guerre froide, illibéralisme et citoyenneté", "Cold War, illiberalism and citizenship"], ["Évaluer la guerre froide, les pratiques illibérales en démocratie et le rôle du citoyen.", "Assess the Cold War, illiberal practices in democracies and the citizen's role."], {
    summary: ["La guerre froide (1945–1991) oppose libéralisme et communisme (dissuasion, alliances, course aux armements). Même les démocraties adoptent parfois des pratiques illibérales (Loi sur les mesures de guerre, internement). Le cours se termine sur la citoyenneté active et les enjeux contemporains.", "The Cold War (1945–1991) pitted liberalism against communism (deterrence, alliances, arms race). Even democracies sometimes adopt illiberal practices (War Measures Act, internment). The course ends with active citizenship and current issues."],
    mustKnow: essayMustKnow,
    explanation: [["Loi sur les mesures de guerre : 1914, 1939, crise d'Octobre 1970.", "War Measures Act: 1914, 1939, October Crisis 1970."], ["Internement des Canadiens d'origine japonaise et ukrainienne : excuses officielles ultérieures.", "Internment of Japanese and Ukrainian Canadians: later official apologies."]],
    examples: [
      { problem: ["Politique de dissuasion pendant la guerre froide?", "Cold War deterrence policy?"], steps: [["Armes nucléaires des deux côtés.", "Nuclear weapons on both sides."]], answer: ["Destruction mutuelle assurée", "Mutually assured destruction"] },
      { problem: ["Pratique illibérale au Canada en 1970?", "Illiberal practice in Canada in 1970?"], steps: [["Crise d'Octobre.", "October Crisis."]], answer: ["Recours à la Loi sur les mesures de guerre", "Use of the War Measures Act"] },
    ],
    mistakes: [["Croire que les démocraties ne restreignent jamais les droits.", "Thinking democracies never restrict rights."], ["Présenter la guerre froide sans perspective non occidentale.", "Presenting the Cold War without non-Western perspectives."]],
    practice: [
      [["Alliance militaire occidentale de 1949?", "Western military alliance of 1949?"], ["L'OTAN", "NATO"]],
      [["Alliance soviétique de 1955?", "Soviet alliance of 1955?"], ["Le pacte de Varsovie", "The Warsaw Pact"]],
      [["Année de la chute du mur de Berlin?", "Year the Berlin Wall fell?"], ["1989", "1989"]],
      [["Loi qui a remplacé la Loi sur les mesures de guerre?", "Law replacing the War Measures Act?"], ["Loi sur les mesures d'urgence (1988)", "Emergencies Act (1988)"]],
      [["Un geste de citoyenneté active?", "An act of active citizenship?"], ["Voter, bénévolat, s'informer, militer", "Voting, volunteering, staying informed, advocacy"]],
    ],
    tips: [["Regardez un documentaire sur la crise des missiles de Cuba.", "Watch a documentary on the Cuban Missile Crisis."], ["Faites rédiger une prise de position chronométrée.", "Have your teen write a timed position paper."]],
  }),
]);
