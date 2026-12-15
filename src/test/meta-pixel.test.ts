import { beforeEach, describe, expect, it, vi } from "vitest";

const { canTrackMock } = vi.hoisted(() => ({ canTrackMock: vi.fn() }));

vi.mock("@/lib/consent", () => ({ canTrack: canTrackMock }));

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  Reflect.deleteProperty(window, "fbq");
  Reflect.deleteProperty(window, "_fbq");
  document.head.innerHTML = "";
});

describe("Meta checkout event", () => {
  it("sends InitiateCheckout with numeric 7,157 AOA only when advertising is permitted", async () => {
    canTrackMock.mockResolvedValue(true);
    const { trackMetaInitiateCheckout } = await import("@/lib/meta-pixel");

    await expect(trackMetaInitiateCheckout()).resolves.toBe(true);

    expect(window.fbq?.queue).toContainEqual([
      "track",
      "InitiateCheckout",
      { value: 7157, currency: "AOA" },
    ]);
    expect(typeof window.fbq?.queue?.find((call) => call[1] === "InitiateCheckout")?.[2]).toBe(
      "object",
    );
    expect(
      (window.fbq?.queue?.find((call) => call[1] === "InitiateCheckout")?.[2] as { value: unknown })
        .value,
    ).toEqual(expect.any(Number));
    expect(window.fbq?.queue?.some((call) => call[1] === "Purchase")).toBe(false);
  });

  it("does not load or send advertising events when advertising is denied", async () => {
    canTrackMock.mockResolvedValue(false);
    const { trackMetaInitiateCheckout } = await import("@/lib/meta-pixel");

    await expect(trackMetaInitiateCheckout()).resolves.toBe(false);

    expect(window.fbq).toBeUndefined();
    expect(document.querySelector('script[data-pele-meta-pixel="true"]')).toBeNull();
  });
});