/**
 * Optional on-screen keywords per capsule scene. Each chip pops in when the
 * narrator says its cue word, so the screen underlines what the voice says.
 * `steps` draws them as a connected path instead of pills.
 */
export interface SceneExtra {
  style: "pills" | "steps";
  chips: { fr: { label: string; cue: string }[]; en: { label: string; cue: string }[] };
}

const c = (label: string, cue: string) => ({ label, cue });

export const CAPSULE_EXTRAS: Record<string, Record<number, SceneExtra>> = {
  welcome: {
    1: { style: "pills", chips: { fr: [c("En ligne", "ligne"), c("En personne", "personne")], en: [c("Online", "online"), c("In person", "person")] } },
    2: {
      style: "pills",
      chips: {
        fr: [c("Jumelage", "jumelage"), c("Réservations", "réservations"), c("Paiements", "paiements"), c("Sécurité", "sécurité")],
        en: [c("Matching", "matching"), c("Bookings", "bookings"), c("Payments", "payments"), c("Safety", "safety")],
      },
    },
    3: {
      style: "pills",
      chips: {
        fr: [c("Compétence", "compétence"), c("Sécurité", "sécurité"), c("Fiabilité", "fiabilité")],
        en: [c("Competence", "competence"), c("Safety", "safety"), c("Reliability", "reliability")],
      },
    },
    4: {
      style: "pills",
      chips: { fr: [c("Vos disponibilités", "disponibilités"), c("Accepter ou refuser", "accepter")], en: [c("Your availability", "availability"), c("Accept or decline", "accept")] },
    },
    5: {
      style: "steps",
      chips: {
        fr: [c("Examen", "examen"), c("Documents", "documents"), c("Entrevue", "entrevue"), c("Validation", "validation")],
        en: [c("Exam", "exam"), c("Documents", "documents"), c("Interview", "interview"), c("Approval", "approval")],
      },
    },
    6: {
      style: "pills",
      chips: { fr: [c("Vidéo", "vidéo"), c("Pages interactives", "interactives"), c("Questions", "questions")], en: [c("Video", "video"), c("Interactive pages", "interactive"), c("Questions", "questions")] },
    },
  },
  platform: {
    1: { style: "pills", chips: { fr: [c("Vraie photo", "photo"), c("Titre précis", "titre"), c("Bonnes matières", "matières")], en: [c("Real photo", "photo"), c("Precise headline", "headline"), c("Right subjects", "subjects")] } },
    2: { style: "pills", chips: { fr: [c("Disponibilités à jour", "jour")], en: [c("Up-to-date availability", "date")] } },
    3: { style: "steps", chips: { fr: [c("Demande", "demande"), c("Invitation", "invitons"), c("Le premier accepte", "premier")], en: [c("Request", "request"), c("Invitation", "invite"), c("First to accept", "first")] } },
    4: {
      style: "pills",
      chips: {
        fr: [c("Caméra", "caméra"), c("Micro", "micro"), c("Tableau", "tableau"), c("Partage d'écran", "écran"), c("Parent observateur", "observateur")],
        en: [c("Camera", "camera"), c("Microphone", "microphone"), c("Whiteboard", "whiteboard"), c("Screen sharing", "screen"), c("Parent observing", "observing")],
      },
    },
    5: { style: "pills", chips: { fr: [c("Messagerie FutureTutor", "messagerie")], en: [c("FutureTutor messaging", "messaging")] } },
    6: { style: "steps", chips: { fr: [c("Rémunération affichée", "affichée"), c("Acceptation", "acceptiez"), c("Versement Stripe", "stripe")], en: [c("Pay shown", "shown"), c("You accept", "accept"), c("Stripe payout", "stripe")] } },
    7: { style: "pills", chips: { fr: [c("1 à 5 étoiles", "étoiles"), c("Visible sur votre profil", "profil")], en: [c("1 to 5 stars", "stars"), c("Shown on your profile", "profile")] } },
  },
  safety: {
    0: { style: "pills", chips: { fr: [c("La sécurité d'abord", "sécurité")], en: [c("Safety first", "safety")] } },
    1: { style: "pills", chips: { fr: [c("Éducatif", "éducatifs"), c("Professionnel", "professionnels")], en: [c("Educational", "educational"), c("Professional", "professional")] } },
    2: { style: "pills", chips: { fr: [c("Canaux FutureTutor", "canaux"), c("Jamais de secret", "secret")], en: [c("FutureTutor channels", "channels"), c("Never a secret", "secret")] } },
    3: { style: "pills", chips: { fr: [c("Ne jamais demander", "demander"), c("Moins de 25 $ : accepté", "25"), c("Au-delà : refusé", "refuse")], en: [c("Never ask", "ask"), c("Under $25: accepted", "25"), c("Above: declined", "decline")] } },
    4: { style: "pills", chips: { fr: [c("Signaler sans attendre", "signalez"), c("Danger : appeler les secours", "secours")], en: [c("Report right away", "report"), c("Danger: call emergency services", "emergency")] } },
    5: { style: "pills", chips: { fr: [c("Obligation légale en plus", "loi")], en: [c("Legal duty too", "law")] } },
    6: { style: "pills", chips: { fr: [c("Confidentiel", "confidentiel")], en: [c("Confidential", "confidential")] } },
  },
  pedagogy: {
    0: { style: "steps", chips: { fr: [c("Écouter", "écouter"), c("Un objectif clair", "objectif")], en: [c("Listen", "listening"), c("One clear goal", "goal")] } },
    1: { style: "steps", chips: { fr: [c("Concret", "concret"), c("Représentation", "représentation"), c("Abstrait", "abstrait")], en: [c("Concrete", "concrete"), c("Picture", "picture"), c("Abstract", "abstract")] } },
    2: { style: "pills", chips: { fr: [c("Questions ouvertes", "ouvertes"), c("Temps pour réfléchir", "réfléchir"), c("L'élève pratique", "travaille")], en: [c("Open questions", "open"), c("Time to think", "think"), c("The student practises", "does")] } },
    3: { style: "pills", chips: { fr: [c("Effort", "effort"), c("Stratégie", "stratégie"), c("Aucune note garantie", "garantir")], en: [c("Effort", "effort"), c("Strategy", "strategy"), c("No grade guaranteed", "guarantee")] } },
  },
  online: {
    0: { style: "pills", chips: { fr: [c("Connexion stable", "connexion"), c("Caméra", "caméra"), c("Micro", "micro"), c("Casque", "casque")], en: [c("Stable connection", "connection"), c("Camera", "camera"), c("Microphone", "microphone"), c("Headset", "headset")] } },
    1: { style: "pills", chips: { fr: [c("Endroit calme", "calme"), c("Éclairé de face", "éclairé"), c("Rien de personnel", "personnel")], en: [c("Quiet place", "quiet"), c("Lit from the front", "lit"), c("Nothing personal", "personal")] } },
    2: { style: "steps", chips: { fr: [c("Fermer le privé", "fermez"), c("Partager une fenêtre", "fenêtre")], en: [c("Close private items", "close"), c("Share one window", "window")] } },
    3: { style: "pills", chips: { fr: [c("Aucun enregistrement", "enregistrement")], en: [c("No recording", "recording")] } },
    4: { style: "pills", chips: { fr: [c("Présence honnête", "honnêtement"), c("Retard : messagerie", "messagerie")], en: [c("Honest attendance", "honestly"), c("Late: messaging", "messaging")] } },
  },
  families: {
    0: { style: "steps", chips: { fr: [c("Ce que vous avez observé", "observé"), c("La prochaine étape", "prochaine")], en: [c("What you observed", "observed"), c("The next step", "next")] } },
    1: { style: "pills", chips: { fr: [c("Expliquer", "expliquez"), c("Exemples", "exemples"), c("Commenter", "commentez"), c("Jamais de travail noté", "noté")], en: [c("Explain", "explain"), c("Examples", "examples"), c("Comment", "comment"), c("Never graded work", "graded")] } },
    2: { style: "pills", chips: { fr: [c("Familles FutureTutor : sur la plateforme", "plateforme"), c("Vos propres clients", "propres")], en: [c("FutureTutor families: on the platform", "platform"), c("Your own clients", "own")] } },
  },
  policies: {
    0: { style: "pills", chips: { fr: [c("En avance", "avance"), c("Présence honnête", "honnêtement"), c("Retard : messagerie", "messagerie")], en: [c("Early", "early"), c("Honest attendance", "honestly"), c("Late: messaging", "messaging")] } },
    1: { style: "pills", chips: { fr: [c("Seulement si nécessaire", "nécessité"), c("Le plus tôt possible", "tôt")], en: [c("Only when necessary", "necessary"), c("As early as possible", "early")] } },
    2: { style: "pills", chips: { fr: [c("Versements Stripe", "stripe"), c("Vos revenus", "revenus"), c("TPS/TVH", "tps")], en: [c("Stripe payouts", "stripe"), c("Your income", "income"), c("GST/HST", "gst")] } },
  },
};
