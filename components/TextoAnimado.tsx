"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LetrasAnimadasProps {
  texto: string;
  className?: string;
}

export function LetrasAnimadas({ texto, className = "" }: LetrasAnimadasProps) {
  const palabras = texto.split(" ");
  let contadorGlobal = 0;

  return (
    <span
      className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}
      aria-label={texto}
    >
      {palabras.map((palabra, i) => (
        <span key={i} className="inline-flex whitespace-nowrap">
          {Array.from(palabra).map((caracter, j) => {
            const indice = contadorGlobal++;
            return (
              <motion.span
                key={j}
                initial={{ opacity: 0, y: 24, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  type: "spring",
                  damping: 14,
                  stiffness: 180,
                  delay: 0.1 + indice * 0.035,
                }}
                className="inline-block"
              >
                {caracter}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

const ESPECIALIDADES = [
  "Flyer",
  "Videos Virales",
  "Fotos Publicitarias",
  "Colorización Cine",
  "Reels de Impacto",
];

export function PalabrasRotativas() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % ESPECIALIDADES.length);
    }, 2600);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <span className="inline-block min-h-[1.2em] align-top">
      <AnimatePresence mode="wait">
        <motion.span
          key={ESPECIALIDADES[indice]}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="inline-block bg-gradient-to-r from-[#E9D5FF] via-[#C084FC] to-[#8B5CF6] bg-clip-text text-transparent"
        >
          {ESPECIALIDADES[indice]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}