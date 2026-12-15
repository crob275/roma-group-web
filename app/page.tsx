"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, CheckCircle2, ArrowRight } from "lucide-react";
import { LetrasAnimadas, PalabrasRotativas } from "@/components/TextoAnimado";
import RutaAprendizaje from "@/components/RutaAprendizaje";
import ModalVideo from "@/components/ModalVideo";
import { Curso } from "@/data/cursos";

const VIDEO_TRAILER: Curso = {
  id: "trailer",
  titulo: "Bienvenida a Roma Group Academy",
  descripcion:
    "Conoce nuestra metodología práctica de agencia para editar videos y fotografías profesionales.",
  duracion: "01:45",
  clases: 1,
  herramienta: "Tráiler Oficial",
  videoPreview: "/videos/trailer-roma.mp4",
};

export default function Home() {
  const [cursoSeleccionado, setCursoSeleccionado] = useState<Curso | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[#0E0524] text-white selection:bg-[#6B2CF5] selection:text-white">
      {/* Navbar fija */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0524]/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/706020642_962183256788323_4738050195120567268_n.jpg"
              alt="Logo Roma Group"
              width={44}
              height={44}
              className="rounded-xl ring-1 ring-white/20"
              priority
            />
            <div>
              <span className="block text-base font-extrabold tracking-wide leading-none">
                ROMA GROUP
              </span>
              <span className="text-[11px] tracking-widest text-purple-300 uppercase">
                Academia Audiovisual
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-purple-200 md:flex">
            <a href="#ruta" className="transition hover:text-white">
              Ruta de aprendizaje
            </a>
            <button
              onClick={() => setCursoSeleccionado(VIDEO_TRAILER)}
              className="transition hover:text-white cursor-pointer"
            >
              Ver tráiler
            </button>
          </nav>

          <a
            href="#ruta"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#2E1065] transition hover:bg-purple-100"
          >
            Empezar ahora
          </a>
        </div>
      </header>

      {/* Hero estilo Crehana con paleta Roma Group */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#6B2CF5]/30 via-[#2B1068]/40 to-[#0E0524] pt-6 pb-16 md:pt-8 md:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          {/* Columna izquierda: Animación de letras y propuesta */}
          <div>
            <span className="inline-block rounded-full border border-[#A855F7]/40 bg-[#6B2CF5]/25 px-4 py-1 text-xs font-bold tracking-widest text-[#E9D5FF] uppercase">
              Agencia de Publicidad &amp; Academia
            </span>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              <LetrasAnimadas texto="Domina la creación de" />
              <br />
              <PalabrasRotativas />
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-purple-100/90 md:text-lg">
              Aprende con proyectos reales de agencia. Desde tus primeros cortes
              y retoques hasta campañas publicitarias completas con certificación
              de <strong>Roma Group</strong>.
            </p>

            {/* Botones principales */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ruta"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B2CF5] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#6B2CF5]/40 transition hover:scale-105 hover:bg-[#7C3AED]"
              >
                Explorar ruta de aprendizaje
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://wa.me/51935757043?text=Hola%20Roma%20Group,%20quiero%20informaci%C3%B3n%20sobre%20las%20rutas%20de%20edici%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-[#052E16] shadow-lg shadow-[#25D366]/30 transition hover:scale-105 hover:bg-[#22C55E]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                Escribir por WhatsApp
              </a>

              <button
                onClick={() => setCursoSeleccionado(VIDEO_TRAILER)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/15 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current text-[#C084FC]" />
                Ver clase muestra
              </button>
            </div>

            {/* Beneficios rápidos */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-purple-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#A855F7]" />
                100% práctico
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#A855F7]" />
                Archivos editables incluidos
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#A855F7]" />
                Certificado Roma Group
              </span>
            </div>
          </div>

          {/* Columna derecha: Tarjeta interactiva de video de prueba */}
          <div className="relative">
            <div
              onClick={() => setCursoSeleccionado(VIDEO_TRAILER)}
              className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-3xl border border-[#8B5CF6]/50 bg-gradient-to-br from-[#6B2CF5] via-[#4318A8] to-[#1E0B4B] shadow-2xl shadow-[#6B2CF5]/30"
            >
              {/* Fondo visual con el logo de Roma Group */}
              <Image
                src="/images/706020642_962183256788323_4738050195120567268_n.jpg"
                alt="Vista previa de clase Roma Group"
                fill
                className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0524] via-[#0E0524]/30 to-transparent" />

              {/* Botón Play central */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#4318A8] shadow-2xl transition duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </div>
              </div>

              {/* Etiqueta inferior */}
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0E0524]/75 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-xs font-bold text-[#C084FC] uppercase">
                    Video de prueba
                  </p>
                  <p className="text-sm font-bold text-white">
                    Mira cómo editamos una campaña real
                  </p>
                </div>
                <span className="rounded-lg bg-[#6B2CF5] px-2.5 py-1 text-xs font-bold">
                  01:45
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ruta de Aprendizaje */}
      <RutaAprendizaje onVerVideo={(curso) => setCursoSeleccionado(curso)} />

      {/* Banner final de inscripción */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl bg-gradient-to-r from-[#6B2CF5] via-[#4318A8] to-[#2B1068] p-10 text-center shadow-2xl md:p-14">
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            ¿Listo para editar como agencia?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-purple-100">
            Escríbenos y te ayudamos a elegir el nivel ideal según tu
            experiencia en video o fotografía.
          </p>
          <a
            href="https://wa.me/51935757043?text=Hola%20Roma%20Group,%20quiero%20informaci%C3%B3n%20sobre%20las%20rutas%20de%20edici%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-extrabold text-[#2E1065] shadow-lg transition hover:scale-105 hover:bg-purple-100"
          >
            Inscribirme por WhatsApp
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Modal de Reproducción de Video */}
      <ModalVideo
        curso={cursoSeleccionado}
        onClose={() => setCursoSeleccionado(null)}
      />
    </div>
  );
}