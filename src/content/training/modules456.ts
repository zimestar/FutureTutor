import { l, type TrainingModuleContent } from "./types";

/** Module 4 — Online sessions (docs/training/module-04-online.md). */
export const module04: TrainingModuleContent = {
  slug: "online",
  number: 4,
  title: l("Réussir ses séances en ligne", "Great online sessions"),
  summary: l("Équipement, environnement, partage d'écran, pas d'enregistrement, garder l'élève actif et enregistrer sa présence.", "Equipment, setting, screen sharing, no recording, keeping the student active and recording your attendance."),
  minutes: 20,
  accent: "lilac",
  passPercent: 75,
  capsule: {
    scenes: [
      { visual: "A laptop, headset and a green connection signal", icon: "wifi", line: l("Une bonne séance en ligne se prépare : connexion stable, caméra, micro et, idéalement, un casque.", "A good online session is prepared: a stable connection, camera, microphone and, ideally, a headset.") },
      { visual: "A tidy desk, light facing the tutor", icon: "camera", line: l("Choisissez un endroit calme, éclairé de face, sans objet personnel visible.", "Choose a quiet place, lit from the front, with no personal items in view.") },
      { visual: "A single window being shared", icon: "monitor", line: l("Avant de partager votre écran, fermez ce qui est privé et partagez une fenêtre plutôt que tout l'écran.", "Before sharing your screen, close anything private and share a window rather than the whole screen.") },
      { visual: "A crossed-out record button", icon: "ban", line: l("Aucun enregistrement indépendant de la séance n'est permis.", "No independent recording of a session is allowed.") },
      { visual: "A check-in button turns green", icon: "check", line: l("À votre arrivée, enregistrez honnêtement votre présence. En cas de retard, prévenez par la messagerie.", "When you arrive, record your attendance honestly. If you'll be late, warn through messaging.") },
    ],
  },
  pages: [
    {
      title: l("Check-list technique", "Technical checklist"),
      instruction: l("Cochez chaque point.", "Tick each item."),
      interaction: {
        type: "checklist",
        items: [
          { icon: "wifi", text: l("Connexion stable", "Stable connection") },
          { icon: "monitor", text: l("Navigateur à jour (Chrome, Edge, Safari ou Firefox récents)", "Up-to-date browser (recent Chrome, Edge, Safari or Firefox)") },
          { icon: "camera", text: l("Caméra qui fonctionne", "Working camera") },
          { icon: "mic", text: l("Micro testé", "Tested microphone") },
          { icon: "headphones", text: l("Casque conseillé", "Headset recommended") },
          { icon: "battery", text: l("Appareil chargé ou branché", "Device charged or plugged in") },
        ],
      },
    },
    {
      title: l("Votre environnement", "Your setting"),
      instruction: l("Touchez chaque carte : quatre erreurs fréquentes.", "Tap each card: four common mistakes."),
      refs: "§58",
      interaction: {
        type: "reveal",
        items: [
          { icon: "eye", title: l("Contre-jour", "Backlight"), body: l("Une fenêtre derrière vous rend votre visage sombre. Placez la lumière face à vous.", "A window behind you darkens your face. Put the light in front of you.") },
          { icon: "user", title: l("Objet personnel visible", "Personal item in view"), body: l("Photos, documents, adresses : rien de personnel dans le cadre.", "Photos, papers, addresses: nothing personal in the frame.") },
          { icon: "headphones", title: l("Bruit de fond", "Background noise"), body: l("Télévision, conversations : choisissez un endroit calme.", "TV, conversations: choose a quiet place.") },
          { icon: "monitor", title: l("Onglet privé ouvert", "Private tab open"), body: l("Fermez vos onglets et notifications personnels avant la séance.", "Close your personal tabs and notifications before the session.") },
        ],
      },
    },
    {
      title: l("Partager son écran", "Sharing your screen"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      refs: "§59–60",
      interaction: {
        type: "steps",
        steps: [
          { title: l("Fermer le privé", "Close private things"), body: l("Courriels, messages, documents personnels.", "Emails, messages, personal documents.") },
          { title: l("Une fenêtre", "One window"), body: l("Partagez une fenêtre plutôt que tout l'écran.", "Share a window rather than the whole screen.") },
          { title: l("Arrêter le partage", "Stop sharing"), body: l("Arrêtez le partage dès que vous n'en avez plus besoin.", "Stop sharing as soon as you no longer need it.") },
          { title: l("Pas d'enregistrement", "No recording"), body: l("Aucun enregistrement indépendant de la séance, même à la demande de l'élève.", "No independent recording of the session, even if the student asks.") },
        ],
      },
    },
    {
      title: l("Garder l'élève actif", "Keeping the student active"),
      instruction: l("Sélectionnez chaque onglet.", "Select each tab."),
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Questions", "Questions"), body: l("Posez des questions ouvertes et laissez le temps de répondre.", "Ask open questions and leave time to answer.") },
          { label: l("L'élève écrit", "Student writes"), body: l("Sur le tableau partagé, c'est l'élève qui écrit et explique.", "On the shared whiteboard, the student writes and explains.") },
          { label: l("Pauses", "Breaks"), body: l("De courtes pauses aident à garder l'attention, surtout chez les plus jeunes.", "Short breaks help keep attention, especially with younger students.") },
          { label: l("Vérifications", "Checks"), body: l("Vérifiez souvent la compréhension, sans attendre la fin.", "Check understanding often, without waiting for the end.") },
        ],
      },
    },
    {
      title: l("Votre présence", "Your attendance"),
      refs: "§63",
      interaction: {
        type: "callout",
        icon: "check",
        tone: "mint",
        title: l("Toujours honnête", "Always honest"),
        body: l("Enregistrez votre présence vous-même, à votre arrivée. Ne la falsifiez jamais et ne l'enregistrez jamais pour quelqu'un d'autre. En cas de retard, prévenez par la messagerie avant 15 minutes.", "Record your own attendance when you arrive. Never falsify it and never record it for someone else. If you're running late, warn through messaging before 15 minutes have passed."),
      },
    },
  ],
  scenarios: [],
  check: [
    { id: "o1", question: l("Avant de partager votre écran, que faites-vous ?", "Before sharing your screen, what do you do?"), choices: [
      { text: l("Fermer les fenêtres personnelles", "Close personal windows"), correct: true },
      { text: l("Partager tout l'écran pour aller plus vite", "Share the whole screen to save time"), correct: false, feedback: l("Partagez une fenêtre, après avoir fermé le privé.", "Share a window, after closing anything private.") },
    ] },
    { id: "o2", question: l("Un élève vous demande d'enregistrer la séance pour la revoir.", "A student asks you to record the session to watch again."), choices: [
      { text: l("Refuser : aucun enregistrement indépendant", "Decline: no independent recording"), correct: true },
      { text: l("Accepter, c'est pour réviser", "Accept, it's for revision"), correct: false, feedback: l("Aucun enregistrement indépendant n'est permis (§60).", "No independent recording is allowed (§60).") },
    ] },
    { id: "o3", question: l("Votre connexion coupe pendant la séance.", "Your connection drops during the session."), choices: [
      { text: l("Prévenir l'élève par la messagerie et se reconnecter", "Warn the student through messaging and reconnect"), correct: true },
      { text: l("Attendre la prochaine séance", "Wait for the next session"), correct: false, feedback: l("Prévenez tout de suite et reconnectez-vous.", "Warn right away and reconnect.") },
    ] },
    { id: "o4", question: l("Pouvez-vous enregistrer la présence de l'élève s'il a un empêchement ?", "Can you record the student's attendance if they can't make it?"), choices: [
      { text: l("Oui, pour simplifier", "Yes, to keep it simple"), correct: false, feedback: l("Jamais : la présence est toujours enregistrée honnêtement (§63).", "Never: attendance is always recorded honestly (§63).") },
      { text: l("Non, jamais", "No, never"), correct: true },
    ] },
  ],
};

/** Module 5 — Families and academic integrity (docs/training/module-05-families-integrity.md). */
export const module05: TrainingModuleContent = {
  slug: "families",
  number: 5,
  title: l("Familles et intégrité scolaire", "Families and academic integrity"),
  summary: l("Communiquer avec les parents, gérer un désaccord, respecter l'intégrité scolaire et la plateforme.", "Communicating with parents, handling disagreement, respecting academic integrity and the platform."),
  minutes: 20,
  accent: "sun",
  passPercent: 75,
  capsule: {
    scenes: [
      { visual: "A short, friendly message to a parent", icon: "message", line: l("Avec les parents, restez courtois et factuel : ce que vous avez observé, et la prochaine étape.", "With parents, stay courteous and factual: what you observed, and the next step.") },
      { visual: "A student's draft with comments in the margin", icon: "file", line: l("Vous expliquez, vous donnez des exemples, vous commentez le travail de l'élève. Mais vous ne faites jamais un travail noté à sa place.", "You explain, give examples, comment on the student's work. But you never do graded work in their place.") },
      { visual: "A handshake inside the FutureTutor frame", icon: "hand", line: l("Une famille présentée par FutureTutor continue sur la plateforme. Vous restez libre d'avoir vos propres clients, trouvés par vous-même.", "A family FutureTutor introduced stays on the platform. You remain free to have your own clients, found on your own.") },
    ],
  },
  pages: [
    {
      title: l("Écrire à un parent", "Writing to a parent"),
      instruction: l("Touchez chaque étape d'un bon message.", "Tap each step of a good message."),
      interaction: {
        type: "steps",
        steps: [
          { title: l("Ton courtois", "Courteous tone"), body: l("« Bonjour Mme Tremblay, merci pour la séance d'aujourd'hui. »", "\"Hello Mrs Tremblay, thank you for today's session.\"") },
          { title: l("Faits observés", "Observed facts"), body: l("« Nous avons travaillé les fractions ; Mélanie réussit maintenant les additions simples. »", "\"We worked on fractions; Mélanie can now do simple additions.\"") },
          { title: l("Prochaine étape", "Next step"), body: l("« La prochaine fois, nous passerons aux dénominateurs différents. »", "\"Next time, we'll move on to different denominators.\"") },
          { title: l("Sans jugement", "No judgement"), body: l("Jamais de jugement sur l'élève : on parle du travail, pas de la personne.", "Never judge the student: talk about the work, not the person.") },
        ],
      },
    },
    {
      title: l("Intégrité scolaire", "Academic integrity"),
      instruction: l("Classez chaque action.", "Sort each action."),
      refs: "§43",
      interaction: {
        type: "sort",
        buckets: [l("Permis", "Allowed"), l("Interdit", "Forbidden")],
        items: [
          { text: l("Expliquer une notion", "Explain a concept"), bucket: 0 },
          { text: l("Donner des exemples semblables", "Give similar examples"), bucket: 0 },
          { text: l("Relire un brouillon et le commenter", "Read a draft and comment on it"), bucket: 0 },
          { text: l("Rédiger un travail noté", "Write a graded assignment"), bucket: 1 },
          { text: l("Passer un examen à la place de l'élève", "Take an exam for the student"), bucket: 1 },
          { text: l("Fournir des réponses pendant une évaluation", "Provide answers during a test"), bucket: 1 },
        ],
      },
    },
    {
      title: l("Désaccord ou plainte", "Disagreement or complaint"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      interaction: {
        type: "steps",
        steps: [
          { title: l("Écouter", "Listen"), body: l("Laissez le parent s'exprimer sans l'interrompre.", "Let the parent speak without interrupting.") },
          { title: l("Reformuler", "Rephrase"), body: l("Montrez que vous avez compris sa préoccupation.", "Show you've understood their concern.") },
          { title: l("Proposer", "Propose"), body: l("Présentez les progrès observés et un objectif concret.", "Present the progress observed and a concrete goal.") },
          { title: l("Informer FutureTutor", "Tell FutureTutor"), body: l("Si la situation se tend, informez FutureTutor. Jamais de réponse impulsive.", "If things get tense, tell FutureTutor. Never respond on impulse.") },
        ],
      },
    },
    {
      title: l("Respect et plateforme", "Respect and the platform"),
      instruction: l("Retournez chaque carte.", "Flip each card."),
      refs: "§91–95",
      interaction: {
        type: "flip",
        cards: [
          { icon: "heart", front: l("Respect", "Respect"), back: l("Respect de tous. Aucune discrimination, aucun harcèlement.", "Respect for everyone. No discrimination, no harassment.") },
          { icon: "building", front: l("Familles FutureTutor", "FutureTutor families"), back: l("Ne pas inciter une famille présentée par FutureTutor à continuer hors plateforme.", "Don't encourage a family FutureTutor introduced to continue off the platform.") },
          { icon: "briefcase", front: l("Vos propres clients", "Your own clients"), back: l("Vous restez libre d'avoir des clients que vous avez trouvés vous-même.", "You remain free to have clients you found on your own.") },
        ],
      },
    },
  ],
  scenarios: [
    {
      situation: l("Pendant un examen en ligne, Karim vous envoie une photo de la question et demande la réponse.", "During an online test, Karim sends you a photo of the question and asks for the answer."),
      choices: [
        { text: l("Répondre vite, c'est urgent", "Answer quickly, it's urgent"), correct: false, feedback: l("Ce serait de la tricherie.", "That would be cheating.") },
        { text: l("Refuser, rappeler la règle et proposer de revoir la notion après", "Decline, recall the rule and offer to review the concept afterwards"), correct: true, feedback: l("Exact : vous l'aidez à apprendre, pas à tricher.", "Correct: you help him learn, not cheat.") },
      ],
    },
    {
      situation: l("Mme Tremblay reproche que sa fille n'a pas progressé.", "Mrs Tremblay complains that her daughter hasn't made progress."),
      choices: [
        { text: l("Se justifier longuement", "Justify yourself at length"), correct: false, feedback: l("Écoutez d'abord.", "Listen first.") },
        { text: l("Écouter, présenter les progrès observés et proposer un objectif concret", "Listen, present the progress you've seen and propose a concrete goal"), correct: true, feedback: l("Oui : factuel, constructif, tourné vers la suite.", "Yes: factual, constructive, forward-looking.") },
      ],
    },
  ],
  check: [
    { id: "f1", question: l("Rédiger la dissertation notée d'un élève ?", "Write a student's graded essay?"), choices: [
      { text: l("Interdit", "Forbidden"), correct: true },
      { text: l("Permis si le parent est d'accord", "Allowed if the parent agrees"), correct: false, feedback: l("Toujours interdit (§43).", "Always forbidden (§43).") },
    ] },
    { id: "f2", question: l("Relire un brouillon et le commenter ?", "Read a draft and comment on it?"), choices: [
      { text: l("Permis", "Allowed"), correct: true },
      { text: l("Interdit", "Forbidden"), correct: false, feedback: l("Commenter le travail de l'élève est permis.", "Commenting on the student's work is allowed.") },
    ] },
    { id: "f3", question: l("Une famille présentée par FutureTutor propose de continuer en privé, moins cher.", "A family FutureTutor introduced offers to continue privately, for less."), choices: [
      { text: l("Refuser : les séances passent par la plateforme", "Decline: sessions go through the platform"), correct: true },
      { text: l("Accepter, c'est leur choix", "Accept, it's their choice"), correct: false, feedback: l("Interdit (§91).", "Not allowed (§91).") },
    ] },
    { id: "f4", question: l("Un parent devient agressif dans ses messages.", "A parent becomes aggressive in their messages."), choices: [
      { text: l("Rester courtois et informer FutureTutor", "Stay courteous and tell FutureTutor"), correct: true },
      { text: l("Lui répondre sur le même ton", "Answer in the same tone"), correct: false, feedback: l("Jamais de réponse impulsive.", "Never respond on impulse.") },
    ] },
  ],
};

/** Module 6 — Policies (docs/training/module-06-policies.md). */
export const module06: TrainingModuleContent = {
  slug: "policies",
  number: 6,
  title: l("Politiques à connaître", "Policies to know"),
  summary: l("Ponctualité, absence, annulation, remboursements, qualité, impôts et suspension.", "Punctuality, no-shows, cancellations, refunds, quality, taxes and suspension."),
  minutes: 20,
  accent: "navy",
  passPercent: 75,
  capsule: {
    scenes: [
      { visual: "A clock a few minutes before the hour", icon: "clock", line: l("Arrivez en avance et enregistrez honnêtement votre présence. En cas de retard, prévenez par la messagerie.", "Arrive early and record your attendance honestly. If you're late, warn through messaging.") },
      { visual: "A calendar slot crossed out early", icon: "calendar", line: l("N'annulez qu'en cas de nécessité, et le plus tôt possible. L'élève pourra être jumelé à un autre tuteur.", "Cancel only when necessary, and as early as possible. The student may be matched with another tutor.") },
      { visual: "A receipt and a calculator", icon: "wallet", line: l("Vos versements arrivent par Stripe ; vous déclarez vous-même vos revenus et, le cas échéant, la TPS/TVH.", "Your payouts come through Stripe; you declare your own income and, where applicable, GST/HST.") },
    ],
  },
  pages: [
    {
      title: l("Retard et absence", "Lateness and no-shows"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      refs: "§62–64",
      interaction: {
        type: "steps",
        steps: [
          { title: l("Avant l'heure", "Before the hour"), body: l("Connectez-vous quelques minutes en avance et enregistrez votre présence.", "Log in a few minutes early and record your attendance.") },
          { title: l("En retard", "Running late"), body: l("Prévenez l'élève par la messagerie avant le début.", "Warn the student through messaging before the start.") },
          { title: l("Plus de 15 minutes", "Over 15 minutes"), body: l("Sans communication, c'est une absence : séance non payée, nouvelle proposition à l'élève, revue de la qualité, suspension si cela se répète.", "Without a message, it's a no-show: unpaid session, a new offer to the student, a quality review, suspension if it repeats.") },
        ],
      },
    },
    {
      title: l("Annuler une séance", "Cancelling a session"),
      instruction: l("Retournez chaque carte.", "Flip each card."),
      refs: "§65–67",
      interaction: {
        type: "flip",
        cards: [
          { icon: "alert", front: l("Seulement si nécessaire", "Only if necessary"), back: l("Une séance acceptée est un engagement envers l'élève.", "An accepted session is a commitment to the student.") },
          { icon: "clock", front: l("Le plus tôt possible", "As early as possible"), back: l("Plus vous prévenez tôt, plus l'élève a de chances d'être replacé.", "The earlier you warn, the better the student's chance of being rebooked.") },
          { icon: "users", front: l("Un autre tuteur", "Another tutor"), back: l("FutureTutor peut proposer un autre tuteur à l'élève.", "FutureTutor may offer the student another tutor.") },
        ],
      },
    },
    {
      title: l("Annulation par la famille", "Cancellation by the family"),
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("48 h ou plus", "48 h or more"), body: l("La famille est remboursée à 100 %.", "The family gets a 100% refund.") },
          { label: l("24 à 48 h", "24–48 h"), body: l("La famille est remboursée à 50 %.", "The family gets a 50% refund.") },
          { label: l("Moins de 24 h", "Under 24 h"), body: l("Aucun remboursement.", "No refund.") },
        ],
      },
    },
    {
      title: l("Qualité, impôts et fin de la relation", "Quality, taxes and ending the relationship"),
      instruction: l("Sélectionnez chaque onglet.", "Select each tab."),
      refs: "§29–36, §69–72, §106–112",
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Notes et qualité", "Ratings and quality"), body: l("Les familles laissent des notes publiques. FutureTutor suit aussi une cote interne et peut faire une revue de la qualité, de façon équitable.", "Families leave public ratings. FutureTutor also tracks an internal score and may run a fair quality review.") },
          { label: l("Impôts", "Taxes"), body: l("Vous êtes responsable de vos impôts et taxes (TPS/TVH le cas échéant). Les versements passent par Stripe.", "You are responsible for your taxes (GST/HST where applicable). Payouts go through Stripe.") },
          { label: l("Suspension", "Suspension"), body: l("Une suspension temporaire ou immédiate est possible pour un motif de sécurité. Chaque partie peut mettre fin à la relation.", "A temporary or immediate suspension is possible for safety reasons. Either party may end the relationship.") },
        ],
      },
    },
  ],
  scenarios: [],
  check: [
    { id: "r1", question: l("Vous aurez 10 minutes de retard.", "You'll be 10 minutes late."), choices: [
      { text: l("Prévenir l'élève par la messagerie avant le début", "Warn the student through messaging before the start"), correct: true },
      { text: l("Arriver sans rien dire", "Arrive without saying anything"), correct: false, feedback: l("Prévenez toujours.", "Always warn.") },
    ] },
    { id: "r2", question: l("20 minutes de retard sans aucun message : c'est…", "20 minutes late without any message is…"), choices: [
      { text: l("Une absence", "A no-show"), correct: true },
      { text: l("Un simple retard", "Just a delay"), correct: false, feedback: l("Au-delà de 15 minutes sans communication, c'est une absence (§64).", "Over 15 minutes without a message is a no-show (§64).") },
    ] },
    { id: "r3", question: l("Vous êtes malade le matin d'une séance.", "You're sick on the morning of a session."), choices: [
      { text: l("Prévenir le plus tôt possible", "Warn as early as possible"), correct: true },
      { text: l("Attendre l'heure de la séance", "Wait until session time"), correct: false, feedback: l("Prévenir tôt permet de replacer l'élève.", "Warning early lets the student be rebooked.") },
    ] },
    { id: "r4", question: l("Qui déclare vos revenus de tutorat ?", "Who declares your tutoring income?"), choices: [
      { text: l("Vous-même", "You do"), correct: true },
      { text: l("FutureTutor", "FutureTutor"), correct: false, feedback: l("Vous êtes un prestataire indépendant.", "You are an independent provider.") },
    ] },
  ],
};
