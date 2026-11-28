import { chapter, course, gradeLevel, LEARNALBERTA_HOME, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";

/**
 * LIBRARY-3 — Alberta English Language Arts, Grades 1–12. French text
 * explains the English skills to French-speaking parents. Draft sheets.
 */

const k6: Pair = ["Nouveau programme English Language Arts and Literature de la maternelle à la 6e année (en vigueur depuis 2023).", "New English Language Arts and Literature program, Kindergarten to Grade 6 (in force since 2023)."];
const g79: Pair = ["Programme English Language Arts de 7e à 9e année en vigueur (2000).", "Grades 7–9 English Language Arts program in force (2000)."];
const hs: Pair = ["Programme English Language Arts du secondaire 2e cycle en vigueur (2003); 30-1 a un examen de diplôme.", "Senior high English Language Arts program in force (2003); 30-1 has a diploma exam."];

function ela(grade: number, status: Pair, chapters: LibraryChapter[], slug = `english-${grade}`, title?: Pair, level?: Pair, official?: string) {
  return course({
    slug,
    subject: "english",
    grade,
    title: title ?? [`Anglais (ELA) ${gradeLevel(grade)[0]}`, `Grade ${grade} English Language Arts`],
    level: level ?? gradeLevel(grade),
    officialName: [official ?? `English Language Arts, Grade ${grade}`, official ?? `English Language Arts, Grade ${grade}`],
    officialStatus: status,
    officialUrl: LEARNALBERTA_HOME,
    strands: [{ title: ["Lire, écrire, communiquer", "Reading, writing, communicating"], chapters }],
  });
}

export const albertaEnglish1 = ela(1, k6, [
  chapter("phonics", ["Sons et lettres (phonics)", "Phonics"], ["Associer les lettres aux sons et décoder des mots simples.", "Match letters to sounds and decode simple words."], {
    summary: ["En 1re année, l'enfant apprend que chaque lettre (ou groupe de lettres) représente un son. Il assemble les sons pour lire des mots comme c-a-t → cat.", "In Grade 1, children learn that each letter (or group of letters) stands for a sound. They blend sounds to read words like c-a-t → cat."],
    mustKnow: [["Voyelles courtes : a (cat), e (bed), i (sit), o (hot), u (bus).", "Short vowels: a (cat), e (bed), i (sit), o (hot), u (bus)."], ["Digrammes : sh, ch, th forment un seul son.", "Digraphs: sh, ch, th make one sound."], ["Mots fréquents à reconnaître d'un coup : the, said, was, you.", "High-frequency words to know by sight: the, said, was, you."]],
    explanation: [["On pointe chaque lettre, on dit le son, puis on « glisse » les sons ensemble.", "Point to each letter, say the sound, then slide the sounds together."], ["La rime aide à lire des familles de mots : cat, hat, mat.", "Rhyme helps read word families: cat, hat, mat."]],
    examples: [
      { problem: ["Lis : s-h-i-p", "Read: s-h-i-p"], steps: [["sh + i + p", "sh + i + p"]], answer: ["ship", "ship"] },
      { problem: ["Trouve un mot qui rime avec « dog ».", "Find a word that rhymes with “dog”."], steps: [["Même fin « -og ».", "Same ending “-og”."]], answer: ["log, frog", "log, frog"] },
    ],
    mistakes: [["Deviner un mot à partir de l'image sans regarder les lettres.", "Guessing a word from the picture without looking at the letters."], ["Lire « ch » comme deux sons.", "Reading “ch” as two sounds."]],
    practice: [
      [["Lis : m-a-p", "Read: m-a-p"], ["map", "map"]],
      [["Quel son au début de « sun »?", "First sound in “sun”?"], ["/s/", "/s/"]],
      [["Rime avec « cake »?", "Rhymes with “cake”?"], ["lake, bake", "lake, bake"]],
      [["Lis : ch-i-p", "Read: ch-i-p"], ["chip", "chip"]],
      [["Combien de sons dans « fish »?", "How many sounds in “fish”?"], ["3 (f-i-sh)", "3 (f-i-sh)"]],
    ],
    tips: [["Lisez 15 minutes par jour, même en anglais si vous parlez français : l'enfant peut lire pour vous.", "Read 15 minutes a day; your child can read to you."], ["Jouez à « I spy something that starts with /b/ ».", "Play “I spy something that starts with /b/”."]],
  }),
  chapter("reading-comprehension-1", ["Comprendre une histoire", "Understanding a story"], ["Raconter une histoire avec un début, un milieu et une fin, et nommer les personnages.", "Retell a story with a beginning, middle and end, and name the characters."], {
    summary: ["Comprendre une histoire, c'est savoir qui sont les personnages, où elle se passe et ce qui arrive au début, au milieu et à la fin.", "Understanding a story means knowing the characters, where it happens and what happens at the beginning, middle and end."],
    mustKnow: [["Personnages (characters), lieu (setting), événements (events).", "Characters, setting, events."], ["Une histoire a souvent un problème et une solution.", "A story often has a problem and a solution."], ["On peut prédire la suite à partir des indices.", "We can predict what happens next from clues."]],
    explanation: [["Après la lecture, l'enfant raconte avec ses mots en suivant l'ordre.", "After reading, the child retells in their own words, in order."], ["Les images aident à comprendre mais le texte donne les détails.", "Pictures help but the text gives the details."]],
    examples: [
      { problem: ["Dans « Les Trois Petits Cochons », quel est le problème?", "In “The Three Little Pigs”, what is the problem?"], steps: [["Le loup veut détruire les maisons.", "The wolf wants to blow the houses down."]], answer: ["Le loup menace les cochons", "The wolf threatens the pigs"] },
      { problem: ["Et la solution?", "And the solution?"], steps: [["La maison de briques résiste.", "The brick house holds."]], answer: ["La maison de briques les protège", "The brick house keeps them safe"] },
    ],
    mistakes: [["Raconter les événements dans le désordre.", "Retelling events out of order."], ["Ne nommer que l'illustration au lieu de l'action.", "Naming only the picture instead of the action."]],
    practice: [
      [["Où se passe une histoire : comment dit-on en anglais?", "What is a story's place called?"], ["the setting", "the setting"]],
      [["Trois parties d'une histoire?", "Three parts of a story?"], ["Beginning, middle, end", "Beginning, middle, end"]],
      [["Qui sont les personnages de « Goldilocks »?", "Who are the characters in “Goldilocks”?"], ["Boucle d'or et les trois ours", "Goldilocks and the three bears"]],
      [["Que veut dire « predict »?", "What does “predict” mean?"], ["Deviner ce qui va arriver", "Guess what will happen"]],
      [["Après quoi Boucle d'or s'endort-elle?", "After what does Goldilocks fall asleep?"], ["Après avoir essayé les lits", "After trying the beds"]],
    ],
    tips: [["Posez « Who? Where? What happened? » après chaque histoire.", "Ask “Who? Where? What happened?” after each story."], ["Faites dessiner le début, le milieu et la fin.", "Have your child draw the beginning, middle and end."]],
  }),
  chapter("writing-sentences-1", ["Écrire des phrases", "Writing sentences"], ["Écrire des phrases simples avec majuscule, espaces et point.", "Write simple sentences with a capital letter, spaces and a period."], {
    summary: ["Une phrase exprime une idée complète. Elle commence par une majuscule, les mots sont séparés par des espaces et elle se termine par un point.", "A sentence expresses a complete idea. It starts with a capital letter, has spaces between words and ends with a period."],
    mustKnow: [["Majuscule au début et pour « I ».", "Capital letter at the start and for “I”."], ["Point (.), point d'interrogation (?) ou point d'exclamation (!).", "Period (.), question mark (?) or exclamation mark (!)."], ["Une phrase a un « qui » et un « fait quoi » : The dog runs.", "A sentence has a “who” and a “does what”: The dog runs."]],
    explanation: [["Un « doigt d'espace » entre les mots aide à les séparer.", "A “finger space” between words keeps them apart."], ["L'enfant peut écrire les mots comme il les entend au début : on corrige doucement.", "Early on, children may spell words as they sound: correct gently."]],
    examples: [
      { problem: ["Corrige : the cat is big", "Fix: the cat is big"], steps: [["Majuscule et point.", "Capital and period."]], answer: ["The cat is big.", "The cat is big."] },
      { problem: ["Complète : My mom ___.", "Complete: My mom ___."], steps: [["Ajouter une action.", "Add an action."]], answer: ["My mom reads.", "My mom reads."] },
    ],
    mistakes: [["Oublier le point à la fin.", "Forgetting the period at the end."], ["Écrire les mots collés.", "Writing words without spaces."]],
    practice: [
      [["Corrige : i like pizza", "Fix: i like pizza"], ["I like pizza.", "I like pizza."]],
      [["Quelle ponctuation pour une question?", "Which punctuation for a question?"], ["?", "?"]],
      [["Écris une phrase sur ton animal préféré.", "Write a sentence about your favourite animal."], ["Ex. : I like dogs.", "E.g., I like dogs."]],
      [["« ran fast » est-il une phrase complète?", "Is “ran fast” a complete sentence?"], ["Non, il manque qui", "No, it is missing who"]],
      [["Corrige : we go to school", "Fix: we go to school"], ["We go to school.", "We go to school."]],
    ],
    tips: [["Faites écrire la liste d'épicerie ou une carte d'anniversaire.", "Have your child write the grocery list or a birthday card."], ["Félicitez l'idée avant de corriger l'orthographe.", "Praise the idea before correcting spelling."]],
  }),
]);

function midEla(grade: number): LibraryChapter[] {
  const g = grade;
  const novelFr = g <= 3 ? "un court roman" : "un roman";
  return [
    chapter(`reading-strategies-${g}`, ["Stratégies de lecture", "Reading strategies"], [`Utiliser des stratégies pour comprendre des textes de ${g}e année : prédire, questionner, résumer, inférer.`, `Use strategies to understand Grade ${g} texts: predict, question, summarize, infer.`], {
      summary: [`En ${g}e année, l'élève lit ${novelFr}, des textes informatifs et des poèmes. Il ne se contente plus de décoder : il résume, fait des liens et lit « entre les lignes » (inférence).`, `In Grade ${g}, students read ${g <= 3 ? "short chapter books" : "novels"}, informational texts and poems. They go beyond decoding: they summarize, make connections and read “between the lines” (inference).`],
      mustKnow: [["Résumer : l'idée principale + 2 ou 3 détails importants.", "Summarize: the main idea + 2 or 3 key details."], ["Inférer : utiliser les indices du texte et ce qu'on sait déjà.", "Infer: use text clues plus what you already know."], ["Faire des liens : texte-soi, texte-texte, texte-monde.", "Make connections: text-to-self, text-to-text, text-to-world."]],
      explanation: [["Quand on ne comprend pas, on relit, on ralentit ou on cherche le sens d'un mot dans la phrase.", "When meaning breaks down, reread, slow down or use context for a word."], ["Les textes informatifs ont des titres, légendes et mots en gras qui guident la lecture.", "Informational texts have headings, captions and bold words that guide reading."]],
      examples: [
        { problem: ["« Sam shivered and pulled his coat tighter. » Que peut-on inférer?", "“Sam shivered and pulled his coat tighter.” What can we infer?"], steps: [["Indices : frissonner, serrer son manteau.", "Clues: shivering, pulling the coat tight."]], answer: ["Il fait froid", "It is cold"] },
        { problem: ["Comment trouver l'idée principale d'un paragraphe?", "How do you find a paragraph's main idea?"], steps: [["Souvent la première ou la dernière phrase; les autres donnent des détails.", "Often the first or last sentence; the others give details."]], answer: ["Chercher la phrase que les autres appuient", "Look for the sentence the others support"] },
      ],
      mistakes: [["Résumer en racontant tous les détails.", "Summarizing by retelling every detail."], ["Confondre ce que dit le texte et ce qu'on imagine.", "Mixing what the text says with what we imagine."]],
      practice: [
        [["Que veut dire « infer »?", "What does “infer” mean?"], ["Déduire à partir d'indices", "Work out from clues"]],
        [["Un lien « text-to-self » relie le texte à…", "A text-to-self connection links the text to…"], ["sa propre vie", "your own life"]],
        [["Où trouver la définition d'un mot en gras dans un manuel?", "Where to find a bold word's meaning in a textbook?"], ["Dans le glossaire", "In the glossary"]],
        [["« The ground was wet and people held umbrellas. » Inférence?", "“The ground was wet and people held umbrellas.” Inference?"], ["Il pleut (ou a plu)", "It is (or was) raining"]],
        [["Combien de détails dans un bon résumé court?", "How many details in a good short summary?"], ["2 ou 3 importants", "2 or 3 key ones"]],
      ],
      tips: [["Après la lecture, demandez « What was it mostly about? ».", "After reading, ask “What was it mostly about?”."], ["Lisez le même livre en parallèle et discutez-en.", "Read the same book alongside your child and talk about it."]],
    }),
    chapter(`writing-paragraph-${g}`, [g <= 3 ? "Écrire un paragraphe" : "Écrire des textes organisés", g <= 3 ? "Writing a paragraph" : "Writing organized texts"], ["Planifier, rédiger, réviser et corriger un texte narratif ou informatif.", "Plan, draft, revise and edit a narrative or informational text."], {
      summary: [g <= 3 ? "Un paragraphe regroupe des phrases sur une même idée : une phrase d'introduction, des phrases de détails et une phrase de conclusion." : `En ${g}e année, l'élève écrit des récits, des textes informatifs et des textes d'opinion de plusieurs paragraphes, en suivant le processus d'écriture.`, g <= 3 ? "A paragraph groups sentences about one idea: a topic sentence, detail sentences and a closing sentence." : `In Grade ${g}, students write multi-paragraph stories, reports and opinion pieces, following the writing process.`],
      mustKnow: [["Processus : planifier → brouillon → réviser (idées) → corriger (orthographe, ponctuation) → publier.", "Process: plan → draft → revise (ideas) → edit (spelling, punctuation) → publish."], ["Mots de liaison : first, next, then, finally, because, however.", "Transition words: first, next, then, finally, because, however."], ["Un récit a des personnages, un problème, des événements et une solution.", "A story has characters, a problem, events and a solution."]],
      explanation: [["Un plan simple (organisateur graphique) évite de se perdre.", "A simple plan (graphic organizer) keeps writing on track."], ["Réviser, c'est améliorer les idées; corriger, c'est réparer les erreurs.", "Revising improves ideas; editing fixes errors."]],
      examples: [
        { problem: ["Phrase d'introduction pour un paragraphe sur les chiens", "Topic sentence for a paragraph about dogs"], steps: [["Annoncer l'idée générale.", "Announce the main idea."]], answer: ["Dogs make great pets for many reasons.", "Dogs make great pets for many reasons."] },
        { problem: ["Améliore : « It was good. »", "Improve: “It was good.”"], steps: [["Utiliser des mots précis et des détails.", "Use precise words and details."]], answer: ["The warm, gooey pizza was the best I've ever tasted.", "The warm, gooey pizza was the best I've ever tasted."] },
      ],
      mistakes: [["Écrire sans plan et changer de sujet.", "Writing without a plan and drifting off topic."], ["Sauter l'étape de relecture.", "Skipping proofreading."]],
      practice: [
        [["Cite 3 mots de liaison.", "Name 3 transition words."], ["first, then, finally", "first, then, finally"]],
        [["Différence entre réviser et corriger?", "Difference between revising and editing?"], ["Réviser = idées; corriger = erreurs", "Revising = ideas; editing = errors"]],
        [["Qu'est-ce qu'une phrase de conclusion?", "What is a closing sentence?"], ["Elle termine et résume l'idée", "It wraps up the idea"]],
        [["Remplace « nice » par un mot plus précis : « a nice day »", "Replace “nice” with a precise word: “a nice day”"], ["a sunny day, a relaxing day", "a sunny day, a relaxing day"]],
        [["Élément essentiel d'un récit?", "Essential element of a story?"], ["Un problème (conflit)", "A problem (conflict)"]],
      ],
      tips: [["Faites tenir un journal ou écrire des courriels à la famille.", "Encourage a journal or emails to relatives."], ["Lisez son texte à voix haute : les erreurs s'entendent.", "Read their writing aloud: errors become audible."]],
    }),
    chapter(`grammar-spelling-${g}`, ["Grammaire et orthographe", "Grammar and spelling"], [`Utiliser les conventions de l'anglais écrit attendues en ${g}e année.`, `Use the written English conventions expected in Grade ${g}.`], {
      summary: [g <= 3 ? "L'élève apprend les noms, les verbes et les adjectifs, les pluriels simples et l'orthographe des mots fréquents." : g <= 6 ? "L'élève maîtrise les temps des verbes, l'accord sujet-verbe, les virgules et les apostrophes, et des familles de mots." : "L'élève utilise des phrases complexes, la ponctuation avancée (point-virgule, deux-points) et un vocabulaire précis.", g <= 3 ? "Students learn nouns, verbs and adjectives, simple plurals and spelling of frequent words." : g <= 6 ? "Students master verb tenses, subject–verb agreement, commas and apostrophes, and word families." : "Students use complex sentences, advanced punctuation (semicolon, colon) and precise vocabulary."],
      mustKnow: [["Accord : He runs / They run.", "Agreement: He runs / They run."], ["Apostrophe de possession : the dog's bone; contraction : don't = do not.", "Possessive apostrophe: the dog's bone; contraction: don't = do not."], ["Homophones : their / there / they're; your / you're; its / it's.", "Homophones: their / there / they're; your / you're; its / it's."]],
      explanation: [["Passé régulier en -ed (walked); irréguliers à mémoriser (went, saw).", "Regular past in -ed (walked); irregular to memorize (went, saw)."], ["Une phrase trop longue sans ponctuation (run-on) se corrige avec un point ou une conjonction.", "A run-on sentence is fixed with a period or a conjunction."]],
      examples: [
        { problem: ["Choisis : ___ going to the park. (Their / They're)", "Choose: ___ going to the park. (Their / They're)"], steps: [["They're = they are.", "They're = they are."]], answer: ["They're", "They're"] },
        { problem: ["Corrige : She go to school every day.", "Fix: She go to school every day."], steps: [["Sujet singulier → -s.", "Singular subject → -s."]], answer: ["She goes to school every day.", "She goes to school every day."] },
      ],
      mistakes: [["it's (it is) au lieu de its (possession).", "it's (it is) instead of its (possession)."], ["Calquer l'ordre des mots du français (a car red).", "Copying French word order (a car red)."]],
      practice: [
        [["Passé de « run »?", "Past of “run”?"], ["ran", "ran"]],
        [["Pluriel de « child »?", "Plural of “child”?"], ["children", "children"]],
        [["Choisis : The cat licked (its / it's) paw.", "Choose: The cat licked (its / it's) paw."], ["its", "its"]],
        [["Contraction de « can not »?", "Contraction of “cannot”?"], ["can't", "can't"]],
        [["Corrige : me and him went home", "Fix: me and him went home"], ["He and I went home.", "He and I went home."]],
      ],
      tips: [["Pour les familles francophones : comparez les règles anglaises et françaises, c'est une force.", "For French-speaking families: compare English and French rules — bilingualism is a strength."], ["Faites une liste personnelle des mots souvent mal écrits.", "Keep a personal list of tricky words."]],
    }),
  ];
}

export const albertaEnglish2 = ela(2, k6, midEla(2));
export const albertaEnglish3 = ela(3, k6, midEla(3));
export const albertaEnglish4 = ela(4, k6, midEla(4));
export const albertaEnglish5 = ela(5, k6, midEla(5));
export const albertaEnglish6 = ela(6, k6, midEla(6));

function juniorEla(grade: number): LibraryChapter[] {
  return [
    chapter(`literary-analysis-${grade}`, ["Analyser un texte littéraire", "Analyzing literature"], [`Analyser personnages, thème, point de vue et procédés littéraires (${grade}e année).`, `Analyze character, theme, point of view and literary devices (Grade ${grade}).`], {
      summary: ["Au secondaire 1er cycle, l'élève va au-delà de l'histoire : il explique comment l'auteur crée un effet (symbole, métaphore, ironie), comment un personnage évolue et quel message (thème) se dégage.", "In junior high, students go beyond plot: they explain how the author creates effects (symbol, metaphor, irony), how a character changes and what message (theme) emerges."],
      mustKnow: [["Thème : un message général sur la vie (pas un seul mot).", "Theme: a general message about life (not one word)."], ["Point de vue : 1re personne (I) ou 3e personne (he, she, they).", "Point of view: first person (I) or third person (he, she, they)."], ["Procédés : comparaison (simile), métaphore, personnification, préfiguration (foreshadowing).", "Devices: simile, metaphor, personification, foreshadowing."]],
      explanation: [["On appuie chaque idée sur une citation du texte, puis on l'explique.", "Support every idea with a quotation, then explain it."], ["Un personnage dynamique change; un personnage statique reste le même.", "A dynamic character changes; a static character stays the same."]],
      examples: [
        { problem: ["« The wind howled » : quel procédé?", "“The wind howled”: which device?"], steps: [["Le vent fait une action humaine/animale.", "The wind does a human/animal action."]], answer: ["Personnification", "Personification"] },
        { problem: ["Énonce un thème pour une histoire d'amitié qui survit à une dispute.", "State a theme for a story about a friendship that survives a fight."], steps: [["Une phrase complète, universelle.", "A full, universal sentence."]], answer: ["True friendship can survive conflict when people are honest.", "True friendship can survive conflict when people are honest."] },
      ],
      mistakes: [["Résumer l'histoire au lieu de l'analyser.", "Summarizing instead of analyzing."], ["Citer sans expliquer.", "Quoting without explaining."]],
      practice: [
        [["« Her smile was sunshine » : procédé?", "“Her smile was sunshine”: device?"], ["Métaphore", "Metaphor"]],
        [["« as brave as a lion » : procédé?", "“as brave as a lion”: device?"], ["Comparaison (simile)", "Simile"]],
        [["Narrateur qui dit « I » : point de vue?", "Narrator saying “I”: point of view?"], ["1re personne", "First person"]],
        [["Différence entre sujet et thème?", "Difference between topic and theme?"], ["Sujet = de quoi; thème = le message", "Topic = what about; theme = the message"]],
        [["Méthode pour un paragraphe d'analyse?", "Method for an analysis paragraph?"], ["Affirmation, citation, explication (PEE/PEEL)", "Point, Evidence, Explanation (PEE/PEEL)"]],
      ],
      tips: [["Discutez des films en famille : thème, personnage qui change.", "Discuss films as a family: theme, changing characters."], ["Encouragez la lecture libre de romans adaptés à l'âge.", "Encourage free reading of age-appropriate novels."]],
    }),
    chapter(`essay-writing-${grade}`, ["Rédiger un texte argumentatif ou explicatif", "Writing persuasive and expository essays"], ["Structurer une dissertation de 5 paragraphes avec une thèse claire.", "Structure a five-paragraph essay with a clear thesis."], {
      summary: ["Une dissertation commence par une introduction avec une thèse, développe des arguments appuyés par des preuves, puis conclut. Le texte persuasif cherche à convaincre; le texte explicatif informe.", "An essay opens with a thesis, develops arguments supported by evidence, then concludes. Persuasive writing aims to convince; expository writing informs."],
      mustKnow: [["Thèse : une phrase qui annonce la position et les arguments.", "Thesis: one sentence stating the position and arguments."], ["Chaque paragraphe : phrase thématique, preuves, explication, transition.", "Each paragraph: topic sentence, evidence, explanation, transition."], ["Reconnaître et réfuter un contre-argument renforce le texte.", "Acknowledging and rebutting a counterargument strengthens the essay."]],
      explanation: [["L'accroche (hook) capte l'attention : question, fait surprenant, citation.", "The hook grabs attention: a question, a surprising fact, a quotation."], ["La conclusion reformule la thèse sans la recopier.", "The conclusion restates the thesis without copying it."]],
      examples: [
        { problem: ["Thèse : les écoles devraient-elles commencer plus tard?", "Thesis: should schools start later?"], steps: [["Position + raisons.", "Position + reasons."]], answer: ["Schools should start later because teens need more sleep, learn better and are safer on the road.", "Schools should start later because teens need more sleep, learn better and are safer on the road."] },
        { problem: ["Transition pour un contre-argument", "Transition for a counterargument"], steps: [["Reconnaître l'autre point de vue.", "Acknowledge the other side."]], answer: ["Some may argue that…; however,…", "Some may argue that…; however,…"] },
      ],
      mistakes: [["Thèse trop vague (« This essay is about phones »).", "A vague thesis (“This essay is about phones”)."], ["Opinions sans preuves.", "Opinions without evidence."]],
      practice: [
        [["Combien de paragraphes dans un essai classique?", "Paragraphs in a classic essay?"], ["5", "5"]],
        [["Où place-t-on la thèse?", "Where does the thesis go?"], ["À la fin de l'introduction", "End of the introduction"]],
        [["Nomme un type d'accroche.", "Name a hook type."], ["Question rhétorique", "Rhetorical question"]],
        [["Rôle de la conclusion?", "Role of the conclusion?"], ["Reformuler la thèse et élargir", "Restate the thesis and broaden"]],
        [["Persuasif ou explicatif : « How volcanoes form »?", "Persuasive or expository: “How volcanoes form”?"], ["Explicatif", "Expository"]],
      ],
      tips: [["Débattez à table d'une question simple, arguments à l'appui.", "Debate a simple question at dinner, with reasons."], ["Relisez ensemble la thèse avant le reste du texte.", "Review the thesis together before the rest."]],
    }),
    chapter(`poetry-media-${grade}`, ["Poésie et textes médiatiques", "Poetry and media texts"], ["Analyser des poèmes et des messages médiatiques (publicité, vidéo, réseaux sociaux).", "Analyze poems and media messages (ads, video, social media)."], {
      summary: ["La poésie joue avec le son, l'image et la forme (rythme, rime, strophes). Les textes médiatiques visent un public avec un but : il faut identifier qui parle, à qui, pourquoi et avec quelles techniques.", "Poetry plays with sound, image and form (rhythm, rhyme, stanzas). Media texts target an audience with a purpose: identify who is speaking, to whom, why and with what techniques."],
      mustKnow: [["Allitération : répétition de consonnes (silly snakes slither).", "Alliteration: repeated consonants (silly snakes slither)."], ["Onomatopée : mot-son (buzz, crash).", "Onomatopoeia: sound words (buzz, crash)."], ["Techniques publicitaires : témoignage, effet d'entraînement (bandwagon), peur, humour.", "Ad techniques: testimonial, bandwagon, fear, humour."]],
      explanation: [["On lit un poème à voix haute pour entendre son rythme.", "Read a poem aloud to hear its rhythm."], ["Question clé en médias : qu'est-ce qu'on ne nous montre pas?", "Key media question: what are we not being shown?"]],
      examples: [
        { problem: ["« Everyone is switching to this app! » : technique?", "“Everyone is switching to this app!”: technique?"], steps: [["Pression de groupe.", "Group pressure."]], answer: ["Bandwagon", "Bandwagon"] },
        { problem: ["Groupe de vers d'un poème?", "A group of lines in a poem?"], steps: [["Équivalent du paragraphe.", "Like a paragraph."]], answer: ["Une strophe (stanza)", "A stanza"] },
      ],
      mistakes: [["Croire qu'un poème doit toujours rimer.", "Thinking poems must always rhyme."], ["Prendre une publicité pour une information neutre.", "Taking an ad as neutral information."]],
      practice: [
        [["« Peter Piper picked peppers » : procédé?", "“Peter Piper picked peppers”: device?"], ["Allitération", "Alliteration"]],
        [["Poème japonais de 3 vers (5-7-5)?", "Japanese 3-line poem (5-7-5)?"], ["Haïku", "Haiku"]],
        [["Une célébrité vante un produit : technique?", "A celebrity praises a product: technique?"], ["Témoignage", "Testimonial"]],
        [["Poésie sans rime ni rythme fixe?", "Poetry with no set rhyme or rhythm?"], ["Vers libre (free verse)", "Free verse"]],
        [["Question à poser devant une publicité?", "Question to ask about an ad?"], ["Qui l'a payée et pourquoi?", "Who paid for it and why?"]],
      ],
      tips: [["Analysez ensemble une publicité télé ou une vidéo virale.", "Analyze a TV ad or viral video together."], ["Écoutez des paroles de chansons comme des poèmes.", "Listen to song lyrics as poems."]],
    }),
  ];
}

export const albertaEnglish7 = ela(7, g79, juniorEla(7));
export const albertaEnglish8 = ela(8, g79, juniorEla(8));
export const albertaEnglish9 = ela(9, g79, juniorEla(9));

function seniorEla(code: string, grade: number, focus: Pair): LibraryChapter[] {
  return [
    chapter(`critical-response-${code}`, ["Réponse critique et analyse littéraire", "Critical and literary response"], [`Rédiger une analyse critique d'un texte littéraire (${code}).`, `Write a critical analysis of a literary text (${code}).`], {
      summary: [`En ELA ${code}, l'élève rédige des analyses critiques : une thèse interprétative sur un texte (roman, pièce, film, nouvelle), défendue par des preuves précises et une analyse des choix de l'auteur. ${focus[0]}`, `In ELA ${code}, students write critical analyses: an interpretive thesis about a text (novel, play, film, short story), defended with precise evidence and analysis of the author's choices. ${focus[1]}`],
      mustKnow: [["Thèse interprétative : ce que le texte suggère sur la nature humaine.", "Interpretive thesis: what the text suggests about human nature."], ["Intégrer les citations dans ses phrases, puis analyser le procédé.", "Embed quotations in your sentences, then analyze the technique."], ["Présent de narration pour parler d'un texte (Macbeth decides…).", "Literary present tense (Macbeth decides…)."]],
      explanation: [["On relie chaque paragraphe à la thèse, pas seulement à l'intrigue.", "Tie each paragraph to the thesis, not just the plot."], ["Le choix d'un exemple bien analysé vaut mieux que trois survolés.", "One well-analyzed example beats three skimmed ones."]],
      examples: [
        { problem: ["Thèse faible : « Macbeth is about ambition. » Améliore-la.", "Weak thesis: “Macbeth is about ambition.” Improve it."], steps: [["Ajouter ce que le texte affirme sur l'ambition.", "Add what the text claims about ambition."]], answer: ["Shakespeare suggests that unchecked ambition, once fed by guilt, consumes the very success it seeks.", "Shakespeare suggests that unchecked ambition, once fed by guilt, consumes the very success it seeks."] },
        { problem: ["Intègre la citation « Out, damned spot! »", "Embed the quotation “Out, damned spot!”"], steps: [["La placer dans une phrase avec contexte.", "Place it in a sentence with context."]], answer: ["Lady Macbeth's frantic cry, “Out, damned spot!”, reveals guilt she can no longer suppress.", "Lady Macbeth's frantic cry, “Out, damned spot!”, reveals guilt she can no longer suppress."] },
      ],
      mistakes: [["Raconter l'intrigue au lieu d'analyser.", "Retelling the plot instead of analyzing."], ["Thèse qui énonce un fait évident.", "A thesis stating an obvious fact."]],
      practice: [
        [["Temps de verbe pour analyser un texte?", "Tense for analyzing a text?"], ["Le présent", "Present tense"]],
        [["Qu'est-ce qu'un « foil »?", "What is a foil?"], ["Personnage qui fait ressortir un autre par contraste", "A character who highlights another by contrast"]],
        [["Ironie dramatique : définition?", "Dramatic irony: definition?"], ["Le public sait ce que le personnage ignore", "The audience knows what a character does not"]],
        [["Qu'est-ce qu'un soliloque?", "What is a soliloquy?"], ["Un personnage seul exprime ses pensées", "A character alone voices their thoughts"]],
        [["Combien d'idées par paragraphe?", "Ideas per paragraph?"], ["Une idée principale reliée à la thèse", "One main idea tied to the thesis"]],
      ],
      tips: [["Voyez une adaptation filmée de l'œuvre étudiée ensemble.", "Watch a film adaptation of the studied work together."], ["Un tuteur peut relire les brouillons et donner des commentaires ciblés.", "A tutor can review drafts and give targeted feedback."]],
    }),
    chapter(`personal-response-${code}`, ["Réponse personnelle et créative", "Personal and creative response"], ["Répondre à un texte par un écrit personnel ou créatif réfléchi.", "Respond to a text with thoughtful personal or creative writing."], {
      summary: ["La réponse personnelle relie une idée tirée de textes à une expérience ou une réflexion, dans une forme choisie (essai personnel, récit, lettre, poème). Elle est évaluée sur la profondeur de la pensée et la maîtrise de la forme.", "A personal response connects an idea from texts to experience or reflection, in a chosen form (personal essay, narrative, letter, poem). It is assessed on depth of thought and control of form."],
      mustKnow: [["Partir d'une idée (« controlling idea ») et la creuser.", "Start from a controlling idea and explore it."], ["Le choix de la forme doit servir l'idée.", "The chosen form must serve the idea."], ["Montrer plutôt que dire (show, don't tell).", "Show, don't tell."]],
      explanation: [["Les meilleures réponses relient un détail concret à une réflexion plus large.", "The best responses link a concrete detail to a broader reflection."], ["On planifie avant d'écrire, même en situation d'examen.", "Plan before writing, even in an exam."]],
      examples: [
        { problem: ["Transforme « I was nervous » en « montrer ».", "Turn “I was nervous” into “show”."], steps: [["Décrire les signes physiques.", "Describe the physical signs."]], answer: ["My palms were damp and the page blurred as I waited for my name.", "My palms were damp and the page blurred as I waited for my name."] },
        { problem: ["Idée directrice sur le thème de l'identité", "Controlling idea on identity"], steps: [["Une affirmation nuancée.", "A nuanced claim."]], answer: ["We often discover who we are only when others expect us to be someone else.", "We often discover who we are only when others expect us to be someone else."] },
      ],
      mistakes: [["Raconter une anecdote sans réflexion.", "Telling an anecdote with no reflection."], ["Changer d'idée au milieu du texte.", "Changing idea halfway."]],
      practice: [
        [["Que signifie « show, don't tell »?", "What does “show, don't tell” mean?"], ["Faire ressentir par des détails concrets", "Make the reader feel through concrete detail"]],
        [["Cite 3 formes possibles.", "Name 3 possible forms."], ["Essai personnel, récit, lettre", "Personal essay, narrative, letter"]],
        [["Qu'est-ce qu'une « controlling idea »?", "What is a controlling idea?"], ["L'idée centrale qui guide tout le texte", "The central idea guiding the piece"]],
        [["Temps conseillé de planification à l'examen?", "Advised planning time in an exam?"], ["10 à 15 minutes", "10 to 15 minutes"]],
        [["Comment terminer une réponse personnelle?", "How to end a personal response?"], ["Par une réflexion qui élargit l'idée", "With a reflection that broadens the idea"]],
      ],
      tips: [["Encouragez un journal de lecture.", "Encourage a reading journal."], ["Lisez des essais personnels publiés (journaux, magazines).", "Read published personal essays (newspapers, magazines)."]],
    }),
    chapter(`shakespeare-drama-${code}`, ["Théâtre et Shakespeare", "Drama and Shakespeare"], ["Étudier une pièce (souvent de Shakespeare) : structure, langue, personnages et mise en scène.", "Study a play (often Shakespeare): structure, language, characters and staging."], {
      summary: ["Les cours de 10-1 à 30-1 étudient souvent une pièce de Shakespeare (Romeo and Juliet, Macbeth, Hamlet…). On analyse la structure en cinq actes, la langue (vers, images), les personnages et les choix de mise en scène.", "Courses 10-1 to 30-1 often study a Shakespeare play (Romeo and Juliet, Macbeth, Hamlet…). Students analyze five-act structure, language (verse, imagery), characters and staging choices."],
      mustKnow: [["Structure : exposition, action montante, climax, action descendante, dénouement.", "Structure: exposition, rising action, climax, falling action, resolution."], ["Pentamètre iambique : 10 syllabes, rythme da-DUM.", "Iambic pentameter: 10 syllables, da-DUM rhythm."], ["Défaut tragique (tragic flaw) du héros.", "The hero's tragic flaw."]],
      explanation: [["Lire en traduction moderne côte à côte aide à comprendre la langue.", "Reading with a modern translation side by side helps with the language."], ["Les apartés et soliloques révèlent les pensées cachées.", "Asides and soliloquies reveal hidden thoughts."]],
      examples: [
        { problem: ["Défaut tragique de Macbeth?", "Macbeth's tragic flaw?"], steps: [["Ce qui cause sa chute.", "What causes his downfall."]], answer: ["L'ambition démesurée", "Overreaching ambition"] },
        { problem: ["Où se situe généralement le climax?", "Where is the climax usually?"], steps: [["Au milieu de la pièce.", "In the middle of the play."]], answer: ["Acte III", "Act III"] },
      ],
      mistakes: [["Lire Shakespeare comme un roman, sans penser à la scène.", "Reading Shakespeare like a novel, ignoring the stage."], ["Confondre aparté et soliloque.", "Confusing aside and soliloquy."]],
      practice: [
        [["Combien d'actes dans une pièce de Shakespeare?", "Acts in a Shakespeare play?"], ["5", "5"]],
        [["Réplique dite au public, à l'insu des autres personnages?", "Line said to the audience, unheard by others?"], ["Aparté (aside)", "Aside"]],
        [["« Wherefore art thou Romeo? » signifie…", "“Wherefore art thou Romeo?” means…"], ["Pourquoi es-tu Roméo?", "Why are you Romeo?"]],
        [["Tragédie : comment finit-elle?", "How does a tragedy end?"], ["Par la chute (souvent la mort) du héros", "With the hero's downfall (often death)"]],
        [["Rôle des didascalies?", "Role of stage directions?"], ["Indiquer jeu, décor, mouvements", "Indicate acting, set, movement"]],
      ],
      tips: [["Regardez une captation de la pièce (théâtre ou film).", "Watch a filmed performance of the play."], ["Lisez une scène à voix haute à deux.", "Read a scene aloud together."]],
    }),
  ];
}

const g10: Pair = ["10e année (secondaire 2e cycle)", "Grade 10 (senior high)"];
const g11: Pair = ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"];
const g12: Pair = ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"];

export const albertaEnglish101 = ela(10, hs, seniorEla("10-1", 10, ["Le cours pose les bases de l'analyse et de l'essai.", "The course lays the foundations of analysis and essay writing."]), "english-10-1", ["English Language Arts 10-1", "English Language Arts 10-1"], g10, "English Language Arts 10-1");
export const albertaEnglish201 = ela(11, hs, seniorEla("20-1", 11, ["Les textes deviennent plus complexes et l'analyse plus nuancée.", "Texts grow more complex and analysis more nuanced."]), "english-20-1", ["English Language Arts 20-1", "English Language Arts 20-1"], g11, "English Language Arts 20-1");
export const albertaEnglish301 = ela(12, hs, seniorEla("30-1", 12, ["L'examen de diplôme comprend un texte personnel, une analyse critique et une partie lecture.", "The diploma exam includes a personal response, a critical analysis and a reading section."]), "english-30-1", ["English Language Arts 30-1", "English Language Arts 30-1"], g12, "English Language Arts 30-1");
