"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock, BookOpen, Film, Camera, Sparkles } from "lucide-react";
import { RUTAS_APRENDIZAJE, Curso } from "@/data/cursos";

interface RutaAprendizajeProps {
  onVerVideo: (curso: Curso) => void;
}

export default function RutaAprendizaje({ onVerVideo }: RutaAprendizajeProps) {
  const [rutaActiva, setRutaActiva] = useState<"video" | "foto">("video");
  const niveles = RUTAS_APRENDIZAJE[rutaActiva];

  return (
    <section id="ruta" className="mx-auto max-w-6xl px-6 py-20">
      {/* Encabezado */}
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/40 bg-[#6B2CF5]/20 px-4 py-1.5 text-xs font-bold tracking-widest text-[#D8B4FE] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Ruta de Aprendizaje Roma Group
        </span>
        <h2 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">
          Tu camino de cero a editor profesional
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-purple-200">
          Sigue nuestros cursos en orden progresivo. Haz clic en cualquier
          módulo para ver una clase de prueba al instante.
        </p>

        {/* Selector de Ruta */}
        <div className="mt-8 inline-flex rounded-full border border-white/15 bg-[#190A38] p-1.5">
          <button
            onClick={() => setRutaActiva("video")}
            className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition cursor-pointer ${
              rutaActiva === "video"
                ? "bg-[#6B2CF5] text-white shadow-lg shadow-[#6B2CF5]/40"
                : "text-purple-200 hover:text-white"
            }`}
          >
            <Film className="h-4 w-4" />
            Ruta Edición de Video
          </button>
          <button
            onClick={() => setRutaActiva("foto")}
            className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition cursor-pointer ${
              rutaActiva === "foto"
                ? "bg-[#6B2CF5] text-white shadow-lg shadow-[#6B2CF5]/40"
                : "text-purple-200 hover:text-white"
            }`}
          >
            <Camera className="h-4 w-4" />
            Ruta Fotografía Publicitaria
          </button>
        </div>
      </div>

      {/* Línea de tiempo estilo Platzi */}
      <div className="relative mt-16 space-y-12 border-l-2 border-[#6B2CF5]/40 pl-6 md:pl-10">
        {niveles.map((bloque) => (
          <motion.div
            key={`${rutaActiva}-${bloque.numero}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            {/* Nodo numérico brillante */}
            <div className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#C084FC] bg-[#6B2CF5] text-sm font-extrabold text-white shadow-lg shadow-[#6B2CF5]/60 md:-left-[57px] md:h-9 md:w-9">
              {bloque.numero}
            </div>

            {/* Título del nivel */}
            <div className="mb-5">
              <h3 className="text-xl font-extrabold text-white md:text-2xl">
                {bloque.nivel}
              </h3>
              <p className="text-sm text-purple-300">{bloque.subtitulo}</p>
            </div>

            {/* Tarjetas de cursos */}
            <div className="grid gap-5 md:grid-cols-2">
              {bloque.cursos.map((curso) => (
                <div
                  key={curso.id}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A0B3B]/80 p-6 transition hover:-translate-y-1 hover:border-[#8B5CF6]/70 hover:bg-[#220E4F]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#6B2CF5]/30 px-2.5 py-1 text-xs font-semibold text-[#D8B4FE]">
                        {curso.herramienta}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-purple-300">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {curso.duracion}
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {curso.clases} clases
                        </span>
                      </div>
                    </div>

                    <h4 className="mt-4 text-lg font-bold text-white group-hover:text-[#E9D5FF]">
                      {curso.titulo}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-purple-200/90">
                      {curso.descripcion}
                    </p>
                  </div>

                  {/* Botón de video de prueba */}
                  <button
                    onClick={() => onVerVideo(curso)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/50 bg-[#6B2CF5]/20 px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#6B2CF5] cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Ver video de prueba
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}