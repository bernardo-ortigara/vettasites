import { SITE_ORIGIN } from "../../lib/site";
import { VETTA } from "../../lib/vetta";
import { faqs } from "../content";

export default function JsonLd() {
  const base = SITE_ORIGIN;
  const telefone = VETTA.whatsapp ? `+${VETTA.whatsapp}` : undefined;

  const organizacao = {
    "@type": "Organization",
    "@id": `${base}/#organizacao`,
    name: VETTA.nome,
    legalName: VETTA.razaoSocial || undefined,
    url: base,
    logo: `${base}/assets/media/logo/vetta-horizontal.png`,
    slogan: VETTA.slogan,
    email: VETTA.email || undefined,
    telephone: telefone,
    sameAs: [VETTA.instagram].filter(Boolean)
  };

  const servico = {
    "@type": "ProfessionalService",
    "@id": `${base}/#servico`,
    name: VETTA.nome,
    description: VETTA.descricao,
    url: base,
    image: `${base}/assets/media/images/og.jpg`,
    telephone: telefone,
    parentOrganization: { "@id": `${base}/#organizacao` },
    areaServed: [
      { "@type": "City", name: "Caxias do Sul" },
      { "@type": "AdministrativeArea", name: "Serra Gaúcha" },
      { "@type": "State", name: "Rio Grande do Sul" }
    ],
    address: VETTA.cidade
      ? {
          "@type": "PostalAddress",
          addressLocality: VETTA.cidade,
          addressRegion: VETTA.estado || undefined,
          addressCountry: VETTA.pais
        }
      : undefined,
    knowsAbout: ["Criação de sites", "Landing pages", "Lojas virtuais", "SEO", "Performance web"]
  };

  // Nome do site que o Google mostra acima do link nos resultados
  const site = {
    "@type": "WebSite",
    "@id": `${base}/#site`,
    name: VETTA.nome,
    url: base,
    inLanguage: "pt-BR",
    publisher: { "@id": `${base}/#organizacao` }
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${base}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer }
    }))
  };

  const grafo = { "@context": "https://schema.org", "@graph": [site, organizacao, servico, faq] };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo) }}
    />
  );
}
