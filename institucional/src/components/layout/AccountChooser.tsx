import { useEffect, useRef } from "react";
import { ArrowRight } from "@/components/ui/Button";
import { CartaoAuvp } from "@/components/ui/CartaoAuvp";
import { accountChooser } from "@/content/accountChooser";

function registrar(evento: string, extra: Record<string, string> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: evento, ...extra });
}

/**
 * Janela do botão "Já tenho conta": área do aluno ou abertura de conta.
 *
 * É um `<dialog>` modal de verdade: o navegador prende o foco nele, fecha no
 * Esc e devolve o foco ao botão que o abriu. Fecha também no X e num clique
 * no fundo escurecido (o próprio `<dialog>`, fora do quadro).
 */
export function AccountChooser({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      registrar("conta_menu_aberto");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="ja-tenho-conta-titulo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="bg-paper text-ink backdrop:bg-ink/70 m-auto w-[min(36rem,calc(100vw-2.5rem))] max-w-none p-0 shadow-[0_30px_80px_rgba(16,16,16,0.45)] backdrop:backdrop-blur-[2px]"
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="text-graphite hover:text-ink absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <h2
          id="ja-tenho-conta-titulo"
          className="pr-10 font-[family-name:var(--font-display)] text-3xl leading-tight font-medium md:text-4xl"
        >
          {accountChooser.title}
        </h2>

        <ul className="border-paper-line bg-paper-line mt-6 grid gap-px border">
          {accountChooser.options.map((opcao) => (
            <li key={opcao.id}>
              <a
                href={opcao.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  registrar("conta_menu_clique", { conta_opcao: opcao.id });
                  onClose();
                }}
                className="group bg-paper hover:bg-paper-soft flex items-center gap-5 p-5 transition-colors md:p-6"
              >
                {opcao.id === "abertura-de-conta" ? (
                  <CartaoAuvp className="w-12 shrink-0" />
                ) : (
                  <span
                    aria-hidden
                    className="bg-ink text-yellow flex h-[4.8rem] w-12 shrink-0 items-center justify-center rounded-[10px]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="13" rx="2" />
                      <path d="m10 9 5 2.5-5 2.5z" />
                      <path d="M8 21h8" />
                    </svg>
                  </span>
                )}
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-lg font-medium">{opcao.label}</span>
                  <span className="text-graphite text-sm leading-relaxed">
                    {opcao.description}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
