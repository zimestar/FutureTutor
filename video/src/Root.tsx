import { Composition } from "remotion";
import { Capsule, calculateCapsuleMetadata } from "./capsule/Capsule";
import { Ad, calculateAdMetadata } from "./ads/Ad";
import { StyleFrames } from "./ads2/StyleFrames";

/** TUTOR-CAPSULE2 — one composition per training module and language: Capsule-<slug>-<locale>. */
const SLUGS = ["welcome", "platform", "safety", "pedagogy", "online", "families", "policies"];

export function Root() {
  return (
    <>
      {SLUGS.flatMap((slug) =>
        (["fr", "en"] as const).map((locale) => (
          <Composition
            key={`${slug}-${locale}`}
            id={`Capsule-${slug}-${locale}`}
            component={Capsule}
            defaultProps={{ slug, locale, manifest: null }}
            calculateMetadata={calculateCapsuleMetadata}
            durationInFrames={300}
            fps={30}
            width={1920}
            height={1080}
          />
        ))
      )}
      <Composition id="Ads2-StyleFrames" component={StyleFrames} durationInFrames={4} fps={30} width={1920} height={1080} />
      {/* ADS1 — promotional videos: Ad-<tutors|parents>-<locale>. */}
      {(["tutors", "parents", "tutors2", "parents2"] as const).flatMap((ad) =>
        (["fr"] as const).map((locale) => (
          <Composition
            key={`ad-${ad}-${locale}`}
            id={`Ad-${ad}-${locale}`}
            component={Ad}
            defaultProps={{ ad, locale, manifest: null }}
            calculateMetadata={calculateAdMetadata}
            durationInFrames={300}
            fps={30}
            width={1920}
            height={1080}
          />
        ))
      )}
    </>
  );
}
