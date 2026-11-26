import type { Metadata } from "next";
import { cliente as c } from "@/content/conteudo";
import { AnamneseConteudo } from "./AnamneseConteudo";
import "../_hero/hero.css";
import "../links/links.css";

export const metadata: Metadata = {
  title: `Anamnese | ${c.negocio.nome}`,
  // Só para quem já agendou: fora do Google.
  robots: { index: false, follow: false },
};

/** Anamnese: para quem já agendou. O formulário (Google Forms) vem de cliente.json anamnese.formUrl. */
export default function Anamnese() {
  const a = c.anamnese;
  return (
    <div className="he-page he-c lk" data-tom="claro">
      <AnamneseConteudo nome={c.negocio.nome} titulo={a?.titulo ?? "Anamnese"} texto={a?.texto} formUrl={a?.formUrl} />
    </div>
  );
}
