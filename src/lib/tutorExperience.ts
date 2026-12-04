import type { TutorApplicationStatus } from "@/generated/prisma/enums";

/**
 * TUTOR-AUTO1 — the candidate journey in its current order: profile and
 * documents, then the interactive training, the final exam and the online
 * (AI) interview, then FutureTutor's final review. Every step the candidate
 * owns links straight to its page, and the system opens the next one on its
 * own as soon as the previous one is done.
 *
 * Candidates who entered the older, admin-driven order (documents reviewed
 * first, human interview before training) are still described correctly:
 * pass `facts` and the journey is built from what they have actually done.
 */
// ONBOARD1 — documents are now asked for after the exam, just before the
// online interview, so the step sits there in the journey.
export const TUTOR_JOURNEY_STEPS = ["profile", "training", "exam", "documents", "interview", "approved"] as const;

export type TutorJourneyStep = (typeof TUTOR_JOURNEY_STEPS)[number];
export type TutorJourneyState = "complete" | "current" | "pending" | "blocked" | "needsAction";
export type TutorExperienceTone = "success" | "warning" | "error" | "info" | "pending";

export interface TutorExperiencePresentation {
  tone: TutorExperienceTone;
  responsibleParty: "tutor" | "futureTutor" | "admin";
  nextActionHref?: string;
  journey: Record<TutorJourneyStep, TutorJourneyState>;
  /** Key under dashboard.tutor.experience.states for the copy to show. */
  copyKey: string;
}

/** What the candidate has actually done, when the caller knows it. */
export interface TutorJourneyFacts {
  /** A human interview was completed (older order: before training). */
  interviewDone?: boolean;
  /** The platform exam has been passed. */
  examPassed?: boolean;
  /** ONBOARD1 — an education document and the right-to-work proof are uploaded. */
  documentsReady?: boolean;
}

const journey = (
  complete: TutorJourneyStep[],
  active?: { step: TutorJourneyStep; state: Extract<TutorJourneyState, "current" | "needsAction"> },
): Record<TutorJourneyStep, TutorJourneyState> =>
  Object.fromEntries(
    TUTOR_JOURNEY_STEPS.map((step) => [
      step,
      complete.includes(step) ? "complete" : active?.step === step ? active.state : "pending",
    ]),
  ) as Record<TutorJourneyStep, TutorJourneyState>;

const blockedJourney = (): Record<TutorJourneyStep, TutorJourneyState> =>
  Object.fromEntries(TUTOR_JOURNEY_STEPS.map((step) => [step, "blocked"])) as Record<
    TutorJourneyStep,
    TutorJourneyState
  >;

type BasePresentation = Omit<TutorExperiencePresentation, "copyKey">;

export const TUTOR_EXPERIENCE: Record<TutorApplicationStatus, BasePresentation> = {
  DRAFT: {
    tone: "info",
    responsibleParty: "tutor",
    nextActionHref: "/tutor/profile",
    journey: journey([], { step: "profile", state: "needsAction" }),
  },
  // Older order only: documents reviewed by an admin before anything else.
  SUBMITTED: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile"], { step: "documents", state: "current" }),
  },
  UNDER_REVIEW: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile"], { step: "documents", state: "current" }),
  },
  TRAINING_REQUIRED: {
    tone: "warning",
    responsibleParty: "tutor",
    nextActionHref: "/tutor/training",
    journey: journey(["profile"], { step: "training", state: "needsAction" }),
  },
  // Transient: training completion opens the exam in the same transaction.
  TRAINING_COMPLETED: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile", "training"], { step: "exam", state: "current" }),
  },
  EXAM_REQUIRED: {
    tone: "warning",
    responsibleParty: "tutor",
    nextActionHref: "/tutor/exam",
    journey: journey(["profile", "training"], { step: "exam", state: "needsAction" }),
  },
  // Transient: passing the exam opens the interview (or final review).
  EXAM_COMPLETED: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile", "training", "exam"], { step: "documents", state: "current" }),
  },
  INTERVIEW_REQUIRED: {
    tone: "warning",
    responsibleParty: "tutor",
    nextActionHref: "/tutor/interview",
    journey: journey(["profile", "training", "exam", "documents"], { step: "interview", state: "needsAction" }),
  },
  INTERVIEW_COMPLETED: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile", "documents", "training", "exam", "interview"], { step: "approved", state: "current" }),
  },
  FINAL_REVIEW: {
    tone: "pending",
    responsibleParty: "futureTutor",
    journey: journey(["profile", "documents", "training", "exam", "interview"], { step: "approved", state: "current" }),
  },
  APPROVED: {
    tone: "success",
    responsibleParty: "futureTutor",
    journey: journey([...TUTOR_JOURNEY_STEPS]),
  },
  REJECTED: {
    tone: "error",
    responsibleParty: "futureTutor",
    journey: blockedJourney(),
  },
  SUSPENDED: {
    tone: "warning",
    responsibleParty: "admin",
    journey: blockedJourney(),
  },
};

export function getTutorExperience(status: TutorApplicationStatus, facts: TutorJourneyFacts = {}): TutorExperiencePresentation {
  const base = TUTOR_EXPERIENCE[status];

  // Older order: interview stage reached from document review, before any
  // training — FutureTutor schedules a human interview.
  if (status === "INTERVIEW_REQUIRED" && facts.examPassed === false) {
    return {
      tone: "info",
      responsibleParty: "futureTutor",
      journey: journey(["profile", "documents"], { step: "interview", state: "current" }),
      copyKey: "INTERVIEW_SCHEDULING",
    };
  }
  if (status === "INTERVIEW_COMPLETED" && facts.examPassed === false) {
    return {
      tone: "pending",
      responsibleParty: "futureTutor",
      journey: journey(["profile", "documents", "interview"], { step: "training", state: "current" }),
      copyKey: "INTERVIEW_COMPLETED",
    };
  }

  const result: TutorExperiencePresentation = { ...base, journey: { ...base.journey }, copyKey: status };
  // ONBOARD1 — the documents step reflects what is really uploaded: done as
  // soon as both are in (even early), an action once the interview is next.
  if (facts.documentsReady !== undefined && result.journey.documents !== "blocked" && status !== "APPROVED") {
    if (facts.documentsReady) result.journey.documents = "complete";
    else if (status === "INTERVIEW_REQUIRED" || status === "EXAM_COMPLETED") result.journey.documents = "needsAction";
    else if (result.journey.documents === "complete") result.journey.documents = "needsAction";
  }
  // An interview already done in the older order stays shown as done.
  if (facts.interviewDone && result.journey.interview !== "blocked") result.journey.interview = "complete";
  return result;
}
