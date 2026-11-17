import { describe, expect, it } from "vitest";

import {
  getRemainingSeconds,
  inspirationPhotos,
  offerDurationSeconds,
  originalPriceKz,
  proofPhotos,
  promoPriceKz,
} from "@/lib/pele-radiante";

describe("Pele Radiante offer", () => {
  it("uses the requested original price of 16,000 Kz and promotional price of 7,150 Kz", () => {
    expect(originalPriceKz).toBe(16000);
    expect(promoPriceKz).toBe(7150);
  });

  it("starts with a 30-minute countdown and never shows time below zero", () => {
    expect(offerDurationSeconds).toBe(1800);
    expect(getRemainingSeconds(0, 30 * 60 * 1000)).toBe(1800);
    expect(getRemainingSeconds(30 * 60 * 1000 + 1000, 30 * 60 * 1000)).toBe(0);
  });

  it("includes all six provided photos in the proof gallery", () => {
    expect(proofPhotos).toHaveLength(6);
    expect(inspirationPhotos).toHaveLength(4);
  });
});