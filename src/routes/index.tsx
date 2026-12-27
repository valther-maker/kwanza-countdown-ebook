import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, Leaf, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { openCookieSettings } from "@/components/ConsentManager";
import { trackMetaInitiateCheckout } from "@/lib/meta-pixel";
import portrait from "@/assets/pele-radiante-portrait.jpg";
import {
  checkoutUrl,
  getRemainingSeconds,
  offerDurationSeconds,
  offerDurationMs,
  originalPriceKz,
  inspirationPhotos,
  proofPhotos,
  promoPriceKz,
} from "@/lib/pele-radiante";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Pele Radiante — e-book de beleza natural" },
      {
        name: "description",
        content:
          "Descubra como cuidar da sua pele em 30 dias com o e-book Pele Radiante, dedicado à beleza natural.",
      },
      { property: "og:title", content: "Pele Radiante — beleza natural em 30 dias" },
      {
        property: "og:description",
        content: "Um e-book de beleza natural para acompanhar o cuidado da sua pele.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [remainingSeconds, setRemainingSeconds] = useState(offerDurationSeconds);
  const checkoutStarting = useRef(false);

  const handleCheckoutClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    if (checkoutStarting.current) return;
    checkoutStarting.current = true;

    void trackMetaInitiateCheckout().finally(() => {
      window.location.assign(checkoutUrl);
    });
  };

  useEffect(() => {
    const fallbackDeadline = Date.now() + offerDurationMs;
    let deadline = fallbackDeadline;

    try {
      const savedDeadline = Number(window.localStorage.getItem("pele-radiante-offer-deadline-v2"));
      if (Number.isFinite(savedDeadline) && savedDeadline > Date.now()) {
        deadline = savedDeadline;
      } else {
        deadline = fallbackDeadline;
        window.localStorage.setItem("pele-radiante-offer-deadline-v2", String(fallbackDeadline));
      }
    } catch {
      deadline = fallbackDeadline;
    }

    const updateTimer = () => {
      setRemainingSeconds(getRemainingSeconds(Date.now(), deadline));
    };

    updateTimer();
    const intervalId = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");

  return (
    <main className="sales-page" lang="pt">
      <div className="offer-strip">
        <span className="offer-strip__message">Oferta especial por tempo limitado</span>
        <span className="offer-strip__timer" role="timer" aria-label={`Tempo restante: ${minutes} minutos e ${seconds} segundos`}>
          <span className="offer-strip__label">Termina em</span>
          <span className="offer-strip__digits">{minutes}:{seconds}</span>
        </span>
      </div>

      <header className="sales-header">
        <a className="brand-mark" href="#inicio" aria-label="Pele Radiante — início">
          <span className="brand-mark__icon"><Leaf aria-hidden="true" /></span>
          <span className="brand-mark__wordmark">PELE <span>RADIANTE</span></span>
        </a>
        <span className="sales-header__note">BELEZA NATURAL</span>
      </header>

      <section className="sales-hero" id="inicio" aria-labelledby="sales-title">
        <div className="sales-hero__copy">
          <p className="sales-eyebrow"><Sparkles aria-hidden="true" /> E-BOOK DE BELEZA NATURAL</p>
          <h1 id="sales-title">Descubra como cuidar da sua pele <em>em 30 dias.</em></h1>
          <p className="sales-hero__description">
            Conheça <strong>Pele Radiante</strong>, um e-book dedicado a uma rotina de cuidado com mais carinho e beleza natural.
          </p>

          <div className="sales-price" aria-label={`Preço promocional: ${promoPriceKz.toLocaleString("pt-AO")} kwanzas`}>
            <span className="sales-price__was">Antes: {originalPriceKz.toLocaleString("pt-AO")} Kz</span>
            <span className="sales-price__now">{promoPriceKz.toLocaleString("pt-AO")} <small>Kz</small></span>
            <span className="sales-price__note">Preço promocional</span>
          </div>

          <Button asChild size="lg" className="sales-cta">
            <a href={checkoutUrl} onClick={handleCheckoutClick}>
              Quero o meu e-book <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <p className="sales-hero__checkout">Compra pelo checkout EscalePay</p>
        </div>

        <figure className="sales-hero__portrait">
          <img
            src={portrait}
            alt="Mulher com pele naturalmente radiante, ao lado de plantas verdes"
            width={1200}
            height={1440}
            fetchPriority="high"
          />
          <figcaption><span className="portrait-caption__dot" /> Cuidado natural, todos os dias</figcaption>
        </figure>
      </section>

      <section className="sales-proof" aria-labelledby="proof-title">
        <p className="sales-eyebrow">PROVAS E INSPIRAÇÃO</p>
        <h2 id="proof-title">A sua pele está linda? Deixe-a ainda mais radiante.</h2>
        <p className="sales-proof__description">
          Inspire-se e cuide da sua pele com carinho, um dia de cada vez.
        </p>
        <div className="sales-proof__gallery">
          {[...proofPhotos, ...inspirationPhotos].map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="sales-detail" aria-labelledby="detail-title">
        <p className="sales-eyebrow">PELE RADIANTE</p>
        <h2 id="detail-title">Um cuidado de cada vez.</h2>
        <p className="sales-detail__description">
          Um e-book de beleza natural para acompanhar você numa jornada de cuidado da pele ao longo de 30 dias.
        </p>
        <div className="sales-detail__points">
          <span><Leaf aria-hidden="true" /> Beleza natural</span>
          <span><Sparkles aria-hidden="true" /> 30 dias de cuidado</span>
          <span><ArrowRight aria-hidden="true" /> E-book digital</span>
        </div>
        <Button asChild size="lg" className="sales-cta sales-cta--detail">
          <a href={checkoutUrl} onClick={handleCheckoutClick}>
            Aproveitar por {promoPriceKz.toLocaleString("pt-AO")} Kz <ArrowRight aria-hidden="true" />
          </a>
        </Button>
      </section>

      <footer className="sales-footer">
        <span className="brand-mark__wordmark">PELE <span>RADIANTE</span></span>
        <span>Um convite à beleza natural.</span>
        <nav className="sales-footer__links" aria-label="Informações e privacidade">
          <Button asChild variant="link" size="sm">
            <Link to="/privacidade">Política de privacidade</Link>
          </Button>
          <Button type="button" variant="link" size="sm" onClick={openCookieSettings}>
            Definições de cookies
          </Button>
        </nav>
      </footer>
    </main>
  );
}
