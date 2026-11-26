import type { TipoSecao, VariacaoSecao } from "@/content/tipos";
import type { SecaoProps } from "./tipos";
import { SOBRES } from "./sobre";
import { SERVICOS } from "./servicos";
import { AVALIACOES } from "./avaliacoes";
import { CTAS } from "./cta";
import { RODAPES as RODAPES_USADOS } from "./rodape";
import { ABORDAGENS } from "./abordagem";
import { PROCESSOS } from "./processo";
import { PACOTES } from "./pacotes";
import { FAQS } from "./faq";

export type Entrada = { nome: string; Componente: (p: SecaoProps) => React.ReactNode };

/** Seções e variações usadas no site. O hero é próprio da home (src/app/_hero). */
export const SECOES: Partial<Record<TipoSecao, Partial<Record<VariacaoSecao, Entrada>>>> = {
  sobre: SOBRES,
  servicos: SERVICOS,
  avaliacoes: AVALIACOES,
  cta: CTAS,
  abordagem: ABORDAGENS,
  processo: PROCESSOS,
  pacotes: PACOTES,
  faq: FAQS,
};

export const RODAPES: Partial<Record<number, Entrada>> = RODAPES_USADOS;
