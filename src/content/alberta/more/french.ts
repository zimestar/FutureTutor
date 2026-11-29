import { chapter, same, type Pair } from "@/content/librarySheetBuilder";
import type { LibraryChapter } from "@/content/library";
import type { CourseAdditions } from "@/content/alberta/extend";

/**
 * LIBRARY-4 — Français langue première : la conjugaison propre à chaque
 * année (2e à 9e), la communication orale (1re à 9e), le vocabulaire en
 * 1re année et les volets manquants du secondaire 2e cycle. Ébauches à
 * faire réviser par un tuteur.
 */

const STRAND: Pair = ["Lire, écrire, communiquer", "Reading, writing, communicating"];

function oralFr(grade: number, focus: Pair, task: Pair, answer: Pair): LibraryChapter {
  return chapter(`communication-orale-${grade}`, ["Communication orale", "Oral communication"], [`Écouter et s'exprimer à l'oral en français (${grade}e année) : ${focus[0]}.`, `Listen and speak in French (Grade ${grade}): ${focus[1]}.`], {
    summary: [`À l'oral, l'élève apprend à écouter, à prendre la parole et à adapter son registre de langue. En ${grade}e année, l'accent est mis sur : ${focus[0]}. Dans un milieu minoritaire comme l'Alberta, parler français chaque jour renforce la langue et l'identité.`, `Orally, students learn to listen, speak up and adapt their language register. In Grade ${grade}, the focus is: ${focus[1]}. In a minority setting like Alberta, speaking French every day strengthens both language and identity.`],
    mustKnow: [["Registres : familier (amis), courant (classe), soutenu (discours).", "Registers: informal (friends), standard (class), formal (speeches)."], ["Écoute active : reformuler, poser une question.", "Active listening: restate, ask a question."], ["Articuler, parler assez fort, regarder son public.", "Articulate, speak loudly enough, look at the audience."]],
    explanation: [["On remplace les anglicismes par le mot français (« fin de semaine » plutôt que « weekend »).", "Replace anglicisms with the French word (“fin de semaine” rather than “weekend”)."], ["Un exposé a une introduction, un développement et une conclusion.", "A presentation has an introduction, a body and a conclusion."]],
    examples: [
      { problem: task, steps: [["Organiser ses idées avant de parler.", "Organize ideas before speaking."]], answer },
      { problem: ["Remplace l'anglicisme : « C'est cool, on va checker ça. »", "Replace the anglicisms: “C'est cool, on va checker ça.”"], steps: [["Trouver les mots français.", "Find the French words."]], answer: same("C'est génial, on va vérifier ça.") },
    ],
    mistakes: [["Glisser vers l'anglais quand un mot manque.", "Slipping into English when a word is missing."], ["Parler au tableau au lieu du public.", "Speaking to the board instead of the audience."]],
    practice: [[["Registre pour un discours officiel?", "Register for an official speech?"], ["Soutenu", "Formal"]], [["Mot français pour « weekend »?", "French word for “weekend”?"], same("fin de semaine")], [["Trois parties d'un exposé?", "Three parts of a presentation?"], ["Introduction, développement, conclusion", "Introduction, body, conclusion"]], [["Un signe d'écoute active?", "A sign of active listening?"], ["Reformuler", "Restating"]], [["Mot français pour « checker »?", "French word for “checker”?"], same("vérifier")]],
    tips: [["Parlez français à la maison au moins pendant un repas.", "Speak French at home for at least one meal."], ["Écoutez ensemble un balado ou une émission en français.", "Listen to a French podcast or show together."]],
  });
}

function conj(grade: number, slug: string, title: Pair, goal: Pair, spec: { summary: Pair; mustKnow: Pair[]; explanation: Pair[]; examples: { problem: Pair; steps: Pair[]; answer: Pair }[]; mistakes: Pair[]; practice: [Pair, Pair][] }): LibraryChapter {
  return chapter(slug, title, goal, {
    ...spec,
    tips: [[`Faites conjuguer à voix haute un verbe du jour (${grade}e année).`, `Have your child conjugate a “verb of the day” aloud (Grade ${grade}).`], ["Utilisez un conjugueur fiable (Bescherelle, Usito) pour vérifier.", "Use a reliable conjugation tool (Bescherelle, Usito) to check."]],
  });
}

export const frenchAdditions: CourseAdditions = {
  "french-1": [{ strand: STRAND, chapters: [
    oralFr(1, ["raconter dans l'ordre", "retelling in order"], ["Raconte ta journée en 3 phrases.", "Tell about your day in 3 sentences."], same("D'abord, je suis allé à l'école. Ensuite, j'ai joué. Enfin, j'ai soupé.")),
    chapter("vocabulaire-1", ["Enrichir son vocabulaire", "Building vocabulary"], ["Apprendre des mots du quotidien et des familles de mots.", "Learn everyday words and word families."], {
      summary: ["En 1re année, l'enfant enrichit son vocabulaire avec les mots de la maison, de l'école et des émotions, et découvre les familles de mots (dent, dentiste, dentifrice).", "In Grade 1, children build vocabulary with words for home, school and feelings, and discover word families (dent, dentiste, dentifrice)."],
      mustKnow: [["Famille de mots : des mots qui partagent un radical.", "Word family: words sharing a root."], ["Contraires : grand/petit, chaud/froid.", "Opposites: grand/petit, chaud/froid."], ["Noms masculins (un) et féminins (une).", "Masculine (un) and feminine (une) nouns."]],
      explanation: [["Apprendre le nom avec son déterminant : « une table ».", "Learn a noun with its article: “une table”."], ["L'image aide à deviner un mot nouveau.", "The picture helps guess a new word."]],
      examples: [
        { problem: ["Trouve un mot de la famille de « fleur ».", "Find a word in the “fleur” family."], steps: [["Même radical.", "Same root."]], answer: same("fleuriste, fleurir") },
        { problem: ["Contraire de « ouvert »?", "Opposite of “ouvert”?"], steps: [["Sens opposé.", "Opposite meaning."]], answer: same("fermé") },
      ],
      mistakes: [["Dire « un table » : il faut apprendre le genre.", "Saying “un table”: learn the gender."], ["Utiliser le mot anglais quand on ne connaît pas le mot français.", "Using the English word when the French one is unknown."]],
      practice: [[["Contraire de « grand »?", "Opposite of “grand”?"], same("petit")], [["Un ou une : … chaise?", "Un or une: … chaise?"], same("une")], [["Mot de la famille de « jardin »?", "Word in the “jardin” family?"], same("jardinier")], [["Contraire de « chaud »?", "Opposite of “chaud”?"], same("froid")], [["Un ou une : … livre?", "Un or une: … livre?"], same("un")]],
      tips: [["Étiquetez des objets de la maison en français.", "Label household objects in French."], ["Lisez chaque soir un album en français.", "Read a French picture book every night."]],
    }),
  ] }],
  "french-2": [{ strand: STRAND, chapters: [
    oralFr(2, ["donner des consignes claires", "giving clear instructions"], ["Explique comment te brosser les dents.", "Explain how to brush your teeth."], same("D'abord, je mets du dentifrice. Ensuite, je brosse. Enfin, je rince.")),
    conj(2, "conjugaison-2", ["Le présent : être, avoir, aller et les verbes en -er", "Present tense: être, avoir, aller and -er verbs"], ["Conjuguer au présent les verbes être, avoir, aller et les verbes en -er.", "Conjugate être, avoir, aller and -er verbs in the present."], {
      summary: ["Le présent exprime ce qui se passe maintenant. En 2e année, l'enfant apprend par cœur être, avoir et aller, et la régularité des verbes en -er : je chante, tu chantes, il chante, nous chantons, vous chantez, ils chantent.", "The present tense expresses what is happening now. In Grade 2, children memorize être, avoir and aller, and the regular pattern of -er verbs: je chante, tu chantes, il chante, nous chantons, vous chantez, ils chantent."],
      mustKnow: [["Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont.", "Être: je suis, tu es, il est, nous sommes, vous êtes, ils sont."], ["Avoir : j'ai, tu as, il a, nous avons, vous avez, ils ont.", "Avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont."], ["Verbes en -er : -e, -es, -e, -ons, -ez, -ent.", "-er verbs: -e, -es, -e, -ons, -ez, -ent."]],
      explanation: [["La terminaison -ent ne se prononce pas : « ils chantent ».", "The -ent ending is silent: “ils chantent”."], ["On cherche le sujet pour choisir la bonne terminaison.", "Find the subject to choose the right ending."]],
      examples: [
        { problem: same("Nous (jouer) au parc."), steps: [["Sujet « nous » → -ons.", "Subject “nous” → -ons."]], answer: same("Nous jouons au parc.") },
        { problem: same("Elles (avoir) un chat."), steps: [["Avoir, 3e personne du pluriel.", "Avoir, 3rd person plural."]], answer: same("Elles ont un chat.") },
      ],
      mistakes: [["Écrire « ils chante » sans -nt.", "Writing “ils chante” without -nt."], ["Confondre « a » (verbe avoir) et « à » (préposition).", "Confusing “a” (verb avoir) and “à” (preposition)."]],
      practice: [[same("Tu (être) gentil."), same("Tu es gentil.")], [same("Je (aller) à l'école."), same("Je vais à l'école.")], [same("Vous (parler) fort."), same("Vous parlez fort.")], [same("Ils (aimer) les pommes."), same("Ils aiment les pommes.")], [same("Nous (avoir) faim."), same("Nous avons faim.")]],
    }),
  ] }],
  "french-3": [{ strand: STRAND, chapters: [
    oralFr(3, ["présenter un sujet à la classe", "presenting a topic to the class"], ["Présente ton animal préféré.", "Present your favourite animal."], same("Mon animal préféré est le hibou. Il chasse la nuit. Il peut tourner la tête très loin.")),
    conj(3, "conjugaison-3", ["Le passé composé et le futur proche", "Passé composé and near future"], ["Raconter au passé composé (avec avoir) et annoncer avec le futur proche.", "Tell past events with the passé composé (with avoir) and announce with the near future."], {
      summary: ["Le passé composé raconte une action terminée : auxiliaire avoir au présent + participe passé (j'ai mangé). Le futur proche annonce une action qui va arriver : aller au présent + infinitif (je vais manger).", "The passé composé tells a finished action: avoir in the present + past participle (j'ai mangé). The near future announces what is about to happen: aller in the present + infinitive (je vais manger)."],
      mustKnow: [["Participe passé des verbes en -er : -é (chanté, joué).", "Past participle of -er verbs: -é (chanté, joué)."], ["Passé composé = avoir + participe passé.", "Passé composé = avoir + past participle."], ["Futur proche = aller + infinitif.", "Near future = aller + infinitive."]],
      explanation: [["Astuce -é ou -er : remplacer par « vendu »/« vendre ».", "-é or -er trick: replace with “vendu”/“vendre”."], ["« Hier » appelle le passé; « demain », le futur.", "“Hier” calls for the past; “demain” for the future."]],
      examples: [
        { problem: same("Hier, j'(manger) une pomme."), steps: [["Passé composé avec avoir.", "Passé composé with avoir."]], answer: same("Hier, j'ai mangé une pomme.") },
        { problem: same("Demain, nous (visiter) le musée. (futur proche)"), steps: [["Aller + infinitif.", "Aller + infinitive."]], answer: same("Demain, nous allons visiter le musée.") },
      ],
      mistakes: [["Écrire « j'ai manger » (infinitif au lieu du participe).", "Writing “j'ai manger” (infinitive instead of participle)."], ["Écrire « je vais mangé ».", "Writing “je vais mangé”."]],
      practice: [[same("Tu (jouer) dehors. (passé composé)"), same("Tu as joué dehors.")], [same("Ils (regarder) un film. (passé composé)"), same("Ils ont regardé un film.")], [same("Je (finir) bientôt. (futur proche)"), same("Je vais finir bientôt.")], [same("Vous (chanter) demain. (futur proche)"), same("Vous allez chanter demain.")], [["-é ou -er : il a (aimer)…", "-é or -er: il a (aimer)…"], same("aimé")]],
    }),
  ] }],
  "french-4": [{ strand: STRAND, chapters: [
    oralFr(4, ["discuter en équipe et justifier son idée", "team discussion and justifying ideas"], ["Donne ton avis : faut-il plus de récréation?", "Give your opinion: should there be more recess?"], same("Je pense qu'il faut plus de récréation parce que bouger nous aide à nous concentrer.")),
    conj(4, "conjugaison-4", ["L'imparfait et le passé composé", "Imparfait and passé composé"], ["Conjuguer à l'imparfait et choisir entre imparfait et passé composé dans un récit.", "Conjugate the imparfait and choose between imparfait and passé composé in a story."], {
      summary: ["L'imparfait décrit le décor, les habitudes et les actions qui duraient (il faisait beau, je jouais). Le passé composé raconte les actions ponctuelles qui font avancer l'histoire (soudain, le chien a aboyé).", "The imparfait describes background, habits and ongoing actions (il faisait beau, je jouais). The passé composé tells single actions that move the story forward (soudain, le chien a aboyé)."],
      mustKnow: [["Imparfait : -ais, -ais, -ait, -ions, -iez, -aient.", "Imparfait: -ais, -ais, -ait, -ions, -iez, -aient."], ["Radical : « nous » au présent sans -ons (nous finissons → je finissais).", "Stem: “nous” present without -ons (nous finissons → je finissais)."], ["Être fait exception : j'étais.", "Être is the exception: j'étais."]],
      explanation: [["Imparfait = le décor; passé composé = l'action qui arrive.", "Imparfait = the background; passé composé = the action that happens."], ["Les mots « soudain », « tout à coup » appellent le passé composé.", "Words like “soudain” and “tout à coup” call for the passé composé."]],
      examples: [
        { problem: same("Il (pleuvoir) quand le téléphone (sonner)."), steps: [["Décor : imparfait; action soudaine : passé composé.", "Background: imparfait; sudden action: passé composé."]], answer: same("Il pleuvait quand le téléphone a sonné.") },
        { problem: same("Nous (aller) au lac chaque été. (habitude)"), steps: [["Habitude passée.", "Past habit."]], answer: same("Nous allions au lac chaque été.") },
      ],
      mistakes: [["Écrire « ils jouaient » avec -ait.", "Writing “ils jouaient” with -ait."], ["Tout mettre au passé composé dans une description.", "Putting a whole description in the passé composé."]],
      practice: [[same("Je (être) petit. (imparfait)"), same("J'étais petit.")], [same("Vous (finir) tard. (imparfait)"), same("Vous finissiez tard.")], [same("Elle (lire) quand il (arriver)."), same("Elle lisait quand il est arrivé.")], [same("Chaque matin, ils (prendre) l'autobus."), same("Chaque matin, ils prenaient l'autobus.")], [same("Tout à coup, la porte (claquer)."), same("Tout à coup, la porte a claqué.")]],
    }),
  ] }],
  "french-5": [{ strand: STRAND, chapters: [
    oralFr(5, ["exposé organisé avec support visuel", "organized presentation with a visual aid"], ["Présente un animal de l'Alberta.", "Present an Alberta animal."], same("Introduction, trois faits avec image, conclusion et source.")),
    conj(5, "conjugaison-5", ["Le futur simple et le passé composé avec être", "Simple future and passé composé with être"], ["Conjuguer au futur simple et accorder le participe passé avec être.", "Conjugate the simple future and agree the past participle with être."], {
      summary: ["Le futur simple se forme avec l'infinitif + -ai, -as, -a, -ons, -ez, -ont (je chanterai). Certains verbes de mouvement (aller, venir, partir…) prennent être au passé composé, et le participe s'accorde avec le sujet : elles sont parties.", "The simple future is the infinitive + -ai, -as, -a, -ons, -ez, -ont (je chanterai). Some movement verbs (aller, venir, partir…) take être in the passé composé, and the participle agrees with the subject: elles sont parties."],
      mustKnow: [["Futur irréguliers : je serai, j'aurai, j'irai, je ferai, je viendrai.", "Irregular futures: je serai, j'aurai, j'irai, je ferai, je viendrai."], ["Avec être, le participe s'accorde avec le sujet.", "With être, the participle agrees with the subject."], ["Verbes avec être : aller, venir, arriver, partir, entrer, sortir, naître, mourir…", "Verbs with être: aller, venir, arriver, partir, entrer, sortir, naître, mourir…"]],
      explanation: [["Féminin : + e; pluriel : + s (elles sont arrivées).", "Feminine: + e; plural: + s (elles sont arrivées)."], ["Les verbes en -re perdent le e final : prendre → je prendrai.", "-re verbs drop the final e: prendre → je prendrai."]],
      examples: [
        { problem: same("Demain, nous (partir) tôt. (futur simple)"), steps: [["Infinitif + -ons.", "Infinitive + -ons."]], answer: same("Demain, nous partirons tôt.") },
        { problem: same("Mes sœurs (arriver) hier. (passé composé)"), steps: [["Être + accord féminin pluriel.", "Être + feminine plural agreement."]], answer: same("Mes sœurs sont arrivées hier.") },
      ],
      mistakes: [["Écrire « je fairai » au lieu de « je ferai ».", "Writing “je fairai” instead of “je ferai”."], ["Oublier l'accord avec être (« elles sont parti »).", "Forgetting agreement with être (“elles sont parti”)."]],
      practice: [[same("Tu (être) content. (futur)"), same("Tu seras content.")], [same("Ils (aller) au camp. (futur)"), same("Ils iront au camp.")], [same("Elle (venir) hier. (passé composé)"), same("Elle est venue hier.")], [same("Nous (sortir) ce matin, Léa et moi (filles). (passé composé)"), same("Nous sommes sorties ce matin.")], [same("Je (prendre) le train. (futur)"), same("Je prendrai le train.")]],
    }),
  ] }],
  "french-6": [{ strand: STRAND, chapters: [
    oralFr(6, ["débattre avec respect", "debating respectfully"], ["Ouvre un débat : faut-il interdire les devoirs?", "Open a debate: should homework be banned?"], same("Les devoirs devraient être limités, car les élèves ont besoin de repos et de temps en famille.")),
    conj(6, "conjugaison-6", ["Le conditionnel présent et l'impératif", "Present conditional and imperative"], ["Utiliser le conditionnel (politesse, hypothèse) et l'impératif (consignes).", "Use the conditional (politeness, hypothesis) and the imperative (instructions)."], {
      summary: ["Le conditionnel présent exprime une politesse (je voudrais), un souhait ou une hypothèse (si j'avais le temps, je lirais). Il se forme comme le futur, avec les terminaisons de l'imparfait. L'impératif donne un ordre ou un conseil, sans sujet : mange, mangeons, mangez.", "The present conditional expresses politeness (je voudrais), a wish or a hypothesis (si j'avais le temps, je lirais). It is built like the future, with imparfait endings. The imperative gives an order or advice, with no subject: mange, mangeons, mangez."],
      mustKnow: [["Conditionnel = radical du futur + -ais, -ais, -ait, -ions, -iez, -aient.", "Conditional = future stem + -ais, -ais, -ait, -ions, -iez, -aient."], ["Si + imparfait → conditionnel (jamais « si j'aurais »).", "Si + imparfait → conditional (never “si j'aurais”)."], ["Impératif des verbes en -er : pas de -s à la 2e personne du singulier (mange!).", "Imperative of -er verbs: no -s in 2nd person singular (mange!)."]],
      explanation: [["« Je voudrais » est plus poli que « je veux ».", "“Je voudrais” is more polite than “je veux”."], ["Exception : « vas-y », « manges-en » (pour la prononciation).", "Exception: “vas-y”, “manges-en” (for pronunciation)."]],
      examples: [
        { problem: same("Si j'(avoir) un chien, je le (promener) chaque jour."), steps: [["Si + imparfait, conditionnel.", "Si + imparfait, conditional."]], answer: same("Si j'avais un chien, je le promènerais chaque jour.") },
        { problem: ["Donne la consigne à un ami : (fermer) la porte.", "Tell a friend: (fermer) the door."], steps: [["Impératif, 2e personne.", "Imperative, 2nd person."]], answer: same("Ferme la porte.") },
      ],
      mistakes: [["« Si j'aurais su » au lieu de « si j'avais su ».", "“Si j'aurais su” instead of “si j'avais su”."], ["Ajouter un -s à l'impératif des verbes en -er (« manges! »).", "Adding -s to the imperative of -er verbs (“manges!”)."]],
      practice: [[same("Je (vouloir) un verre d'eau. (politesse)"), same("Je voudrais un verre d'eau.")], [same("Nous (aimer) partir. (conditionnel)"), same("Nous aimerions partir.")], [same("Si tu (étudier), tu (réussir)."), same("Si tu étudiais, tu réussirais.")], [["Impératif, « nous » : (aller) au parc.", "Imperative, “nous”: (aller) au parc."], same("Allons au parc.")], [["Impératif, « tu » : (écouter).", "Imperative, “tu”: (écouter)."], same("Écoute.")]],
    }),
  ] }],
  "french-7": [{ strand: STRAND, chapters: [
    oralFr(7, ["l'exposé informatif", "the informative presentation"], ["Présente un personnage historique franco-albertain.", "Present a historical Franco-Albertan figure."], same("Introduction avec une accroche, trois aspects de sa vie, conclusion sur son héritage.")),
    conj(7, "conjugaison-7", ["Le subjonctif présent", "Present subjunctive"], ["Reconnaître et conjuguer le subjonctif présent après les expressions de nécessité, de volonté et d'émotion.", "Recognize and conjugate the present subjunctive after expressions of necessity, will and emotion."], {
      summary: ["Le subjonctif exprime ce qui est souhaité, nécessaire ou ressenti, pas un fait certain : il faut que tu viennes, je veux qu'elle réussisse. Il suit souvent « que ».", "The subjunctive expresses what is wished, necessary or felt, not a certain fact: il faut que tu viennes, je veux qu'elle réussisse. It often follows “que”."],
      mustKnow: [["Radical : « ils » au présent sans -ent (ils finissent → que je finisse).", "Stem: “ils” present without -ent (ils finissent → que je finisse)."], ["Terminaisons : -e, -es, -e, -ions, -iez, -ent.", "Endings: -e, -es, -e, -ions, -iez, -ent."], ["Irréguliers : que je sois, que j'aie, que j'aille, que je fasse, que je puisse.", "Irregulars: que je sois, que j'aie, que j'aille, que je fasse, que je puisse."]],
      explanation: [["Déclencheurs : il faut que, vouloir que, avant que, pour que, bien que.", "Triggers: il faut que, vouloir que, avant que, pour que, bien que."], ["« Penser que » à l'affirmatif prend l'indicatif (je pense qu'il vient).", "Affirmative “penser que” takes the indicative (je pense qu'il vient)."]],
      examples: [
        { problem: same("Il faut que tu (faire) tes devoirs."), steps: [["« Il faut que » → subjonctif.", "“Il faut que” → subjunctive."]], answer: same("Il faut que tu fasses tes devoirs.") },
        { problem: same("Je suis content que vous (être) là."), steps: [["Émotion → subjonctif.", "Emotion → subjunctive."]], answer: same("Je suis content que vous soyez là.") },
      ],
      mistakes: [["« Il faut que tu fais ».", "“Il faut que tu fais”."], ["Mettre le subjonctif après « après que » (indicatif).", "Using the subjunctive after “après que” (indicative)."]],
      practice: [[same("Je veux qu'il (venir)."), same("Je veux qu'il vienne.")], [same("Avant que nous (partir)…"), same("Avant que nous partions…")], [same("Il faut que j'(aller) chez le dentiste."), same("Il faut que j'aille chez le dentiste.")], [same("Bien qu'elle (avoir) peur…"), same("Bien qu'elle ait peur…")], [same("Pour que vous (comprendre)…"), same("Pour que vous compreniez…")]],
    }),
  ] }],
  "french-8": [{ strand: STRAND, chapters: [
    oralFr(8, ["l'entrevue et la discussion argumentée", "interviews and reasoned discussion"], ["Prépare trois questions pour interviewer un aîné francophone.", "Prepare three questions to interview a Francophone elder."], same("Où avez-vous grandi? Comment parliez-vous français à l'école? Qu'aimeriez-vous transmettre aux jeunes?")),
    conj(8, "conjugaison-8", ["Plus-que-parfait et accord du participe passé avec avoir", "Pluperfect and past participle agreement with avoir"], ["Employer le plus-que-parfait et accorder le participe passé avec avoir quand le COD est placé avant.", "Use the pluperfect and agree the past participle with avoir when the direct object comes before."], {
      summary: ["Le plus-que-parfait exprime une action antérieure à une autre action passée : j'avais fini quand il est arrivé. Avec avoir, le participe passé s'accorde avec le complément direct (COD) seulement s'il est placé avant le verbe : la lettre que j'ai écrite.", "The pluperfect expresses an action before another past action: j'avais fini quand il est arrivé. With avoir, the past participle agrees with the direct object only if it comes before the verb: la lettre que j'ai écrite."],
      mustKnow: [["Plus-que-parfait = auxiliaire à l'imparfait + participe passé.", "Pluperfect = auxiliary in the imparfait + past participle."], ["Avec avoir : accord avec le COD placé avant (que, la, les…).", "With avoir: agreement with a direct object placed before (que, la, les…)."], ["Jamais d'accord avec le sujet quand l'auxiliaire est avoir.", "Never agree with the subject when the auxiliary is avoir."]],
      explanation: [["Trouver le COD : « avoir écrit quoi? » → la lettre.", "Find the direct object: “wrote what?” → la lettre."], ["« Les pommes, je les ai mangées » : « les » est avant, donc accord.", "“Les pommes, je les ai mangées”: “les” comes first, so agree."]],
      examples: [
        { problem: same("Les fleurs que tu as (cueillir) sont belles."), steps: [["COD « que » = les fleurs, placé avant.", "Direct object “que” = les fleurs, placed before."]], answer: same("Les fleurs que tu as cueillies sont belles.") },
        { problem: same("Quand nous sommes arrivés, le film (commencer). (plus-que-parfait)"), steps: [["Action antérieure.", "Earlier action."]], answer: same("Quand nous sommes arrivés, le film avait commencé.") },
      ],
      mistakes: [["Accorder avec le sujet : « elles ont mangées ».", "Agreeing with the subject: “elles ont mangées”."], ["Accorder quand le COD est après : « j'ai écrite une lettre ».", "Agreeing when the object comes after: “j'ai écrite une lettre”."]],
      practice: [[same("J'ai (lire) ces livres."), same("J'ai lu ces livres.")], [same("Ces livres, je les ai (lire)."), same("Ces livres, je les ai lus.")], [same("La robe qu'elle a (choisir)…"), same("La robe qu'elle a choisie…")], [same("Ils (partir) avant l'orage. (plus-que-parfait)"), same("Ils étaient partis avant l'orage.")], [same("Elles ont (chanter) toute la soirée."), same("Elles ont chanté toute la soirée.")]],
    }),
  ] }],
  "french-9": [{ strand: STRAND, chapters: [
    oralFr(9, ["la prise de parole argumentée devant un public", "reasoned public speaking"], ["Défends une idée devant la classe en une minute.", "Defend an idea to the class in one minute."], same("Thèse claire, deux arguments appuyés d'exemples, conclusion qui interpelle le public.")),
    conj(9, "conjugaison-9", ["La concordance des temps et le passé simple", "Sequence of tenses and the passé simple"], ["Accorder les temps dans la phrase complexe et reconnaître le passé simple dans les récits.", "Match tenses in complex sentences and recognize the passé simple in narratives."], {
      summary: ["Quand le verbe principal est au passé, le verbe de la subordonnée change de temps : « Il dit qu'il viendra » devient « Il a dit qu'il viendrait ». Le passé simple, temps des récits écrits, se reconnaît surtout à la 3e personne : il marcha, ils finirent.", "When the main verb is in the past, the subordinate verb shifts tense: “Il dit qu'il viendra” becomes “Il a dit qu'il viendrait”. The passé simple, used in written narratives, is mostly seen in the 3rd person: il marcha, ils finirent."],
      mustKnow: [["Présent → imparfait; futur → conditionnel; passé composé → plus-que-parfait.", "Present → imparfait; future → conditional; passé composé → pluperfect."], ["Passé simple -er : -a, -èrent (il parla, ils parlèrent).", "Passé simple -er: -a, -èrent (il parla, ils parlèrent)."], ["Passé simple -ir/-re : -it, -irent (il finit, ils prirent).", "Passé simple -ir/-re: -it, -irent (il finit, ils prirent)."]],
      explanation: [["Le discours rapporté au passé exige la concordance.", "Reported speech in the past requires the sequence of tenses."], ["Le passé simple remplace le passé composé dans les romans et contes.", "The passé simple replaces the passé composé in novels and tales."]],
      examples: [
        { problem: ["Rapporte au passé : Elle dit : « Je suis fatiguée. »", "Report in the past: Elle dit : « Je suis fatiguée. »"], steps: [["Présent → imparfait.", "Present → imparfait."]], answer: same("Elle a dit qu'elle était fatiguée.") },
        { problem: ["Mets au passé simple : Ils (arriver) au village.", "Put in passé simple: Ils (arriver) au village."], steps: [["Verbe en -er, 3e pluriel.", "-er verb, 3rd plural."]], answer: same("Ils arrivèrent au village.") },
      ],
      mistakes: [["« Il a dit qu'il viendra » au lieu de « viendrait ».", "“Il a dit qu'il viendra” instead of “viendrait”."], ["Confondre passé simple et imparfait (il marchait / il marcha).", "Confusing passé simple and imparfait (il marchait / il marcha)."]],
      practice: [[["Rapporte : Il dit : « Je partirai. »", "Report: Il dit : « Je partirai. »"], same("Il a dit qu'il partirait.")], [["Rapporte : Elle dit : « J'ai fini. »", "Report: Elle dit : « J'ai fini. »"], same("Elle a dit qu'elle avait fini.")], [same("Il (ouvrir) la porte. (passé simple)"), same("Il ouvrit la porte.")], [same("Elles (chanter). (passé simple)"), same("Elles chantèrent.")], [["Temps de « il fit » ?", "Tense of “il fit”?"], ["Passé simple de faire", "Passé simple of faire"]]],
    }),
  ] }],

  "french-10-1": [{ strand: STRAND, chapters: [
    chapter("expose-oral-10-1", ["L'exposé oral et la discussion", "Oral presentation and discussion"], ["Préparer un exposé structuré et participer à une discussion argumentée.", "Prepare a structured presentation and take part in a reasoned discussion."], {
      summary: ["En 10-1, l'élève prépare un exposé de quelques minutes avec une problématique, un plan annoncé et des sources, puis défend son point de vue dans une discussion en respectant les règles d'échange.", "In 10-1, students prepare a presentation of a few minutes with a guiding question, an announced plan and sources, then defend their view in a discussion that follows the rules of exchange."],
      mustKnow: [["Annoncer le plan dès l'introduction.", "Announce the plan in the introduction."], ["Citer ses sources à l'oral (« selon Radio-Canada… »).", "Cite sources aloud (“according to Radio-Canada…”)."], ["Marqueurs de relation : d'abord, de plus, cependant, en somme.", "Linking words: d'abord, de plus, cependant, en somme."]],
      explanation: [["Une problématique est une question ouverte qui guide l'exposé.", "A guiding question is an open question that drives the presentation."], ["Dans une discussion, on nuance : « Je comprends ton point, mais… ».", "In a discussion, nuance your view: “Je comprends ton point, mais…”."]],
      examples: [
        { problem: ["Problématique sur les réseaux sociaux?", "Guiding question on social media?"], steps: [["Question ouverte, débattable.", "Open, debatable question."]], answer: same("Les réseaux sociaux rapprochent-ils vraiment les jeunes?") },
        { problem: ["Réponds poliment à une idée opposée.", "Respond politely to an opposing idea."], steps: [["Reconnaître, puis nuancer.", "Acknowledge, then nuance."]], answer: same("Je comprends ton argument; toutefois, les données montrent que…") },
      ],
      mistakes: [["Lire ses notes mot à mot.", "Reading notes word for word."], ["Couper la parole dans la discussion.", "Interrupting in the discussion."]],
      practice: [[["Où annoncer le plan?", "Where to announce the plan?"], ["Dans l'introduction", "In the introduction"]], [["Marqueur d'opposition?", "Contrast linking word?"], same("cependant")], [["Marqueur de conclusion?", "Concluding linking word?"], same("en somme")], [["Qu'est-ce qu'une problématique?", "What is a guiding question?"], ["Une question ouverte qui guide l'exposé", "An open question guiding the talk"]], [["Comment citer une source à l'oral?", "How to cite a source aloud?"], same("Selon…, …")]],
      tips: [["Regardez un débat télévisé en français et analysez les échanges.", "Watch a televised French debate and analyze the exchanges."], ["Faites une répétition minutée à la maison.", "Do a timed rehearsal at home."]],
    }),
  ] }],
  "french-20-1": [{ strand: STRAND, chapters: [
    chapter("poesie-20-1", ["Analyse de la poésie", "Poetry analysis"], ["Analyser la versification, les figures de style et le thème d'un poème.", "Analyze a poem's versification, figures of speech and theme."], {
      summary: ["L'analyse d'un poème relie la forme (vers, strophes, rimes, alexandrin) aux figures de style (métaphore, antithèse, anaphore) et au thème. Les poètes francophones de l'Ouest canadien et du Québec offrent de riches exemples.", "Analyzing a poem links form (lines, stanzas, rhymes, alexandrine) to figures of speech (metaphor, antithesis, anaphora) and theme. Francophone poets of Western Canada and Québec offer rich examples."],
      mustKnow: [["Alexandrin : vers de 12 syllabes.", "Alexandrine: a 12-syllable line."], ["Anaphore : répétition en début de vers.", "Anaphora: repetition at the start of lines."], ["Antithèse : rapprochement de deux idées opposées.", "Antithesis: two opposing ideas placed together."]],
      explanation: [["Le « e » muet compte devant une consonne dans le décompte des syllabes.", "The silent “e” counts before a consonant when counting syllables."], ["On explique toujours l'effet d'une figure sur le sens.", "Always explain a figure's effect on meaning."]],
      examples: [
        { problem: ["« Je vis, je meurs; je me brûle et me noie » : figure?", "“Je vis, je meurs; je me brûle et me noie”: figure?"], steps: [["Idées opposées.", "Opposing ideas."]], answer: ["Antithèse : le tourment amoureux", "Antithesis: love's torment"] },
        { problem: ["Trois vers qui commencent par « J'ai vu » : figure?", "Three lines starting with “J'ai vu”: figure?"], steps: [["Répétition en début.", "Repetition at the start."]], answer: ["Anaphore", "Anaphora"] },
      ],
      mistakes: [["Nommer les figures sans analyser leur effet.", "Naming figures without analyzing their effect."], ["Mal compter les syllabes (e muet).", "Miscounting syllables (silent e)."]],
      practice: [[["Syllabes d'un alexandrin?", "Syllables in an alexandrine?"], same("12")], [["Comparaison sans « comme »?", "Comparison without “comme”?"], ["Métaphore", "Metaphor"]], [["Répétition en début de vers?", "Repetition at the start of lines?"], ["Anaphore", "Anaphora"]], [["Exagération volontaire?", "Deliberate exaggeration?"], ["Hyperbole", "Hyperbole"]], [["Groupe de vers?", "Group of lines?"], ["Strophe", "Stanza"]]],
      tips: [["Lisez un poème à voix haute chaque semaine.", "Read a poem aloud every week."], ["Comparez un poème et une chanson francophone.", "Compare a poem and a francophone song."]],
    }),
  ] }],
  "french-30-1": [{ strand: STRAND, chapters: [
    chapter("examen-diplome-30-1", ["Préparer l'examen de diplôme Français 30-1", "Preparing for the Français 30-1 diploma exam"], ["Se préparer aux parties écriture et lecture de l'examen de diplôme.", "Prepare for the writing and reading parts of the diploma exam."], {
      summary: ["L'examen de diplôme de Français 30-1 comprend une production écrite (texte argumentatif ou d'analyse) et une partie lecture à choix multiples sur des textes littéraires et courants. On se prépare avec les anciens examens et les guides de correction d'Alberta Education.", "The Français 30-1 diploma exam includes a written production (argumentative or analytical text) and a multiple-choice reading part on literary and informational texts. Prepare with past exams and Alberta Education scoring guides."],
      mustKnow: [["Planifier : thèse, arguments, exemples, plan.", "Plan: thesis, arguments, examples, outline."], ["Réviser la langue : accords, conjugaison, ponctuation.", "Revise language: agreement, conjugation, punctuation."], ["Lecture : justifier chaque réponse par le texte.", "Reading: justify each answer with the text."]],
      explanation: [["Réserver 10 minutes à la révision linguistique.", "Set aside 10 minutes for language revision."], ["Les grilles valorisent la cohérence et la précision.", "Rubrics reward coherence and precision."]],
      examples: [
        { problem: ["Structure d'un texte argumentatif?", "Structure of an argumentative text?"], steps: [["Introduction (thèse), développement, conclusion.", "Introduction (thesis), body, conclusion."]], answer: ["Thèse + 2 ou 3 arguments appuyés + conclusion", "Thesis + 2 or 3 supported arguments + conclusion"] },
        { problem: ["Révision : « Les élèves que j'ai rencontré » — erreur?", "Revision: “Les élèves que j'ai rencontré” — error?"], steps: [["COD « que » placé avant.", "Direct object “que” placed before."]], answer: same("Les élèves que j'ai rencontrés") },
      ],
      mistakes: [["Négliger la révision de la langue.", "Neglecting language revision."], ["Arguments sans exemples précis.", "Arguments without specific examples."]],
      practice: [[["Deux parties de l'examen?", "Two parts of the exam?"], ["Production écrite et lecture", "Writing and reading"]], [["Combien de temps pour réviser la langue?", "Time for language revision?"], ["Environ 10 minutes", "About 10 minutes"]], [["Ressource officielle?", "Official resource?"], ["Anciens examens d'Alberta Education", "Alberta Education past exams"]], [["Un argument doit être appuyé par…", "An argument must be backed by…"], ["Un exemple précis", "A specific example"]], [["En lecture, la réponse s'appuie sur…", "In reading, the answer rests on…"], ["Le texte", "The text"]]],
      tips: [["Faites un examen blanc en temps réel.", "Do a timed mock exam."], ["Gardez une liste personnelle de ses erreurs fréquentes.", "Keep a personal list of frequent errors."]],
    }),
  ] }],
};
