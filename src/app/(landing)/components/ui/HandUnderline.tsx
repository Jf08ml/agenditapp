"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, easeOut } from "framer-motion";

/**
 * Trazo "a mano" para resaltar una frase en un título.
 *
 * - underline / double: se pinta como background-image con
 *   `box-decoration-break: clone`, así funciona aunque la frase salte de línea
 *   (cada línea lleva su propio trazo). Se "dibuja" animando el ancho.
 * - circle: óvalo alrededor de frases CORTAS (no salta de línea).
 */
type Variant = "underline" | "double" | "circle";

const PATHS: Record<Exclude<Variant, "circle">, string> = {
  underline: "M2 9 C 40 4, 90 3, 130 6 S 175 11, 198 5",
  double: "M2 6 C 50 2, 120 3, 198 5 M8 12 C 60 8, 130 9, 190 11",
};

function svgUri(path: string, color: string, width: number) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'><path d='${path}' fill='none' stroke='${color}' stroke-width='${width}' stroke-linecap='round' vector-effect='non-scaling-stroke'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export default function HandUnderline({
  children,
  variant = "underline",
  color = "#1D4ED8",
  strokeWidth = 3,
  delay = 0.4,
  className = "",
  style,
}: {
  children: ReactNode;
  variant?: Variant;
  color?: string;
  strokeWidth?: number;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const transition = { duration: 0.9, delay, ease: easeOut };

  if (variant === "circle") {
    return (
      <span className={`relative inline-block whitespace-nowrap mx-[0.12em] ${className}`} style={style}>
        {children}
        <svg
          aria-hidden
          viewBox="0 0 200 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -left-[5%] -top-[16%] w-[110%] h-[132%] overflow-visible"
        >
          <motion.path
            d="M120 6 C 60 2, 8 12, 6 32 C 4 52, 70 58, 120 55 C 170 52, 196 42, 194 26 C 192 10, 150 3, 92 7"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={transition}
          />
        </svg>
      </span>
    );
  }

  const h = variant === "double" ? "0.42em" : "0.36em";
  return (
    <motion.span
      className={className}
      style={{
        ...style,
        backgroundImage: svgUri(PATHS[variant], color, strokeWidth),
        backgroundRepeat: "no-repeat",
        backgroundPosition: "0 100%",
        paddingBottom: "0.14em",
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      }}
      initial={{ backgroundSize: `0% ${h}` }}
      whileInView={{ backgroundSize: `100% ${h}` }}
      viewport={{ once: true }}
      transition={transition}
    >
      {children}
    </motion.span>
  );
}
