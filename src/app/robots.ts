import type { MetadataRoute } from "next";
import { cliente } from "@/content/conteudo";

export const dynamic = "force-static";

/** Libera o site para o Google e para os buscadores de IA. Na prévia (modoDemo), bloqueia tudo. */
export default function robots(): MetadataRoute.Robots {
  const url = cliente.seo?.url;
  if (cliente.modoDemo) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(url ? { sitemap: `${url}/sitemap.xml`, host: url } : {}),
  };
}
