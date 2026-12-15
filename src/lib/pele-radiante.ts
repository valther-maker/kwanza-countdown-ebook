import proofPhoto01 from "@/assets/pele_antes_depois_01.jpg.asset.json";
import proofPhoto02 from "@/assets/pele_antes_depois_02.jpg.asset.json";
import proofPhoto03 from "@/assets/pele_antes_depois_03.jpg.asset.json";
import proofPhoto04 from "@/assets/pele_antes_depois_04.jpg.asset.json";
import proofPhoto05 from "@/assets/pele_antes_depois_05.jpg.asset.json";
import proofPhoto06 from "@/assets/pele_antes_depois_06.jpg.asset.json";
import portraitPhoto01 from "@/assets/pele-galeria-retrato-01.jpg.asset.json";
import portraitPhoto02 from "@/assets/pele-galeria-retrato-02.jpg.asset.json";
import portraitPhoto03 from "@/assets/pele-galeria-retrato-03.jpg.asset.json";
import portraitPhoto04 from "@/assets/pele-galeria-retrato-04.jpg.asset.json";

export const checkoutUrl = "https://checkout.escalepay.com/2469607";
export const originalPriceKz = 16000;
export const promoPriceKz = 7157;
export const checkoutCurrency = "AOA";
export const offerDurationSeconds = 30 * 60;
export const offerDurationMs = offerDurationSeconds * 1000;
export const proofPhotos = [
  { src: proofPhoto01.url, alt: "Comparação de pele antes e depois, em close-up" },
  { src: proofPhoto02.url, alt: "Duas fotografias de perfil mostrando a pele antes e depois" },
  { src: proofPhoto03.url, alt: "Comparação antes e depois da pele, com texto na imagem" },
  { src: proofPhoto04.url, alt: "Comparação antes e depois do contorno dos olhos" },
  { src: proofPhoto05.url, alt: "Comparação de rosto antes e depois" },
  { src: proofPhoto06.url, alt: "Comparação antes e depois do cuidado da pele" },
];
export const inspirationPhotos = [
  { src: portraitPhoto01.url, alt: "Mulher sorridente com cabelo cacheado natural" },
  { src: portraitPhoto02.url, alt: "Mulher sorridente tocando suavemente o rosto" },
  { src: portraitPhoto03.url, alt: "Retrato de mulher com cabelo escuro e beleza natural" },
  { src: portraitPhoto04.url, alt: "Mulher a aproveitar a luz do sol no rosto" },
];

export function getRemainingSeconds(nowMs: number, deadlineMs: number): number {
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}