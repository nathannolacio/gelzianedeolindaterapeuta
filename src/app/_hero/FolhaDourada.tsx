import { useId } from "react";

/**
 * Folha de metal dourado: mesmo degradê cônico e reflexo do selo, com nervura
 * central em relevo, nervuras laterais gravadas (traço escuro + traço de luz),
 * borda levemente serrilhada, brilho especular e pecíolo curvo.
 */
export function FolhaDourada() {
  const id = `folha-${useId().replace(/:/g, "")}`;
  // Contorno: ponta no alto à direita, base embaixo à esquerda, lados assimétricos.
  const contorno =
    "M24 186C8 150 4 104 28 66C46 38 82 20 128 8C132 40 128 84 108 120C90 152 58 176 24 186Z";
  // Metade de baixo da nervura central (sombra da dobra).
  const metadeSombra =
    "M24 186C58 176 90 152 108 120C128 84 132 40 128 8C96 56 56 118 24 186Z";
  // Nervura central.
  const central = "M24 186C58 124 96 62 128 8";
  // Nervuras laterais: [início na central, ponta], lado esquerdo e direito.
  const lateraisEsq =
    "M44 152C36 142 24 134 16 132M60 126C50 114 36 104 26 100M78 98C68 84 54 74 44 68M98 66C88 52 76 44 66 38";
  const lateraisDir =
    "M50 142C66 142 84 134 98 124M66 116C84 114 102 104 114 92M84 88C100 84 114 74 122 62M104 56C114 52 122 44 126 34";

  return (
    <svg viewBox="0 0 140 200" className="he-leaf-shape" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-c`}><path d={contorno} /></clipPath>
        <linearGradient id={`${id}-luz`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffbe0" stopOpacity=".85" />
          <stop offset=".35" stopColor="#fff3b8" stopOpacity=".15" />
          <stop offset=".7" stopColor="#7a4a00" stopOpacity="0" />
          <stop offset="1" stopColor="#5a3500" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}-brilho`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base metálica */}
      <g clipPath={`url(#${id}-c)`}>
        <foreignObject width="140" height="200">
          <div className="he-leaf-metal" />
        </foreignObject>
        {/* Luz de cima à esquerda e sombra de baixo à direita */}
        <path d={contorno} fill={`url(#${id}-luz)`} />
        {/* Metade inferior mais fechada: dá a dobra da folha */}
        <path d={metadeSombra} fill="#5a3500" opacity=".16" />
        {/* Faixa de reflexo diagonal, como no selo */}
        <path d="M30 150C52 112 84 70 116 34L124 40C94 80 62 122 40 158Z" fill={`url(#${id}-brilho)`} opacity=".55" />
        {/* Nervuras gravadas: sulco escuro + fio de luz ao lado */}
        <g fill="none" strokeLinecap="round">
          <path d={lateraisEsq} stroke="#6b3f00" strokeWidth="1.1" opacity=".5" />
          <path d={lateraisDir} stroke="#6b3f00" strokeWidth="1.1" opacity=".5" />
          <path d={lateraisEsq} stroke="#fff6c8" strokeWidth=".7" opacity=".6" transform="translate(.9 1.1)" />
          <path d={lateraisDir} stroke="#fff6c8" strokeWidth=".7" opacity=".6" transform="translate(.9 1.1)" />
          {/* Nervura central em relevo */}
          <path d={central} stroke="#6b3f00" strokeWidth="2.6" opacity=".55" />
          <path d={central} stroke="#fff3b8" strokeWidth="1.2" opacity=".85" transform="translate(-1 -.6)" />
        </g>
      </g>

      {/* Aro biselado como o do selo */}
      <path d={contorno} fill="none" stroke="#fff6c8" strokeWidth="1.1" opacity=".75" />
      <path d={contorno} fill="none" stroke="#6b3f00" strokeWidth=".6" opacity=".45" transform="translate(.6 .8)" />

      {/* Pecíolo */}
      <path d="M24 186C20 192 15 196 8 199" fill="none" stroke="#6b3f00" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      <path d="M24 186C20 192 15 196 8 199" fill="none" stroke="#e8b020" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M23 185C19.5 190.5 15 194.5 9 197.5" fill="none" stroke="#fff3b8" strokeWidth=".9" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}
