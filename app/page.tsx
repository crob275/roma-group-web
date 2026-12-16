"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { LetrasAnimadas, PalabrasRotativas } from "@/components/TextoAnimado";

const WHATSAPP_URL =
  "https://chat.whatsapp.com/HVsG09eonOG1NUSHnHSm4R?s=cl&p=a&iam=2";

const PLATAFORMA_URL =
  "https://www.skool.com/disenadores-emprendedores-7342/about";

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
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1A0845] via-[#130633] to-[#0B031F] text-white selection:bg-[#6B2CF5] selection:text-white">
      {/* Navbar fija */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B031F]/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 lg:max-w-6xl lg:px-8">
          <div className="flex flex-col">
            <div className="relative h-14 w-44 overflow-hidden sm:h-16 sm:w-52">
              <Image
                src="/icons/roma-group.png"
                alt="ROMA GROUP"
                fill
                className="object-contain object-left scale-[1.75] origin-left mix-blend-screen"
                priority
              />
            </div>
            <span className="mt-1 text-[9px] font-semibold leading-tight tracking-wide text-purple-200 uppercase sm:text-[10px]">
              Academia Virtual de Publicidad y Marketing Digital
            </span>
          </div>

          <a
            href={PLATAFORMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-white px-6 py-2 text-sm font-extrabold text-[#1E0B4B] shadow-md transition hover:scale-105 hover:bg-purple-100"
          >
            Plataforma
          </a>
        </div>
      </header>

      {/* Bloque principal: en móvil vertical, en PC (lg) dos columnas estéticas */}
      <main className="mx-auto max-w-xl px-5 pt-8 pb-12 lg:max-w-6xl lg:px-8 lg:pt-14 lg:pb-20">
        <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12">
          {/* Título principal */}
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl leading-[1.08] lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:text-5xl xl:text-[3.4rem]">
            <LetrasAnimadas texto="Domina la creación de" />
            <br />
            <PalabrasRotativas />
          </h1>

          {/* Imagen principal (reemplaza el src por tu foto en public/images/) */}
          <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-[#A855F7]/70 bg-[#1B0B42] shadow-2xl shadow-[#6B2CF5]/25 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-3 lg:mt-0 lg:shadow-[0_20px_60px_rgba(107,44,245,0.35)]">
            <Image
              src="/images/706020642_962183256788323_4738050195120567268_n.jpg"
              alt="Docente Roma Group"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Logos de herramientas */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4 lg:col-span-6 lg:col-start-7 lg:row-start-4 lg:mt-6">
            <div
              title="Adobe Photoshop"
              className="relative h-14 w-14 overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/15 transition hover:scale-110 sm:h-16 sm:w-16"
            >
              <Image
                src="/icons/ps.png"
                alt="Adobe Photoshop"
                fill
                className="object-cover scale-[1.72]"
              />
            </div>

            <div
              title="Adobe After Effects"
              className="relative h-14 w-14 overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/15 transition hover:scale-110 sm:h-16 sm:w-16"
            >
              <Image
                src="/icons/ae.png"
                alt="Adobe After Effects"
                fill
                className="object-cover scale-[1.72]"
              />
            </div>

            <div
              title="Adobe Premiere Pro"
              className="relative h-14 w-14 overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/15 transition hover:scale-110 sm:h-16 sm:w-16"
            >
              <Image
                src="/icons/pr.png"
                alt="Adobe Premiere Pro"
                fill
                className="object-cover scale-[1.72]"
              />
            </div>

            <div
              title="Inteligencia Artificial"
              className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-white/15 transition hover:scale-110 sm:h-16 sm:w-16"
            >
              <Image
                src="/icons/ai.png"
                alt="Inteligencia Artificial"
                fill
                className="object-cover scale-[1.22]"
              />
            </div>

            <div
              title="Meta Ads"
              className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-white/15 transition hover:scale-110 sm:h-16 sm:w-16"
            >
              <Image
                src="/icons/meta.png"
                alt="Meta Ads"
                fill
                className="object-cover scale-[1.28]"
              />
            </div>
          </div>

        {/* Descripción */}
        <p className="mt-5 text-center text-sm leading-relaxed text-purple-100/90 sm:text-base lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:mt-5 lg:text-left lg:text-lg">
          Aprende a crear publicidad profesional desde cero hasta llegar a un
          nivel avanzado, desarrolla campañas publicitarias con estrategia y
          obtén resultados profesionales para tu negocio o marca personal.
        </p>

        {/* Botones principales apilados en móvil, en fila en PC */}
        <div className="mt-6 flex flex-col items-center gap-4 lg:col-span-6 lg:col-start-1 lg:row-start-3 lg:mt-7 lg:flex-row lg:items-center lg:justify-start">
          <motion.a
            href={PLATAFORMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            animate={{ scale: [1, 1.035, 1] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="w-64 rounded-full bg-white py-3.5 text-center text-xl font-black text-[#1E0B4B] shadow-[0_0_25px_rgba(255,255,255,0.35)] transition-colors hover:bg-purple-100 sm:w-72 sm:text-2xl lg:w-auto lg:px-9 lg:text-xl"
          >
            Plataforma
          </motion.a>

          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            animate={{ scale: [1, 1.035, 1] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.9,
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="w-72 rounded-full bg-[#22C55E] py-3.5 text-center text-xl font-black text-[#052E16] shadow-[0_0_28px_rgba(34,197,94,0.45)] transition-colors hover:bg-[#16A34A] sm:w-80 sm:text-2xl lg:w-auto lg:px-9 lg:text-xl"
          >
            Grupo WhatsApp
          </motion.a>
        </div>

        {/* Beneficios */}
        <ul className="mx-auto mt-7 flex w-fit flex-col gap-2 text-sm font-medium text-purple-100 sm:text-base lg:col-span-6 lg:col-start-1 lg:row-start-4 lg:mx-0 lg:mt-7 lg:grid lg:w-full lg:grid-cols-2 lg:gap-x-6 lg:gap-y-2.5">
          {BENEFICIOS.map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A855F7]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        </div>

        {/* Sección inferior: Evento y Únete en dos columnas en PC */}
        <div className="lg:mt-20 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Recuadro de Clase Gratuita */}
          <div className="relative mt-12 rounded-3xl border-2 border-white/85 px-6 pt-9 pb-6 sm:px-8 lg:col-span-7 lg:mt-0 lg:px-10 lg:py-9">
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#130633] px-4 text-2xl font-black text-white sm:text-3xl">
              Sábado 26 de Dic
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
          <div className="mt-7 flex flex-col items-center gap-3 lg:col-span-5 lg:mt-0 lg:rounded-3xl lg:border lg:border-white/10 lg:bg-white/[0.04] lg:p-10 lg:text-center lg:shadow-xl">
            <p className="text-2xl font-black text-white lg:text-3xl">Únete</p>
            <p className="hidden text-sm text-purple-200/90 lg:block">
              Recibe el enlace de acceso a la clase gratuita y entérate de todas
              las novedades en vivo.
            </p>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              animate={{ scale: [1, 1.035, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              className="w-72 rounded-full bg-[#22C55E] py-3.5 text-center text-xl font-black text-[#052E16] shadow-[0_0_28px_rgba(34,197,94,0.45)] transition-colors hover:bg-[#16A34A] sm:w-80 sm:text-2xl lg:mt-2 lg:w-full"
            >
              Grupo WhatsApp
            </motion.a>
          </div>
        </div>
      </main>

      {/* Banner de inscripción */}
      <section
        id="inscripcion"
        className="bg-gradient-to-r from-[#6B2CF5] via-[#4318A8] to-[#2B1068] px-5 py-10 text-center shadow-2xl lg:py-14"
      >
        <div className="mx-auto max-w-xl lg:max-w-3xl">
          <h2 className="text-2xl font-black text-white sm:text-3xl">
            ¿Ya estás listo para tu inscripción?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-purple-100 sm:text-base">
            Únete a nuestra plataforma, una vez dentro encontrarás todos
            nuestros talleres especializados en publicidad digital y tendrás
            acceso directo con nuestro docente.
          </p>
          <motion.a
            href={PLATAFORMA_URL}
            target="_blank"
            rel="noopener noreferrer"
            animate={{ scale: [1, 1.035, 1] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-block w-60 rounded-full bg-white py-3 text-xl font-black text-[#1E0B4B] shadow-[0_0_25px_rgba(255,255,255,0.35)] transition-colors hover:bg-purple-100"
          >
            Plataforma
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B031F] py-6 text-center text-xs font-bold tracking-widest text-white/80 uppercase">
        GRUPO ROMA HOLDING S. A. C.
      </footer>
    </div>
  );
}
