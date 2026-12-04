import { l, type TrainingModuleContent } from "./types";

/** Module 0 — Welcome (docs/training/module-00-welcome.md, adapted to the 2026-11-30 journey). */
export const module00: TrainingModuleContent = {
  slug: "welcome",
  number: 0,
  title: l("Bienvenue chez FutureTutor", "Welcome to FutureTutor"),
  summary: l("Notre mission, vos trois engagements, votre statut et la suite de votre parcours.", "Our mission, your three commitments, your status and the rest of your journey."),
  minutes: 15,
  accent: "blue",
  passPercent: 100,
  capsule: {
    scenes: [
      { visual: "Logo FutureTutor drawn on navy, soft light sweep", icon: "sparkles", line: l("Bonjour, et bienvenue chez FutureTutor. Cette formation vous accompagne pas à pas jusqu'à votre première séance.", "Hello, and welcome to FutureTutor. This training takes you step by step to your first session.") },
      { visual: "A student stuck on an exercise; a light bulb turns on", icon: "lightbulb", line: l("Notre mission est simple : aider chaque élève à progresser, grâce à un tuteur qualifié, en ligne ou en personne.", "Our mission is simple: help every student move forward with a qualified tutor, online or in person.") },
      { visual: "Three circles connect: families, tutors, FutureTutor team", icon: "users", line: l("FutureTutor met en relation les élèves et leurs familles avec des tuteurs comme vous. Notre équipe s'occupe du jumelage, des réservations, des paiements et de la sécurité.", "FutureTutor connects students and their families with tutors like you. Our team handles matching, bookings, payments and safety.") },
      { visual: "Three badges appear: Competence, Safety, Reliability", icon: "shield", line: l("En retour, chaque tuteur prend trois engagements : la compétence, la sécurité et la fiabilité.", "In return, every tutor makes three commitments: competence, safety and reliability.") },
      { visual: "A calendar where slots tick freely", icon: "calendar", line: l("Vous êtes un prestataire indépendant : vous choisissez vos disponibilités et vous êtes libre d'accepter ou de refuser une occasion. Une fois acceptée, l'élève compte sur vous.", "You are an independent service provider: you choose your availability and you're free to accept or decline an opportunity. Once you accept, the student is counting on you.") },
      { visual: "A five-step timeline; Training glows", icon: "compass", line: l("Après cette formation viennent l'examen final, le dépôt de vos documents, une courte entrevue en ligne, puis la validation de votre profil.", "After this training come the final exam, uploading your documents, a short online interview, then the approval of your profile.") },
      { visual: "The module menu; module 1 unlocks", icon: "book", line: l("Chaque module commence par une courte vidéo, puis des pages interactives et quelques questions. Votre progression est enregistrée : reprenez quand vous voulez.", "Each module starts with a short video, then interactive pages and a few questions. Your progress is saved: pick up whenever you like.") },
    ],
  },
  pages: [
    {
      title: l("Qui sommes-nous ?", "Who we are"),
      instruction: l("Touchez chaque carte pour en savoir plus.", "Tap each card to learn more."),
      interaction: {
        type: "reveal",
        items: [
          { icon: "users", title: l("Élèves et parents", "Students and parents"), body: l("Des élèves du primaire à l'université, et des adultes, qui cherchent un accompagnement de qualité. Pour les plus jeunes, un parent gère le compte et peut observer certaines séances.", "Students from elementary school to university, and adult learners, looking for quality support. For younger students, a parent manages the account and may observe some sessions.") },
          { icon: "graduation", title: l("Tuteurs", "Tutors"), body: l("Des personnes qualifiées, validées par notre processus : formation, examen, documents et entrevue.", "Qualified people, validated through our process: training, exam, documents and interview.") },
          { icon: "building", title: l("L'équipe FutureTutor", "The FutureTutor team"), body: l("Nous trouvons les élèves, organisons le jumelage, encaissons les paiements, versons votre rémunération et veillons à la sécurité de tous.", "We find students, run the matching, collect payments, pay you, and look after everyone's safety.") },
        ],
      },
    },
    {
      title: l("Vos trois engagements", "Your three commitments"),
      instruction: l("Retournez chaque carte.", "Flip each card."),
      refs: "§40–45",
      interaction: {
        type: "flip",
        cards: [
          { icon: "star", front: l("Compétence", "Competence"), back: l("Préparer chaque séance, expliquer clairement, soutenir l'apprentissage — jamais faire le travail à la place de l'élève.", "Prepare every session, explain clearly, support learning — never do the work for the student.") },
          { icon: "shield", front: l("Sécurité", "Safety"), back: l("Garder des limites professionnelles, communiquer par les canaux de FutureTutor, signaler toute préoccupation sans attendre.", "Keep professional boundaries, communicate through FutureTutor's channels, report any concern right away.") },
          { icon: "clock", front: l("Fiabilité", "Reliability"), back: l("Être ponctuel, n'annuler qu'en cas de nécessité et le plus tôt possible, enregistrer honnêtement sa présence.", "Be on time, cancel only when necessary and as early as possible, record attendance honestly.") },
        ],
      },
    },
    {
      title: l("Votre statut", "Your status"),
      instruction: l("Sélectionnez chaque onglet.", "Select each tab."),
      refs: "§2, §4–7",
      interaction: {
        type: "tabs",
        tabs: [
          { label: l("Indépendant", "Independent"), body: l("Vous offrez vos services comme prestataire indépendant, pas comme employé. Vous êtes responsable de vos impôts et taxes.", "You provide your services as an independent provider, not as an employee. You are responsible for your own taxes.") },
          { label: l("Disponibilités", "Availability"), body: l("Vous choisissez quand vous êtes disponible. Gardez vos disponibilités à jour pour recevoir des occasions qui vous conviennent.", "You choose when you are available. Keep your availability up to date to receive opportunities that suit you.") },
          { label: l("Accepter ou refuser", "Accept or decline"), body: l("Vous pouvez refuser une occasion. Une fois acceptée, elle devient un engagement envers l'élève.", "You may decline an opportunity. Once accepted, it becomes a commitment to the student.") },
          { label: l("Pas d'exclusivité", "No exclusivity"), body: l("Vous pouvez tutorer ailleurs, mais pas détourner hors de FutureTutor un élève que la plateforme vous a présenté.", "You may tutor elsewhere, but not take a student FutureTutor introduced to you off the platform.") },
          { label: l("Aucune garantie d'heures", "No guaranteed hours"), body: l("FutureTutor ne garantit ni un nombre d'heures ni un revenu minimum.", "FutureTutor does not guarantee a minimum number of hours or income.") },
        ],
      },
    },
    {
      title: l("La suite de votre parcours", "The rest of your journey"),
      instruction: l("Touchez chaque étape.", "Tap each step."),
      interaction: {
        type: "steps",
        steps: [
          { title: l("Formation", "Training"), body: l("7 modules, environ 2 h 30. Chaque module se termine par une courte vérification ; le suivant se débloque dès qu'elle est réussie.", "7 modules, about 2.5 hours. Each module ends with a short check; the next one unlocks as soon as you pass it.") },
          { title: l("Examen final", "Final exam"), body: l("20 questions, 80 % pour réussir. En cas d'échec, revoyez les modules et recommencez tout de suite.", "20 questions, 80% to pass. If you don't pass, review the modules and try again right away.") },
          { title: l("Documents", "Documents"), body: l("Après l'examen, avant l'entrevue : un relevé de notes ou un diplôme, et votre droit de travailler au Canada (déclaration et preuve). Vous pouvez aussi les déposer plus tôt, depuis la page Documents.", "After the exam, before the interview: a transcript or diploma, and your right to work in Canada (declaration and proof). You can also upload them earlier, from the Documents page.") },
          { title: l("Entrevue en ligne", "Online interview"), body: l("Environ 15 minutes, quand vous voulez : vous répondez à voix haute à quelques questions et mises en situation.", "About 15 minutes, whenever you like: you answer a few questions and scenarios out loud.") },
          { title: l("Approbation", "Approval"), body: l("L'équipe valide votre candidature. Vous configurez vos disponibilités et vos versements, et votre profil devient visible.", "The team approves your application. You set up your availability and payouts, and your profile goes live.") },
        ],
      },
    },
  ],
  scenarios: [],
  check: [
    {
      id: "w1",
      question: l("Quel est votre statut sur FutureTutor ?", "What is your status on FutureTutor?"),
      choices: [
        { text: l("Employé à temps partiel", "Part-time employee"), correct: false, feedback: l("Vous n'êtes pas employé : vous offrez vos services de façon indépendante.", "You are not an employee: you provide your services independently.") },
        { text: l("Prestataire de services indépendant", "Independent service provider"), correct: true, feedback: l("Exact ! Vous gérez vos disponibilités et vos impôts.", "Correct! You manage your availability and your taxes.") },
        { text: l("Bénévole", "Volunteer"), correct: false, feedback: l("Vos séances sont rémunérées, selon la rémunération indiquée à l'acceptation.", "Your sessions are paid, at the payout shown when you accept.") },
      ],
    },
    {
      id: "w2",
      question: l("Une occasion de tutorat ne vous convient pas. Que pouvez-vous faire ?", "A tutoring opportunity doesn't suit you. What can you do?"),
      choices: [
        { text: l("La refuser", "Decline it"), correct: true, feedback: l("Oui. Refuser une occasion est votre droit.", "Yes. Declining an opportunity is your right.") },
        { text: l("L'accepter puis annuler plus tard", "Accept it and cancel later"), correct: false, feedback: l("Une annulation pénalise l'élève et votre fiabilité. Mieux vaut refuser dès le départ.", "A cancellation hurts the student and your reliability. Decline up front instead.") },
        { text: l("L'ignorer jusqu'à ce qu'elle expire", "Ignore it until it expires"), correct: false, feedback: l("Répondre rapidement permet de jumeler l'élève plus vite.", "Answering quickly helps the student get matched sooner.") },
      ],
    },
    {
      id: "w3",
      question: l("Quels sont les trois engagements d'un tuteur FutureTutor ?", "What are a FutureTutor tutor's three commitments?"),
      choices: [
        { text: l("Compétence, sécurité, fiabilité", "Competence, safety, reliability"), correct: true, feedback: l("Exact : ce sont les trois piliers de chaque séance.", "Correct: they are the three pillars of every session.") },
        { text: l("Rapidité, prix, disponibilité", "Speed, price, availability"), correct: false, feedback: l("Revoyez la page 2 : les trois cartes.", "Look back at page 2: the three cards.") },
        { text: l("Notes, diplômes, expérience", "Grades, degrees, experience"), correct: false, feedback: l("Ce sont des qualifications, pas des engagements.", "Those are qualifications, not commitments.") },
      ],
    },
  ],
};

/** Module 1 — Using the platform (docs/training/module-01-platform.md). */
export const module01: TrainingModuleContent = {
  slug: "platform",
  number: 1,
  title: l("Utiliser la plateforme", "Using the platform"),
  summary: l("Profil, disponibilités, réservations, Quick Match, classe virtuelle, messagerie et versements.", "Profile, availability, bookings, Quick Match, virtual classroom, messaging and payouts."),
  minutes: 25,
  accent: "sky",
  passPercent: 80,
  capsule: {
    scenes: [
      { visual: "A large screen showing the tutor space", icon: "monitor", line: l("Bienvenue dans votre futur espace tuteur. En quelques minutes, voici tout ce que vous ferez au quotidien.", "Welcome to your future tutor space. In a few minutes, here is everything you'll do day to day.") },
      { visual: "Zoom on the profile: photo, title, subjects", icon: "user", line: l("Tout commence par votre profil. C'est lui que voient les familles : une vraie photo, un titre précis et les bonnes matières. Un profil complet inspire confiance.", "It all starts with your profile. It's what families see: a real photo, a precise headline and the right subjects. A complete profile builds trust.") },
      { visual: "A calendar fills with green slots", icon: "calendar", line: l("Ensuite, vos disponibilités. Plus elles sont à jour, plus vous recevez des occasions qui vous conviennent.", "Next, your availability. The more up to date it is, the more suitable opportunities you'll receive.") },
      { visual: "A 'New invitation' notification with a timer", icon: "sparkles", line: l("Avec Quick Match, une famille fait une demande et nous invitons les tuteurs disponibles. Répondez vite : le premier qui accepte obtient la séance.", "With Quick Match, a family makes a request and we invite available tutors. Answer quickly: the first to accept gets the session.") },
      { visual: "Split screen: tutor and student in the classroom", icon: "video", line: l("Les séances en ligne ont lieu dans notre classe virtuelle : caméra, micro, tableau partagé, partage d'écran, et parfois un parent en observateur.", "Online sessions take place in our virtual classroom: camera, microphone, shared whiteboard, screen sharing, and sometimes a parent observing.") },
      { visual: "Message bubbles staying inside a FutureTutor frame", icon: "message", line: l("Pour échanger avec les familles, utilisez la messagerie FutureTutor. Elle protège tout le monde.", "To talk with families, use FutureTutor messaging. It protects everyone.") },
      { visual: "Coins dropping into a Stripe piggy bank", icon: "wallet", line: l("Côté versements, votre rémunération est affichée avant que vous acceptiez, et elle vous est versée par Stripe après la séance.", "As for payouts, your pay is shown before you accept, and Stripe pays it to you after the session.") },
      { visual: "Five stars light up one by one above a tutor card", icon: "star", line: l("Et après chaque séance, les familles vous notent de une à cinq étoiles. Ces notes s'affichent sur votre profil : c'est votre meilleure carte de visite.", "And after every session, families rate you from one to five stars. Those ratings show on your profile: they are your best business card.") },
    ],
  },
  pages: [
    {
      title: l("Votre espace, onglet par onglet", "Your space, tab by tab"),
      instruction: l("Touchez chaque carte pour découvrir la fonction.", "Tap each card to discover the feature."),
      refs: "§5, §20, §22–28, §34, §41–42, §47, §61, §63",
      interaction: {
        type: "reveal",
        items: [
          { icon: "user", title: l("Votre profil", "Your profile"), body: l("Un titre précis (matière + niveau + ce que vous apportez), une bio honnête sur votre expérience et votre méthode, seulement les matières et niveaux que vous maîtrisez, une photo où l'on voit votre visage. Jamais de promesse de résultat.", "A precise title (subject + level + what you bring), an honest bio about your experience and method, only the subjects and levels you master, a photo that shows your face. Never promise a result.") },
          { icon: "calendar", title: l("Vos disponibilités", "Your availability"), body: l("Des créneaux hebdomadaires. Retirez-les dès qu'ils ne sont plus valables : une disponibilité affichée vaut intention d'accepter.", "Weekly slots. Remove them as soon as they're no longer valid: a displayed slot means you intend to accept.") },
          { icon: "book", title: l("Vos réservations", "Your bookings"), body: l("La liste de vos séances, avec ce que la famille a indiqué (matière, niveau, objectifs). Préparez chaque séance à partir de ces informations.", "The list of your sessions, with what the family shared (subject, level, goals). Prepare every session from this information.") },
          { icon: "sparkles", title: l("Quick Match", "Quick Match"), body: l("Une invitation avec un délai de réponse. Votre rémunération est affichée avant d'accepter et ne change plus ensuite.", "An invitation with a response deadline. Your pay is shown before you accept and doesn't change afterwards.") },
          { icon: "video", title: l("Classe virtuelle", "Virtual classroom"), body: l("Testez votre équipement, rejoignez la séance, enregistrez votre présence à l'arrivée (jamais de fausse présence). Caméra, micro, tableau, partage d'écran. Un parent peut observer : ne contournez jamais l'observation.", "Test your equipment, join the session, record your arrival (never a false attendance). Camera, microphone, whiteboard, screen sharing. A parent may observe: never get around it.") },
          { icon: "message", title: l("Messagerie", "Messaging"), body: l("Toujours la messagerie FutureTutor avec les élèves et les familles. Prévenez-y en cas de retard.", "Always FutureTutor messaging with students and families. Use it to warn of any delay.") },
          { icon: "wallet", title: l("Versements", "Payouts"), body: l("Configurez votre compte de versement Stripe. Votre rémunération est versée environ 24 h après chaque séance terminée. Vous êtes responsable de vos impôts.", "Set up your Stripe payout account. Your pay is sent about 24 hours after each completed session. You are responsible for your taxes.") },
        ],
      },
    },
    {
      title: l("Un profil complet, des familles en confiance", "A complete profile earns families' trust"),
      instruction: l("Touchez chaque carte.", "Tap each card."),
      intro: l("Les familles choisissent leur tuteur à partir de son profil. Un profil complet et à jour, c'est plus de demandes, et une approbation sans attente.", "Families choose their tutor from the profile. A complete, up-to-date profile means more requests, and an approval with no waiting."),
      interaction: {
        type: "reveal",
        items: [
          { icon: "camera", title: l("Une vraie photo", "A real photo"), body: l("Votre visage, bien éclairé, souriant. Un profil sans photo inspire beaucoup moins confiance aux parents.", "Your face, well lit, smiling. A profile without a photo earns far less trust from parents.") },
          { icon: "target", title: l("Un titre et une bio précis", "A precise headline and bio"), body: l("Dites ce que vous enseignez, à qui, et comment. Restez honnête : jamais de promesse de note.", "Say what you teach, to whom, and how. Stay honest: never promise a grade.") },
          { icon: "list", title: l("Les bonnes matières et les bons niveaux", "The right subjects and levels"), body: l("Le jumelage se fait à partir de ces choix : cochez seulement ce que vous maîtrisez vraiment, et rien de moins.", "Matching uses these choices: tick only what you truly master, and nothing less.") },
          { icon: "file", title: l("Vos documents", "Your documents"), body: l("Un relevé de notes ou un diplôme, et la preuve de votre droit de travailler au Canada. Ils sont exigés avant l'entrevue en ligne et vérifiés avant l'approbation : sans eux, votre profil ne peut pas être publié. Tenez-les à jour si votre statut change.", "A transcript or diploma, and proof of your right to work in Canada. They are required before the online interview and checked before approval: without them, your profile cannot go live. Keep them current if your status changes.") },
          { icon: "calendar", title: l("Des disponibilités à jour", "Up-to-date availability"), body: l("Une fois approuvé, ajoutez vos créneaux : c'est ce qui permet aux familles de réserver avec vous.", "Once approved, add your slots: that is what lets families book you.") },
          { icon: "star", title: l("Les notes des familles", "Families' ratings"), body: l("Après chaque séance, le parent (ou l'élève adulte) vous note de 1 à 5 étoiles. Votre moyenne s'affiche sur votre profil dès 3 notes : la qualité de vos séances devient votre réputation.", "After every session, the parent (or adult student) rates you from 1 to 5 stars. Your average shows on your profile from 3 ratings: the quality of your sessions becomes your reputation.") },
          { icon: "wallet", title: l("Vos versements", "Your payouts"), body: l("Configurez votre compte de versement dès l'approbation, pour être payé sans délai après vos premières séances.", "Set up your payout account as soon as you are approved, so you are paid without delay after your first sessions.") },
        ],
      },
    },
    {
      title: l("Avant chaque séance en ligne", "Before every online session"),
      instruction: l("Cochez ce que vous ferez avant chaque séance.", "Tick what you'll do before every session."),
      interaction: {
        type: "checklist",
        items: [
          { icon: "monitor", text: l("Tester caméra et micro sur la page « Tester mon équipement »", "Test camera and microphone on the \"Test my equipment\" page") },
          { icon: "book", text: l("Relire les objectifs indiqués par la famille", "Reread the goals the family shared") },
          { icon: "clock", text: l("Se connecter quelques minutes en avance", "Log in a few minutes early") },
          { icon: "check", text: l("Enregistrer sa présence à l'arrivée", "Record your arrival") },
        ],
      },
    },
  ],
  scenarios: [
    {
      situation: l("Une invitation Quick Match arrive pour mardi 17 h, mais vous avez un rendez-vous médical.", "A Quick Match invitation arrives for Tuesday 5 p.m., but you have a medical appointment."),
      choices: [
        { text: l("Accepter et annuler plus tard", "Accept and cancel later"), correct: false, feedback: l("L'élève perd du temps et votre fiabilité baisse.", "The student loses time and your reliability drops.") },
        { text: l("Refuser, puis retirer ce créneau de vos disponibilités", "Decline, then remove that slot from your availability"), correct: true, feedback: l("Parfait : vous évitez aussi les prochaines invitations sur ce créneau.", "Perfect: you also avoid future invitations for that slot.") },
        { text: l("Ne rien faire", "Do nothing"), correct: false, feedback: l("Une réponse rapide aide la famille à trouver quelqu'un.", "A quick answer helps the family find someone.") },
      ],
    },
  ],
  check: [
    { id: "p1", question: l("Où devez-vous échanger avec un élève ou sa famille ?", "Where should you talk with a student or family?"), choices: [
      { text: l("Messagerie FutureTutor", "FutureTutor messaging"), correct: true },
      { text: l("Votre numéro personnel", "Your personal number"), correct: false, feedback: l("Restez sur la messagerie FutureTutor : elle protège tout le monde.", "Stay on FutureTutor messaging: it protects everyone.") },
      { text: l("Un réseau social", "A social network"), correct: false, feedback: l("Jamais : utilisez la messagerie FutureTutor.", "Never: use FutureTutor messaging.") },
    ] },
    { id: "p2", question: l("Votre bio peut-elle promettre une note précise ?", "Can your bio promise a specific grade?"), choices: [
      { text: l("Oui, si vous êtes confiant", "Yes, if you're confident"), correct: false, feedback: l("Aucune garantie de résultat n'est permise (§42).", "No guarantee of results is allowed (§42).") },
      { text: l("Non, aucune garantie de résultat", "No, no guarantee of results"), correct: true },
    ] },
    { id: "p3", question: l("Quand connaissez-vous votre rémunération pour une séance ?", "When do you know your pay for a session?"), choices: [
      { text: l("Après la séance", "After the session"), correct: false, feedback: l("Elle est affichée avant d'accepter.", "It's shown before you accept.") },
      { text: l("Avant d'accepter, et elle ne change plus", "Before accepting, and it doesn't change"), correct: true },
    ] },
    { id: "p4", question: l("Un parent observe la séance et vous préféreriez être seul avec l'élève.", "A parent is observing and you'd rather be alone with the student."), choices: [
      { text: l("Couper la fonction d'observation", "Turn off the observation"), correct: false, feedback: l("Ne contournez jamais l'observation autorisée (§61).", "Never get around an authorised observation (§61).") },
      { text: l("Continuer normalement : l'observation fait partie du cadre", "Carry on normally: observation is part of the setting"), correct: true },
    ] },
    { id: "p5", question: l("Un créneau de disponibilité n'est plus valable.", "An availability slot is no longer valid."), choices: [
      { text: l("Le retirer tout de suite", "Remove it right away"), correct: true },
      { text: l("Attendre une invitation et la refuser", "Wait for an invitation and decline it"), correct: false, feedback: l("Retirez-le : une disponibilité affichée vaut intention d'accepter.", "Remove it: a displayed slot means you intend to accept.") },
    ] },
  ],
};
