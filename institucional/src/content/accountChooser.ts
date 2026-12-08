import { links } from "@/content/site";

/**
 * Janela do botão "Já tenho conta" do menu: as duas contas em que a pessoa já
 * pode entrar, a área do aluno e a conta de investimentos.
 */
export const accountChooser = {
  triggerLabel: "Já tenho conta",
  title: "Qual conta você quer acessar?",
  options: [
    {
      id: "area-do-aluno",
      label: "Área do aluno",
      description: "Acesse suas aulas, materiais e a comunidade.",
      href: links.studentArea,
    },
    {
      id: "conta-de-investimentos",
      label: "Conta de investimentos",
      description: "Acompanhe seus investimentos na AUVP.",
      href: "https://app.auvp.com.br/login",
    },
  ],
} as const;
