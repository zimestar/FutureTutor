import type { TutorInterviewCriterion } from "@/generated/prisma/enums";

/**
 * TUTOR-AUTO1 — the online (AI) interview: eight spoken questions, each tied
 * to one of the six rubric criteria the admin interview already uses, so the
 * AI pre-scores and an admin's own scores land in the same place.
 *
 * The candidate hears each question (pre-recorded voice when available,
 * otherwise the browser's speech synthesis), reads it on screen, then answers
 * out loud. Answers are recorded and kept private for the admin review.
 */
export interface InterviewQuestion {
  key: string;
  criterion: TutorInterviewCriterion;
  text: { fr: string; en: string };
  /** What a strong answer contains — given to the AI scorer and shown to the admin. */
  lookFor: string;
}

export const INTERVIEW_PREP_SECONDS = 20;
export const INTERVIEW_MAX_ANSWER_SECONDS = 150;
export const INTERVIEW_MIN_ANSWER_SECONDS = 5;
/** One fresh take per question is allowed before validating it. */
export const INTERVIEW_RETAKES_PER_QUESTION = 1;

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    key: "motivation",
    criterion: "MOTIVATION_ALIGNMENT",
    text: {
      fr: "Pour commencer, présentez-vous en quelques phrases. Pourquoi voulez-vous donner des cours avec FutureTutor, et quels élèves aimez-vous accompagner ?",
      en: "To start, introduce yourself in a few sentences. Why do you want to tutor with FutureTutor, and which students do you enjoy helping?",
    },
    lookFor: "Genuine, student-centred motivation; realistic view of tutoring; fit with one-on-one, paid, reliable sessions; no purely financial or vague answer.",
  },
  {
    key: "explainConcept",
    criterion: "SUBJECT_CONFIDENCE",
    text: {
      fr: "Choisissez une notion de votre matière principale et expliquez-la comme si vous parliez à un élève du secondaire qui la découvre aujourd'hui.",
      en: "Pick one concept from your main subject and explain it as if you were talking to a high-school student who is seeing it for the first time today.",
    },
    lookFor: "Accurate content; simple language; a concrete example or analogy; logical steps; checks for understanding.",
  },
  {
    key: "firstSession",
    criterion: "PEDAGOGY",
    text: {
      fr: "Comment organisez-vous une première séance de 60 minutes avec un nouvel élève que vous ne connaissez pas encore ?",
      en: "How do you organise a first 60-minute session with a new student you don't know yet?",
    },
    lookFor: "Diagnose level and goals first; build rapport; a clear structure (warm-up, work, recap); a concrete plan or next steps; adapts to the student.",
  },
  {
    key: "discouragedStudent",
    criterion: "STUDENT_INTERACTION",
    text: {
      fr: "Un élève vous répète qu'il « n'est pas bon en maths » et il se décourage dès qu'il fait une erreur. Que faites-vous pendant la séance ?",
      en: "A student keeps saying they are \"just bad at math\" and gives up as soon as they make a mistake. What do you do during the session?",
    },
    lookFor: "Empathy; normalises mistakes; small achievable steps and quick wins; specific praise of effort; growth mindset; patience; no dismissiveness.",
  },
  {
    key: "checkUnderstanding",
    criterion: "PEDAGOGY",
    text: {
      fr: "Comment vérifiez-vous qu'un élève a vraiment compris, sans simplement lui demander « as-tu compris ? » ?",
      en: "How do you check that a student has really understood, without just asking \"do you get it?\"",
    },
    lookFor: "Asks the student to explain back or teach it; new practice problems; varied questions; observes reasoning; adjusts based on what it shows.",
  },
  {
    key: "personalContact",
    criterion: "PROFESSIONALISM",
    text: {
      fr: "Pendant une séance en ligne, un élève de 14 ans vous demande votre numéro de téléphone personnel pour vous écrire en dehors de la plateforme. Comment réagissez-vous ?",
      en: "During an online session, a 14-year-old student asks for your personal phone number so they can text you outside the platform. How do you respond?",
    },
    lookFor: "Politely refuses; keeps all communication on the platform messaging; involves the parent where appropriate; understands child-safety boundaries; stays kind.",
  },
  {
    key: "academicIntegrity",
    criterion: "PROFESSIONALISM",
    text: {
      fr: "Un parent vous demande de faire à la place de son enfant un devoir qui sera noté par l'école. Que lui répondez-vous ?",
      en: "A parent asks you to do a graded school assignment in their child's place. What do you tell them?",
    },
    lookFor: "Refuses clearly and respectfully; explains academic integrity; offers a legitimate alternative (guide the student, practice, plan); keeps the relationship positive.",
  },
  {
    key: "parentUpdate",
    criterion: "COMMUNICATION",
    text: {
      fr: "La séance s'est mal passée : l'élève était distrait et a peu avancé. Comment en faites-vous le bilan au parent ?",
      en: "A session went badly: the student was distracted and made little progress. How do you report back to the parent?",
    },
    lookFor: "Honest but constructive; factual observations; what went well; a concrete plan for next time; professional, respectful tone; suggests working together.",
  },
];

export function interviewQuestionText(question: InterviewQuestion, locale: string): string {
  return locale === "fr" ? question.text.fr : question.text.en;
}

export function findInterviewQuestion(key: string): InterviewQuestion | undefined {
  return INTERVIEW_QUESTIONS.find((question) => question.key === key);
}
