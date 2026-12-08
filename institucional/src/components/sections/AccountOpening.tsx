import { ArrowRight, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { accountOpening } from "@/content/accountOpening";
import { asset } from "@/lib/asset";
import { srcset } from "@/lib/srcset";

/**
 * Dobra de abertura de conta (AUVP Capital), entre Iniciativas e ETFs.
 *
 * Mesma composição do banner da Capital: a fotografia em sangria total, com o
 * cartão à direita, e o texto à esquerda, onde a foto é escura. O véu da
 * esquerda garante o contraste do texto; no celular, onde o texto desce para
 * baixo do cartão, o véu passa a vir de baixo.
 */
export function AccountOpening() {
  const { photo } = accountOpening;

  return (
    <section
      id="abertura-de-conta"
      aria-labelledby="abertura-de-conta-titulo"
      className="bg-ink text-paper relative isolate overflow-hidden"
    >
      <img
        src={asset(photo.src)}
        srcSet={srcset(photo.src)}
        sizes="100vw"
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        /* Abaixo de lg a foto vem em cima, com o corte no cartão (~78% da
           largura da foto), e o texto embaixo: sobreposto, ele escondia o
           cartão. De lg em diante, foto de fundo e texto na metade escura. */
        className="block h-80 w-full object-cover object-[78%_center] sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-full lg:object-center"
      />
      <div
        aria-hidden
        className="from-ink lg:via-ink/55 absolute inset-x-0 top-48 -z-0 h-32 bg-gradient-to-t to-transparent sm:top-64 lg:inset-0 lg:-z-10 lg:h-auto lg:bg-gradient-to-r"
      />

      <Container className="relative flex pt-4 pb-16 md:pb-20 lg:min-h-[38rem] lg:items-center lg:py-24">
        <Reveal className="flex max-w-[34rem] flex-col items-start gap-6">
          <h2
            id="abertura-de-conta-titulo"
            className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-medium tracking-[-0.01em] text-balance md:text-5xl"
          >
            {accountOpening.title}
          </h2>
          <p className="text-mist text-base leading-relaxed text-pretty md:text-lg">
            {accountOpening.subtitle}
          </p>
          <Button
            href={accountOpening.href}
            variant="yellow"
            size="lg"
            className="mt-2"
          >
            {accountOpening.ctaLabel}
            <ArrowRight />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
