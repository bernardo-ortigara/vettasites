"use client";

import SiteHeader from "../../../components/site-header";
import { clientProjects } from "../../../content";
import { Appear, motion, useHeroScroll } from "../../../components/motion-primitives";


const EASE_IMAGE = [0.44, 0, 0.56, 1] as const;
const EASE_UI = [0.44, 0, 0.34, 0.98] as const;

export default function PortfolioHero() {
  const { opacity, y } = useHeroScroll("portfolio-index");

  return (
    <motion.section
      style={{ opacity, y }}
      className="w-full h-screen flex sticky top-0 z-1 p-6 flex-col justify-between items-center content-center shrink-0 overflow-clip bg-ink max-desk:h-auto max-desk:min-h-[42rem] max-desk:pt-24 max-desk:pb-10 max-desk:gap-20"
    >
      <Appear
        className="block absolute inset-0 z-0 overflow-clip"
        initial={{ opacity: 0.001, scale: 1.2 }}
        transition={{ type: "tween", duration: 1, delay: 0, ease: EASE_IMAGE }}
      >
        {/* Alpinista um pouco abaixo do centro; no celular a foto fica só na parte de baixo, livre do título */}
        <img fetchPriority="high" decoding="async"           className="w-[110%] h-[110%] max-w-none block absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 object-cover opacity-70 max-desk:top-auto max-desk:bottom-0 max-desk:translate-y-0 max-desk:h-[62%] max-desk:[mask-image:linear-gradient(to_bottom,transparent,black_35%)]"

          alt="Alpinista fincando uma bandeira laranja no topo da montanha ao pôr do sol"
          height="937"
          sizes="110vw"
          src="/assets/media/images/projetos-hero.webp"
          srcSet="/assets/media/images/projetos-hero-840.webp 840w, /assets/media/images/projetos-hero.webp 1678w"
          width="1678"
        />
      </Appear>

      <SiteHeader variant="page" active="/work/portfolio" />

      <div className="w-full max-w-360 flex relative z-1 justify-between items-end content-end shrink-0 gap-10 max-desk:flex-col max-desk:justify-start max-desk:items-start max-desk:content-start max-desk:gap-10">
        {/* "Nossos Projetos" inteiro é o H1 (antes só "Nossos" era) */}
        <h1 className="flex relative flex-col justify-start items-start content-start shrink-0">
          <Appear
            className="flex relative justify-start items-start content-start shrink-0 gap-1.5"
            initial={{ opacity: 0.001, y: 20 }}
            transition={{ type: "tween", duration: 0.6, delay: 0.2, ease: EASE_UI }}
          >
            <span className="block text-bone font-display text-[6.25rem] font-bold leading-[6.25rem] tracking-[-0.05em] whitespace-pre text-nowrap max-desk:text-[4rem] max-desk:leading-16 max-desk:tracking-[-0.045em] max-tab:text-[3rem] max-tab:leading-12">
              Nossos
            </span>
            {" "}
            <span aria-hidden="true" className="block text-bone font-display text-base font-bold leading-[20.2px] tracking-[-0.03em] whitespace-pre text-nowrap">
              ({String(clientProjects.length).padStart(2, "0")})
            </span>
          </Appear>
          {" "}
          <Appear
            className="flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap"
            initial={{ opacity: 0.001, y: 20 }}
            transition={{ type: "tween", duration: 0.6, delay: 0.3, ease: EASE_UI }}
          >
            <span className="block text-bone font-display text-[6.25rem] font-bold leading-[6.25rem] tracking-[-0.05em] max-desk:text-[4rem] max-desk:leading-16 max-desk:tracking-[-0.045em] max-tab:text-[3rem] max-tab:leading-12">
              Projetos
            </span>
          </Appear>
        </h1>

        <Appear
          className="w-[12.5625rem] flex relative desk:w-[16.0625rem] desk:pl-14 flex-col justify-start shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-desk:w-full max-desk:max-w-75"
          initial={{ opacity: 0.001, y: 10 }}
          transition={{ type: "tween", duration: 0.5, delay: 0.5, ease: EASE_UI }}
        >
          <p className="block text-bone-soft font-display font-bold leading-[16.2px] tracking-[-0.03em]">
            Sites no ar, trabalhando pelos nossos clientes
          </p>
        </Appear>

        <Appear
          className="flex relative flex-col justify-start shrink-0 whitespace-pre text-nowrap max-desk:hidden"
          initial={{ opacity: 0.001 }}
          transition={{ type: "tween", duration: 0.5, delay: 0.6, ease: EASE_UI }}
        >
          <p className="block text-bone font-display font-bold leading-[16.2px] tracking-[-0.03em]">
            © 2026
          </p>
        </Appear>
      </div>
    </motion.section>
  );
}
