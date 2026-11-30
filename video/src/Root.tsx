import { Composition } from "remotion";
import { Capsule, calculateCapsuleMetadata } from "./capsule/Capsule";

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
    </>
  );
}
