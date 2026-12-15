"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { LetrasAnimadas, PalabrasRotativas } from "@/components/TextoAnimado";
import RutaAprendizaje from "@/components/RutaAprendizaje";
import ModalVideo from "@/components/ModalVideo";
import { Curso } from "@/data/cursos";

const WHATSAPP_URL =
  "https://wa.me/51935757043?text=Hola%20Roma%20Group,%20quiero%20informaci%C3%B3n%20sobre%20las%20rutas%20de%20edici%C3%B3n";

const BENEFICIOS = [
  "Clases 100% prácticas",
  "Flyer editables",
  "En vivo todos los días",
  "Grabación de clases",
  "Instaladores",
  "Certificado",
];

const HORARIOS = [
  { pais: "Perú / Ecuador / Colombia", hora: "8:00pm" },
  { pais: "México (CDMX)", hora: "7:00pm" },
  { pais: "Bolivia", hora: "9:00pm" },
  { pais: "Argentina", hora: "10:00pm" },
];

export default function Home() {
  const [cursoSeleccionado, setCursoSeleccionado] = useState<Curso | null>(
    null
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1A0845] via-[#130633] to-[#0B031F] text-white selection:bg-[#6B2CF5] selection:text-white">
      {/* Navbar fija */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B031F]/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="leading-none">
              <span className="block text-lg font-black tracking-tight text-white">
                ROMA
              </span>
              <span className="block text-lg font-black tracking-tight text-white">
                GROUP
              </span>
              <span className="mt-0.5 block text-[7px] font-semibold tracking-widest text-purple-300 uppercase">
                Agencia de Publicidad
              </span>
            </div>

            <div className="hidden h-8 w-px bg-white/15 sm:block" />

            <p className="hidden text-[10px] font-semibold leading-tight tracking-wider text-purple-200 uppercase sm:block">
              Academia Virtual
              <br />
              de Publicidad y Marketing Digital
            </p>
          </div>

          <a
            href="#ruta"
            className="rounded-full bg-white px-6 py-2 text-sm font-extrabold text-[#1E0B4B] shadow-md transition hover:scale-105 hover:bg-purple-100"
          >
            Plataforma
          </a>
        </div>
      </header>

      {/* Bloque principal centrado estilo landing */}
      <main className="mx-auto max-w-xl px-5 pt-8 pb-12">
        {/* Título principal */}
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl leading-[1.08]">
          <LetrasAnimadas texto="Domina la creación de" />
          <br />
          <PalabrasRotativas />
        </h1>

        {/* Imagen principal (reemplaza el src por tu foto en public/images/) */}
        <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-[#A855F7]/70 bg-[#1B0B42] shadow-2xl shadow-[#6B2CF5]/25">
          <Image
            src="/images/706020642_962183256788323_4738050195120567268_n.jpg"
            alt="Docente Roma Group"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Íconos de herramientas */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
          {/* Photoshop */}
          <div
            title="Adobe Photoshop"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#31A8FF]/30 bg-[#001E36] text-lg font-extrabold text-[#31A8FF] shadow-md"
          >
            Ps
          </div>

          {/* After Effects */}
          <div
            title="Adobe After Effects"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#9999FF]/30 bg-[#00005B] text-lg font-extrabold text-[#9999FF] shadow-md"
          >
            Ae
          </div>

          {/* Premiere Pro */}
          <div
            title="Adobe Premiere Pro"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#9999FF]/30 bg-[#00005B] text-lg font-extrabold text-[#9999FF] shadow-md"
          >
            Pr
          </div>

          {/* Herramienta de edición / IA */}
          <div
            title="Edición e Inteligencia Artificial"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-300/40 bg-gradient-to-br from-sky-200 to-cyan-500 text-[#082F49] shadow-md"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-7 w-7 fill-current"
            >
              <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm3 2v10h10V7H7Zm2 2h6v6H9V9Z" />
            </svg>
          </div>

          {/* Meta */}
          <div
            title="Meta Ads"
            className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white text-[#0668E1] shadow-md"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 16"
              className="h-5 w-7 fill-none stroke-current"
              strokeWidth="2.2"
            >
              <path d="M5.5 13C3 13 1.5 10.8 1.5 8.2 1.5 5 3.6 2.5 6.2 2.5c2.2 0 3.9 1.8 5.8 5.5 1.9 3.7 3.6 5.5 5.8 5.5 2.6 0 4.7-2.5 4.7-5.7 0-2.6-1.5-4.8-4-4.8-2.1 0-3.7 1.6-5.3 4.6" />
            </svg>
            <span className="mt-0.5 text-[9px] font-extrabold leading-none text-[#1C2B33]">
              Meta
            </span>
          </div>
        </div>

        {/* Descripción */}
        <p className="mt-5 text-center text-sm leading-relaxed text-purple-100/90 sm:text-base">
          Aprende a crear publicidad profesional desde cero hasta llegar a un
          nivel avanzado, desarrolla campañas publicitarias con estrategia y
          obtén resultados profesionales para tu negocio o marca personal.
        </p>

        {/* Botones principales apilados */}
        <div className="mt-6 flex flex-col items-center gap-3.5">
          <a
            href="#ruta"
            className="w-56 rounded-full bg-white py-3 text-center text-lg font-black text-[#1E0B4B] shadow-lg transition hover:scale-105 hover:bg-purple-100"
          >
            Plataforma
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-64 rounded-full bg-[#22C55E] py-3 text-center text-lg font-black text-[#052E16] shadow-lg shadow-[#22C55E]/30 transition hover:scale-105 hover:bg-[#16A34A]"
          >
            Grupo WhatsApp
          </a>
        </div>

        {/* Beneficios */}
        <ul className="mx-auto mt-7 flex w-fit flex-col gap-2 text-sm font-medium text-purple-100 sm:text-base">
          {BENEFICIOS.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Recuadro de Clase Gratuita */}
        <div className="relative mt-12 rounded-3xl border-2 border-white/85 px-6 pt-8 pb-6 sm:px-8">
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#130633] px-3 text-xl font-black text-white sm:text-2xl">
            Sábado 19 de Dic
          </span>

          <p className="text-2xl font-extrabold text-white sm:text-3xl">
            Clase gratuita
          </p>
          <p className="mt-1 text-2xl font-black italic leading-tight text-white sm:text-3xl">
            Como crear anuncios con IA
          </p>

          <div className="mt-5 space-y-1.5 text-sm font-medium text-purple-100 sm:text-base">
            {HORARIOS.map(({ pais, hora }) => (
              <div
                key={pais}
                className="flex items-center justify-between gap-4"
              >
                <span>{pais}</span>
                <span className="font-bold tabular-nums text-white">
                  {hora}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Únete */}
        <div className="mt-7 flex flex-col items-center gap-3">
          <p className="text-2xl font-black text-white">Únete</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-64 rounded-full bg-[#22C55E] py-3 text-center text-lg font-black text-[#052E16] shadow-lg shadow-[#22C55E]/30 transition hover:scale-105 hover:bg-[#16A34A]"
          >
            Grupo WhatsApp
          </a>
        </div>
      </main>

      {/* Banner de inscripción */}
      <section className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#6D28D9] px-5 py-10 text-center shadow-2xl">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            ¿Ya estás listo para tu inscripción?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-purple-100 sm:text-base">
            Únete a nuestra plataforma, una vez dentro encontrarás todos
            nuestros talleres especializados en publicidad digital y tendrás
            acceso directo con nuestro docente.
          </p>
          <a
            href="#ruta"
            className="mt-6 inline-block w-52 rounded-full bg-white py-2.5 text-base font-black text-[#1E0B4B] shadow-lg transition hover:scale-105 hover:bg-purple-100"
          >
            Plataforma
          </a>
        </div>
      </section>

      {/* Ruta de Aprendizaje (ancla #ruta para los botones Plataforma) */}
      <RutaAprendizaje onVerVideo={(curso) => setCursoSeleccionado(curso)} />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B031F] py-6 text-center text-xs font-bold tracking-widest text-white/80 uppercase">
        GRUPO ROMA HOLDING S. A. C.
      </footer>

      {/* Modal de Reproducción de Video */}
      <ModalVideo
        curso={cursoSeleccionado}
        onClose={() => setCursoSeleccionado(null)}
      />
    </div>
  );
}
