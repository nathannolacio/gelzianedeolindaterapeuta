import type { MetadataRoute } from "next";
import { cliente } from "@/content/conteudo";

export const dynamic = "force-static";

/** Site de uma página: o sitemap lista a home e a página de links (a anamnese fica fora). */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = cliente.seo?.url;
  if (!url) return [];
  return [{ url, changeFrequency: "monthly", priority: 1 }, { url: `${url}/links`, changeFrequency: "monthly", priority: 0.5 }];
}
