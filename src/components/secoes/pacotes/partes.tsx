import { Check } from "lucide-react";
import type { Cliente } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";

export type Pacote = NonNullable<Cliente["pacotes"]>["itens"][number];
export type Plano = NonNullable<NonNullable<Cliente["pacotes"]>["planos"]>[number];

export function linkPlano(c: Cliente, p: Plano) {
  return linkWhatsapp(c.contato.whatsapp, `Oi, Gelziane! Tenho interesse no pacote de ${p.nome.toLowerCase()} (${p.preco}). Como faço para agendar?`);
}

/** Cabeçalho comum das variações com planos: eyebrow com filetes, título e intro. */
export function CabecalhoPlanos({ c, rotulo = "Valores" }: { c: Cliente; rotulo?: string }) {
  const p = c.pacotes!;
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.22em] text-acento uppercase">
        <span aria-hidden className="h-px w-8 bg-current" />
        {rotulo}
        <span aria-hidden className="h-px w-8 bg-current" />
      </p>
      <h2 className="titulo t-2 mt-4">{p.planosTitulo ?? p.titulo}</h2>
      <p className="mt-4 text-texto-suave">{p.planosIntro ?? p.intro}</p>
    </div>
  );
}

/** Preço grande com período ao lado. */
export function PrecoPlano({ p, className = "" }: { p: Plano; className?: string }) {
  return (
    <p className={`flex flex-col gap-2 ${className}`}>
      <span className="titulo text-[clamp(2.1rem,4.4vw,3.4rem)] leading-none lining-nums">{p.preco}</span>
      {p.periodo && <span className="text-sm text-texto-suave">{p.periodo}</span>}
    </p>
  );
}

/** Lista com marcador em disco (check) na cor de acento do tom. */
export function ListaPlano({ itens, className = "" }: { itens: string[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {itens.map((i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[color-mix(in_oklab,var(--acento)_16%,transparent)] text-acento">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function linkPacote(c: Cliente, p: Pacote) {
  return linkWhatsapp(c.contato.whatsapp, `Olá! Queria saber mais sobre ${p.nome.toLowerCase()}.`);
}

export function ListaInclui({ itens, className = "" }: { itens: string[]; className?: string }) {
  if (!itens.length) return null;
  return (
    <ul className={`flex flex-col gap-2.5 ${className}`}>
      {itens.map((i) => (
        <li key={i} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-acento" strokeWidth={2.5} aria-hidden />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Preço em destaque; sem preço, mostra que o valor é combinado no contato. */
export function Preco({ p, grande }: { p: Pacote; grande?: boolean }) {
  if (!p.preco) return <p className="text-texto-suave">Valor combinado no primeiro contato</p>;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={`titulo ${grande ? "text-[clamp(2.4rem,4vw,3.25rem)]" : "text-3xl"} leading-none`}>{p.preco}</span>
      {p.periodo && <span className="text-texto-suave">{p.periodo}</span>}
    </p>
  );
}
