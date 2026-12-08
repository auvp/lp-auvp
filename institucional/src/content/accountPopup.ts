/**
 * Popup de abertura de conta (canto inferior esquerdo da home).
 *
 * A conta e o cartão são da AUVP Capital, não da empresa que opera este site:
 * texto a confirmar com o Compliance antes de publicar.
 */
export const accountPopup = {
  title: "Abra sua conta e peça o cartão AUVP",
  description: "Mastercard Black com benefícios exclusivos.",
  disclaimer: "Sujeito a aprovação.",
  ctaLabel: "Abrir minha conta",
  href: "https://auvpcapital.com.br/",
  /** Seção cujo fim dispara o popup: a 3ª dobra (Hero, Números, Missão). */
  triggerSectionId: "missao",
  /** Tempo na página que também dispara o popup. */
  delayMs: 15_000,
  /** Quanto a barra leva para encher; cheia, o popup some sozinho. */
  durationMs: 12_000,
  /** Depois de fechado no X, fica escondido por este tempo. */
  dismissDays: 7,
} as const;
