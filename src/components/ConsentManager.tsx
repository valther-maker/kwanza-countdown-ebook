import { useEffect, useRef, useState } from "react";
import { useLocation } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Link } from "@tanstack/react-router";
import { canTrack, needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";
import type { Purpose } from "@/lib/consent";
import { syncMetaPixel } from "@/lib/meta-pixel";

type PanelMode = "notice" | "settings" | null;
const CONSENT_PURPOSES: Purpose[] = ["analytics", "advertising"];
const OPEN_SETTINGS_EVENT = "pele-open-cookie-settings";

export function openCookieSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

function hasGlobalPrivacyControl() {
  return (
    typeof navigator !== "undefined" &&
    (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

export function ConsentManager() {
  const location = useLocation();
  const panelRef = useRef<HTMLElement>(null);
  const [panel, setPanel] = useState<PanelMode>(null);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setGpc(hasGlobalPrivacyControl());
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");

    let active = true;
    void needsAnswer(CONSENT_PURPOSES).then((shouldAsk) => {
      if (active && shouldAsk) setPanel("notice");
    });

    const unsubscribe = onConsentChange(() => {
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
      setGpc(hasGlobalPrivacyControl());
      void syncMetaPixel(location.pathname);
    });

    const onOpenSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setAdvertising(readChoice("advertising") === "granted");
      setPanel("settings");
      void Promise.all([canTrack("analytics"), canTrack("advertising")]).then(
        ([analyticsAllowed, advertisingAllowed]) => {
          setAnalytics(analyticsAllowed);
          setAdvertising(advertisingAllowed);
        },
      );
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpenSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpenSettings);
    };
  }, [location.pathname]);

  useEffect(() => {
    void syncMetaPixel(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (panel) panelRef.current?.focus();
  }, [panel]);

  const save = (analyticsAllowed: boolean, advertisingAllowed: boolean) => {
    saveChoices({
      analytics: analyticsAllowed ? "granted" : "denied",
      advertising: advertisingAllowed ? "granted" : "denied",
    });
    setPanel(null);
  };

  if (!panel) return null;

  const advertisingAllowed = advertising && !gpc;
  const analyticsAllowed = analytics && !gpc;

  return (
    <section
      ref={panelRef}
      className="consent-panel"
      role="region"
      aria-label="Escolhas de privacidade"
      tabIndex={-1}
    >
      <div className="consent-panel__heading">
        <h2>{panel === "notice" ? "As suas escolhas de privacidade" : "Definições de cookies"}</h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="consent-panel__close"
          aria-label="Fechar sem guardar"
          title="Fechar sem guardar"
          onClick={() => setPanel(null)}
        >
          <span aria-hidden="true">×</span>
        </Button>
      </div>

      {gpc && panel === "settings" ? (
        <p className="consent-panel__notice">
          O sinal de privacidade do seu navegador aplica-se. As opções ficam desligadas.
        </p>
      ) : null}

      {panel === "notice" ? (
        <>
          <p className="consent-panel__copy">
            Contamos visitas sem cookies. Se aceitar a análise, também medimos cliques e outras ações.
          </p>
          <p className="consent-panel__copy">
            A medição publicitária usa cookies para contar visitas e inícios de checkout e ajudar a avaliar anúncios.
          </p>
          <div className="consent-panel__actions">
            <Button type="button" variant="outline" onClick={() => save(true, true)} disabled={gpc}>
              Aceitar tudo
            </Button>
            <Button type="button" variant="outline" onClick={() => save(false, false)}>
              Rejeitar tudo
            </Button>
          </div>
          <Button type="button" variant="link" className="consent-panel__settings-link" onClick={() => setPanel("settings")}>
            Definições de cookies
          </Button>
          <Link className="consent-panel__policy-link" to="/privacidade">
            Política de privacidade
          </Link>
        </>
      ) : (
        <>
          <div className="consent-panel__purposes">
            <div className="consent-panel__purpose">
              <div>
                <strong>Necessários</strong>
                <p>Guardam as escolhas e mantêm as funções essenciais do site.</p>
              </div>
              <span className="consent-panel__always">Sempre ativos</span>
            </div>
            <div className="consent-panel__purpose consent-panel__toggle">
              <span>
                <strong>Análise, fornecida pela Lovable</strong>
                <span>Ajuda a medir visitas, cliques e outras ações.</span>
              </span>
              <Switch
                checked={analyticsAllowed}
                onCheckedChange={setAnalytics}
                disabled={gpc}
                aria-label="Permitir análise"
              />
            </div>
            <div className="consent-panel__purpose consent-panel__toggle">
              <span>
                <strong>Publicidade, fornecida pela Meta</strong>
                <span>Permite medir visitas e inícios de checkout para avaliar anúncios.</span>
              </span>
              <Switch
                checked={advertisingAllowed}
                onCheckedChange={setAdvertising}
                disabled={gpc}
                aria-label="Permitir medição publicitária"
              />
            </div>
          </div>
          <div className="consent-panel__actions">
            <Button type="button" variant="outline" onClick={() => save(analytics, advertising)}>
              Guardar escolhas
            </Button>
            <Button type="button" variant="ghost" onClick={() => setPanel(null)}>
              Fechar
            </Button>
          </div>
          <Link className="consent-panel__policy-link" to="/privacidade">
            Política de privacidade
          </Link>
        </>
      )}
    </section>
  );
}