import { cliente as c } from "@/content/conteudo";
import { linkWhatsapp } from "@/lib/links";

export const dynamic = "force-static";

/**
 * /llms.txt: resumo do site em texto simples para buscadores de IA (ChatGPT, Perplexity, Gemini...).
 * Gerado do cliente.json, então acompanha qualquer mudança de conteúdo.
 */
export function GET() {
  const l: string[] = [];
  l.push(`# ${c.negocio.nome}`, "", `> ${c.seo?.descricao ?? c.negocio.descricao}`, "");
  l.push(`${c.negocio.nome} é ${c.negocio.segmento.replace(/^\p{Lu}(?=\p{Ll})/u, (m) => m.toLowerCase())}. ${c.negocio.descricao}`, "");
  // Formato recomendado (llmstxt.org): seção H2 com lista de links "- [nome](url): descrição".
  const base = c.seo?.url ?? "";
  l.push("## Páginas", "",
    `- [Site](${base}/): apresentação, atendimento, como funciona, valores, depoimentos e dúvidas`,
    `- [Valores](${base}/#atendimento): sessão avulsa e pacotes`,
    `- [Como funciona](${base}/#como-funciona): etapas do atendimento online`,
    `- [Dúvidas](${base}/#duvidas): perguntas frequentes`,
    `- [Links](${base}/links): agendamento pelo WhatsApp e atalhos`,
    `- [Agendar pelo WhatsApp](${linkWhatsapp(c.contato.whatsapp, c.contato.mensagemWhatsapp)}): contato direto para marcar a sessão`,
    "");
  if (c.sobre?.texto) l.push("## Sobre", "", c.sobre.texto, "");
  l.push("## Atendimento", "");
  for (const s of c.servicos.itens) l.push(`- **${s.nome}**: ${s.descricao}`);
  if (c.servicos.projetos) {
    l.push("", `### ${c.servicos.projetos.titulo}`, "");
    for (const p of c.servicos.projetos.itens) l.push(`- **${p.nome}**: ${p.descricao}`);
  }
  if (c.abordagem) {
    l.push("", "## Abordagem", "", c.abordagem.texto);
    if (c.abordagem.temas?.length) l.push("", `${c.abordagem.temasTitulo ?? "Temas"}:`, ...c.abordagem.temas.map((t) => `- ${t}`));
  }
  if (c.processo) {
    l.push("", "## Como funciona", "", c.processo.intro);
    c.processo.etapas.forEach((e, i) => l.push(`${i + 1}. **${e.titulo}**: ${e.texto}`));
  }
  if (c.pacotes?.planos?.length) {
    l.push("", "## Valores", "");
    for (const p of c.pacotes.planos) l.push(`- **${p.nome}**: ${p.preco}${p.periodo ? ` (${p.periodo})` : ""}. ${p.descricao}`);
    if (c.pacotes.planosNota) l.push("", c.pacotes.planosNota);
  }
  if (c.faq?.itens.length) {
    l.push("", "## Perguntas frequentes", "");
    for (const f of c.faq.itens) l.push(`**${f.pergunta}**`, f.resposta, "");
  }
  l.push("## Contato", "", `- WhatsApp: +${c.contato.whatsapp} (${linkWhatsapp(c.contato.whatsapp, c.contato.mensagemWhatsapp)})`);
  if (c.redes.instagram?.url) l.push(`- Instagram: ${c.redes.instagram.url}`);
  if (c.seo?.url) l.push(`- Site: ${c.seo.url}`);
  return new Response(l.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
