/*
 * FONTES DA MARCA — Google Fonts existentes, via next/font/local e arquivos Fontsource.
 *
 * Para trocar:
 *   npm uninstall @fontsource-variable/playfair-display @fontsource-variable/nunito-sans
 *   npm install @fontsource-variable/<fonte-titulo> @fontsource-variable/<fonte-texto>
 * Depois atualize os caminhos de src abaixo e os nomes em tokens.css.
 * Os subconjuntos latinos incluem os caracteres usados no português do site.
 */
import localFont from "next/font/local";

// Reutiliza os arquivos das Google Fonts já instalados, sem download no build.
export const fonteTitulo = localFont({
  src: [
    // Sem o itálico: o site não usa texto em itálico e o arquivo era baixado com prioridade alta à toa.
    { path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
  ],
  variable: "--font-playfair-local",
  display: "swap",
});

export const fonteTexto = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2", weight: "200 1000", style: "normal" },
  ],
  variable: "--font-nunito-local",
  display: "swap",
});
