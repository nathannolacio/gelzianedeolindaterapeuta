"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marca o bloco como "pronto" (esconde a linha e os números) e, quando ele entra
 * na tela, como "visivel" (a linha se desenha e os números acendem). Uma vez só.
 * Sem JS ou com movimento reduzido, tudo fica visível desde o início.
 */
export function TrilhaViva({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.8) return; // já está na tela: não esconde
    el.dataset.anim = "pronto";
    const mostrar = () => {
      el.dataset.anim = "visivel";
      obs.disconnect();
      removeEventListener("scroll", conferir);
    };
    // reserva: se o observador não disparar, a rolagem também revela
    const conferir = () => {
      if (el.getBoundingClientRect().top < innerHeight * 0.75) mostrar();
    };
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && mostrar(), { threshold: 0.35 });
    obs.observe(el);
    addEventListener("scroll", conferir, { passive: true });
    return () => {
      obs.disconnect();
      removeEventListener("scroll", conferir);
    };
  }, []);
  return (
    <div ref={ref} className={`trilha-viva ${className}`}>
      {children}
    </div>
  );
}
