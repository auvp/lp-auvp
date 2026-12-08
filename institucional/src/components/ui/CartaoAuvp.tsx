import { cn } from "@/lib/cn";
import "./CartaoAuvp.css";

/**
 * O cartão AUVP da antiga LP da Escola, em pé e com a mesma animação: um brilho
 * que percorre a borda, o contorno do olho e a bandeira. Estilos em
 * CartaoAuvp.css.
 */
export function CartaoAuvp({ className }: { className?: string }) {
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
