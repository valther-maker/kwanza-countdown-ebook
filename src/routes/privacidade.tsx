import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { openCookieSettings } from "@/components/ConsentManager";

export const Route = createFileRoute("/privacidade")({
  component: PrivacyPolicy,
  head: () => ({
    meta: [
      { title: "Privacidade — Pele Radiante" },
      {
        name: "description",
        content: "Saiba como a página Pele Radiante mede visitas e respeita as suas escolhas de privacidade.",
      },
      { property: "og:title", content: "Privacidade — Pele Radiante" },
      {
        property: "og:description",
        content: "Informações sobre medição de visitas, cookies e as escolhas de privacidade nesta página.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function PrivacyPolicy() {
  return (
    <main className="sales-page privacy-page" lang="pt">
      <header className="sales-header privacy-page__header">
        <Link className="brand-mark" to="/" aria-label="Pele Radiante — voltar à página principal">
          <span className="brand-mark__wordmark">PELE <span>RADIANTE</span></span>
        </Link>
        <Button asChild variant="outline" size="sm">
          <Link to="/"><ArrowLeft aria-hidden="true" /> Voltar à página</Link>
        </Button>
      </header>

      <article className="privacy-content">
        <p className="sales-eyebrow">PRIVACIDADE</p>
        <h1>Como a página mede visitas</h1>
        <p>
          Esta página usa medição de visitas para compreender o funcionamento do site e, quando permitido,
          avaliar anúncios. As escolhas podem ser alteradas a qualquer momento em “Definições de cookies”.
        </p>

        <section>
          <h2>Medição do site</h2>
          <p>
            A Lovable regista páginas visitadas, origem da visita, país, navegador, tipo de aparelho, duração,
            velocidade de carregamento e erros. Esta contagem de visitas acontece sem cookies. Cliques e outras
            ações ficam sujeitos à sua escolha de análise.
          </p>
        </section>

        <section>
          <h2>Medição publicitária</h2>
          <p>
            Com a medição publicitária permitida, o Pixel da Meta pode receber o endereço desta página e dados
            técnicos do navegador e aparelho para registar visitas e quando alguém inicia o checkout EscalePay,
            ajudando a avaliar anúncios. O evento de compra ainda não é enviado: só será ativado depois de uma
            confirmação segura do pagamento pela EscalePay. Não são enviados dados de formulário.
          </p>
          <p>
            A Meta é a destinatária desta medição e trata os dados segundo a sua própria política de privacidade.
            O Pixel pode guardar cookies publicitários e a Meta pode usar a visita para medir anúncios e, conforme
            as definições da conta, criar públicos para anúncios.
            <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">
              Consultar a política de privacidade da Meta
            </a>.
          </p>
        </section>

        <section>
          <h2>Escolhas e alterações</h2>
          <p>
            Nas regiões com escolha de consentimento, a medição publicitária só começa após aceitação. Noutras
            regiões, pode funcionar por defeito até ser recusada. Um sinal de privacidade do navegador e uma
            recusa desligam a medição publicitária. A escolha é guardada neste navegador; pode ser alterada em
            Definições de cookies.
          </p>
          <p>
            A página guarda a escolha, a data, o tipo de consentimento e a versão do aviso neste navegador; não
            guarda nomes ou dados de compra nesse registo. As respostas podem ser pedidas novamente após 365 dias
            quando aceites ou 183 dias quando recusadas.
          </p>
          <Button type="button" variant="outline" onClick={openCookieSettings}>
            Definições de cookies
          </Button>
        </section>

        <p className="privacy-content__note">
          As regras de privacidade variam conforme o país. Confirme as regras aplicáveis aos seus visitantes com
          um profissional que conheça a legislação local.
        </p>
      </article>
    </main>
  );
}