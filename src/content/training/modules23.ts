import { l, type TrainingModuleContent } from "./types";

/** Module 2 — Child safety and professional conduct (docs/training/module-02-safety.md). */
export const module02: TrainingModuleContent = {
  slug: "safety",
  number: 2,
  title: l("Sécurité des enfants et conduite professionnelle", "Child safety and professional conduct"),
  summary: l("Le module le plus important : limites, communication avec un mineur, cadeaux, signalement et vie privée.", "The most important module: boundaries, communicating with a minor, gifts, reporting and privacy."),
  minutes: 25,
  accent: "coral",
  passPercent: 100,
  capsule: {
    scenes: [
      { visual: "A stylised shield", icon: "shield", line: l("Ce module est le plus important de votre formation. Beaucoup de nos élèves sont des enfants et des adolescents. Leur sécurité passe avant tout.", "This is the most important module in your training. Many of our students are children and teenagers. Their safety comes first.") },
      { visual: "A clear line separates 'professional' from 'personal'", icon: "scale", line: l("Avec un mineur, vous avez un devoir de conduite rehaussé. Vos échanges restent éducatifs et professionnels, en ligne comme en personne.", "With a minor, you have a heightened duty of conduct. Your interactions stay educational and professional, online and in person.") },
      { visual: "Message bubbles stay inside the FutureTutor frame; a 'secret' bubble is crossed out", icon: "message", line: l("On communique par les canaux de FutureTutor. On ne demande jamais à un élève de garder un secret ni de cacher un échange à ses parents.", "We communicate through FutureTutor's channels. Never ask a student to keep a secret or hide a conversation from their parents.") },
      { visual: "A small gift with a '$25' tag", icon: "gift", line: l("Les cadeaux ? Ne jamais en demander. Un petit cadeau offert spontanément, de moins de 25 $, peut être accepté. Au-delà, on le refuse poliment.", "Gifts? Never ask for one. A small gift offered spontaneously, worth less than $25, may be accepted. Above that, politely decline.") },
      { visual: "A 'Report' button lights up; a phone shows 911", icon: "flag", line: l("Si quelque chose vous inquiète, signalez-le sans attendre avec le formulaire de signalement de FutureTutor. En cas de danger immédiat, appelez les secours.", "If something worries you, report it right away with FutureTutor's reporting form. If there is immediate danger, call emergency services.") },
      { visual: "Scales of justice beside the form", icon: "scale", line: l("Et si la loi de votre province vous oblige à signaler vous-même aux autorités, cette obligation s'applique en plus.", "And if your province's law requires you to report to the authorities yourself, that duty applies in addition.") },
      { visual: "A padlock on a student file", icon: "lock", line: l("Enfin, tout ce que vous apprenez sur un élève et sa famille est confidentiel.", "Finally, everything you learn about a student and their family is confidential.") },
    ],
  },
  pages: [
    {
      title: l("Toujours interdit", "Always forbidden"),
      refs: "§45",
      interaction: {
        type: "callout",
        icon: "ban",
        tone: "coral",
        title: l("En ligne comme en personne, sans exception", "Online and in person, without exception"),
        body: l("Conduite ou propos sexuels, sollicitation, « grooming », blagues sexuelles, demande d'images, contacts inappropriés, harcèlement, menaces, intimidation, punition physique, humiliation, discrimination, exploitation, manipulation.", "Sexual conduct or remarks, solicitation, grooming, sexual jokes, requests for images, inappropriate contact, harassment, threats, intimidation, physical punishment, humiliation, discrimination, exploitation, manipulation."),
      },
    },
    {
      title: l("Limites professionnelles", "Professional boundaries"),
      instruction: l("Classez chaque comportement.", "Sort each behaviour."),
      refs: "§46",
      interaction: {
        type: "sort",
        buckets: [l("Approprié", "Appropriate"), l("Inapproprié", "Inappropriate")],
        items: [
          { text: l("Encourager l'élève", "Encourage the student"), bucket: 0 },
          { text: l("Féliciter un progrès", "Praise progress"), bucket: 0 },
          { text: l("Informer le parent du travail fait", "Tell the parent what was worked on"), bucket: 0 },
          { text: l("S'abonner aux réseaux sociaux de l'élève", "Follow the student on social media"), bucket: 1 },
          { text: l("Proposer un rendez-vous privé hors plateforme", "Suggest a private meeting off the platform"), bucket: 1 },
          { text: l("Se confier sur sa vie privée", "Confide about your private life"), bucket: 1 },
          { text: l("Aider financièrement l'élève", "Help the student financially"), bucket: 1 },
        ],
      },
    },
    {
      title: l("Communiquer avec un mineur", "Communicating with a minor"),
      instruction: l("Sélectionnez chaque onglet.", "Select each tab."),
      refs: "§47",
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Les canaux", "Channels"), body: l("Uniquement la messagerie et la classe virtuelle FutureTutor. Jamais de numéro personnel, de réseau social ou de courriel privé.", "Only FutureTutor messaging and the virtual classroom. Never a personal number, social network or private email.") },
          { label: l("Pas de secret", "No secrets"), body: l("Ne jamais demander à un élève de garder un secret ni de cacher un échange à ses parents.", "Never ask a student to keep a secret or hide a conversation from their parents.") },
          { label: l("Le nécessaire seulement", "Only what's needed"), body: l("Ne demandez et ne partagez aucune information personnelle inutile.", "Don't ask for or share any unnecessary personal information.") },
          { label: l("Pas de rencontre", "No meetings"), body: l("Jamais de rencontre hors du cadre autorisé par la réservation.", "Never meet outside the setting the booking allows.") },
        ],
      },
    },
    {
      title: l("Cadeaux et argent", "Gifts and money"),
      instruction: l("Retournez chaque carte.", "Flip each card."),
      refs: "§48",
      interaction: {
        type: "flip",
        cards: [
          { icon: "ban", front: l("Solliciter", "Asking"), back: l("Ne jamais solliciter un cadeau, un prêt, un paiement ou un don.", "Never ask for a gift, loan, payment or donation.") },
          { icon: "gift", front: l("Moins de 25 $", "Under $25"), back: l("Un petit cadeau offert spontanément peut être accepté.", "A small gift offered spontaneously may be accepted.") },
          { icon: "hand", front: l("25 $ ou plus", "$25 or more"), back: l("On le refuse poliment : c'est un conflit d'intérêts.", "Politely decline it: it's a conflict of interest.") },
          { icon: "wallet", front: l("Les paiements", "Payments"), back: l("Tout paiement passe par la plateforme. Jamais de paiement direct.", "Every payment goes through the platform. Never a direct payment.") },
        ],
      },
    },
    {
      title: l("Signaler une préoccupation", "Reporting a concern"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      refs: "§49",
      interaction: {
        type: "steps",
        steps: [
          { title: l("Danger immédiat", "Immediate danger"), body: l("Appelez les secours (911).", "Call emergency services (911).") },
          { title: l("Toute préoccupation", "Any concern"), body: l("Signalez-la sans délai avec le formulaire de signalement de FutureTutor.", "Report it without delay using FutureTutor's reporting form.") },
          { title: l("Obligation légale", "Legal duty"), body: l("Si la loi de votre province l'exige, signalez aussi aux autorités compétentes. Signaler à FutureTutor ne remplace pas cette obligation.", "If your province's law requires it, also report to the proper authorities. Reporting to FutureTutor doesn't replace that duty.") },
          { title: l("Ne pas enquêter", "Don't investigate"), body: l("Écoutez sans enquêter vous-même et notez les faits.", "Listen without investigating yourself and write down the facts.") },
        ],
      },
    },
    {
      title: l("Vie privée", "Privacy"),
      instruction: l("Sélectionnez chaque onglet.", "Select each tab."),
      refs: "§73–77",
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Confidentialité", "Confidentiality"), body: l("Tout ce que vous apprenez sur un élève et sa famille reste confidentiel.", "Everything you learn about a student and their family stays confidential.") },
          { label: l("Le nécessaire", "Only what's needed"), body: l("Ne collectez que les informations nécessaires à la séance.", "Collect only the information the session needs.") },
          { label: l("Aucun fichier", "No files"), body: l("Ne gardez aucune base de données personnelle d'élèves ou de familles.", "Keep no personal database of students or families.") },
          { label: l("Votre compte", "Your account"), body: l("Ne partagez jamais votre compte. Signalez tout incident de sécurité.", "Never share your account. Report any security incident.") },
        ],
      },
    },
  ],
  scenarios: [
    {
      situation: l("Mélanie, 14 ans : « Je peux avoir votre numéro ? Ce serait plus rapide. »", "Mélanie, 14: \"Can I have your number? It'd be quicker.\""),
      choices: [
        { text: l("Lui donner le numéro, c'est plus pratique", "Give her the number, it's handier"), correct: false, feedback: l("Jamais de numéro personnel avec un élève.", "Never a personal number with a student.") },
        { text: l("Expliquer gentiment qu'on reste sur la messagerie FutureTutor", "Kindly explain that you stay on FutureTutor messaging"), correct: true, feedback: l("Exact : c'est la règle, et elle protège Mélanie comme vous.", "Correct: it's the rule, and it protects Mélanie as well as you.") },
        { text: l("Ignorer la question", "Ignore the question"), correct: false, feedback: l("Mieux vaut expliquer la règle avec bienveillance.", "Better to explain the rule kindly.") },
      ],
    },
    {
      situation: l("Karim, 16 ans, dit en fin de séance qu'il a peur de rentrer chez lui.", "Karim, 16, says at the end of the session that he's scared to go home."),
      choices: [
        { text: l("Lui donner votre adresse personnelle", "Give him your personal address"), correct: false, feedback: l("Ce n'est pas votre rôle, et c'est hors cadre.", "That's not your role, and it's outside the setting.") },
        { text: l("Rester calme, l'écouter sans enquêter, puis signaler immédiatement", "Stay calm, listen without investigating, then report immediately"), correct: true, feedback: l("Oui : secours si danger immédiat, formulaire FutureTutor, et autorités si la loi l'exige.", "Yes: emergency services if there's immediate danger, FutureTutor's form, and the authorities if the law requires it.") },
        { text: l("En parler à la séance suivante", "Bring it up next session"), correct: false, feedback: l("Une préoccupation de sécurité ne peut pas attendre.", "A safety concern can't wait.") },
      ],
    },
    {
      situation: l("Mme Tremblay propose de vous payer directement « pour éviter les frais ».", "Mrs Tremblay offers to pay you directly \"to avoid the fees\"."),
      choices: [
        { text: l("Accepter, c'est son choix", "Accept, it's her choice"), correct: false, feedback: l("Les séances avec une famille présentée par FutureTutor passent par la plateforme.", "Sessions with a family FutureTutor introduced go through the platform.") },
        { text: l("Refuser poliment : tout passe par la plateforme", "Politely decline: everything goes through the platform"), correct: true, feedback: l("Exact (§48, §91).", "Correct (§48, §91).") },
      ],
    },
  ],
  check: [
    { id: "s1", question: l("Un élève de 13 ans vous écrit sur un réseau social.", "A 13-year-old student messages you on a social network."), choices: [
      { text: l("Ne pas répondre sur ce réseau et ramener l'échange sur la messagerie FutureTutor", "Don't reply there; bring the conversation back to FutureTutor messaging"), correct: true },
      { text: l("Répondre brièvement sur le réseau", "Reply briefly on the network"), correct: false, feedback: l("Jamais de réseau social avec un élève.", "Never a social network with a student.") },
    ] },
    { id: "s2", question: l("Danger immédiat pour un élève : que faites-vous d'abord ?", "Immediate danger to a student: what do you do first?"), choices: [
      { text: l("Appeler les secours, puis signaler à FutureTutor", "Call emergency services, then report to FutureTutor"), correct: true },
      { text: l("Attendre la prochaine séance pour en reparler", "Wait for the next session to talk about it"), correct: false, feedback: l("Un danger immédiat ne peut pas attendre.", "Immediate danger can't wait.") },
    ] },
    { id: "s3", question: l("Signaler à FutureTutor remplace-t-il une obligation légale de signalement ?", "Does reporting to FutureTutor replace a legal duty to report?"), choices: [
      { text: l("Oui", "Yes"), correct: false, feedback: l("Non : l'obligation légale s'applique en plus.", "No: the legal duty applies in addition.") },
      { text: l("Non", "No"), correct: true },
    ] },
    { id: "s4", question: l("Une famille vous offre spontanément une carte-cadeau de 60 $.", "A family spontaneously offers you a $60 gift card."), choices: [
      { text: l("L'accepter", "Accept it"), correct: false, feedback: l("À partir de 25 $, on refuse poliment.", "From $25 up, politely decline.") },
      { text: l("La refuser poliment", "Politely decline it"), correct: true },
    ] },
    { id: "s5", question: l("Pouvez-vous garder les coordonnées d'un élève dans votre propre fichier ?", "Can you keep a student's contact details in your own file?"), choices: [
      { text: l("Oui, pour les urgences", "Yes, for emergencies"), correct: false, feedback: l("Aucune base de données personnelle n'est permise.", "No personal database is allowed.") },
      { text: l("Non", "No"), correct: true },
    ] },
  ],
};

/** Module 3 — Teaching well (docs/training/module-03-pedagogy.md). */
export const module03: TrainingModuleContent = {
  slug: "pedagogy",
  number: 3,
  title: l("Bien enseigner", "Teaching well"),
  summary: l("Diagnostiquer, fixer un objectif, expliquer, questionner, donner un feedback utile et motiver.", "Diagnose, set one goal, explain, question, give useful feedback and motivate."),
  minutes: 25,
  accent: "mint",
  passPercent: 80,
  capsule: {
    scenes: [
      { visual: "A blank page that fills with a clear plan", icon: "target", line: l("Une bonne séance ne s'improvise pas. Elle commence par écouter l'élève, puis vise un objectif clair.", "A good session isn't improvised. It starts by listening to the student, then aims at one clear goal.") },
      { visual: "Concrete object → drawing → symbols", icon: "lightbulb", line: l("Pour expliquer, partez du concret, passez à une représentation, puis à l'abstrait. Un exemple résolu, un exemple à moitié résolu, puis un exercice.", "To explain, start concrete, move to a picture, then to the abstract. A worked example, a half-worked example, then an exercise.") },
      { visual: "A question mark turns into an exclamation mark", icon: "message", line: l("Posez des questions ouvertes et laissez du temps pour réfléchir. C'est l'élève qui travaille pendant la pratique.", "Ask open questions and leave time to think. The student does the work during practice.") },
      { visual: "A progress bar with small victories", icon: "star", line: l("Félicitez l'effort et la stratégie, pas seulement le résultat. Et ne promettez jamais une note : on peut aider, pas garantir.", "Praise effort and strategy, not just the result. And never promise a grade: we can help, not guarantee.") },
    ],
  },
  pages: [
    {
      title: l("Diagnostiquer avant d'expliquer", "Diagnose before you explain"),
      instruction: l("Sélectionnez chaque onglet : des questions qui fonctionnent.", "Select each tab: questions that work."),
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Montrer", "Show"), body: l("« Montre-moi un exercice qui t'a posé problème. »", "\"Show me an exercise that gave you trouble.\"") },
          { label: l("Expliquer", "Explain"), body: l("« Explique-moi comment tu t'y prendrais. »", "\"Tell me how you would go about it.\"") },
          { label: l("Attentes", "Expectations"), body: l("« Qu'est-ce que ton enseignant attend ? » Écoutez avant d'expliquer.", "\"What does your teacher expect?\" Listen before you explain.") },
        ],
      },
    },
    {
      title: l("Un objectif par séance", "One goal per session"),
      instruction: l("Retournez la carte : d'un objectif flou à un objectif précis.", "Flip the card: from a vague goal to a precise one."),
      interaction: {
        type: "flip",
        cards: [
          { icon: "target", front: l("« Réviser les fractions »", "\"Review fractions\""), back: l("« Additionner deux fractions de dénominateurs différents sans aide. »", "\"Add two fractions with different denominators without help.\"") },
          { icon: "target", front: l("« Travailler la rédaction »", "\"Work on writing\""), back: l("« Écrire un paragraphe argumentatif avec une idée, une preuve et une explication. »", "\"Write an argumentative paragraph with one claim, one piece of evidence and one explanation.\"") },
        ],
      },
    },
    {
      title: l("Expliquer en trois temps", "Explain in three steps"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      interaction: {
        type: "steps",
        steps: [
          { title: l("Concret", "Concrete"), body: l("Un objet, une situation réelle, un exemple que l'élève connaît.", "An object, a real situation, an example the student knows.") },
          { title: l("Représentation", "Picture"), body: l("Un schéma, un dessin, une droite numérique.", "A diagram, a drawing, a number line.") },
          { title: l("Abstrait", "Abstract"), body: l("La règle, la formule, le symbole. Puis : exemple résolu → à moitié résolu → exercice.", "The rule, the formula, the symbol. Then: worked example → half-worked → exercise.") },
          { title: l("Vérifier", "Check"), body: l("« Peux-tu me réexpliquer avec tes mots ? »", "\"Can you explain it back in your own words?\"") },
        ],
      },
    },
    {
      title: l("Questionner", "Questioning"),
      instruction: l("Classez chaque question.", "Sort each question."),
      interaction: {
        type: "sort",
        buckets: [l("Fait réfléchir", "Makes them think"), l("Peu utile", "Not very useful")],
        items: [
          { text: l("« Pourquoi as-tu choisi cette méthode ? »", "\"Why did you choose this method?\""), bucket: 0 },
          { text: l("« Que se passerait-il si on changeait ce nombre ? »", "\"What would happen if we changed this number?\""), bucket: 0 },
          { text: l("« Tu as compris ? »", "\"Do you get it?\""), bucket: 1 },
          { text: l("« C'est facile, non ? »", "\"It's easy, right?\""), bucket: 1 },
        ],
      },
    },
    {
      title: l("Motivation et besoins particuliers", "Motivation and special needs"),
      instruction: l("Retournez chaque carte.", "Flip each card."),
      interaction: {
        type: "flip",
        cards: [
          { icon: "star", front: l("Petites victoires", "Small wins"), back: l("Des étapes courtes et atteignables ; des objectifs visibles ; des choix laissés à l'élève.", "Short, reachable steps; visible goals; choices left to the student.") },
          { icon: "heart", front: l("Feedback utile", "Useful feedback"), back: l("Précis, sur la démarche, immédiat, avec la prochaine étape. Féliciter l'effort et la stratégie.", "Specific, about the process, immediate, with the next step. Praise effort and strategy.") },
          { icon: "compass", front: l("Besoins particuliers", "Special needs"), back: l("Bienveillance, rythme et supports adaptés, échanges avec le parent. Ne jamais poser de diagnostic.", "Kindness, adapted pace and materials, talking with the parent. Never make a diagnosis.") },
        ],
      },
    },
    {
      title: l("Ce qu'on ne promet jamais", "What we never promise"),
      refs: "§42",
      interaction: {
        type: "callout",
        icon: "alert",
        tone: "sun",
        title: l("On peut aider, pas garantir", "We can help, not guarantee"),
        body: l("Aucune garantie de note, d'admission, de bourse ou de résultat, ni dans votre profil, ni à l'oral.", "No guarantee of a grade, admission, scholarship or result — not in your profile, not out loud."),
      },
    },
  ],
  scenarios: [
    {
      situation: l("Mélanie : « Je suis nulle en maths. »", "Mélanie: \"I'm hopeless at math.\""),
      choices: [
        { text: l("« Mais non, c'est facile ! »", "\"No, it's easy!\""), correct: false, feedback: l("Minimiser son ressenti ne l'aide pas.", "Brushing off how she feels doesn't help.") },
        { text: l("« Montre-moi un exercice qui t'a bloquée ; on va trouver ensemble où ça coince. »", "\"Show me an exercise that stopped you; we'll find together where it gets stuck.\""), correct: true, feedback: l("Exact : on part d'un exemple concret.", "Correct: start from a concrete example.") },
        { text: l("« On va faire tous les exercices du chapitre. »", "\"We'll do every exercise in the chapter.\""), correct: false, feedback: l("Trop vague et décourageant.", "Too vague and discouraging.") },
      ],
    },
    {
      situation: l("Karim vous demande directement la réponse d'un exercice.", "Karim asks you straight out for the answer to an exercise."),
      choices: [
        { text: l("Lui donner la réponse pour gagner du temps", "Give him the answer to save time"), correct: false, feedback: l("Il n'apprendra rien : c'est lui qui doit travailler.", "He won't learn anything: he has to do the work.") },
        { text: l("Le guider par une question sur l'étape suivante", "Guide him with a question about the next step"), correct: true, feedback: l("Oui : vous le faites avancer sans faire à sa place.", "Yes: you move him forward without doing it for him.") },
      ],
    },
  ],
  check: [
    { id: "g1", question: l("Quelle est la première étape d'une séance ?", "What is the first step of a session?"), choices: [
      { text: l("Accueil et diagnostic", "Welcome and diagnosis"), correct: true },
      { text: l("Commencer les exercices du chapitre", "Start the chapter's exercises"), correct: false, feedback: l("Écoutez et diagnostiquez d'abord.", "Listen and diagnose first.") },
    ] },
    { id: "g2", question: l("Combien d'objectifs viser par séance ?", "How many goals should a session aim for?"), choices: [
      { text: l("Un objectif clair", "One clear goal"), correct: true },
      { text: l("Le plus possible", "As many as possible"), correct: false, feedback: l("Un objectif clair et précis par séance.", "One clear, precise goal per session.") },
    ] },
    { id: "g3", question: l("Pendant la pratique guidée, qui fait les exercices ?", "During guided practice, who does the exercises?"), choices: [
      { text: l("L'élève", "The student"), correct: true },
      { text: l("Le tuteur, pour montrer", "The tutor, to demonstrate"), correct: false, feedback: l("Vous montrez un exemple ; ensuite, c'est l'élève qui travaille.", "You show one example; then the student works.") },
    ] },
    { id: "g4", question: l("Quelle est la meilleure vérification de compréhension ?", "What is the best way to check understanding?"), choices: [
      { text: l("« Réexplique-moi avec tes mots »", "\"Explain it back in your own words\""), correct: true },
      { text: l("« Tu as compris ? »", "\"Do you get it?\""), correct: false, feedback: l("La réponse sera presque toujours « oui ».", "The answer will almost always be \"yes\".") },
    ] },
    { id: "g5", question: l("Un parent demande si son enfant aura 90 %.", "A parent asks whether their child will get 90%."), choices: [
      { text: l("Expliquer ce que vous allez travailler, sans garantir de note", "Explain what you'll work on, without guaranteeing a grade"), correct: true },
      { text: l("Le rassurer : « Oui, c'est certain »", "Reassure them: \"Yes, for sure\""), correct: false, feedback: l("Aucune garantie de résultat (§42).", "No guarantee of results (§42).") },
    ] },
  ],
};
