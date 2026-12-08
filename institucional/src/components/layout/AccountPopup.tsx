import { useCallback, useEffect, useRef, useState } from "react";
import { accountPopup as conteudo } from "@/content/accountPopup";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/lib/motion";
import "./AccountPopup.css";

/**
 * Card de abertura de conta, no canto inferior esquerdo (o WhatsApp fica no
 * direito).
 *
 * Abre no que vier primeiro: a pessoa passa da 3ª dobra ou fica 15 s na
 * página. Uma barra cresce na base e, cheia, fecha o card; ela pausa enquanto
 * o ponteiro ou o foco estão no card, para ninguém perder o que está lendo.
 *
 * Não é modal: não bloqueia a página nem rouba o foco. Aparece no máximo uma
 * vez por sessão, e quem fecha no X não vê de novo por alguns dias.
 *
 * Nada é desenhado no servidor: o card só existe depois do gatilho, então o
 * HTML pré-renderizado e a hidratação não mudam.
 */

const VISTO = "auvp_popup_conta_visto"; // sessionStorage
const FECHADO_ATE = "auvp_popup_conta_fechado_ate"; // localStorage

type Motivo = "x" | "esc" | "tempo" | "clique";

function registrar(evento: string, extra: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: evento, ...extra });
}

function podeMostrar() {
  try {
    if (sessionStorage.getItem(VISTO)) return false;
    const ate = Number(localStorage.getItem(FECHADO_ATE));
    if (ate && ate > Date.now()) return false;
  } catch {
    // Armazenamento bloqueado: mostra, mas sem memória entre páginas.
  }
  return true;
}

export function AccountPopup() {
  const [aberto, setAberto] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const pausado = useRef(false);
  const barra = useRef<HTMLDivElement>(null);
  const gatilho = useRef<string | null>(null);

  const fechar = useCallback((motivo: Motivo) => {
    setVisivel(false);
    if (motivo === "x" || motivo === "esc") {
      try {
        localStorage.setItem(
          FECHADO_ATE,
          String(Date.now() + conteudo.dismissDays * 86_400_000),
        );
      } catch {
        /* sem armazenamento, só fecha */
      }
    }
    if (motivo !== "clique")
      registrar("popup_conta_fechado", { popup_motivo: motivo });
    // Espera a saída antes de tirar o card do DOM.
    window.setTimeout(() => setAberto(false), prefersReducedMotion() ? 0 : 400);
  }, []);

  // Gatilhos: fim da 3ª dobra ou tempo na página.
  useEffect(() => {
    if (!podeMostrar()) return;

    let disparado = false;
    const abrir = (origem: string) => {
      if (disparado) return;
      disparado = true;
      gatilho.current = origem;
      try {
        sessionStorage.setItem(VISTO, "1");
      } catch {
        /* segue sem memória */
      }
      setAberto(true);
      registrar("popup_conta_aberto", { popup_gatilho: origem });
    };

    const timer = window.setTimeout(() => abrir("tempo"), conteudo.delayMs);

    // Passou da dobra = o fim da seção já subiu além do topo da tela. Confere a
    // posição a cada rolagem (e não por IntersectionObserver), porque um salto
    // pelo menu passa por cima da seção sem ela nunca "entrar" na tela.
    const secao = document.getElementById(conteudo.triggerSectionId);
    let quadro = 0;
    const conferir = () => {
      quadro = 0;
      if (secao && secao.getBoundingClientRect().bottom <= 0) abrir("dobra");
    };
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(conferir);
    };
    if (secao) {
      window.addEventListener("scroll", aoRolar, { passive: true });
      conferir();
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", aoRolar);
      cancelAnimationFrame(quadro);
    };
  }, []);

  // Entrada e barra de tempo (pausa sob ponteiro ou foco).
  useEffect(() => {
    if (!aberto) return;
    const entrada = requestAnimationFrame(() => setVisivel(true));

    let decorrido = 0;
    let anterior = performance.now();
    let quadro = 0;
    const passo = (agora: number) => {
      if (!pausado.current) decorrido += agora - anterior;
      anterior = agora;
      const fracao = Math.min(decorrido / conteudo.durationMs, 1);
      if (barra.current) barra.current.style.transform = `scaleX(${fracao})`;
      if (fracao >= 1) {
        fechar("tempo");
        return;
      }
      quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);

    return () => {
      cancelAnimationFrame(entrada);
      cancelAnimationFrame(quadro);
    };
  }, [aberto, fechar]);

  if (!aberto) return null;

  return (
    <aside
      aria-label="Abertura de conta AUVP"
      onMouseEnter={() => (pausado.current = true)}
      onMouseLeave={() => (pausado.current = false)}
      onFocus={() => (pausado.current = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null))
          pausado.current = false;
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") fechar("esc");
      }}
      className={cn(
        "bg-ink text-paper ring-paper/10 fixed bottom-5 left-5 z-40 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl shadow-[0_18px_48px_rgba(16,16,16,0.45)] ring-1 md:bottom-8 md:left-8",
        "transition-[opacity,transform] duration-400 ease-out motion-reduce:transition-none",
        visivel ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <button
        type="button"
        onClick={() => fechar("x")}
        aria-label="Fechar"
        className="text-mist hover:text-paper absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>

      <div className="flex items-center gap-4 p-4 pr-10">
        {/* O cartão é o item mais alto do card: com o mesmo respiro de 1rem em cima,
            embaixo e à esquerda, ele fica equidistante das bordas. */}
        <CartaoAuvp className="w-[6.5rem] shrink-0" />
        <div className="min-w-0">
          <p className="text-[0.95rem] leading-snug font-medium text-pretty">
            {conteudo.title}
          </p>
          <p className="text-mist mt-1.5 text-xs leading-relaxed">
            {conteudo.description} {conteudo.disclaimer}
          </p>
          <a
            href={conteudo.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              registrar("popup_conta_clique", {
                popup_gatilho: gatilho.current ?? "",
              });
              fechar("clique");
            }}
            className="bg-yellow text-ink hover:bg-yellow-soft mt-3 inline-flex items-center rounded-full px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors"
          >
            {conteudo.ctaLabel}
          </a>
        </div>
      </div>

      {/* Barra de tempo: cresce da esquerda para a direita. */}
      <div className="bg-paper/10 h-1" aria-hidden="true">
        <div ref={barra} className="bg-yellow h-full origin-left scale-x-0" />
      </div>
    </aside>
  );
}

/**
 * O cartão AUVP da antiga LP da Escola, em pé e com a mesma animação: um brilho
 * que percorre a borda, o contorno do olho e a bandeira. Estilos em
 * AccountPopup.css.
 */
function CartaoAuvp({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Cartão de crédito AUVP"
      className={cn("cartao-auvp", className)}
    >
      <div className="cartao-auvp__olho" aria-hidden="true">
        <svg viewBox="24 18 346 215" xmlns="http://www.w3.org/2000/svg">
          <path
            className="cartao-auvp__olho-base"
            d="M348.11,105.03C264.73-2.56,129.56-2.56,46.19,105.03l-15.96,20.6,15.96,20.6c83.37,107.59,218.55,107.59,301.92,0l15.97-20.6-15.97-20.6Z"
          />
          <path
            className="cartao-auvp__olho-brilho"
            pathLength={100}
            d="M348.11,105.03C264.73-2.56,129.56-2.56,46.19,105.03l-15.96,20.6,15.96,20.6c83.37,107.59,218.55,107.59,301.92,0l15.97-20.6-15.97-20.6Z"
          />
        </svg>
      </div>
      <div className="cartao-auvp__bandeira" aria-hidden="true">
        <span className="cartao-auvp__circulo cartao-auvp__circulo--esq" />
        <span className="cartao-auvp__circulo cartao-auvp__circulo--dir" />
      </div>
    </div>
  );
}
