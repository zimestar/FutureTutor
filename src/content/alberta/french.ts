import { chapter, course, gradeLevel, LEARNALBERTA_HOME, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";

/**
 * LIBRARY-3 — French language arts, Grades 1–12, for both Alberta programs:
 * Français langue première (francophone schools) and French Language Arts
 * (immersion). English text explains the skills to English-speaking parents
 * of immersion students. Draft sheets.
 */

const status: Pair = [
  "Couvre les deux programmes albertains : Français langue première (écoles francophones) et French Language Arts (immersion). Vérifiez sur LearnAlberta le programme suivi par l'école.",
  "Covers both Alberta programs: Français langue première (francophone schools) and French Language Arts (immersion). Check LearnAlberta for your school's program.",
];

function fr(grade: number, chapters: LibraryChapter[], slug = `french-${grade}`, title?: Pair, level?: Pair) {
  return course({
    slug,
    subject: "french",
    grade,
    title: title ?? [`Français ${gradeLevel(grade)[0]}`, `Grade ${grade} French Language Arts`],
    level: level ?? gradeLevel(grade),
    officialName: [`Français langue première / French Language Arts, ${gradeLevel(grade)[0]}`, `Français langue première / French Language Arts, Grade ${grade}`],
    officialStatus: status,
    officialUrl: LEARNALBERTA_HOME,
    strands: [{ title: ["Lire, écrire, communiquer", "Reading, writing, communicating"], chapters }],
  });
}

export const albertaFrench1 = fr(1, [
  chapter("sons-syllabes", ["Les sons et les syllabes", "Sounds and syllables"], ["Associer lettres et sons, lire des syllabes et des mots simples.", "Match letters and sounds, read syllables and simple words."], {
    summary: ["En 1re année, l'enfant apprend les sons du français (a, i, o, ou, on, an…) et assemble des syllabes pour lire : « ma » + « man » = « maman ».", "In Grade 1, children learn French sounds (a, i, o, ou, on, an…) and blend syllables to read: “ma” + “man” = “maman”."],
    mustKnow: [["Certains sons s'écrivent avec deux lettres : ou, on, an, oi, ch.", "Some sounds use two letters: ou, on, an, oi, ch."], ["Une syllabe se prononce d'un seul coup de voix : pa-pi-llon.", "A syllable is said in one beat: pa-pi-llon."], ["Mots outils à reconnaître : le, la, et, est, un, une.", "Sight words to recognize: le, la, et, est, un, une."]],
    explanation: [["On tape dans ses mains pour compter les syllabes.", "Clap to count syllables."], ["Le « e » à la fin d'un mot est souvent muet (une table).", "A final “e” is often silent (une table)."]],
    examples: [
      { problem: ["Lis : l + a", "Read: l + a"], steps: [["On glisse les deux sons.", "Slide the two sounds together."]], answer: ["la", "la"] },
      { problem: ["Combien de syllabes dans « chocolat »?", "How many syllables in “chocolat”?"], steps: [["cho-co-lat", "cho-co-lat"]], answer: ["3", "3"] },
    ],
    mistakes: [["Lire « ou » comme « o-u ».", "Reading “ou” as “o-u”."], ["Prononcer les lettres muettes finales (« peti-t »).", "Pronouncing silent final letters (“peti-t”)."]],
    practice: [
      [["Lis : m + o", "Read: m + o"], ["mo", "mo"]],
      [["Quel son entends-tu dans « mouton »?", "Which sounds are in “mouton”?"], ["ou et on", "ou and on"]],
      [["Syllabes de « lapin »?", "Syllables of “lapin”?"], ["la-pin (2)", "la-pin (2)"]],
      [["Trouve un mot avec « ch ».", "Find a word with “ch”."], ["chat, chien", "chat, chien"]],
      [["Lis : r + i", "Read: r + i"], ["ri", "ri"]],
    ],
    tips: [["Lisez des albums en français chaque soir, même si l'anglais domine à la maison.", "Read French picture books every night, even if English is spoken at home."], ["Bibliothèques publiques et Radio-Canada Jeunesse offrent des ressources gratuites.", "Public libraries and Radio-Canada youth content offer free French resources."]],
  }),
  chapter("comprendre-histoire-1", ["Comprendre une histoire", "Understanding a story"], ["Nommer les personnages, le lieu et raconter une histoire dans l'ordre.", "Name the characters, the setting and retell a story in order."], {
    summary: ["L'enfant apprend à dire qui sont les personnages, où se passe l'histoire, et ce qui arrive au début, au milieu et à la fin.", "Children learn to say who the characters are, where the story happens, and what happens at the beginning, middle and end."],
    mustKnow: [["Qui? Où? Quand? Quoi?", "Who? Where? When? What?"], ["Début, milieu, fin.", "Beginning, middle, end."], ["Prédire à partir du titre et des images.", "Predict from the title and pictures."]],
    explanation: [["Raconter avec ses mots montre qu'on a compris.", "Retelling in one's own words shows understanding."], ["Les mots « d'abord, ensuite, enfin » aident à mettre en ordre.", "Words like “d'abord, ensuite, enfin” help order events."]],
    examples: [
      { problem: ["Dans « Le Petit Chaperon rouge », qui est le méchant?", "In “Little Red Riding Hood”, who is the villain?"], steps: [["Il trompe la fillette.", "He tricks the girl."]], answer: ["Le loup", "The wolf"] },
      { problem: ["Où va le Petit Chaperon rouge?", "Where is Little Red going?"], steps: [["Elle apporte une galette.", "She brings a cake."]], answer: ["Chez sa grand-mère", "To her grandmother's"] },
    ],
    mistakes: [["Mélanger l'ordre des événements.", "Mixing up the order of events."], ["Décrire l'image sans parler de l'action.", "Describing the picture without the action."]],
    practice: [
      [["Comment appelle-t-on le lieu d'une histoire?", "What is a story's place called?"], ["Le lieu (le cadre)", "The setting"]],
      [["Mot pour commencer un récit?", "Word to start a retelling?"], ["D'abord", "D'abord (first)"]],
      [["Mot pour finir?", "Word to finish?"], ["Enfin", "Enfin (finally)"]],
      [["Que veut dire « prédire »?", "What does “prédire” mean?"], ["Deviner la suite", "Guess what comes next"]],
      [["Qui raconte « Les Trois Petits Cochons »? (personnages)", "Characters of “The Three Little Pigs”?"], ["Trois cochons et un loup", "Three pigs and a wolf"]],
    ],
    tips: [["Posez « Qui? Où? Que s'est-il passé? » après la lecture.", "Ask “Qui? Où? Que s'est-il passé?” after reading."], ["Faites dessiner les trois moments de l'histoire.", "Have your child draw the three moments of the story."]],
  }),
  chapter("ecrire-phrase-1", ["Écrire une phrase", "Writing a sentence"], ["Écrire une phrase simple avec majuscule, espaces et point.", "Write a simple sentence with a capital, spaces and a period."], {
    summary: ["Une phrase commence par une majuscule, finit par un point, et a du sens : « Le chat dort. »", "A sentence starts with a capital, ends with a period and makes sense: “Le chat dort.”"],
    mustKnow: [["Majuscule au début et aux noms propres (Léa, Calgary).", "Capital at the start and for names (Léa, Calgary)."], ["Point, point d'interrogation, point d'exclamation.", "Period, question mark, exclamation mark."], ["Une phrase dit de qui on parle et ce qu'il fait.", "A sentence says who and what they do."]],
    explanation: [["On laisse un espace entre chaque mot.", "Leave a space between words."], ["On relit sa phrase en pointant chaque mot.", "Reread by pointing at each word."]],
    examples: [
      { problem: ["Corrige : le chien court", "Fix: le chien court"], steps: [["Majuscule et point.", "Capital and period."]], answer: ["Le chien court.", "Le chien court."] },
      { problem: ["Complète : Ma sœur ___.", "Complete: Ma sœur ___."], steps: [["Ajouter une action.", "Add an action."]], answer: ["Ma sœur chante.", "Ma sœur chante."] },
    ],
    mistakes: [["Oublier le point.", "Forgetting the period."], ["Pas de majuscule aux prénoms.", "No capital on first names."]],
    practice: [
      [["Corrige : j'aime les pommes", "Fix: j'aime les pommes"], ["J'aime les pommes.", "J'aime les pommes."]],
      [["Ponctuation d'une question?", "Question punctuation?"], ["?", "?"]],
      [["Corrige : léa joue", "Fix: léa joue"], ["Léa joue.", "Léa joue."]],
      [["Écris une phrase sur la neige.", "Write a sentence about snow."], ["Ex. : La neige est blanche.", "E.g., La neige est blanche."]],
      [["« mange une pomme » est-elle complète?", "Is “mange une pomme” complete?"], ["Non, il manque qui", "No, it is missing who"]],
    ],
    tips: [["Faites écrire une carte ou une liste en français.", "Have your child write a card or list in French."], ["Valorisez l'effort avant l'orthographe.", "Value effort before spelling."]],
  }),
]);

function elemFr(grade: number): LibraryChapter[] {
  const g = grade;
  return [
    chapter(`lecture-comprehension-${g}`, ["Lecture et compréhension", "Reading comprehension"], [`Comprendre et interpréter des textes variés en ${g}e année : résumer, inférer, réagir.`, `Understand and interpret varied texts in Grade ${g}: summarize, infer, respond.`], {
      summary: [`En ${g}e année, l'élève lit des récits, des textes informatifs, des poèmes et des bandes dessinées. Il dégage l'idée principale, fait des inférences et donne son avis en le justifiant.`, `In Grade ${g}, students read stories, informational texts, poems and comics. They find the main idea, make inferences and give a justified opinion.`],
      mustKnow: [["Idée principale + détails importants = résumé.", "Main idea + key details = summary."], ["Inférer : utiliser les indices du texte.", "Infer: use clues in the text."], ["Le schéma du récit : situation initiale, élément déclencheur, péripéties, dénouement, situation finale.", "Story structure: initial situation, trigger, events, resolution, final situation."]],
      explanation: [["Relire un passage difficile aide à le comprendre.", "Rereading a hard passage helps."], ["Le contexte aide à deviner le sens d'un mot inconnu.", "Context helps guess an unknown word."]],
      examples: [
        { problem: ["« Julie claquait des dents et soufflait sur ses doigts. » Inférence?", "“Julie's teeth chattered and she blew on her fingers.” Inference?"], steps: [["Indices du froid.", "Signs of cold."]], answer: ["Il fait froid", "It is cold"] },
        { problem: ["Élément déclencheur dans « Cendrillon »?", "Trigger in “Cinderella”?"], steps: [["Ce qui lance l'aventure.", "What starts the adventure."]], answer: ["L'invitation au bal", "The invitation to the ball"] },
      ],
      mistakes: [["Résumer en recopiant des phrases.", "Summarizing by copying sentences."], ["Donner son avis sans justifier.", "Giving an opinion without reasons."]],
      practice: [
        [["Partie du récit où le problème se règle?", "Story part where the problem is solved?"], ["Le dénouement", "The resolution"]],
        [["Que fait-on quand un mot est inconnu?", "What to do with an unknown word?"], ["Utiliser le contexte ou le dictionnaire", "Use context or a dictionary"]],
        [["Texte qui explique comment fonctionne un volcan?", "Text explaining how a volcano works?"], ["Texte informatif (explicatif)", "Informational (explanatory) text"]],
        [["Comment justifier son avis?", "How to justify an opinion?"], ["« Je pense que… parce que… »", "“Je pense que… parce que…”"]],
        [["Combien de parties dans le schéma du récit?", "How many parts in the story structure?"], ["5", "5"]],
      ],
      tips: [["Abonnez-vous à un magazine jeunesse en français.", "Subscribe to a French youth magazine."], ["Discutez du livre en français, même avec des mots simples.", "Talk about the book in French, even with simple words."]],
    }),
    chapter(`ecriture-${g}`, ["Écrire des textes", "Writing texts"], [`Planifier, rédiger et réviser des textes narratifs et informatifs (${g}e année).`, `Plan, draft and revise narrative and informational texts (Grade ${g}).`], {
      summary: [g <= 3 ? "L'élève écrit de courts textes de quelques phrases sur un même sujet, avec un début et une fin." : "L'élève écrit des textes de plusieurs paragraphes en suivant le processus d'écriture : planification, brouillon, révision, correction, publication.", g <= 3 ? "Students write short texts of a few sentences on one topic, with a beginning and an end." : "Students write multi-paragraph texts following the writing process: planning, drafting, revising, editing, publishing."],
      mustKnow: [["Organisateurs textuels : d'abord, ensuite, puis, finalement, cependant.", "Text organizers: d'abord, ensuite, puis, finalement, cependant."], ["Un paragraphe = une idée.", "One paragraph = one idea."], ["Varier le vocabulaire (éviter de répéter « dire », « faire »).", "Vary vocabulary (avoid repeating “dire”, “faire”)."]],
      explanation: [["Un plan en étoile ou en tableau aide à organiser les idées.", "A web or table plan helps organize ideas."], ["Réviser, c'est améliorer le sens; corriger, c'est réparer l'orthographe et la grammaire.", "Revising improves meaning; editing fixes spelling and grammar."]],
      examples: [
        { problem: ["Améliore : « Il a dit qu'il était content. »", "Improve: “Il a dit qu'il était content.”"], steps: [["Verbe plus précis et détail.", "More precise verb and detail."]], answer: ["Il s'est exclamé, le sourire aux lèvres, qu'il était ravi.", "Il s'est exclamé, le sourire aux lèvres, qu'il était ravi."] },
        { problem: ["Phrase d'introduction sur l'hiver en Alberta", "Opening sentence about winter in Alberta"], steps: [["Annoncer le sujet.", "Announce the topic."]], answer: ["En Alberta, l'hiver est long, froid et plein d'activités.", "En Alberta, l'hiver est long, froid et plein d'activités."] },
      ],
      mistakes: [["Écrire un seul long paragraphe.", "Writing one long paragraph."], ["Calquer des tournures anglaises (« Je suis 10 ans »).", "Copying English structures (“Je suis 10 ans”)."]],
      practice: [
        [["Corrige : « Je suis 9 ans. »", "Fix: “Je suis 9 ans.”"], ["J'ai 9 ans.", "J'ai 9 ans."]],
        [["Cite 3 organisateurs textuels.", "Name 3 text organizers."], ["d'abord, ensuite, enfin", "d'abord, ensuite, enfin"]],
        [["Synonyme de « dire » pour une question?", "Synonym of “dire” for a question?"], ["demander", "demander"]],
        [["Étapes du processus d'écriture?", "Steps of the writing process?"], ["Planifier, rédiger, réviser, corriger, publier", "Plan, draft, revise, edit, publish"]],
        [["Combien d'idées par paragraphe?", "Ideas per paragraph?"], ["Une", "One"]],
      ],
      tips: [["Faites écrire un courriel en français à un grand-parent ou un ami.", "Have your child write a French email to a relative or friend."], ["Pour l'immersion : lire le texte à voix haute aide à repérer les anglicismes.", "For immersion: reading aloud helps catch anglicisms."]],
    }),
    chapter(`grammaire-${g}`, ["Grammaire, accords et conjugaison", "Grammar, agreement and conjugation"], [`Appliquer les règles d'orthographe grammaticale et de conjugaison de la ${g}e année.`, `Apply the Grade ${g} rules of grammatical spelling and conjugation.`], {
      summary: [g <= 3 ? "L'élève reconnaît le nom, le déterminant, l'adjectif et le verbe, accorde au pluriel (-s) et conjugue être, avoir et les verbes en -er au présent." : g <= 6 ? "L'élève accorde dans le groupe du nom (genre et nombre), accorde le verbe avec son sujet et conjugue au présent, à l'imparfait, au passé composé et au futur." : "L'élève maîtrise les accords du participe passé avec être et avoir, le subjonctif présent et la phrase complexe.", g <= 3 ? "Students identify nouns, determiners, adjectives and verbs, make plurals (-s) and conjugate être, avoir and -er verbs in the present." : g <= 6 ? "Students make agreements in the noun group (gender and number), make verbs agree with subjects and conjugate in the present, imperfect, passé composé and future." : "Students master past participle agreement with être and avoir, the present subjunctive and complex sentences."],
      mustKnow: [["Le déterminant et l'adjectif s'accordent avec le nom : des petites maisons.", "Determiner and adjective agree with the noun: des petites maisons."], ["Le verbe s'accorde avec son sujet : ils chantent.", "The verb agrees with its subject: ils chantent."], ["Homophones : a / à, et / est, son / sont, ou / où.", "Homophones: a / à, et / est, son / sont, ou / où."]],
      explanation: [["Astuce : « a » peut être remplacé par « avait »; « à » non.", "Trick: “a” can be replaced by “avait”; “à” cannot."], ["Pour trouver le sujet : « Qui est-ce qui…? » devant le verbe.", "To find the subject: ask “Qui est-ce qui…?” before the verb."]],
      examples: [
        { problem: ["Choisis : Il (a / à) un chien.", "Choose: Il (a / à) un chien."], steps: [["Il avait un chien → verbe avoir.", "Il avait un chien → verb avoir."]], answer: ["a", "a"] },
        { problem: ["Accorde : les (grand) arbre (vert)", "Agree: les (grand) arbre (vert)"], steps: [["Masculin pluriel.", "Masculine plural."]], answer: ["les grands arbres verts", "les grands arbres verts"] },
      ],
      mistakes: [["Oublier le -nt des verbes au pluriel (ils mange).", "Forgetting -nt on plural verbs (ils mange)."], ["Confondre son et sont.", "Confusing son and sont."]],
      practice: [
        [["Conjugue « finir » avec nous au présent.", "Conjugate “finir” with nous, present."], ["nous finissons", "nous finissons"]],
        [["Choisis : C'est (son / sont) vélo.", "Choose: C'est (son / sont) vélo."], ["son", "son"]],
        [["Accorde : une (beau) journée", "Agree: une (beau) journée"], ["une belle journée", "une belle journée"]],
        [["Passé composé de « aller » avec elle", "Passé composé of “aller” with elle"], ["elle est allée", "elle est allée"]],
        [["Choisis : (Ou / Où) vas-tu?", "Choose: (Ou / Où) vas-tu?"], ["Où", "Où"]],
      ],
      tips: [["Faites un tableau des verbes les plus fréquents à afficher.", "Post a chart of the most frequent verbs."], ["Utilisez un correcteur (Antidote, Bescherelle) pour apprendre, pas pour remplacer.", "Use a checker (Antidote, Bescherelle) to learn, not to replace thinking."]],
    }),
  ];
}

export const albertaFrench2 = fr(2, elemFr(2));
export const albertaFrench3 = fr(3, elemFr(3));
export const albertaFrench4 = fr(4, elemFr(4));
export const albertaFrench5 = fr(5, elemFr(5));
export const albertaFrench6 = fr(6, elemFr(6));
export const albertaFrench7 = fr(7, elemFr(7));
export const albertaFrench8 = fr(8, elemFr(8));
export const albertaFrench9 = fr(9, elemFr(9));

function seniorFr(code: string): LibraryChapter[] {
  return [
    chapter(`analyse-litteraire-${code}`, ["Analyse littéraire", "Literary analysis"], [`Analyser une œuvre littéraire (roman, nouvelle, théâtre, poésie) en ${code}.`, `Analyze a literary work (novel, short story, drama, poetry) in ${code}.`], {
      summary: ["L'analyse littéraire explique comment un auteur construit le sens : thèmes, personnages, narration, figures de style. On formule une hypothèse de lecture et on l'appuie sur des citations commentées.", "Literary analysis explains how an author builds meaning: themes, characters, narration, figures of speech. Students form an interpretation and support it with commented quotations."],
      mustKnow: [["Figures de style : métaphore, comparaison, personnification, hyperbole, antithèse.", "Figures of speech: metaphor, simile, personification, hyperbole, antithesis."], ["Narrateur interne, externe ou omniscient.", "Internal, external or omniscient narrator."], ["Citer entre guillemets « » et commenter l'effet.", "Quote in « » and comment on the effect."]],
      explanation: [["Plan : introduction (sujet amené, posé, divisé), développement, conclusion.", "Structure: introduction (lead-in, thesis, outline), body, conclusion."], ["On utilise le présent pour analyser un texte.", "Use the present tense to analyze a text."]],
      examples: [
        { problem: ["« Cet homme est un roc » : figure?", "“This man is a rock”: figure?"], steps: [["Comparaison sans outil de comparaison.", "Comparison without “like”."]], answer: ["Métaphore", "Metaphor"] },
        { problem: ["« Je meurs de faim » : figure?", "“I'm dying of hunger”: figure?"], steps: [["Exagération.", "Exaggeration."]], answer: ["Hyperbole", "Hyperbole"] },
      ],
      mistakes: [["Raconter l'histoire au lieu de l'analyser.", "Retelling instead of analyzing."], ["Citer sans commenter.", "Quoting without commenting."]],
      practice: [
        [["« Il pleure comme un enfant » : figure?", "“He cries like a child”: figure?"], ["Comparaison", "Simile"]],
        [["Narrateur qui sait tout des personnages?", "Narrator who knows everything?"], ["Omniscient", "Omniscient"]],
        [["Trois parties de l'introduction?", "Three parts of the introduction?"], ["Sujet amené, posé, divisé", "Lead-in, thesis, outline"]],
        [["« Ce silence assourdissant » : figure?", "“This deafening silence”: figure?"], ["Oxymore", "Oxymoron"]],
        [["Temps verbal de l'analyse?", "Tense for analysis?"], ["Le présent", "Present"]],
      ],
      tips: [["Lisez des auteurs francophones canadiens (Gabrielle Roy, Michel Tremblay).", "Read Canadian francophone authors (Gabrielle Roy, Michel Tremblay)."], ["Un tuteur peut aider à structurer les dissertations.", "A tutor can help structure essays."]],
    }),
    chapter(`texte-argumentatif-${code}`, ["Texte argumentatif", "Argumentative writing"], ["Défendre une position avec des arguments structurés et des preuves.", "Defend a position with structured arguments and evidence."], {
      summary: ["Le texte argumentatif présente une thèse, des arguments appuyés (faits, exemples, statistiques, citations d'experts), une réfutation de la position adverse et une conclusion.", "Argumentative writing presents a thesis, supported arguments (facts, examples, statistics, expert quotes), a rebuttal of the opposing view and a conclusion."],
      mustKnow: [["Marqueurs de relation : en effet, de plus, par contre, toutefois, ainsi, en conclusion.", "Connectors: en effet, de plus, par contre, toutefois, ainsi, en conclusion."], ["Modalisateurs : il est évident que, il semble que.", "Modalizers: il est évident que, il semble que."], ["Réfutation : concéder puis contredire.", "Rebuttal: concede, then counter."]],
      explanation: [["Un argument = une affirmation + une preuve + une explication.", "An argument = a claim + evidence + explanation."], ["On adapte le ton au destinataire (lettre ouverte, éditorial).", "Adjust the tone to the audience (open letter, editorial)."]],
      examples: [
        { problem: ["Thèse : faut-il interdire le cellulaire en classe?", "Thesis: should phones be banned in class?"], steps: [["Position claire + raisons.", "Clear position + reasons."]], answer: ["Le cellulaire devrait être interdit en classe, car il nuit à la concentration et aux relations entre élèves.", "Le cellulaire devrait être interdit en classe, car il nuit à la concentration et aux relations entre élèves."] },
        { problem: ["Formule de réfutation", "Rebuttal phrase"], steps: [["Concéder, puis contredire.", "Concede, then counter."]], answer: ["Certes, …; toutefois, …", "Certes, …; toutefois, …"] },
      ],
      mistakes: [["Opinion sans preuves.", "Opinion without evidence."], ["Oublier la réfutation.", "Leaving out the rebuttal."]],
      practice: [
        [["Marqueur pour ajouter un argument?", "Connector to add an argument?"], ["De plus", "De plus"]],
        [["Marqueur d'opposition?", "Opposition connector?"], ["Cependant", "Cependant"]],
        [["Nomme un type de preuve.", "Name a type of evidence."], ["Une statistique", "A statistic"]],
        [["Qu'est-ce qu'une thèse?", "What is a thesis?"], ["La position défendue", "The position defended"]],
        [["Type de texte : éditorial?", "Text type: editorial?"], ["Argumentatif", "Argumentative"]],
      ],
      tips: [["Lisez ensemble des éditoriaux de journaux francophones.", "Read editorials from French-language newspapers together."], ["Faites débattre en français d'un sujet d'actualité.", "Debate a current issue in French."]],
    }),
    chapter(`langue-style-${code}`, ["Langue, style et révision", "Language, style and revision"], ["Maîtriser les accords complexes, la ponctuation et le registre de langue.", "Master complex agreements, punctuation and language register."], {
      summary: ["Au secondaire 2e cycle, l'élève révise ses textes pour la cohérence, la précision et la correction : accords du participe passé, concordance des temps, ponctuation et registre (familier, courant, soutenu).", "In senior high, students revise texts for coherence, precision and correctness: past participle agreement, sequence of tenses, punctuation and register (informal, standard, formal)."],
      mustKnow: [["Participe passé avec avoir : accord avec le COD placé avant (les lettres que j'ai écrites).", "Past participle with avoir: agrees with a preceding direct object (les lettres que j'ai écrites)."], ["Subjonctif après « il faut que », « bien que ».", "Subjunctive after “il faut que”, “bien que”."], ["Éviter les anglicismes : « appliquer pour » → « postuler à ».", "Avoid anglicisms: “appliquer pour” → “postuler à”."]],
      explanation: [["Relire en plusieurs passes : sens, puis accords, puis ponctuation.", "Proofread in passes: meaning, then agreements, then punctuation."], ["Le registre soutenu convient aux textes scolaires.", "Formal register suits school writing."]],
      examples: [
        { problem: ["Accorde : Les pommes que j'ai (mangé)", "Agree: Les pommes que j'ai (mangé)"], steps: [["COD « que » (pommes) placé avant.", "Direct object “que” (pommes) comes before."]], answer: ["mangées", "mangées"] },
        { problem: ["Corrige l'anglicisme : « Ça fait du sens. »", "Fix the anglicism: “Ça fait du sens.”"], steps: [["Calque de « makes sense ».", "Calque of “makes sense”."]], answer: ["Ça a du sens. / C'est logique.", "Ça a du sens. / C'est logique."] },
      ],
      mistakes: [["Accorder le participe avec le sujet quand l'auxiliaire est avoir.", "Agreeing the participle with the subject when using avoir."], ["Utiliser l'indicatif après « bien que ».", "Using the indicative after “bien que”."]],
      practice: [
        [["Il faut que tu (venir)", "Il faut que tu (venir)"], ["viennes", "viennes"]],
        [["Elles sont (parti)", "Elles sont (parti)"], ["parties", "parties"]],
        [["Corrige : « Je vais prendre une marche »", "Fix: “Je vais prendre une marche”"], ["Je vais faire une promenade (une marche).", "Je vais faire une promenade (une marche)."]],
        [["Registre de « bouffer »?", "Register of “bouffer”?"], ["Familier", "Informal"]],
        [["Bien qu'il (être) tard…", "Bien qu'il (être) tard…"], ["soit", "soit"]],
      ],
      tips: [["Utilisez un logiciel de correction pour comprendre les erreurs récurrentes.", "Use correction software to understand recurring errors."], ["Tenez une liste personnelle d'anglicismes à éviter.", "Keep a personal list of anglicisms to avoid."]],
    }),
  ];
}

const g10: Pair = ["10e année (secondaire 2e cycle)", "Grade 10 (senior high)"];
const g11: Pair = ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"];
const g12: Pair = ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"];

export const albertaFrench10 = fr(10, seniorFr("10-1"), "french-10-1", ["Français 10-1", "French Language Arts 10-1"], g10);
export const albertaFrench20 = fr(11, seniorFr("20-1"), "french-20-1", ["Français 20-1", "French Language Arts 20-1"], g11);
export const albertaFrench30 = fr(12, seniorFr("30-1"), "french-30-1", ["Français 30-1", "French Language Arts 30-1"], g12);
