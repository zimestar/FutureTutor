import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ db: {} }));
import { ceoSenderAddress, sendDueTutorCeoWelcomeEmails } from "./tutorCeoWelcome";

describe("TUTOR-WELCOME1 sender and switch", () => {
  it("sends as the CEO from the verified FutureTutor address", () => {
    expect(ceoSenderAddress("FutureTutor <hello@futuretutor.ca>")).toBe("Hamed Orou Zime · FutureTutor <hello@futuretutor.ca>");
    expect(ceoSenderAddress("hello@futuretutor.ca")).toBe("Hamed Orou Zime · FutureTutor <hello@futuretutor.ca>");
  });

  it("does nothing until the owner turns it on", async () => {
    delete process.env.TUTOR_CEO_WELCOME_EMAIL;
    await expect(sendDueTutorCeoWelcomeEmails()).resolves.toEqual({ enabled: false, due: 0, sent: 0, failed: 0 });
  });
});
