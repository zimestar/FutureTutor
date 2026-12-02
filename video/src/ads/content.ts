/**
 * ADS1 — the two promotional videos (tutors; parents & students): voice-over
 * lines per scene, voices and music. Shared by scripts/build-ad.ts (audio) and
 * the Remotion compositions (src/ads). Every claim mirrors copy already
 * published on futuretutor.ca (tutorLanding / homePremium messages).
 */
export type AdId = "tutors" | "parents" | "tutors2" | "parents2" | "tutors3" | "parents3";
export type AdLocale = "fr" | "en";

export interface AdScene {
  id: string;
  line: Record<AdLocale, string>;
}

export interface AdDefinition {
  id: AdId;
  voice: Record<AdLocale, { name: string; voiceId: string }>;
  musicPrompt: string;
  scenes: AdScene[];
  /** Optional overrides (ADS3): TTS model, voice settings and pacing. */
  model?: string;
  voiceSettings?: Record<string, number | boolean>;
  pacing?: { intro: number; lead: number; tail: number; outroHold: number; fps: number };
}

/** Voice settings validated on the casting samples (2026-12-01). */
export const AD_VOICE_SETTINGS = { stability: 0.42, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true, speed: 1.02 } as const;
export const AD_MODEL_ID = "eleven_multilingual_v2";

/** Pacing (seconds), shared by the audio build and the compositions. */
export const AD_PACING = { intro: 0.3, lead: 0.2, tail: 0.35, outroHold: 2.6, fps: 30 } as const;

const LEO = { name: "Léo - Gentle and Enthusiastic (QC)", voiceId: "2dxaXwaYxEEIDjoHj0V4" };
const AUDREY = { name: "Audrey - Energetic Commercial", voiceId: "McVZB9hVxVSk3Equu8EH" };
const ERIC = { name: "Eric - Smooth, Trustworthy", voiceId: "cjVigY5qzO86Huf0OWal" };
const BELLA = { name: "Bella - Professional, Bright, Warm", voiceId: "hpp4J3VqNfWAUOO0d1Us" };

export const ADS = {} as Record<AdId, AdDefinition>;
Object.assign(ADS, {
  // v2 entries are assigned below

  tutors: {
    id: "tutors",
    voice: { fr: LEO, en: ERIC },
    musicPrompt:
      "Upbeat modern pop-electronic track for a tech brand commercial. Bright plucked synths, warm bass, punchy but clean drums, " +
      "claps, 118 BPM, confident, inspiring and optimistic. Starts light, grows steadily and lands on a big uplifting final chorus. " +
      "Instrumental only, leaves space for a voice-over, clean ending.",
    scenes: [
      { id: "hook", line: { fr: "Vous maîtrisez une matière? Vous aimez expliquer?", en: "Do you know your subject inside out? Do you love explaining it?" } },
      { id: "promise", line: { fr: "Devenez tuteur sur FutureTutor, la plateforme canadienne de tutorat en ligne.", en: "Become a tutor on FutureTutor, the Canadian online tutoring platform." } },
      { id: "schedule", line: { fr: "Choisissez vos horaires, sans minimum d'heures.", en: "You choose your hours. No minimum." } },
      { id: "demand", line: { fr: "Les familles viennent à vous, et les demandes arrivent directement sur votre téléphone.", en: "Families come to you: your profile is visible, and Quick Match requests land right on your phone." } },
      { id: "classroom", line: { fr: "Enseignez dans notre classe virtuelle : vidéo, tableau blanc et Ika, l'assistant IA. Rien à installer.", en: "You teach in our virtual classroom: video, a shared whiteboard and Ika, the AI assistant. Nothing to install." } },
      { id: "earnings", line: { fr: "De 22 à 39 dollars de l'heure selon le niveau, avec quatre paliers pour progresser.", en: "From 22 to 39 dollars an hour depending on the level… and four tiers to grow your pay." } },
      { id: "payouts", line: { fr: "Après chaque séance, vous êtes payé automatiquement.", en: "After every session, your payout goes to your bank account automatically." } },
      { id: "training", line: { fr: "Formation offerte, et une équipe à vos côtés dès la première séance.", en: "Training is free, and our team supports you from your very first session." } },
      { id: "cta", line: { fr: "FutureTutor. Enseignez ce que vous aimez, à votre rythme. Inscrivez-vous sur futuretutor point C.A.", en: "FutureTutor. Teach what you love, at your own pace. Create your profile in minutes at futuretutor dot C.A." } },
    ],
  },
  parents: {
    id: "parents",
    voice: { fr: AUDREY, en: BELLA },
    musicPrompt:
      "Warm, uplifting modern pop for a family brand commercial. Acoustic guitar, soft piano, light synth pads, gentle claps and finger snaps, " +
      "110 BPM, optimistic, reassuring and heartfelt. Starts intimate, opens up in the middle and builds to a confident, joyful ending. " +
      "Instrumental only, leaves space for a voice-over, clean ending.",
    scenes: [
      { id: "hook", line: { fr: "Votre enfant bloque en maths? Les devoirs tournent à la bataille?", en: "Is your child stuck in math? Is homework turning into a battle?" } },
      { id: "search", line: { fr: "Avec FutureTutor, trouvez le bon tuteur en quelques minutes.", en: "With FutureTutor, find the right tutor in minutes." } },
      { id: "trust", line: { fr: "Chaque tuteur est vérifié avant d'être publié : diplômes, formation, examen et entrevue.", en: "Every tutor is vetted before going live: credentials, training, an exam and an interview with our team." } },
      { id: "price", line: { fr: "Le prix s'affiche avant de payer, dès 32 dollars de l'heure. Sans abonnement.", en: "The exact price shows before you pay, from 32 dollars an hour. No subscription, and payment is secure." } },
      { id: "classroom", line: { fr: "Les séances se donnent en ligne, directement dans le navigateur. Rien à installer.", en: "Sessions happen in our virtual classroom, right in the browser. Nothing to install." } },
      { id: "report", line: { fr: "Après chaque séance, vous recevez un compte rendu : notions travaillées, compréhension, devoirs et prochaine étape.", en: "After every session, you get a report: topics covered, understanding, homework and next steps." } },
      { id: "family", line: { fr: "Vos enfants, les réservations, les messages : tout est réuni dans votre espace famille…", en: "Your kids, your bookings, your messages with the tutor: everything in one family space…" } },
      { id: "phone", line: { fr: "…et les rappels arrivent sur votre téléphone.", en: "…and reminders come straight to your phone." } },
      { id: "cta", line: { fr: "FutureTutor. La bonne personne change tout. Trouvez votre tuteur sur futuretutor point C.A.", en: "FutureTutor. The right person changes everything. Find your tutor at futuretutor dot C.A." } },
    ],
  },
});

const EN_TODO = "";
const v2 = (fr: string): Record<AdLocale, string> => ({ fr, en: EN_TODO });

/** ADS2 — 100 % vector films (owner-validated scripts, 2026-12-02; tutoiement for tutors). */
ADS.tutors2 = {
  id: "tutors2",
  voice: { fr: LEO, en: ERIC },
  musicPrompt:
    "Cinematic modern electronic track for a premium tech brand film. Deep pulsing bass, crisp minimal drums, shimmering arpeggiated synths, " +
    "122 BPM, confident and inspiring, dark and elegant. Clear build with a strong drop around the middle and a bright uplifting final hit. " +
    "Instrumental only, leaves space for a voice-over, clean ending.",
  scenes: [
    { id: "hook", line: v2("Tu maîtrises une matière? Elle a de la valeur.") },
    { id: "reveal", line: v2("Avec FutureTutor, enseigne en ligne à des élèves partout au Canada.") },
    { id: "schedule", line: v2("Tes horaires. Ton rythme. Aucun minimum.") },
    { id: "request", line: v2("Les demandes arrivent sur ton téléphone. Un toucher, c'est réservé.") },
    { id: "earnings", line: v2("De 22 à 39 dollars de l'heure, et ça monte avec ton expérience.") },
    { id: "payout", line: v2("Payé automatiquement, après chaque séance.") },
    { id: "cta", line: v2("FutureTutor. Enseigne ce que tu aimes.") },
  ],
};
ADS.parents2 = {
  id: "parents2",
  voice: { fr: AUDREY, en: BELLA },
  musicPrompt:
    "Bright, warm, uplifting modern pop for a premium family brand film. Plucked acoustic guitar, airy piano, soft synth pads, claps and finger snaps, " +
    "112 BPM, optimistic, reassuring and joyful, light and elegant. Gentle start, opens up quickly, confident happy ending. " +
    "Instrumental only, leaves space for a voice-over, clean ending.",
  scenes: [
    { id: "hook", line: v2("Les devoirs, c'est la bataille?") },
    { id: "reveal", line: v2("FutureTutor trouve la bonne personne pour votre enfant.") },
    { id: "trust", line: v2("Des tuteurs vérifiés : diplômes, formation, examen, entrevue.") },
    { id: "price", line: v2("Le prix affiché avant de payer. Sans abonnement.") },
    { id: "classroom", line: v2("Des séances en ligne, avec tableau blanc. Rien à installer.") },
    { id: "report", line: v2("Et après chaque séance, vous recevez un compte rendu.") },
    { id: "cta", line: v2("FutureTutor. La bonne personne change tout.") },
  ],
};

/** ADS3 — "One Line" films, English first (Edmonton launch). Owner-validated 2026-12-02: concept, voices Jenna & Erik, 16:9 + 9:16. */
const JENNA = { name: "Jenna - Warm, Relatable and Articulate (CA)", voiceId: "TgnhEILA8UwUqIMi20rp" };
const ERIK = { name: "Erik - Natural Easygoing Millenial (CA)", voiceId: "Fz7HYdHHCP1EF1FLn46C" };
const bi = (fr: string, en: string): Record<AdLocale, string> => ({ fr, en });
const ADS3_COMMON = {
  model: "eleven_v4",
  voiceSettings: { stability: 0.5, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true },
  pacing: { intro: 0.6, lead: 0.25, tail: 0.6, outroHold: 3.2, fps: 30 },
};
ADS.parents3 = {
  id: "parents3",
  voice: { fr: JENNA, en: JENNA }, // FR voice validated by owner 2026-12-02
  ...ADS3_COMMON,
  musicPrompt:
    "Warm, intimate, premium piano-led instrumental for a heartfelt brand film. Felt piano motif, soft strings, subtle warm pulse, " +
    "gentle hand percussion entering after fifteen seconds, 96 BPM, tender and hopeful at first, opening up to an uplifting, confident ending. " +
    "No vocals, leaves space for a voice-over, clean ending.",
  scenes: [
    { id: "wall", line: bi("Chaque enfant finit par frapper un mur. Un chapitre qui ne passe pas. Des devoirs qui tournent à la bataille.", "Every kid hits a wall. A chapter that won't click. A night of homework that turns into a fight.") },
    { id: "turn", line: bi("Parfois, il suffit de la bonne personne.", "Sometimes, all it takes is the right person.") },
    { id: "connect", line: bi("Future Tutor met votre enfant en contact avec un tuteur vérifié, en direct et en ligne.", "FutureTutor connects your child with a vetted tutor, live and online.") },
    { id: "trust", line: bi("Chaque tuteur est vérifié : diplômes, formation, examen et entrevue.", "Every tutor is checked: credentials, training, an exam, and an interview.") },
    { id: "price", line: bi("Vous voyez le prix avant de réserver. Sans abonnement.", "You see the price before you book. No subscription.") },
    { id: "classroom", line: bi("Les séances se déroulent directement dans le navigateur, avec un tableau blanc partagé. Rien à installer.", "Sessions happen right in the browser, with a shared whiteboard. Nothing to install.") },
    { id: "report", line: bi("Après chaque séance, vous recevez un court compte rendu : ce qui a été travaillé, et la suite.", "After every session, you get a short report: what they worked on, and what comes next.") },
    { id: "growth", line: bi("La confiance se construit, une séance à la fois.", "Confidence is built one session at a time.") },
    { id: "cta", line: bi("Future Tutor. La bonne personne change tout.", "FutureTutor. The right person changes everything.") },
  ],
};
ADS.tutors3 = {
  id: "tutors3",
  voice: { fr: ERIK, en: ERIK }, // FR voice validated by owner 2026-12-02
  ...ADS3_COMMON,
  musicPrompt:
    "Modern, minimal, premium electronic instrumental for a tech brand film. Clean plucked synth motif, warm sub bass, airy pads, " +
    "a crisp minimal beat entering after eight seconds, 104 BPM, focused, confident and optimistic, building gradually to a bright uplifting finale. " +
    "No vocals, leaves space for a voice-over, clean ending.",
  scenes: [
    { id: "hook", line: bi("Tu as passé des années à apprendre ce que beaucoup trouvent difficile.", "You've spent years learning what most people find hard.") },
    { id: "turn", line: bi("Et si ça pouvait te rapporter de l'argent, et changer l'année de quelqu'un d'autre?", "What if it could earn you money, and change someone else's year?") },
    { id: "reveal", line: bi("Future Tutor, c'est là que les élèves de partout au Canada trouvent leur tuteur.", "FutureTutor is where students across Canada find their tutor.") },
    { id: "schedule", line: bi("Tu choisis tes heures. Entre deux cours, le soir, la fin de semaine. Aucun minimum.", "You pick your hours. Between classes, evenings, weekends. No minimum.") },
    { id: "request", line: bi("Les demandes arrivent sur ton téléphone. Un toucher, et c'est réservé.", "Requests land on your phone. One tap, and it's booked.") },
    { id: "classroom", line: bi("Tu enseignes dans notre classe virtuelle, tableau blanc intégré. Rien à installer.", "You teach in our virtual classroom, whiteboard built in. Nothing to install.") },
    { id: "earnings", line: bi("De vingt-deux à trente-neuf dollars de l'heure, et ton tarif augmente avec l'expérience.", "Earn twenty-two to thirty-nine dollars an hour, and your rate grows with experience.") },
    { id: "payout", line: bi("Tu es payé automatiquement après chaque séance.", "You're paid automatically after every session.") },
    { id: "support", line: bi("Formation gratuite, et une équipe derrière toi dès le premier jour.", "Free training, and a team behind you from day one.") },
    { id: "cta", line: bi("Future Tutor. Enseigne ce que tu sais.", "FutureTutor. Teach what you know.") },
  ],
};

/** Shared sound effects (ElevenLabs sound generation), generated once. */
export const AD_SFX: Record<string, { prompt: string; seconds: number }> = {
  whoosh: { prompt: "Fast clean cinematic whoosh transition, airy and modern, for motion graphics", seconds: 0.9 },
  swoosh: { prompt: "Soft airy swoosh, gentle and smooth motion graphics transition", seconds: 1.0 },
  pop: { prompt: "Short soft bubbly UI pop, clean and satisfying, modern app interface", seconds: 0.5 },
  click: { prompt: "Crisp single mouse click on a modern laptop trackpad", seconds: 0.5 },
  notify: { prompt: "Pleasant modern smartphone notification chime, two bright clean notes", seconds: 1.0 },
  success: { prompt: "Bright positive success chime with a subtle sparkle, payment confirmed", seconds: 1.3 },
  riser: { prompt: "Short cinematic airy synth riser building into a reveal", seconds: 2.0 },
  impact: { prompt: "Deep soft cinematic impact boom with a shimmering sparkle tail, logo reveal", seconds: 2.4 },
  tick: { prompt: "Soft digital counter ticking up quickly, numbers rolling in an app, clean", seconds: 1.4 },
  shimmer: { prompt: "Light magical shimmer sparkle, short and clean", seconds: 1.0 },
  draw: { prompt: "Soft felt-tip pen gliding smoothly on paper, drawing one long clean line, gentle and quiet", seconds: 1.6 },
  scribble: { prompt: "Pencil scribbling quickly and messily on paper, frustrated scribble, short", seconds: 1.4 },
  air: { prompt: "Very soft airy cinematic camera move whoosh, subtle and elegant", seconds: 1.2 },
};
