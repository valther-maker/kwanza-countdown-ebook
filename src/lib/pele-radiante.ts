export const checkoutUrl = "https://checkout.escalepay.com/2469607";
export const originalPriceKz = 16000;
export const promoPriceKz = 6997;
export const offerDurationSeconds = 30 * 60;
export const offerDurationMs = offerDurationSeconds * 1000;

export function getRemainingSeconds(nowMs: number, deadlineMs: number): number {
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}