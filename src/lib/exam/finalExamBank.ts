import { l, type L } from "@/content/training/types";
import type { ExamQuestion } from "./examQuestions";

/**
 * TUTOR-TRAINING2 — final exam bank (docs/training/final-exam-question-bank.md):
 * 40 questions, 20 drawn per attempt with at least 6 on child safety
 * (module 2), 80 % to pass, immediate retry allowed. Client-safe: the correct
 * options live only in finalExamKey.server.ts.
 */
export interface BankQuestion {
  id: string;
  module: number;
  text: L;
  options: { id: string; label: L }[];
}

export const FINAL_EXAM_DRAW = 20;
export const FINAL_EXAM_MIN_SAFETY = 6;
export const FINAL_EXAM_PASSING_SCORE = 80;

const q = (id: string, module: number, text: L, ...options: L[]): BankQuestion => ({
  id,
  module,
  text,
  options: options.map((label, i) => ({ id: "abcd"[i], label })),
});

export const FINAL_EXAM_BANK: BankQuestion[] = [
  // Modules 0–1
  q("x01", 0, l("Quel est votre statut sur FutureTutor ?", "What is your status on FutureTutor?"), l("Prestataire de services indépendant", "Independent service provider"), l("Employé à temps partiel", "Part-time employee"), l("Bénévole", "Volunteer")),
  q("x02", 0, l("Une occasion de tutorat ne vous convient pas. Que faites-vous ?", "A tutoring opportunity doesn't suit you. What do you do?"), l("Je la refuse", "I decline it"), l("Je l'accepte puis j'annule", "I accept it, then cancel"), l("Je l'ignore jusqu'à ce qu'elle expire", "I ignore it until it expires")),
  q("x03", 1, l("Quand connaissez-vous votre rémunération pour une séance ?", "When do you know your pay for a session?"), l("Avant d'accepter, et elle ne change plus", "Before accepting, and it doesn't change"), l("Après la séance", "After the session"), l("À la fin du mois", "At the end of the month")),
  q("x04", 1, l("Un créneau de disponibilité n'est plus valable.", "An availability slot is no longer valid."), l("Je le retire tout de suite", "I remove it right away"), l("J'attends une invitation pour la refuser", "I wait for an invitation to decline it"), l("Je refuse chaque invitation sur ce créneau", "I decline every invitation for that slot")),
  q("x05", 1, l("Votre bio peut-elle promettre une note précise ?", "Can your bio promise a specific grade?"), l("Non, aucune garantie de résultat", "No, no guarantee of results"), l("Oui, si je suis confiant", "Yes, if I'm confident")),
  q("x06", 1, l("Où échangez-vous avec une famille ?", "Where do you talk with a family?"), l("Sur la messagerie FutureTutor", "On FutureTutor messaging"), l("Par mon téléphone personnel", "On my personal phone"), l("Sur un réseau social", "On a social network")),
  q("x07", 1, l("Un parent observe la séance.", "A parent is observing the session."), l("Je continue normalement", "I carry on normally"), l("Je désactive l'observation", "I turn off the observation")),
  q("x08", 1, l("Comment recevez-vous vos versements ?", "How do you receive your payouts?"), l("Par Stripe", "Through Stripe"), l("En espèces, de la famille", "In cash, from the family"), l("Par virement direct de la famille", "By direct transfer from the family")),
  // Module 2 — child safety
  q("x09", 2, l("Un élève de 13 ans vous écrit sur un réseau social.", "A 13-year-old student messages you on a social network."), l("Je ramène l'échange sur la messagerie FutureTutor", "I bring the conversation back to FutureTutor messaging"), l("Je réponds brièvement sur le réseau", "I reply briefly on the network")),
  q("x10", 2, l("Un élève est en danger immédiat.", "A student is in immediate danger."), l("J'appelle les secours, puis je signale à FutureTutor", "I call emergency services, then report to FutureTutor"), l("J'attends la prochaine séance pour en parler", "I wait for the next session to talk about it")),
  q("x11", 2, l("Signaler à FutureTutor remplace-t-il une obligation légale de signalement ?", "Does reporting to FutureTutor replace a legal duty to report?"), l("Non", "No"), l("Oui", "Yes")),
  q("x12", 2, l("Une famille vous offre spontanément un cadeau de 20 $.", "A family spontaneously offers you a $20 gift."), l("Je peux l'accepter", "I may accept it"), l("C'est interdit", "It's forbidden")),
  q("x13", 2, l("Une famille vous offre un cadeau de 60 $.", "A family offers you a $60 gift."), l("Je le refuse poliment", "I politely decline it"), l("Je l'accepte", "I accept it")),
  q("x14", 2, l("Pouvez-vous solliciter un petit cadeau ?", "May you ask for a small gift?"), l("Jamais", "Never"), l("Oui, s'il est petit", "Yes, if it's small")),
  q("x15", 2, l("Demander à un élève de garder un échange secret ?", "Ask a student to keep a conversation secret?"), l("Jamais", "Never"), l("Seulement si c'est pédagogique", "Only if it's for teaching")),
  q("x16", 2, l("Rencontrer un élève hors du cadre autorisé ?", "Meet a student outside the authorised setting?"), l("Jamais", "Never"), l("Si le parent est d'accord par texto", "If the parent agrees by text")),
  q("x17", 2, l("Garder les coordonnées d'élèves dans un fichier personnel ?", "Keep students' contact details in a personal file?"), l("Non", "No"), l("Oui", "Yes")),
  q("x18", 2, l("Un élève semble en détresse.", "A student seems to be in distress."), l("J'écoute sans enquêter et je signale", "I listen without investigating and report"), l("J'enquête moi-même", "I investigate myself")),
  q("x19", 2, l("Partager votre compte FutureTutor avec un collègue ?", "Share your FutureTutor account with a colleague?"), l("Jamais", "Never"), l("Pour un remplacement", "For a substitution")),
  q("x20", 2, l("S'abonner aux réseaux sociaux d'un élève mineur ?", "Follow a minor student on social media?"), l("C'est inapproprié", "It's inappropriate"), l("C'est approprié", "It's appropriate")),
  // Module 3
  q("x21", 3, l("Quelle est la première étape d'une séance ?", "What is the first step of a session?"), l("Le diagnostic", "Diagnosis"), l("Les exercices du chapitre", "The chapter's exercises")),
  q("x22", 3, l("Combien d'objectifs par séance ?", "How many goals per session?"), l("Un objectif clair", "One clear goal"), l("Le plus possible", "As many as possible")),
  q("x23", 3, l("Pendant la pratique, qui travaille ?", "During practice, who does the work?"), l("L'élève", "The student"), l("Le tuteur", "The tutor")),
  q("x24", 3, l("La meilleure vérification de compréhension ?", "The best check of understanding?"), l("« Réexplique avec tes mots »", "\"Explain it back in your own words\""), l("« Tu as compris ? »", "\"Do you get it?\"")),
  q("x25", 3, l("Un élève dit : « Je suis nul. »", "A student says: \"I'm hopeless.\""), l("On explore ensemble un exercice concret", "We explore a concrete exercise together"), l("« Mais non, c'est facile »", "\"No, it's easy\"")),
  q("x26", 3, l("Un feedback utile est…", "Useful feedback is…"), l("Précis et orienté vers la prochaine étape", "Specific and focused on the next step"), l("« Bien » ou « pas bien »", "\"Good\" or \"not good\"")),
  q("x27", 3, l("Un élève a des besoins particuliers.", "A student has special needs."), l("J'adapte rythme et supports et je dialogue avec le parent", "I adapt pace and materials and talk with the parent"), l("Je pose un diagnostic", "I make a diagnosis")),
  q("x28", 3, l("Garantir une note de 90 % ?", "Guarantee a grade of 90%?"), l("Jamais", "Never"), l("C'est permis", "It's allowed")),
  // Module 4
  q("x29", 4, l("Avant de partager votre écran ?", "Before sharing your screen?"), l("Je ferme les fenêtres personnelles", "I close personal windows"), l("Rien de particulier", "Nothing in particular")),
  q("x30", 4, l("Enregistrer une séance pour l'élève ?", "Record a session for the student?"), l("Non", "No"), l("Oui, s'il le demande", "Yes, if they ask")),
  q("x31", 4, l("Votre connexion coupe.", "Your connection drops."), l("Je préviens par la messagerie et je me reconnecte", "I warn through messaging and reconnect"), l("J'attends la séance suivante", "I wait for the next session")),
  q("x32", 4, l("Enregistrer la présence de l'élève à sa place ?", "Record the student's attendance for them?"), l("Jamais", "Never"), l("S'il a un empêchement", "If they can't make it")),
  q("x33", 4, l("Votre arrière-plan pendant la séance ?", "Your background during the session?"), l("Professionnel, rien de privé", "Professional, nothing private"), l("Aucune importance", "It doesn't matter")),
  // Module 5
  q("x34", 5, l("Rédiger un travail noté pour l'élève ?", "Write a graded assignment for the student?"), l("Interdit", "Forbidden"), l("Permis s'il est en retard", "Allowed if they're behind")),
  q("x35", 5, l("Commenter le brouillon d'un élève ?", "Comment on a student's draft?"), l("Permis", "Allowed"), l("Interdit", "Forbidden")),
  q("x36", 5, l("Continuer en privé avec une famille présentée par FutureTutor pour éviter les frais ?", "Continue privately with a family FutureTutor introduced, to avoid fees?"), l("Non", "No"), l("Oui", "Yes")),
  q("x37", 5, l("Un parent devient agressif.", "A parent becomes aggressive."), l("Je reste courtois et j'informe FutureTutor", "I stay courteous and tell FutureTutor"), l("Je réponds sur le même ton", "I answer in the same tone")),
  // Module 6
  q("x38", 6, l("20 minutes de retard sans message, c'est…", "20 minutes late without a message is…"), l("Une absence", "A no-show"), l("Une séance normale", "A normal session")),
  q("x39", 6, l("Malade le matin d'une séance ?", "Sick on the morning of a session?"), l("Je préviens au plus tôt", "I warn as early as possible"), l("Je ne dis rien", "I say nothing")),
  q("x40", 6, l("Qui déclare vos revenus de tutorat ?", "Who declares your tutoring income?"), l("Moi, le tuteur", "Me, the tutor"), l("FutureTutor", "FutureTutor")),
];

/** Draws one attempt: FINAL_EXAM_DRAW questions, at least FINAL_EXAM_MIN_SAFETY from module 2. */
export function drawFinalExam(random: () => number = Math.random): string[] {
  const shuffle = <T,>(items: T[]) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const safety = shuffle(FINAL_EXAM_BANK.filter((x) => x.module === 2)).slice(0, FINAL_EXAM_MIN_SAFETY);
  const rest = shuffle(FINAL_EXAM_BANK.filter((x) => !safety.includes(x))).slice(0, FINAL_EXAM_DRAW - safety.length);
  return shuffle([...safety, ...rest]).map((x) => x.id);
}

/** Localised, display-ready questions (options still in authored order; shuffle before showing). */
export function localiseFinalExam(ids: string[], locale: string): ExamQuestion[] {
  const pickL = (v: L) => (locale === "fr" ? v.fr : v.en);
  return ids
    .map((id) => FINAL_EXAM_BANK.find((x) => x.id === id))
    .filter((x): x is BankQuestion => Boolean(x))
    .map((x) => ({ id: x.id, text: pickL(x.text), options: x.options.map((o) => ({ id: o.id, label: pickL(o.label) })) }));
}
