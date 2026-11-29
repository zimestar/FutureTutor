import { chapter, course, LEARNALBERTA_HOME, same, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — English Language Arts: oral language and vocabulary/fluency
 * for Grades 1–6 (K–6 ELAL organizing ideas), grade-specific chapters for
 * 7–9, the missing senior high parts, and the -2 stream courses.
 * Drafts until a tutor reviews them.
 */

const STRAND: Pair = ["Lire, écrire, communiquer", "Reading, writing, communicating"];

function oral(grade: number, focus: { fr: string; en: string; task: Pair; example: Pair; answer: Pair }): LibraryChapter {
  return chapter(`oral-language-${grade}`, ["Communication orale", "Oral language"], [`Écouter, parler et présenter avec clarté (${grade}e année) : ${focus.fr}.`, `Listen, speak and present clearly (Grade ${grade}): ${focus.en}.`], {
    summary: [`La langue orale est la base de la lecture et de l'écriture. En ${grade}e année, l'élève travaille surtout ceci : ${focus.fr}. Il apprend à écouter activement, à prendre son tour de parole et à adapter sa voix à son public.`, `Oral language is the foundation of reading and writing. In Grade ${grade}, the focus is: ${focus.en}. Students learn to listen actively, take turns and adapt their voice to the audience.`],
    mustKnow: [["Écoute active : regarder la personne, ne pas interrompre, poser une question.", "Active listening: look at the speaker, don't interrupt, ask a question."], ["Parler clairement : volume, vitesse, articulation.", "Speak clearly: volume, pace, pronunciation."], ["Adapter son langage au public (ami, classe, adulte).", "Adapt language to the audience (friend, class, adult)."]],
    explanation: [["On prépare une présentation avec un début, un milieu et une fin.", "Plan a presentation with a beginning, middle and end."], ["Reformuler ce qu'on a entendu montre qu'on a compris.", "Restating what you heard shows you understood."]],
    examples: [
      { problem: focus.task, steps: [["Début, détails, fin.", "Beginning, details, end."]], answer: focus.example },
      { problem: ["Un camarade parle. Que fais-tu pour montrer que tu écoutes?", "A classmate is speaking. How do you show you're listening?"], steps: [["Langage corporel et question.", "Body language and a question."]], answer: focus.answer },
    ],
    mistakes: [["Parler trop vite ou trop bas.", "Speaking too fast or too quietly."], ["Interrompre pour donner son idée.", "Interrupting to share your own idea."]],
    practice: [[["Trois parties d'une présentation?", "Three parts of a presentation?"], ["Début, milieu, fin", "Beginning, middle, end"]], [["Un signe d'écoute active?", "A sign of active listening?"], ["Regarder la personne", "Looking at the speaker"]], [["Doit-on parler pareil à un ami et au directeur?", "Speak the same way to a friend and the principal?"], ["Non, on adapte", "No, we adapt"]], [["Que faire si on n'a pas compris?", "What to do if you didn't understand?"], ["Poser une question polie", "Ask a polite question"]], [["Trois qualités de la voix?", "Three voice qualities?"], ["Volume, vitesse, articulation", "Volume, pace, pronunciation"]]],
    tips: [["Au souper, chacun raconte un moment de sa journée en 3 phrases.", "At dinner, everyone tells one moment of their day in 3 sentences."], ["Enregistrez une courte présentation et réécoutez-la ensemble.", "Record a short talk and listen back together."]],
  });
}

function vocab(grade: number, words: { list: string; strategy: Pair; q1: Pair; a1: Pair; q2: Pair; a2: Pair }): LibraryChapter {
  return chapter(`vocabulary-fluency-${grade}`, ["Vocabulaire et fluidité", "Vocabulary and fluency"], [`Enrichir son vocabulaire et lire avec fluidité (${grade}e année).`, `Build vocabulary and read fluently (Grade ${grade}).`], {
    summary: [`Un vocabulaire riche aide à comprendre et à écrire. En ${grade}e année, l'élève apprend des mots comme ${words.list} et une stratégie clé : ${words.strategy[0]} Il lit aussi à voix haute avec exactitude, rythme et expression.`, `A rich vocabulary helps understanding and writing. In Grade ${grade}, students learn words like ${words.list} and a key strategy: ${words.strategy[1]} They also read aloud with accuracy, pace and expression.`],
    mustKnow: [["Les indices de contexte aident à deviner un mot inconnu.", "Context clues help figure out an unknown word."], ["Préfixes et suffixes changent le sens (un-, re-, -ful, -less).", "Prefixes and suffixes change meaning (un-, re-, -ful, -less)."], ["Lire avec fluidité : exactitude, vitesse, expression.", "Reading fluently: accuracy, speed, expression."]],
    explanation: [["Relire le même texte plusieurs fois améliore la fluidité.", "Rereading the same text several times builds fluency."], ["On note les nouveaux mots dans un carnet avec une phrase exemple.", "Record new words in a notebook with an example sentence."]],
    examples: [
      { problem: words.q1, steps: [["Utiliser les indices ou les parties du mot.", "Use clues or word parts."]], answer: words.a1 },
      { problem: words.q2, steps: [["Penser au sens de la racine.", "Think about the root's meaning."]], answer: words.a2 },
    ],
    mistakes: [["Sauter les mots inconnus sans chercher leur sens.", "Skipping unknown words without working them out."], ["Lire vite sans comprendre.", "Reading fast without understanding."]],
    practice: [[["Sens de « un- » dans unhappy?", "Meaning of “un-” in unhappy?"], ["« pas »", "“not”"]], [["Sens de « re- » dans reread?", "Meaning of “re-” in reread?"], ["« de nouveau »", "“again”"]], [["Suffixe qui veut dire « sans »?", "Suffix meaning “without”?"], same("-less")], [["Trois éléments de la fluidité?", "Three parts of fluency?"], ["Exactitude, vitesse, expression", "Accuracy, speed, expression"]], [["Stratégie pour un mot inconnu?", "Strategy for an unknown word?"], ["Indices de contexte", "Context clues"]]],
    tips: [["Lisez à tour de rôle à voix haute, avec des voix de personnages.", "Take turns reading aloud with character voices."], ["Jouez à trouver des synonymes pendant les trajets.", "Play synonym games on car rides."]],
  });
}

export const englishAdditions: CourseAdditions = {
  "english-1": [{ strand: STRAND, chapters: [
    oral(1, { fr: "raconter une expérience dans l'ordre", en: "retelling an experience in order", task: ["Raconte ta fin de semaine en 3 phrases.", "Tell about your weekend in 3 sentences."], example: ["First I went to the park. Then I played soccer. Last, I ate pizza.", "First I went to the park. Then I played soccer. Last, I ate pizza."], answer: ["Je regarde la personne et je pose une question.", "I look at them and ask a question."] }),
    vocab(1, { list: "big/small, happy/sad, first/last", strategy: ["regarder l'image pour deviner un mot.", "look at the picture to figure out a word."], q1: ["Contraire de « big »?", "Opposite of “big”?"], a1: same("small"), q2: ["Mot de la même famille que « play »?", "Word in the same family as “play”?"], a2: same("player, playing") }),
  ] }],
  "english-2": [{ strand: STRAND, chapters: [
    oral(2, { fr: "donner et suivre des consignes en plusieurs étapes", en: "giving and following multi-step instructions", task: ["Explique comment faire un sandwich.", "Explain how to make a sandwich."], example: ["First get bread. Next spread butter. Then add cheese. Finally close it.", "First get bread. Next spread butter. Then add cheese. Finally close it."], answer: ["Je redis les étapes pour vérifier.", "I repeat the steps back to check."] }),
    vocab(2, { list: "compound words (sunflower, rainbow)", strategy: ["séparer les mots composés en deux mots connus.", "split compound words into two known words."], q1: ["Deux mots dans « sunflower »?", "Two words in “sunflower”?"], a1: same("sun + flower"), q2: ["Sens de « rainbow » à partir de ses parties?", "Meaning of “rainbow” from its parts?"], a2: ["Un arc de couleurs après la pluie", "A bow of colours after rain"] }),
  ] }],
  "english-3": [{ strand: STRAND, chapters: [
    oral(3, { fr: "présenter un sujet devant la classe", en: "presenting a topic to the class", task: ["Présente ton animal préféré en 4 phrases.", "Present your favourite animal in 4 sentences."], example: ["My favourite animal is the owl. It hunts at night. It can turn its head far. I like it because it is wise.", "My favourite animal is the owl. It hunts at night. It can turn its head far. I like it because it is wise."], answer: ["Je reste silencieux et je regarde la présentation.", "I stay quiet and watch the presentation."] }),
    vocab(3, { list: "prefixes un-, re-, pre-", strategy: ["découper le mot en préfixe + racine.", "split the word into prefix + root."], q1: ["Sens de « preheat »?", "Meaning of “preheat”?"], a1: ["Chauffer avant", "Heat before"], q2: ["Sens de « unlock »?", "Meaning of “unlock”?"], a2: ["Ouvrir (le contraire de lock)", "Open (the opposite of lock)"] }),
  ] }],
  "english-4": [{ strand: STRAND, chapters: [
    oral(4, { fr: "discuter en groupe et défendre une idée avec une raison", en: "group discussion and backing an idea with a reason", task: ["Donne ton avis : devrait-on avoir plus de récréation?", "Give your opinion: should we have more recess?"], example: ["I think we should have more recess because exercise helps us focus.", "I think we should have more recess because exercise helps us focus."], answer: ["Je résume l'idée de l'autre avant de répondre.", "I sum up the other person's idea before answering."] }),
    vocab(4, { list: "synonyms and antonyms, suffixes -ful, -less", strategy: ["utiliser un dictionnaire des synonymes pour varier ses mots.", "use a thesaurus to vary word choice."], q1: ["Synonyme de « big »?", "Synonym of “big”?"], a1: same("huge, large"), q2: ["Sens de « fearless »?", "Meaning of “fearless”?"], a2: ["Sans peur", "Without fear"] }),
  ] }],
  "english-5": [{ strand: STRAND, chapters: [
    oral(5, { fr: "présentation organisée avec support visuel", en: "an organized presentation with a visual aid", task: ["Présente une recherche sur un animal de l'Alberta.", "Present research on an Alberta animal."], example: ["Introduction, 3 key facts with a picture, conclusion and source.", "Introduction, 3 key facts with a picture, conclusion and source."], answer: ["Je prends des notes des idées principales.", "I note the main ideas."] }),
    vocab(5, { list: "Greek and Latin roots (bio, graph, port)", strategy: ["reconnaître une racine grecque ou latine.", "recognize a Greek or Latin root."], q1: ["Sens de « bio » dans biology?", "Meaning of “bio” in biology?"], a1: ["La vie", "Life"], q2: ["Sens de « transport »?", "Meaning of “transport”?"], a2: ["Porter d'un endroit à un autre", "Carry across"] }),
  ] }],
  "english-6": [{ strand: STRAND, chapters: [
    oral(6, { fr: "débat respectueux et langage persuasif", en: "respectful debate and persuasive language", task: ["Ouvre un débat : les devoirs devraient-ils être interdits?", "Open a debate: should homework be banned?"], example: ["Homework should be limited because students need time to rest, play and be with family.", "Homework should be limited because students need time to rest, play and be with family."], answer: ["Je réponds à l'argument, pas à la personne.", "I respond to the argument, not the person."] }),
    vocab(6, { list: "figurative language and connotation (thrifty vs cheap)", strategy: ["distinguer le sens littéral et le sens figuré.", "tell literal from figurative meaning."], q1: ["Sens de « break the ice »?", "Meaning of “break the ice”?"], a1: ["Briser la glace : détendre l'atmosphère", "Start a conversation, ease tension"], q2: ["« Thrifty » ou « cheap » : lequel est positif?", "“Thrifty” or “cheap”: which is positive?"], a2: same("thrifty") }),
  ] }],

  "english-7": [{ strand: STRAND, chapters: [
    chapter("narrative-writing-7", ["Écrire un récit", "Narrative writing"], ["Écrire un récit avec intrigue, dialogue et description (7e année).", "Write a narrative with plot, dialogue and description (Grade 7)."], {
      summary: ["En 7e année, l'élève écrit des récits complets : situation initiale, élément déclencheur, montée de l'action, point culminant, dénouement. Il ajoute du dialogue bien ponctué et des détails sensoriels (« montrer plutôt que dire »).", "In Grade 7, students write complete narratives: exposition, inciting incident, rising action, climax, resolution. They add properly punctuated dialogue and sensory detail (“show, don't tell”)."],
      mustKnow: [["Structure de l'intrigue en 5 étapes.", "5-part plot structure."], ["Dialogue : guillemets, nouvelle ligne à chaque locuteur.", "Dialogue: quotation marks, new line for each speaker."], ["« Montrer » : « Her hands shook » plutôt que « She was nervous ».", "“Show”: “Her hands shook” instead of “She was nervous”."]],
      explanation: [["Le conflit fait avancer l'histoire : personnage contre personnage, nature, soi-même.", "Conflict drives the story: character vs character, nature, self."], ["Un bon début plonge dans l'action ou une image forte.", "A good opening jumps into action or a strong image."]],
      examples: [
        { problem: ["Transforme « He was scared » pour montrer.", "Rewrite “He was scared” to show it."], steps: [["Décrire le corps et les réactions.", "Describe body and reactions."]], answer: same("His heart pounded and he backed slowly toward the door.") },
        { problem: ["Ponctue : I'm hungry said Sam", "Punctuate: I'm hungry said Sam"], steps: [["Guillemets et virgule.", "Quotation marks and comma."]], answer: same("“I'm hungry,” said Sam.") },
      ],
      mistakes: [["Une histoire sans conflit clair.", "A story with no clear conflict."], ["Tout le dialogue dans un seul paragraphe.", "All dialogue in one paragraph."]],
      practice: [[["Moment de plus grande tension?", "Moment of highest tension?"], ["Point culminant (climax)", "Climax"]], [["Événement qui lance l'histoire?", "Event that starts the story?"], ["Élément déclencheur", "Inciting incident"]], [["Type de conflit : survivre à une tempête?", "Conflict type: surviving a storm?"], ["Personnage contre nature", "Character vs nature"]], [["Montrer « She was happy ».", "Show “She was happy”."], same("She grinned and spun around the kitchen.")], [["Combien de locuteurs par paragraphe de dialogue?", "Speakers per dialogue paragraph?"], same("1")]],
      tips: [["Racontez une histoire familiale et repérez son point culminant.", "Tell a family story and find its climax."], ["Lisez le dialogue de l'histoire à voix haute en jouant les rôles.", "Read the story's dialogue aloud, playing the parts."]],
    }),
    chapter("sentences-grammar-7", ["Phrases et grammaire", "Sentences and grammar"], ["Écrire des phrases complètes et variées et éviter les phrases fautives.", "Write complete, varied sentences and avoid sentence errors."], {
      summary: ["L'élève apprend à reconnaître les fragments (phrases incomplètes) et les phrases soudées (run-ons), à combiner des idées avec des conjonctions et à varier la longueur des phrases pour un style plus vivant.", "Students learn to spot fragments (incomplete sentences) and run-ons, combine ideas with conjunctions and vary sentence length for livelier writing."],
      mustKnow: [["Une phrase complète a un sujet et un verbe et exprime une idée complète.", "A complete sentence has a subject and a verb and expresses a complete thought."], ["FANBOYS : for, and, nor, but, or, yet, so (avec une virgule).", "FANBOYS: for, and, nor, but, or, yet, so (with a comma)."], ["Le point-virgule relie deux phrases complètes liées.", "A semicolon joins two related complete sentences."]],
      explanation: [["Fragment : « Because it rained. » — il manque la phrase principale.", "Fragment: “Because it rained.” — the main clause is missing."], ["Run-on : deux phrases collées sans ponctuation.", "Run-on: two sentences joined with no punctuation."]],
      examples: [
        { problem: ["Corrige : I was tired I went to bed.", "Fix: I was tired I went to bed."], steps: [["Deux phrases complètes.", "Two complete sentences."]], answer: same("I was tired, so I went to bed.") },
        { problem: ["Fragment ou phrase : « Running down the hall. »", "Fragment or sentence: “Running down the hall.”"], steps: [["Pas de sujet ni de verbe conjugué.", "No subject or main verb."]], answer: ["Fragment", "Fragment"] },
      ],
      mistakes: [["Relier deux phrases par une simple virgule (comma splice).", "Joining two sentences with only a comma (comma splice)."], ["Commencer toutes les phrases de la même façon.", "Starting every sentence the same way."]],
      practice: [[["Corrige : It was cold, we stayed inside.", "Fix: It was cold, we stayed inside."], same("It was cold, so we stayed inside.")], [["Combien de FANBOYS?", "How many FANBOYS?"], same("7")], [["Fragment? « Although she studied. »", "Fragment? “Although she studied.”"], ["Oui", "Yes"]], [["Ponctuation qui relie deux phrases liées?", "Punctuation joining two related sentences?"], ["Point-virgule", "Semicolon"]], [["Combine : The dog barked. The cat ran.", "Combine: The dog barked. The cat ran."], same("The dog barked, and the cat ran.")]],
      tips: [["Relisez un texte à voix haute : les run-ons s'entendent.", "Read writing aloud: run-ons are easy to hear."], ["Variez ensemble les débuts de phrases d'un paragraphe.", "Vary sentence openings in a paragraph together."]],
    }),
  ] }],
  "english-8": [{ strand: STRAND, chapters: [
    chapter("research-citing-8", ["Recherche et citation des sources", "Research and citing sources"], ["Trouver des sources fiables, prendre des notes et citer correctement (8e année).", "Find reliable sources, take notes and cite correctly (Grade 8)."], {
      summary: ["En 8e année, l'élève mène une petite recherche : il formule une question, évalue la fiabilité des sources, prend des notes dans ses propres mots et cite ses sources pour éviter le plagiat.", "In Grade 8, students run a short research project: they form a question, judge source reliability, take notes in their own words and cite sources to avoid plagiarism."],
      mustKnow: [["Plagiat : présenter le travail d'autrui comme le sien.", "Plagiarism: presenting someone else's work as your own."], ["Paraphraser : redire une idée avec ses propres mots, et citer quand même.", "Paraphrase: restate an idea in your own words, and still cite it."], ["Critères CRAAP : actualité, pertinence, autorité, exactitude, but.", "CRAAP test: currency, relevance, authority, accuracy, purpose."]],
      explanation: [["Une bibliographie suit un format (MLA ou APA).", "A bibliography follows a format (MLA or APA)."], ["Les notes en mots-clés évitent de copier des phrases entières.", "Keyword notes avoid copying whole sentences."]],
      examples: [
        { problem: ["Un site .gov de 2024 sur la faune de l'Alberta : fiable?", "A 2024 .gov site on Alberta wildlife: reliable?"], steps: [["Autorité et date récentes.", "Authority and recent date."]], answer: ["Probablement fiable", "Likely reliable"] },
        { problem: ["Paraphrase : « Bees pollinate about a third of our crops. »", "Paraphrase: “Bees pollinate about a third of our crops.”"], steps: [["Mêmes faits, autres mots.", "Same facts, new words."]], answer: same("Roughly one in three crops depends on bees for pollination.") },
      ],
      mistakes: [["Changer quelques mots et croire que ce n'est plus du plagiat.", "Changing a few words and thinking it's no longer plagiarism."], ["Utiliser une seule source.", "Using only one source."]],
      practice: [[["Que veut dire paraphraser?", "What does paraphrase mean?"], ["Redire avec ses mots", "Restate in your own words"]], [["Faut-il citer une paraphrase?", "Must a paraphrase be cited?"], ["Oui", "Yes"]], [["Un « A » de CRAAP?", "One “A” in CRAAP?"], ["Autorité ou exactitude", "Authority or accuracy"]], [["Deux formats de citation?", "Two citation formats?"], same("MLA, APA")], [["Signe d'une source peu fiable?", "Sign of an unreliable source?"], ["Pas d'auteur ni de date", "No author or date"]]],
      tips: [["Comparez deux sites sur le même sujet avec la grille CRAAP.", "Compare two sites on one topic with CRAAP."], ["Utilisez un générateur de citations, puis vérifiez-le.", "Use a citation generator, then check it."]],
    }),
    chapter("presentations-8", ["Présentations orales efficaces", "Effective oral presentations"], ["Planifier et livrer une présentation claire avec support visuel.", "Plan and deliver a clear presentation with visual support."], {
      summary: ["Une bonne présentation capte l'attention dès le début, suit un plan clair, utilise des diapositives simples (peu de texte, images fortes) et se termine par un message mémorable. On s'exerce à voix haute et on gère son temps.", "A good presentation grabs attention from the start, follows a clear plan, uses simple slides (little text, strong images) and ends with a memorable message. Practise aloud and manage time."],
      mustKnow: [["Règle des diapos : un message par diapo, peu de mots.", "Slide rule: one message per slide, few words."], ["Contact visuel et pauses rendent le discours plus clair.", "Eye contact and pauses make speech clearer."], ["Conclure par un rappel ou un appel à l'action.", "End with a recap or a call to action."]],
      explanation: [["On parle au public, pas à l'écran.", "Speak to the audience, not the screen."], ["Les fiches avec mots-clés évitent de lire mot à mot.", "Keyword cue cards avoid reading word for word."]],
      examples: [
        { problem: ["Une diapo avec 120 mots : problème?", "A slide with 120 words: problem?"], steps: [["Le public lit au lieu d'écouter.", "The audience reads instead of listening."]], answer: ["Trop de texte", "Too much text"] },
        { problem: ["Accroche pour une présentation sur le recyclage?", "Hook for a talk on recycling?"], steps: [["Fait surprenant ou question.", "Surprising fact or question."]], answer: same("Every minute, a garbage truck of plastic enters the ocean.") },
      ],
      mistakes: [["Lire ses diapos.", "Reading your slides."], ["Dépasser le temps prévu.", "Going over time."]],
      practice: [[["Combien de messages par diapo?", "Messages per slide?"], same("1")], [["À qui parle-t-on?", "Who do you speak to?"], ["Au public", "The audience"]], [["Que mettre sur les fiches?", "What goes on cue cards?"], ["Mots-clés", "Keywords"]], [["Une façon de conclure?", "One way to conclude?"], ["Appel à l'action", "Call to action"]], [["Pourquoi s'exercer à voix haute?", "Why practise aloud?"], ["Pour le temps et la fluidité", "For timing and fluency"]]],
      tips: [["Faites une répétition générale devant la famille.", "Do a dress rehearsal for the family."], ["Chronométrez la présentation.", "Time the presentation."]],
    }),
  ] }],
  "english-9": [{ strand: STRAND, chapters: [
    chapter("pat-preparation-9", ["Préparer le test de rendement provincial (PAT)", "Preparing for the Provincial Achievement Test (PAT)"], ["Se préparer aux parties écriture et lecture du PAT d'anglais de 9e année.", "Prepare for the writing and reading parts of the Grade 9 English PAT."], {
      summary: ["En 9e année, l'Alberta fait passer un test de rendement provincial en English Language Arts. Il comprend une partie écriture (texte narratif ou essai, et texte fonctionnel comme une lettre) et une partie lecture à choix multiples sur des textes variés.", "In Grade 9, Alberta gives a Provincial Achievement Test in English Language Arts. It includes a writing part (narrative or essay, plus a functional piece such as a letter) and a multiple-choice reading part on varied texts."],
      mustKnow: [["Lire la consigne deux fois et souligner les mots clés.", "Read the prompt twice and underline key words."], ["Planifier quelques minutes avant d'écrire.", "Plan for a few minutes before writing."], ["Au choix multiple : éliminer les réponses impossibles.", "On multiple choice: eliminate impossible answers."]],
      explanation: [["Le texte fonctionnel suit un format (lettre, courriel) et un ton adapté.", "The functional piece follows a format (letter, email) and a suitable tone."], ["On retourne au texte pour vérifier chaque réponse de lecture.", "Go back to the text to check each reading answer."]],
      examples: [
        { problem: ["Consigne : « Write about a time you showed courage. » Type de texte?", "Prompt: “Write about a time you showed courage.” Text type?"], steps: [["Expérience personnelle.", "Personal experience."]], answer: ["Narratif personnel", "Personal narrative"] },
        { problem: ["Question : le ton de l'auteur est… Stratégie?", "Question: the author's tone is… Strategy?"], steps: [["Repérer les mots chargés d'émotion.", "Find emotionally loaded words."]], answer: ["Appuyer la réponse sur le texte", "Base the answer on the text"] },
      ],
      mistakes: [["Écrire sans plan.", "Writing without a plan."], ["Répondre de mémoire sans relire le passage.", "Answering from memory without rereading."]],
      practice: [[["Deux parties du PAT d'anglais?", "Two parts of the English PAT?"], ["Écriture et lecture", "Writing and reading"]], [["Exemple de texte fonctionnel?", "Example of a functional piece?"], ["Une lettre", "A letter"]], [["Première étape devant une consigne?", "First step with a prompt?"], ["Lire deux fois", "Read it twice"]], [["Stratégie au choix multiple?", "Multiple-choice strategy?"], ["Éliminer les mauvaises réponses", "Eliminate wrong answers"]], [["Pourquoi relire sa copie?", "Why reread your writing?"], ["Corriger les erreurs", "Fix errors"]]],
      tips: [["Faites un ancien test publié par Alberta Education en temps limité.", "Do a released Alberta Education test under timed conditions."], ["Corrigez ensemble avec la grille officielle.", "Mark it together with the official rubric."]],
    }),
    chapter("novel-study-9", ["Étude de roman", "Novel study"], ["Analyser un roman complet : personnages, thèmes, symboles et contexte.", "Analyze a full novel: characters, themes, symbols and context."], {
      summary: ["En 9e année, l'élève lit un roman complet et suit l'évolution des personnages, les thèmes, les symboles et le contexte historique ou social. Il écrit une réponse critique appuyée par des citations.", "In Grade 9, students read a full novel and track character development, themes, symbols and historical or social context. They write a critical response supported by quotations."],
      mustKnow: [["Arc du personnage : comment il change du début à la fin.", "Character arc: how they change from start to finish."], ["Symbole : un objet qui représente une idée.", "Symbol: an object that stands for an idea."], ["Le contexte (époque, lieu) influence le sens.", "Context (time, place) shapes meaning."]],
      explanation: [["Un journal de lecture aide à noter citations et pages.", "A reading journal helps record quotes and pages."], ["Un thème se répète à travers plusieurs événements.", "A theme repeats across several events."]],
      examples: [
        { problem: ["Dans un roman, une lumière verte revient souvent. Qu'est-ce?", "In a novel, a green light keeps appearing. What is it?"], steps: [["Objet récurrent lié à une idée.", "A recurring object linked to an idea."]], answer: ["Un symbole (espoir, rêve)", "A symbol (hope, a dream)"] },
        { problem: ["Énonce l'arc d'un personnage égoïste qui finit par aider les autres.", "State the arc of a selfish character who ends up helping others."], steps: [["Début → fin.", "Start → end."]], answer: same("The character moves from selfishness to generosity.") },
      ],
      mistakes: [["Raconter l'histoire au lieu de l'analyser.", "Retelling the plot instead of analyzing."], ["Choisir des citations sans les expliquer.", "Picking quotes without explaining them."]],
      practice: [[["Qu'est-ce qu'un arc de personnage?", "What is a character arc?"], ["Son évolution", "How they change"]], [["Objet qui représente une idée?", "Object standing for an idea?"], ["Symbole", "Symbol"]], [["Outil pour suivre sa lecture?", "Tool to track reading?"], ["Journal de lecture", "Reading journal"]], [["Le contexte comprend…", "Context includes…"], ["Époque et lieu", "Time and place"]], [["Méthode PEE?", "PEE method?"], ["Point, preuve, explication", "Point, Evidence, Explanation"]]],
      tips: [["Lisez le même roman que votre ado et discutez-en.", "Read the same novel as your teen and discuss it."], ["Regardez l'adaptation au cinéma et comparez.", "Watch the film adaptation and compare."]],
    }),
  ] }],

  "english-10-1": [{ strand: STRAND, chapters: [
    chapter("visual-texts-10-1", ["Analyser les textes visuels", "Analyzing visual texts"], ["Analyser images, affiches, bandes dessinées et films comme des textes.", "Analyze images, posters, comics and film as texts."], {
      summary: ["En 10-1, on « lit » une image comme un texte : composition, couleur, cadrage, symboles et texte d'accompagnement créent un sens et visent un public. Les examens présentent souvent un texte visuel à analyser.", "In 10-1, students “read” an image like a text: composition, colour, framing, symbols and accompanying text create meaning and target an audience. Exams often include a visual text to analyze."],
      mustKnow: [["Plan large : contexte; gros plan : émotion.", "Wide shot: context; close-up: emotion."], ["Couleurs chaudes : énergie; froides : calme ou tristesse.", "Warm colours: energy; cool: calm or sadness."], ["Le point focal est ce que l'œil voit en premier.", "The focal point is what the eye sees first."]],
      explanation: [["On relie chaque choix visuel à un effet sur le spectateur.", "Link each visual choice to its effect on the viewer."], ["Plongée (vue d'en haut) : sujet faible; contre-plongée : sujet puissant.", "High angle: subject looks weak; low angle: subject looks powerful."]],
      examples: [
        { problem: ["Affiche : un héros filmé d'en bas. Effet?", "Poster: hero shot from below. Effect?"], steps: [["Contre-plongée.", "Low angle."]], answer: ["Il paraît puissant", "They look powerful"] },
        { problem: ["Publicité en tons gris sauf le produit rouge. Pourquoi?", "Ad in greys except the red product. Why?"], steps: [["Contraste de couleur.", "Colour contrast."]], answer: ["Attirer l'œil sur le produit", "Draw the eye to the product"] },
      ],
      mistakes: [["Décrire l'image sans expliquer l'effet.", "Describing the image without explaining the effect."], ["Ignorer le texte qui accompagne l'image.", "Ignoring the text beside the image."]],
      practice: [[["Cadrage qui montre l'émotion?", "Framing that shows emotion?"], ["Gros plan", "Close-up"]], [["Angle qui rend un sujet faible?", "Angle that makes a subject weak?"], ["Plongée", "High angle"]], [["Ce que l'œil voit en premier?", "What the eye sees first?"], ["Point focal", "Focal point"]], [["Couleurs froides suggèrent…", "Cool colours suggest…"], ["Calme ou tristesse", "Calm or sadness"]], [["Question clé devant une publicité?", "Key question for an ad?"], ["Quel public et quel but?", "What audience and purpose?"]]],
      tips: [["Analysez ensemble une affiche de film.", "Analyze a movie poster together."], ["Mettez un film sur pause et discutez du cadrage.", "Pause a film and discuss framing."]],
    }),
  ] }],
  "english-20-1": [{ strand: STRAND, chapters: [
    chapter("poetry-analysis-20-1", ["Analyse de poésie", "Poetry analysis"], ["Analyser forme, sonorités, images et ton d'un poème.", "Analyze a poem's form, sound, imagery and tone."], {
      summary: ["En 20-1, l'analyse de poésie relie la forme (sonnet, vers libre), les sonorités (rime, allitération), les images (métaphores) et le ton au thème. On explique comment chaque procédé sert le sens.", "In 20-1, poetry analysis links form (sonnet, free verse), sound (rhyme, alliteration), imagery (metaphor) and tone to theme. Explain how each device serves the meaning."],
      mustKnow: [["Sonnet : 14 vers; volta = changement de direction.", "Sonnet: 14 lines; the volta is the turn."], ["Enjambement : la phrase continue au vers suivant.", "Enjambment: the sentence runs into the next line."], ["Ton : l'attitude du poète (ironique, nostalgique…).", "Tone: the poet's attitude (ironic, nostalgic…)."]],
      explanation: [["On lit le poème deux fois : pour le sens, puis pour les procédés.", "Read the poem twice: for meaning, then for devices."], ["La « voix » du poème (locuteur) n'est pas forcément le poète.", "The poem's speaker is not necessarily the poet."]],
      examples: [
        { problem: ["Un poème passe soudain du deuil à l'espoir au vers 9. Comment l'appeler?", "A poem suddenly turns from grief to hope at line 9. What is it called?"], steps: [["Changement dans un sonnet.", "A turn in a sonnet."]], answer: ["La volta", "The volta"] },
        { problem: ["« The sea whispered secrets » : procédé et effet?", "“The sea whispered secrets”: device and effect?"], steps: [["Action humaine donnée à la mer.", "Human action given to the sea."]], answer: ["Personnification : mystère, intimité", "Personification: mystery, intimacy"] },
      ],
      mistakes: [["Lister les procédés sans dire leur effet.", "Listing devices without stating their effect."], ["Confondre poète et locuteur.", "Confusing poet and speaker."]],
      practice: [[["Vers d'un sonnet?", "Lines in a sonnet?"], same("14")], [["Phrase qui déborde sur le vers suivant?", "Sentence running into the next line?"], ["Enjambement", "Enjambment"]], [["Attitude du poète?", "The poet's attitude?"], ["Le ton", "Tone"]], [["Répétition de sons de consonnes?", "Repeated consonant sounds?"], ["Allitération", "Alliteration"]], [["Qui parle dans un poème?", "Who speaks in a poem?"], ["Le locuteur", "The speaker"]]],
      tips: [["Lisez un poème court par semaine ensemble.", "Read one short poem a week together."], ["Comparez un poème et une chanson sur le même thème.", "Compare a poem and a song on the same theme."]],
    }),
  ] }],
  "english-30-1": [{ strand: STRAND, chapters: [
    chapter("diploma-reading-30-1", ["Partie lecture de l'examen de diplôme", "Diploma exam reading section"], ["Se préparer à la partie B (lecture à choix multiples) de l'examen de diplôme 30-1.", "Prepare for Part B (multiple-choice reading) of the 30-1 diploma exam."], {
      summary: ["La partie B de l'examen de diplôme English 30-1 présente des textes variés (poésie, prose, théâtre, textes visuels) suivis de questions sur le sens, le ton, les procédés et le vocabulaire. La gestion du temps et le retour au texte sont essentiels.", "Part B of the English 30-1 diploma exam presents varied texts (poetry, prose, drama, visual texts) followed by questions on meaning, tone, devices and vocabulary. Time management and returning to the text are essential."],
      mustKnow: [["Lire les questions avant le texte peut guider la lecture.", "Reading questions before the text can guide reading."], ["Vocabulaire en contexte : remplacer le mot par chaque option.", "Vocabulary in context: substitute each option for the word."], ["Les réponses « presque vraies » sont des pièges.", "“Almost true” answers are traps."]],
      explanation: [["Chaque bonne réponse s'appuie sur une ligne précise du texte.", "Every right answer is backed by a specific line."], ["On garde environ une minute par question.", "Budget about one minute per question."]],
      examples: [
        { problem: ["Deux réponses semblent bonnes. Que faire?", "Two answers seem right. What to do?"], steps: [["Chercher la plus précise et la mieux appuyée.", "Choose the most precise, best-supported one."]], answer: ["Retourner au texte", "Go back to the text"] },
        { problem: ["Question sur le ton d'un monologue amer. Indices?", "Question on a bitter monologue's tone. Clues?"], steps: [["Mots chargés, ponctuation.", "Loaded words, punctuation."]], answer: ["Ironie, amertume", "Irony, bitterness"] },
      ],
      mistakes: [["Répondre selon son opinion plutôt que le texte.", "Answering from opinion rather than the text."], ["Passer trop de temps sur une seule question.", "Spending too long on one question."]],
      practice: [[["Genres possibles dans la partie B?", "Genres possible in Part B?"], ["Poésie, prose, théâtre, visuel", "Poetry, prose, drama, visual"]], [["Stratégie pour le vocabulaire en contexte?", "Strategy for vocabulary in context?"], ["Substituer chaque option", "Substitute each option"]], [["Temps par question environ?", "Time per question roughly?"], ["Une minute", "One minute"]], [["Piège fréquent?", "Common trap?"], ["Réponse presque vraie", "An almost-true answer"]], [["Base de chaque réponse?", "Basis of each answer?"], ["Le texte", "The text"]]],
      tips: [["Faites des examens publiés par Alberta Education en temps réel.", "Do released Alberta Education exams in real time."], ["Analysez ensemble les erreurs, pas seulement le score.", "Review the errors together, not just the score."]],
    }),
  ] }],
};

/* ------------------------------------------------------------------ */
/* English 10-2, 20-2, 30-2                                            */
/* ------------------------------------------------------------------ */

const hs2: Pair = ["Programme English Language Arts du secondaire 2e cycle en vigueur (2003), séquence -2; 30-2 a un examen de diplôme.", "Senior high English Language Arts program in force (2003), -2 sequence; 30-2 has a diploma exam."];

function ela2(slug: string, grade: number, code: string, level: Pair, chapters: LibraryChapter[]) {
  return course({ slug, subject: "english", grade, title: [`English Language Arts ${code}`, `English Language Arts ${code}`], level, officialName: same(`English Language Arts ${code}`), officialStatus: hs2, officialUrl: LEARNALBERTA_HOME, strands: [{ title: STRAND, chapters }] });
}

function practical(code: string): LibraryChapter {
  return chapter(`practical-writing-${code}`, ["Écriture pratique et professionnelle", "Practical and workplace writing"], [`Rédiger lettres, courriels, CV et rapports clairs (${code}).`, `Write clear letters, emails, résumés and reports (${code}).`], {
    summary: [`La séquence -2 met l'accent sur les textes utiles dans la vie et au travail. En ${code}, l'élève écrit des courriels professionnels, des lettres de demande, un CV et de courts rapports, avec un ton et un format adaptés au destinataire.`, `The -2 sequence focuses on texts used in life and at work. In ${code}, students write professional emails, request letters, a résumé and short reports, with a tone and format that fit the reader.`],
    mustKnow: [["Courriel pro : objet clair, salutation, message bref, signature.", "Professional email: clear subject, greeting, brief message, signature."], ["CV : coordonnées, compétences, expérience, formation.", "Résumé: contact info, skills, experience, education."], ["Ton formel : pas d'abréviations texto.", "Formal tone: no text-speak."]],
    explanation: [["On écrit pour que le lecteur agisse : la demande doit être claire.", "Write so the reader can act: the request must be clear."], ["Relire avant d'envoyer évite les erreurs coûteuses.", "Proofreading before sending avoids costly errors."]],
    examples: [
      { problem: ["Objet pour demander un congé le 15 mars?", "Subject line to request time off on March 15?"], steps: [["Bref et précis.", "Brief and specific."]], answer: same("Time-off request – March 15") },
      { problem: ["Corrige le ton : « hey can u give me the job thx »", "Fix the tone: “hey can u give me the job thx”"], steps: [["Formel, complet.", "Formal, complete."]], answer: same("Dear Ms. Lee, I would like to apply for the cashier position. Thank you for your consideration.") },
    ],
    mistakes: [["Objet vide ou vague.", "Empty or vague subject line."], ["CV avec une adresse courriel peu sérieuse.", "Résumé with an unprofessional email address."]],
    practice: [[["Quatre parties d'un courriel pro?", "Four parts of a professional email?"], ["Objet, salutation, message, signature", "Subject, greeting, message, signature"]], [["Section du CV pour les emplois passés?", "Résumé section for past jobs?"], ["Expérience", "Experience"]], [["Salutation formelle?", "Formal greeting?"], same("Dear Mr./Ms. …")], [["Pourquoi relire?", "Why proofread?"], ["Éviter les erreurs", "Avoid errors"]], [["Longueur idéale d'un CV étudiant?", "Ideal student résumé length?"], ["Une page", "One page"]]],
    tips: [["Rédigez ensemble le premier CV de votre ado.", "Write your teen's first résumé together."], ["Relisez un courriel important avant envoi.", "Review an important email before it's sent."]],
  });
}

function response2(code: string): LibraryChapter {
  return chapter(`text-response-${code}`, ["Réagir à un texte", "Responding to texts"], [`Comprendre et réagir à des textes littéraires et médiatiques (${code}).`, `Understand and respond to literary and media texts (${code}).`], {
    summary: [`En ${code}, l'élève lit des nouvelles, poèmes, films et articles, en dégage le sens et réagit de façon personnelle et critique, en appuyant ses idées sur des exemples précis.`, `In ${code}, students read short stories, poems, films and articles, identify their meaning and respond personally and critically, supporting ideas with specific examples.`],
    mustKnow: [["Idée principale : ce que le texte veut dire en une phrase.", "Main idea: what the text says in one sentence."], ["Réaction personnelle : lien avec sa vie, appuyé par le texte.", "Personal response: connection to your life, supported by the text."], ["Chaque idée a un exemple tiré du texte.", "Every idea has an example from the text."]],
    explanation: [["Paragraphe de réponse : idée, exemple, explication, lien.", "Response paragraph: idea, example, explanation, connection."], ["Le titre et la fin d'une nouvelle donnent souvent des indices sur le thème.", "A story's title and ending often hint at the theme."]],
    examples: [
      { problem: ["Nouvelle : un ado ment pour protéger un ami et le regrette. Idée principale?", "Story: a teen lies to protect a friend and regrets it. Main idea?"], steps: [["Le message général.", "The general message."]], answer: same("Even well-meant lies can damage trust.") },
      { problem: ["Lien personnel possible?", "Possible personal connection?"], steps: [["Expérience vécue semblable.", "A similar experience."]], answer: same("I once covered for a friend and felt guilty afterward.") },
    ],
    mistakes: [["Réagir sans référence au texte.", "Responding with no reference to the text."], ["Résumer toute l'histoire.", "Summarizing the whole story."]],
    practice: [[["Idée principale en combien de phrases?", "Main idea in how many sentences?"], same("1")], [["Quatre parties d'un paragraphe de réponse?", "Four parts of a response paragraph?"], ["Idée, exemple, explication, lien", "Idea, example, explanation, connection"]], [["Où trouver des indices du thème?", "Where to find theme clues?"], ["Titre et fin", "Title and ending"]], [["Une réaction personnelle doit être…", "A personal response must be…"], ["Appuyée par le texte", "Supported by the text"]], [["Erreur fréquente?", "Common mistake?"], ["Résumer au lieu de réagir", "Summarizing instead of responding"]]],
    tips: [["Regardez un court métrage et discutez du message.", "Watch a short film and discuss its message."], ["Demandez : « Quelle partie t'a fait réagir, et pourquoi? »", "Ask: “Which part struck you, and why?”"]],
  });
}

export const albertaEnglish102 = ela2("english-10-2", 10, "10-2", ["10e année (secondaire 2e cycle)", "Grade 10 (senior high)"], [response2("10-2"), practical("10-2"),
  chapter("paragraph-structure-10-2", ["Structurer un paragraphe et un court essai", "Structuring paragraphs and short essays"], ["Écrire des paragraphes et de courts essais bien organisés.", "Write well-organized paragraphs and short essays."], {
    summary: ["Un bon paragraphe commence par une phrase principale, donne deux ou trois preuves expliquées et se termine par une phrase de conclusion. Trois paragraphes ainsi construits, encadrés d'une introduction et d'une conclusion, forment un court essai.", "A good paragraph opens with a topic sentence, gives two or three explained pieces of evidence and ends with a concluding sentence. Three such paragraphs, framed by an introduction and conclusion, form a short essay."],
    mustKnow: [["Phrase principale = idée du paragraphe.", "Topic sentence = the paragraph's idea."], ["Mots de transition : first, however, therefore, finally.", "Transition words: first, however, therefore, finally."], ["Thèse : l'idée défendue dans tout l'essai.", "Thesis: the idea argued throughout the essay."]],
    explanation: [["Chaque preuve est suivie d'une explication.", "Each piece of evidence is followed by an explanation."], ["Les transitions guident le lecteur d'une idée à l'autre.", "Transitions guide the reader from one idea to the next."]],
    examples: [
      { problem: ["Phrase principale sur l'utilité des emplois étudiants?", "Topic sentence on the value of student jobs?"], steps: [["Idée claire et défendable.", "Clear, arguable idea."]], answer: same("Part-time jobs teach students responsibility.") },
      { problem: ["Transition pour une idée opposée?", "Transition for an opposing idea?"], steps: [["Mot de contraste.", "Contrast word."]], answer: same("However,") },
    ],
    mistakes: [["Paragraphe sans phrase principale.", "Paragraph with no topic sentence."], ["Preuve sans explication.", "Evidence with no explanation."]],
    practice: [[["Rôle de la phrase principale?", "Role of the topic sentence?"], ["Annoncer l'idée", "State the idea"]], [["Transition de conclusion?", "Concluding transition?"], same("In conclusion / Finally")], [["Paragraphes dans un court essai?", "Paragraphs in a short essay?"], same("5")], [["Après une preuve, on ajoute…", "After evidence, add…"], ["Une explication", "An explanation"]], [["Idée défendue dans l'essai?", "Idea argued in the essay?"], ["La thèse", "The thesis"]]],
    tips: [["Surlignez la phrase principale de chaque paragraphe d'un texte.", "Highlight each paragraph's topic sentence in a text."], ["Faites un plan en 5 lignes avant d'écrire.", "Make a 5-line plan before writing."]],
  }),
]);
export const albertaEnglish202 = ela2("english-20-2", 11, "20-2", ["11e année (secondaire 2e cycle)", "Grade 11 (senior high)"], [response2("20-2"), practical("20-2"),
  chapter("persuasive-media-20-2", ["Persuasion et médias", "Persuasion and media"], ["Reconnaître les techniques de persuasion et écrire un texte persuasif.", "Recognize persuasive techniques and write a persuasive piece."], {
    summary: ["Les publicités, discours et publications en ligne utilisent l'éthos (crédibilité), le pathos (émotion) et le logos (logique). L'élève les repère, juge leur honnêteté et les utilise dans ses propres textes persuasifs.", "Ads, speeches and online posts use ethos (credibility), pathos (emotion) and logos (logic). Students spot them, judge their honesty and use them in their own persuasive writing."],
    mustKnow: [["Éthos : faire confiance à l'orateur.", "Ethos: trust in the speaker."], ["Pathos : toucher les émotions.", "Pathos: appeal to emotions."], ["Logos : faits, statistiques, raisonnement.", "Logos: facts, statistics, reasoning."]],
    explanation: [["Un texte équilibré combine les trois appels.", "A balanced piece combines all three appeals."], ["Repérer les sophismes : généralisation hâtive, attaque personnelle.", "Spot fallacies: hasty generalization, personal attack."]],
    examples: [
      { problem: ["« 9 dentistes sur 10 recommandent… » : appel?", "“9 out of 10 dentists recommend…”: appeal?"], steps: [["Expertise + statistique.", "Expertise + statistic."]], answer: ["Éthos et logos", "Ethos and logos"] },
      { problem: ["Image d'un chiot abandonné pour un don : appel?", "Image of an abandoned puppy for a donation: appeal?"], steps: [["Émotion.", "Emotion."]], answer: ["Pathos", "Pathos"] },
    ],
    mistakes: [["Compter seulement sur l'émotion.", "Relying only on emotion."], ["Attaquer la personne au lieu de l'argument.", "Attacking the person instead of the argument."]],
    practice: [[["Appel basé sur les faits?", "Appeal based on facts?"], ["Logos", "Logos"]], [["Appel basé sur la crédibilité?", "Appeal based on credibility?"], ["Éthos", "Ethos"]], [["« Tout le monde l'a déjà! » : technique?", "“Everyone already has one!”: technique?"], ["Effet d'entraînement", "Bandwagon"]], [["Sophisme : « Il a tort, il est trop jeune »?", "Fallacy: “He's wrong, he's too young”?"], ["Attaque personnelle", "Personal attack"]], [["Un bon texte persuasif utilise…", "A good persuasive piece uses…"], ["Les trois appels", "All three appeals"]]],
    tips: [["Analysez ensemble une publicité télé avec éthos-pathos-logos.", "Analyze a TV ad together with ethos-pathos-logos."], ["Écrivez une lettre au conseil municipal sur un enjeu local.", "Write a letter to city council on a local issue."]],
  }),
]);
export const albertaEnglish302 = ela2("english-30-2", 12, "30-2", ["12e année (secondaire 2e cycle)", "Grade 12 (senior high)"], [response2("30-2"), practical("30-2"),
  chapter("diploma-30-2", ["Préparer l'examen de diplôme 30-2", "Preparing for the 30-2 diploma exam"], ["Se préparer aux parties écriture et lecture de l'examen de diplôme 30-2.", "Prepare for the writing and reading parts of the 30-2 diploma exam."], {
    summary: ["L'examen de diplôme English 30-2 comprend une partie écriture (réponse visuelle, réflexion personnelle et texte persuasif ou d'analyse selon l'année) et une partie lecture à choix multiples. On s'y prépare avec d'anciens examens, les grilles officielles et une bonne gestion du temps.", "The English 30-2 diploma exam includes a writing part (visual reflection, personal and persuasive or analytical writing depending on the year) and a multiple-choice reading part. Prepare with past exams, official rubrics and good time management."],
    mustKnow: [["Lire les grilles de correction officielles.", "Read the official scoring guides."], ["Planifier chaque texte écrit avant de rédiger.", "Plan each written piece before drafting."], ["Lecture : appuyer chaque réponse sur le texte.", "Reading: base each answer on the text."]],
    explanation: [["Les exemples de copies notées montrent ce qui distingue un bon texte.", "Scored sample papers show what makes strong writing."], ["Garder du temps pour relire et corriger.", "Save time to reread and fix errors."]],
    examples: [
      { problem: ["Combien de temps planifier pour un texte?", "How long to plan a piece?"], steps: [["Un plan bref mais réel.", "A short but real plan."]], answer: ["5 à 10 minutes", "5 to 10 minutes"] },
      { problem: ["Ressource officielle pour s'entraîner?", "Official practice resource?"], steps: [["Publiée par la province.", "Released by the province."]], answer: ["Anciens examens d'Alberta Education", "Alberta Education released exams"] },
    ],
    mistakes: [["Écrire sans relire la consigne.", "Writing without rereading the prompt."], ["Oublier de garder du temps pour relire.", "Not saving time to proofread."]],
    practice: [[["Deux parties de l'examen?", "Two parts of the exam?"], ["Écriture et lecture", "Writing and reading"]], [["Outil pour comprendre la notation?", "Tool to understand scoring?"], ["Grille officielle", "Official rubric"]], [["Avant de rédiger, on…", "Before drafting, you…"], ["Planifie", "Plan"]], [["En lecture, chaque réponse s'appuie sur…", "In reading, each answer rests on…"], ["Le texte", "The text"]], [["Dernière étape d'un texte?", "Last step of a piece?"], ["Relire et corriger", "Proofread"]]],
    tips: [["Planifiez un calendrier de révision de 6 semaines.", "Plan a 6-week review schedule."], ["Faites un examen blanc complet un samedi matin.", "Do a full mock exam on a Saturday morning."]],
  }),
]);
