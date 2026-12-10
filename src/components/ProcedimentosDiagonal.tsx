"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { facial, corporal } from "@/config/treatments";
import "./procedimentos.css";

// Os dados vêm de config/treatments.ts: editar lá atualiza os cards.
const items = [
  ...facial.map((t) => ({ ...t, area: "Estética Facial", href: `/estetica-facial#${t.slug}` })),
  ...corporal.map((t) => ({ ...t, area: "Estética Corporal", href: `/estetica-corporal#${t.slug}` })),
];
const SCROLL_POR_CARD = 0.7; // em alturas de tela; menor = passa mais rápido

export default function ProcedimentosDiagonal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const all = (s: string) => Array.from(section.querySelectorAll<HTMLElement>(s));
    const cards = all(".team-card");
    const descs = all(".team-description");
    const [wrap] = all(".team-cards");
    const [counter] = all(".team-counter-value");
    const [area] = all(".team-index-area");
    const last = cards.length - 1;
    let current = -1;
    let tl: gsap.core.Timeline | undefined;

    const setActive = (i: number) => {
      if (i === current) return;
      current = i;
      cards.forEach((c, n) => c.classList.toggle("is-active", n === i));
      descs.forEach((d, n) => d.classList.toggle("is-active", n === i));
      area.textContent = items[i].area;
      gsap.to(counter, {
        yPercent: -8, opacity: 0, duration: 0.12, overwrite: true,
        onComplete: () => {
          counter.textContent = String(i + 1).padStart(2, "0");
          gsap.fromTo(counter, { yPercent: 8, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.18, overwrite: true });
        },
      });
    };

    const kill = () => {
      tl?.scrollTrigger?.kill(true);
      tl?.kill();
      gsap.set(cards, { clearProps: "transform,opacity" });
    };

    const setup = () => {
      kill();
      const gap = parseFloat(getComputedStyle(wrap).columnGap) || 24;
      const mobile = window.innerWidth < 768;
      const x = (wrap.offsetWidth + gap) * (mobile ? 0.82 : 1);
      const y = (wrap.offsetHeight + gap) * (mobile ? 0.72 : 1);
      const outX = wrap.offsetWidth + gap;
      cards.forEach((c, i) => gsap.set(c, { x: i ? x : 0, y: i ? y : 0, opacity: i ? 0.3 : 1, zIndex: cards.length - i }));

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLL_POR_CARD * last}`,
          pin: true, pinSpacing: true, scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => setActive(gsap.utils.clamp(0, last, Math.round(self.progress * last))),
        },
      });
      for (let i = 0; i < last; i++) {
        tl.to(cards[i], { x: -outX, y: -y, opacity: 0.3, duration: 1, ease: "none" }, i)
          .to(cards[i + 1], { x: 0, y: 0, opacity: 1, duration: 1, ease: "none" }, i);
        if (i) tl.to(cards[i - 1], { opacity: 0, duration: 0.3 }, i); // some o card anterior
      }
      tl.to({}, { duration: 0.15 });
    };

    setup();
    setActive(0);

    // Parallax sutil da imagem conforme a velocidade da rolagem
    let lastY = window.scrollY, v = 0, raf = 0;
    const loop = () => {
      const sy = window.scrollY;
      v += (gsap.utils.clamp(-30, 30, sy - lastY) - v) * 0.12;
      lastY = sy;
      section.style.setProperty("--scroll-velocity", v.toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    loop();

    let timer = 0, w = window.innerWidth, h = window.innerHeight;
    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        // ignora a barra do navegador do celular abrindo/fechando
        if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 150) return;
        w = window.innerWidth; h = window.innerHeight;
        setup();
        ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      kill();
    };
  }, []);

  return (
    <div className="proc">
      <div className="curiosity-reel">
        <h2 id="proc-titulo" className="curiosity-reel-title">Nossos<br />procedimentos</h2>
        <a href="#depois-dos-procedimentos" className="proc-skip">Pular esta seção</a>
      </div>
      {/* este div recebe o espaçador criado pelo ScrollTrigger */}
      <div>
        <section ref={ref} className="team-scroll" data-effect="method-steps-stack" aria-labelledby="proc-titulo">
          <div className="team-content">
            <p className="team-index"><span className="team-index-number">{items.length}</span><span className="team-index-area">Estética Facial</span></p>
            <div className="team-cards">
              {items.map((t, i) => (
                <article key={t.slug} className={`team-card${i ? "" : " is-active"}`}>
                  <div className="team-card-scene">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="team-card-image" src={t.img} alt={`Imagem ilustrativa de ${t.nome}`} referrerPolicy="no-referrer" />
                  </div>
                </article>
              ))}
            </div>
            <div className="team-info">
              {items.map((t, i) => (
                <div key={t.slug} className={`team-description${i ? "" : " is-active"}`}>
                  <h3>{t.nome}</h3>
                  <p>{t.desc}</p>
                  <Link href={t.href}>Ver detalhes</Link>
                </div>
              ))}
            </div>
            <div className="team-counter" aria-hidden="true"><span className="team-counter-value">01</span></div>
            <p className="team-note">Imagens ilustrativas</p>
          </div>
        </section>
      </div>
      <div id="depois-dos-procedimentos" />
    </div>
  );
}
