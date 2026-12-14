"use client";

import { useEffect } from "react";
import { X, PlayCircle } from "lucide-react";
import { Curso } from "@/data/cursos";

interface ModalVideoProps {
  curso: Curso | null;
  onClose: () => void;
}

export default function ModalVideo({ curso, onClose }: ModalVideoProps) {
  useEffect(() => {
    const manejarEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", manejarEscape);
    return () => window.removeEventListener("keydown", manejarEscape);
  }, [onClose]);

  if (!curso) return null;

  const esExterno = curso.videoPreview.startsWith("http");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#7C3AED]/40 bg-[#14082E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <PlayCircle className="h-5 w-5 text-[#A855F7]" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C084FC] uppercase">
                Clase de prueba gratuita · {curso.herramienta}
              </p>
              <h3 className="text-base font-bold text-white md:text-lg">
                {curso.titulo}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-purple-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar video"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Reproductor */}
        <div className="aspect-video w-full bg-black">
          {esExterno ? (
            <iframe
              src={curso.videoPreview}
              title={curso.titulo}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={curso.videoPreview}
              src={curso.videoPreview}
              controls
              autoPlay
              className="h-full w-full object-contain"
            >
              Tu navegador no soporta la reproducción de video.
            </video>
          )}
        </div>

        {/* Pie del modal */}
        <div className="flex flex-col items-start justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-purple-200">{curso.descripcion}</p>
          <a
            href={`https://wa.me/51999999999?text=Hola%20Roma%20Group,%20vi%20la%20clase%20de%20prueba%20de%20${encodeURIComponent(
              curso.titulo
            )}%20y%20quiero%20inscribirme`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-[#6B2CF5] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#7C3AED]"
          >
            Quiero este curso
          </a>
        </div>
      </div>
    </div>
  );
}