import type { Metadata } from "next";
import { fonteTexto, fonteTitulo } from "@/styles/fontes";
import "./globals.css";
import { cliente } from "@/content/conteudo";

const titulo = cliente.seo?.titulo ?? `${cliente.negocio.nome} | ${cliente.negocio.frase}`;
const descricao = cliente.seo?.descricao ?? cliente.negocio.descricao;
const imagem = cliente.seo?.imagem
  ? [{ url: cliente.seo.imagem, width: 1200, height: 630, alt: `${cliente.negocio.nome}, ${cliente.negocio.segmento}` }]
  : undefined;

export const metadata: Metadata = {
  // Com a url final, a imagem de compartilhamento ganha endereço absoluto (exigido pelo WhatsApp).
  metadataBase: cliente.seo?.url ? new URL(cliente.seo.url) : undefined,
  title: titulo,
  description: descricao,
  alternates: cliente.seo?.url ? { canonical: "/" } : undefined,
  openGraph: { type: "website", locale: "pt_BR", siteName: cliente.negocio.nome, title: titulo, description: descricao, images: imagem },
  twitter: { card: "summary_large_image", title: titulo, description: descricao, images: imagem?.map((i) => i.url) },
  // Modo demo: a prévia não aparece no Google.
  robots: cliente.modoDemo ? { index: false, follow: false } : undefined,
  other: { "page-type": "service", "site-kind": "other" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-type="service" className={`${fonteTitulo.variable} ${fonteTexto.variable}`}>
      <body data-tom="claro" className="min-h-dvh">
        {children}
      </body>
    </html>
  );
}
