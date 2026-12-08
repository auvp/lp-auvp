import { links } from "@/content/site";

/**
 * Janela do botão "Já tenho conta" do menu: leva à área do aluno ou à abertura
 * de conta. A conta e o cartão são da AUVP Capital, não da empresa que opera
 * este site: texto a confirmar com o Compliance.
 */
export const accountChooser = {
  triggerLabel: "Já tenho conta",
  title: "Como você quer seguir?",
  options: [
    {
      id: "area-do-aluno",
      label: "Área do aluno",
      description: "Acesse suas aulas, materiais e a comunidade.",
      href: links.studentArea,
    },
    {
      id: "abertura-de-conta",
      label: "Abertura de conta",
      description:
        "Abra sua conta na AUVP Capital e peça o seu cartão exclusivo de aluno. Sujeito a aprovação.",
      href: "https://auvpcapital.com.br/",
    },
  ],
} as const;
