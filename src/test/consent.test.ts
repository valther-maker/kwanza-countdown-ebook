import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  Reflect.deleteProperty(navigator, "globalPrivacyControl");
});

afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(navigator, "globalPrivacyControl");
});

async function loadConsent(country: string) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      text: async () => `h=${window.location.hostname}\nloc=${country}\n`,
    }),
  );
  return import("@/lib/consent");
}

describe("advertising consent", () => {
  it("requires advertising permission in a consent region and honors a later refusal", async () => {
    const consent = await loadConsent("PT");

    expect(await consent.canTrack("advertising")).toBe(false);
    consent.saveChoices({ advertising: "granted" });
    expect(await consent.canTrack("advertising")).toBe(true);
    consent.saveChoices({ advertising: "denied" });
    expect(await consent.canTrack("advertising")).toBe(false);
  });

  it("allows ordinary tracking by default outside consent regions", async () => {
    const consent = await loadConsent("US");

    expect(await consent.canTrack("advertising")).toBe(true);
  });

  it("blocks advertising when the browser sends Global Privacy Control", async () => {
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    const consent = await loadConsent("US");
    consent.saveChoices({ advertising: "granted" });

    expect(await consent.canTrack("advertising")).toBe(false);
  });
});