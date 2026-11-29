/**
 * NOTIF-I18N1 — shows every in-app notification in the reader's language.
 *
 * Notifications are stored with the text their producer wrote (mostly
 * English, a few French). Rather than trusting that stored language, the
 * text is translated at display time: exact sentences through a two-way
 * dictionary, sentences with names/amounts/reasons through two-way
 * patterns. Anything unknown is shown as stored, so a new producer never
 * breaks — it just isn't translated until added here. This also fixes
 * notifications already received.
 */

export type NotificationLocale = "fr" | "en";

/** [English, French] — exact sentences. */
const EXACT: Array<[string, string]> = [
  // Bookings & payments (families)
  ["Booking confirmed", "Réservation confirmée"],
  ["Your payment was successful and your session is confirmed.", "Votre paiement a été accepté et votre séance est confirmée."],
  ["Payment could not be completed", "Le paiement n'a pas pu être complété"],
  ["We couldn't complete your payment, so this session was not confirmed. Please update your payment method and try again.", "Nous n'avons pas pu compléter votre paiement, la séance n'est donc pas confirmée. Mettez à jour votre moyen de paiement et réessayez."],
  ["Refund initiated", "Remboursement lancé"],
  ["Refund processing problem", "Problème de remboursement"],
  ["Booking cancelled", "Réservation annulée"],
  ["Your session was cancelled before payment was completed. No charge was made; any temporary hold has been released.", "Votre séance a été annulée avant la fin du paiement. Aucun montant n'a été prélevé et toute retenue temporaire a été libérée."],
  ["Session cancelled", "Séance annulée"],
  ["Your session was cancelled. Per the cancellation policy, no refund applies.", "Votre séance a été annulée. Selon la politique d'annulation, aucun remboursement ne s'applique."],
  ["One of your upcoming sessions was cancelled.", "Une de vos prochaines séances a été annulée."],
  // Bookings (tutors)
  ["Session confirmed", "Séance confirmée"],
  ["Payment was captured — your session is confirmed and an earning has been recorded.", "Le paiement a été encaissé : votre séance est confirmée et votre gain est enregistré."],
  ["Payment was captured — your session is confirmed and an earning has been recorded. The tutoring location is now available.", "Le paiement a été encaissé : votre séance est confirmée et votre gain est enregistré. Le lieu de la séance est maintenant disponible."],
  ["Session could not be confirmed", "La séance n'a pas pu être confirmée"],
  ["This session could not be confirmed because the customer's payment failed.", "Cette séance n'a pas pu être confirmée, car le paiement de la famille a échoué."],
  ["Payout sent", "Versement envoyé"],
  // Sessions
  ["Upcoming session tomorrow", "Séance demain"],
  ["You have a tutoring session scheduled in about 24 hours.", "Vous avez une séance de tutorat prévue dans environ 24 heures."],
  ["Upcoming session soon", "Séance bientôt"],
  ["You have a tutoring session starting in about 2 hours.", "Votre séance de tutorat commence dans environ 2 heures."],
  ["Session marked as missed", "Séance marquée comme manquée"],
  ["This session was marked as missed based on check-in records.", "Cette séance a été marquée comme manquée d'après les enregistrements d'arrivée."],
  // Quick match
  ["New tutoring request", "Nouvelle demande de tutorat"],
  ["You have a new tutoring request waiting for your response.", "Une nouvelle demande de tutorat attend votre réponse."],
  ["Request no longer available", "Demande plus disponible"],
  ["Another tutor accepted this request first.", "Un autre tuteur a accepté cette demande en premier."],
  // Tutor application
  ["Application submitted", "Candidature envoyée"],
  ["We received your FutureTutor tutor application — it's now in our review queue.", "Nous avons bien reçu votre candidature de tuteur FutureTutor : elle est dans notre file d'examen."],
  ["Application under review", "Candidature en cours d'examen"],
  ["Our team has started reviewing your submitted information and documents.", "Notre équipe a commencé à examiner vos informations et vos documents."],
  ["Interview completed", "Entretien terminé"],
  ["Thanks for completing your interview — we're preparing your next step.", "Merci pour votre entretien : nous préparons la prochaine étape."],
  ["Interview scheduled", "Entretien planifié"],
  ["Your FutureTutor interview has been scheduled. Check your email for the date and time.", "Votre entretien FutureTutor est planifié. Consultez vos courriels pour la date et l'heure."],
  ["Interview rescheduled", "Entretien déplacé"],
  ["Your FutureTutor interview time has changed. Check your email for the new date and time.", "L'heure de votre entretien FutureTutor a changé. Consultez vos courriels pour la nouvelle date et heure."],
  ["Training unlocked", "Formation débloquée"],
  ["Your training modules are now available to complete.", "Vos modules de formation sont maintenant disponibles."],
  ["Training completed", "Formation terminée"],
  ["You've completed all required training modules.", "Vous avez terminé tous les modules de formation obligatoires."],
  ["Exam unlocked", "Examen débloqué"],
  ["The platform exam is now open for you to take.", "L'examen de la plateforme vous est maintenant ouvert."],
  ["Exam passed", "Examen réussi"],
  ["Congratulations — you passed the platform exam.", "Félicitations : vous avez réussi l'examen de la plateforme."],
  ["Exam attempt result", "Résultat de l'examen"],
  ["Your most recent exam attempt did not reach the passing score. You can try again.", "Votre dernière tentative n'a pas atteint la note de passage. Vous pouvez réessayer."],
  ["Final review", "Révision finale"],
  ["Your application has moved to final review.", "Votre candidature est passée en révision finale."],
  ["You're approved!", "Vous êtes approuvé !"],
  ["Congratulations — your FutureTutor tutor application has been approved.", "Félicitations : votre candidature de tuteur FutureTutor est approuvée."],
  ["Application decision", "Décision sur votre candidature"],
  ["Account suspended", "Compte suspendu"],
  ["Account reactivated", "Compte réactivé"],
  ["Your tutor account has been reactivated and is active again.", "Votre compte tuteur a été réactivé et il est de nouveau actif."],
  ["Document approved", "Document approuvé"],
  ["Document needs attention", "Document à revoir"],
  ["Updated document needed", "Nouveau document demandé"],
  // Admin team
  ["New tutor application", "Nouvelle candidature de tuteur"],
  ["New document to review", "Nouveau document à examiner"],
  ["Applications waiting for the team", "Candidatures en attente de l'équipe"],
  ["Safety concern reported", "Préoccupation de sécurité signalée"],
  ["URGENT safety concern reported", "URGENT : préoccupation de sécurité signalée"],
  ["A user filed a safety concern report. Review it promptly.", "Un utilisateur a signalé une préoccupation de sécurité. Examinez-la rapidement."],
  ["A user reports that someone may be in immediate danger. Review it now.", "Un utilisateur signale qu'une personne est peut-être en danger immédiat. Examinez-le maintenant."],
  ["Report received", "Signalement reçu"],
  ["Thank you. Our team has been alerted and will follow up. If someone is in immediate danger, call 911.", "Merci. Notre équipe a été alertée et fera le suivi. Si une personne est en danger immédiat, composez le 911."],
  ["Payment disputed", "Paiement contesté"],
  ["A customer has disputed a payment — review required.", "Une famille a contesté un paiement : vérification nécessaire."],
  ["Tutor transfer needs manual review", "Versement à un tuteur à vérifier"],
  ["A tutor transfer has been unresolved past the safe automatic-retry window and requires manual review before any further action.", "Un versement à un tuteur est resté sans résolution au-delà du délai de relance automatique : une vérification manuelle est nécessaire."],
  ["Completed tutor transfer now financially inconsistent", "Versement déjà fait, paiement devenu incohérent"],
  ["A tutor transfer already completed, but the underlying payment has since become unsafe (refunded, disputed, or ambiguous) — review required. No automatic reversal has occurred.", "Un versement au tuteur est déjà fait, mais le paiement correspondant a depuis été remboursé, contesté ou est incertain : vérification nécessaire. Aucune annulation automatique n'a eu lieu."],
  // Referrals
  ["Referral bonus earned", "Bonus de parrainage gagné"],
  ["Referral bonus sent", "Bonus de parrainage versé"],
  ["Referral bonus to pay", "Bonus de parrainage à verser"],
  ["Thank you for your referral", "Merci pour votre parrainage"],
  // Matching (stored in French for the team, in the family's language for families)
  ["A family is looking for a tutor", "Une famille cherche un tuteur"],
  ["Our matching team is on it", "Notre équipe de jumelage s'en occupe"],
  ["No tutor was available for this request. Our team has been alerted and will contact you within 24 hours with a tutor.", "Aucun tuteur n'était disponible pour cette demande. Notre équipe a été alertée et vous recontactera sous 24 h pour vous proposer un tuteur."],
];

const DOC_TYPES: Array<[string, string]> = [
  ["transcript", "relevé de notes"],
  ["diploma", "diplôme"],
  ["degree", "grade universitaire"],
  ["certificate", "certificat"],
  ["proof of enrollment", "preuve d'inscription"],
  ["document", "document"],
];

const money = (amount: string, currency: string, locale: NotificationLocale) => {
  const n = Number(amount);
  if (!Number.isFinite(n)) return `${amount} ${currency}`;
  try {
    return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: currency.toUpperCase() }).format(n);
  } catch {
    return `${amount} ${currency}`;
  }
};
const doc = (label: string, to: NotificationLocale) => {
  const pair = DOC_TYPES.find(([en, fr]) => en === label || fr === label);
  return pair ? (to === "fr" ? pair[1] : pair[0]) : label;
};

/** Two-way patterns: each side matches its language and renders the other. */
interface Pattern {
  en: RegExp;
  fr: RegExp;
  toFr: (m: RegExpMatchArray) => string;
  toEn: (m: RegExpMatchArray) => string;
}
const PATTERNS: Pattern[] = [
  { en: /^The family you referred has completed its first session\. Your code (\S+) gives you \$(\d+) off your next session\.$/, fr: /^La famille que vous avez parrainée a eu sa première séance\. Votre code (\S+) vous donne (\d+) \$ de rabais sur votre prochaine séance\.$/, toFr: (m) => `La famille que vous avez parrainée a eu sa première séance. Votre code ${m[1]} vous donne ${m[2]} $ de rabais sur votre prochaine séance.`, toEn: (m) => `The family you referred has completed its first session. Your code ${m[1]} gives you $${m[2]} off your next session.` },
  { en: /^(.+) has completed (\d+) sessions\. Your referral bonus will be paid to you soon\.$/, fr: /^(.+) a donné (\d+) séances\. Votre bonus de parrainage vous sera versé bientôt\.$/, toFr: (m) => `${m[1]} a donné ${m[2]} séances. Votre bonus de parrainage vous sera versé bientôt.`, toEn: (m) => `${m[1]} has completed ${m[2]} sessions. Your referral bonus will be paid to you soon.` },
  { en: /^(.+) referred (.+), who has completed (\d+) sessions\. Pay the referral bonus\.$/, fr: /^(.+) a parrainé (.+), qui a donné (\d+) séances\. Versez le bonus de parrainage\.$/, toFr: (m) => `${m[1]} a parrainé ${m[2]}, qui a donné ${m[3]} séances. Versez le bonus de parrainage.`, toEn: (m) => `${m[1]} referred ${m[2]}, who has completed ${m[3]} sessions. Pay the referral bonus.` },
  { en: /^(.+) submitted an application\. Their documents are ready for review\.$/, fr: /^(.+) a soumis une candidature\. Ses documents sont prêts à être examinés\.$/, toFr: (m) => `${m[1]} a soumis une candidature. Ses documents sont prêts à être examinés.`, toEn: (m) => `${m[1]} submitted an application. Their documents are ready for review.` },
  { en: /^(.+) completed the training\. The exam can now be unlocked\.$/, fr: /^(.+) a terminé la formation\. L'examen peut maintenant être débloqué\.$/, toFr: (m) => `${m[1]} a terminé la formation. L'examen peut maintenant être débloqué.`, toEn: (m) => `${m[1]} completed the training. The exam can now be unlocked.` },
  { en: /^(.+) passed the platform exam\. The application is ready for final review\.$/, fr: /^(.+) a réussi l'examen de la plateforme\. La candidature est prête pour la révision finale\.$/, toFr: (m) => `${m[1]} a réussi l'examen de la plateforme. La candidature est prête pour la révision finale.`, toEn: (m) => `${m[1]} passed the platform exam. The application is ready for final review.` },
  { en: /^(.+) uploaded a document that needs a decision\.$/, fr: /^(.+) a déposé un document qui attend une décision\.$/, toFr: (m) => `${m[1]} a déposé un document qui attend une décision.`, toEn: (m) => `${m[1]} uploaded a document that needs a decision.` },
  { en: /^We're not able to move forward with your application at this time\. Reason: ([\s\S]*)$/, fr: /^Nous ne pouvons pas donner suite à votre candidature pour le moment\. Motif : ([\s\S]*)$/, toFr: (m) => `Nous ne pouvons pas donner suite à votre candidature pour le moment. Motif : ${m[1]}`, toEn: (m) => `We're not able to move forward with your application at this time. Reason: ${m[1]}` },
  { en: /^Your tutor account has been suspended\. Reason: ([\s\S]*)$/, fr: /^Votre compte tuteur a été suspendu\. Motif : ([\s\S]*)$/, toFr: (m) => `Votre compte tuteur a été suspendu. Motif : ${m[1]}`, toEn: (m) => `Your tutor account has been suspended. Reason: ${m[1]}` },
  { en: /^Your (.+) was approved\.$/, fr: /^Votre (?:document : )?(.+) a été approuvé\.$/, toFr: (m) => `Votre document : ${doc(m[1], "fr")} a été approuvé.`, toEn: (m) => `Your ${doc(m[1], "en")} was approved.` },
  { en: /^Your (.+) was not accepted\. Reason: ([\s\S]*)$/, fr: /^Votre document : (.+) n'a pas été accepté\. Motif : ([\s\S]*)$/, toFr: (m) => `Votre document : ${doc(m[1], "fr")} n'a pas été accepté. Motif : ${m[2]}`, toEn: (m) => `Your ${doc(m[1], "en")} was not accepted. Reason: ${m[2]}` },
  { en: /^Please resubmit your (.+)\. Reason: ([\s\S]*)$/, fr: /^Merci de renvoyer votre document : (.+)\. Motif : ([\s\S]*)$/, toFr: (m) => `Merci de renvoyer votre document : ${doc(m[1], "fr")}. Motif : ${m[2]}`, toEn: (m) => `Please resubmit your ${doc(m[1], "en")}. Reason: ${m[2]}` },
  { en: /^(\d+) tutor application\(s\) have been waiting for the team for (\d+) days or more\.$/, fr: /^(\d+) candidature\(s\) de tuteur attendent l'équipe depuis (\d+) jours ou plus\.$/, toFr: (m) => `${m[1]} candidature(s) de tuteur attendent l'équipe depuis ${m[2]} jours ou plus.`, toEn: (m) => `${m[1]} tutor application(s) have been waiting for the team for ${m[2]} days or more.` },
  { en: /^Your refund of ([\d.]+) ([A-Za-z]{3}) has been initiated\. Your bank may take several business days to process it\.$/, fr: /^Votre remboursement de (.+) a été lancé\. Votre banque peut prendre quelques jours ouvrables pour le traiter\.$/, toFr: (m) => `Votre remboursement de ${money(m[1], m[2], "fr")} a été lancé. Votre banque peut prendre quelques jours ouvrables pour le traiter.`, toEn: (m) => `Your refund of ${m[1]} has been initiated. Your bank may take several business days to process it.` },
  { en: /^We encountered a problem processing your refund of ([\d.]+) ([A-Za-z]{3})\. We're working to resolve it\.$/, fr: /^Un problème est survenu avec votre remboursement de (.+)\. Nous travaillons à le régler\.$/, toFr: (m) => `Un problème est survenu avec votre remboursement de ${money(m[1], m[2], "fr")}. Nous travaillons à le régler.`, toEn: (m) => `We encountered a problem processing your refund of ${m[1]}. We're working to resolve it.` },
  { en: /^([\d.]+) ([A-Za-z]{3}) has been sent to your account\.$/, fr: /^(.+) a été envoyé sur votre compte\.$/, toFr: (m) => `${money(m[1], m[2], "fr")} a été envoyé sur votre compte.`, toEn: (m) => `${m[1]} has been sent to your account.` },
  { en: /^New message from (.+)$/, fr: /^Nouveau message de (.+)$/, toFr: (m) => `Nouveau message de ${m[1]}`, toEn: (m) => `New message from ${m[1]}` },
  { en: /^(.+)'s tutoring with (.+)$/, fr: /^Tutorat de (.+) avec (.+)$/, toFr: (m) => `Tutorat de ${m[1]} avec ${m[2]}`, toEn: (m) => `${m[1]}'s tutoring with ${m[2]}` },
  { en: /^(.+) could not find an available tutor\. Reach out to them quickly\.$/, fr: /^(.+) n'a pas trouvé de tuteur disponible\. Recontactez-la rapidement\.$/, toFr: (m) => `${m[1]} n'a pas trouvé de tuteur disponible. Recontactez-la rapidement.`, toEn: (m) => `${m[1]} could not find an available tutor. Reach out to them quickly.` },
];

const EN_TO_FR = new Map(EXACT.map(([en, fr]) => [en, fr]));
const FR_TO_EN = new Map(EXACT.map(([en, fr]) => [fr, en]));

/** One sentence (title or body) in the requested language; unknown text is returned as stored. */
export function localizeNotificationSentence(text: string, locale: NotificationLocale): string {
  const trimmed = text.trim();
  if (locale === "fr") {
    const exact = EN_TO_FR.get(trimmed);
    if (exact) return exact;
    for (const pattern of PATTERNS) {
      const m = trimmed.match(pattern.en);
      if (m) return pattern.toFr(m);
    }
    return text;
  }
  const exact = FR_TO_EN.get(trimmed);
  if (exact) return exact;
  for (const pattern of PATTERNS) {
    const m = trimmed.match(pattern.fr);
    if (m) return pattern.toEn(m);
  }
  return text;
}

export function localizeNotification<T extends { title: string; body: string }>(notification: T, locale: NotificationLocale): T {
  return { ...notification, title: localizeNotificationSentence(notification.title, locale), body: localizeNotificationSentence(notification.body, locale) };
}

/** Visual family of a notification (icon and color in the notification center). */
export type NotificationCategory = "booking" | "payment" | "refund" | "session" | "message" | "tutor" | "match" | "alert" | "payout" | "other";

export function notificationCategory(type: string): NotificationCategory {
  if (type.startsWith("payment.refund")) return "refund";
  if (type === "tutor_transfer.completed" || type.startsWith("tutor_referral.")) return "payout";
  if (type.startsWith("family_referral.")) return "payment";
  if (type.startsWith("payment.") || type.startsWith("stripe.")) return "payment";
  if (type.startsWith("booking.")) return "booking";
  if (type.startsWith("session.")) return "session";
  if (type === "message.new") return "message";
  if (type.startsWith("tutor_application.")) return "tutor";
  if (type.startsWith("quickmatch.") || type.startsWith("matching_lead.")) return "match";
  if (type.startsWith("admin_alert.") || type.startsWith("safety_concern.") || type.startsWith("tutor_transfer.") || type.startsWith("tutor_earning.")) return "alert";
  return "other";
}
