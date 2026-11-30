import { Bot, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { findInterviewQuestion, interviewQuestionText } from "@/lib/interview/questions";
import { rescoreAiInterviewAction } from "@/lib/actions/aiInterview";

type T = (key: string, values?: Record<string, string | number>) => string;

export interface AiInterviewReviewData {
  id: string;
  locale: string | null;
  aiRecommendation: string | null;
  aiSummary: string | null;
  aiError: string | null;
  answers: { id: string; questionKey: string; position: number; durationSeconds: number; transcript: string | null; aiScore: number | null; aiNotes: string | null }[];
}

const TONE: Record<string, "mint" | "blue" | "outline"> = { PASS: "mint", REVIEW: "blue", FAIL: "outline" };

/** TUTOR-AUTO1 — admin review of an online interview: AI recommendation, each answer's audio, transcript and pre-score. */
export function AiInterviewReview({ interview, tutorProfileId, t }: { interview: AiInterviewReviewData; tutorProfileId: string; t: T }) {
  const rescore = rescoreAiInterviewAction.bind(null, interview.id, tutorProfileId);
  const locale = interview.locale === "fr" ? "fr" : "en";
  return (
    <div className="mb-6 rounded-2xl border border-border bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-bold text-navy"><Bot className="size-5 text-blue" aria-hidden="true" /> {t("title")}</h3>
        {interview.aiRecommendation ? (
          <span className="flex items-center gap-2 text-sm text-text-secondary">
            {t("recommendation")} <Badge variant={TONE[interview.aiRecommendation] ?? "outline"}>{t(`recommendations.${interview.aiRecommendation}`)}</Badge>
          </span>
        ) : null}
      </div>
      {interview.aiSummary && <p className="mt-3 whitespace-pre-line rounded-xl bg-off-white p-4 text-sm leading-6 text-navy">{interview.aiSummary}</p>}
      {!interview.aiRecommendation && !interview.aiError && <p className="mt-3 text-sm text-text-muted">{t("pending")}</p>}
      {interview.aiError && <p className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3 text-sm text-[#b91c1c]">{t("error", { reason: interview.aiError })}</p>}
      <p className="mt-3 text-xs text-text-muted">{t("aiNote")}</p>

      <ol className="mt-5 space-y-4">
        {interview.answers.map((answer, i) => {
          const question = findInterviewQuestion(answer.questionKey);
          return (
            <li key={answer.id} className="rounded-xl border border-border p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-navy">{t("answer", { n: i + 1 })} · <span className="font-normal text-text-secondary">{t("duration", { seconds: answer.durationSeconds })}</span></p>
                {answer.aiScore !== null && <span className="text-xs font-bold text-blue">{t("score", { score: answer.aiScore })}</span>}
              </div>
              {question && <p className="mt-1 text-sm text-navy">{interviewQuestionText(question, locale)}</p>}
              <audio controls preload="none" src={`/api/admin/interview-answers/${answer.id}/audio`} className="mt-3 h-10 w-full" />
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer font-semibold text-blue">{t("transcript")}</summary>
                <p className="mt-2 whitespace-pre-line leading-6 text-text-secondary">{answer.transcript || t("noTranscript")}</p>
                {answer.aiNotes && <p className="mt-2 rounded-lg bg-blue-50 p-3 leading-6 text-navy">{answer.aiNotes}</p>}
                {question && <p className="mt-2 text-xs text-text-muted"><strong>{t("lookFor")}</strong> — {question.lookFor}</p>}
              </details>
            </li>
          );
        })}
      </ol>

      <form action={rescore} className="mt-4">
        <Button type="submit" variant="outline" size="sm"><RefreshCw className="size-4" aria-hidden="true" /> {t("rescore")}</Button>
      </form>
    </div>
  );
}
