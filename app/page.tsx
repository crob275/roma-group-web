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
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
          <div className="flex flex-col">
            <div className="flex flex-col leading-[0.86]">
              <span className="text-lg font-black tracking-tight text-white">
                ROMA
              </span>
              <span className="text-lg font-black tracking-tight text-white">
                GROUP
              </span>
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

        {/* Logos originales de herramientas */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
          {/* Adobe Photoshop */}
          <div
            title="Adobe Photoshop"
            className="h-12 w-12 overflow-hidden rounded-xl shadow-lg transition hover:scale-110"
          >
            <svg viewBox="0 0 240 234" className="h-full w-full">
              <rect width="240" height="234" rx="42" fill="#001E36" />
              <path
                fill="#31A8FF"
                d="M54 164V61c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 1 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3s-9.6 9.8-16.1 12.2c-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1s-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4h-19.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.7 8.2-5.1 2.1-2.5 3.1-5.9 3.1-10.3 0-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1zm116.7 23.7c-3-1.6-6.2-2.7-9.6-3.4-3.7-.8-7.4-1.3-11.2-1.3-2.9 0-5.1.4-6.7 1.1-1.6.6-2.7 1.5-3.3 2.5-.5.9-.8 1.9-.8 2.9 0 1 .4 1.9 1 2.8.9 1.1 2 2 3.3 2.8 2.2 1.2 4.6 2.3 7 3.3 5.2 1.8 10.2 4.3 14.8 7.3 3.3 2.2 6 5.1 7.9 8.6 1.6 3.2 2.4 6.7 2.3 10.3.1 4.7-1.3 9.4-4 13.3-2.8 4-6.7 7.1-11.3 9-5 2.2-11 3.3-18.1 3.3-4.6 0-9.1-.4-13.6-1.3-3.5-.6-7-1.7-10.2-3.2-.7-.4-1.2-1.1-1.1-1.9v-17.4c0-.3.1-.7.4-.9s.6-.1.9.1c3.9 2.3 8 3.9 12.4 4.9 3.8 1 7.8 1.5 11.8 1.5 3.8 0 6.5-.5 8.3-1.4 1.6-.7 2.7-2.3 2.7-4 0-1.4-.8-2.7-2.4-4-1.6-1.3-4.9-2.8-9.8-4.7-5.1-1.8-9.8-4.2-14.2-7.2-3.1-2.2-5.7-5.1-7.6-8.5-1.6-3.2-2.4-6.7-2.3-10.2 0-4.3 1.2-8.4 3.4-12.1 2.5-4 6.2-7.2 10.6-9.2 4.7-2.3 10.6-3.5 17.7-3.5 4.2 0 8.3.3 12.5.9 3 .4 5.9 1.2 8.7 2.3.4.1.8.5 1 .9.1.4.2.8.2 1.2v16.3c0 .4-.2.8-.5 1-.4.2-.8.2-1.2 0z"
              />
            </svg>
          </div>

          {/* Adobe After Effects */}
          <div
            title="Adobe After Effects"
            className="h-12 w-12 overflow-hidden rounded-xl shadow-lg transition hover:scale-110"
          >
            <svg viewBox="0 0 240 234" className="h-full w-full">
              <rect width="240" height="234" rx="42" fill="#00005B" />
              <path
                fill="#9999FF"
                d="M99.7 137.4H62.5l-7.6 23.5c-.2.9-1 1.5-1.9 1.4H34.2c-1.1 0-1.4-.6-1.1-1.8l32.2-92.7c.3-1 .6-2.1 1-3.3.4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h25.9c.8 0 1.2.3 1.3.8l36.5 103c.3 1.1 0 1.6-1 1.6h-21.2c-.7.1-1.4-.4-1.6-1.1l-7.9-23.8zm-31.3-20.3h25.4c-.6-2.1-1.4-4.6-2.3-7.2-.9-2.7-1.8-5.6-2.7-8.6-.9-3-1.8-6-2.7-9s-1.8-5.8-2.6-8.5c-.8-2.7-1.5-5-2-7.1h-.2c-.9 3.9-2 7.8-3.2 11.8-1.4 4.4-2.8 9-4.3 13.7-1.4 4.7-2.9 9.2-4.2 13.1-.1.8-.1 1.4-.2 1.8zm92.8-10.6c-4.3 0-8.4 1.3-11.8 3.9-3.3 2.6-5.5 6.4-6.2 10.6-.4 2.4-.5 4.8-.5 7.2h29.9c0-2.1-.1-4.1-.5-6.1-.4-2-.9-3.9-1.8-5.7-1.5-3.2-4.2-6.1-9.1-9.9zm-17.9 35.4c.4 4.7 2.3 9.2 5.7 12.6 3.7 3.4 8.7 5.2 13.8 5 4-.1 7.9-.6 11.7-1.7 3.3-.9 6.5-2.1 9.5-3.7.7-.4 1.2-.2 1.2.8v16c0 .5-.1 1-.3 1.4-.2.4-.6.7-1 .9-3.3 1.7-6.9 2.9-10.5 3.7-4.5 1-9.1 1.5-13.7 1.4-6.9 0-13.7-1.3-20-4.1-5.4-2.4-10-6.4-13.2-11.4-3.2-5.1-4.8-11.4-4.8-18.9 0-6.6 1.4-13.1 4.2-19 2.8-5.8 6.9-10.9 12.1-14.8 5.5-4.1 12.3-6.2 19.3-6.1 5.9-.1 11.7 1.3 16.9 4.1 4.6 2.5 8.4 6.2 11 10.8 2.5 4.4 3.8 9.4 3.8 14.5 0 2.3-.1 4.5-.3 6.7-.1 1.7-.3 3.2-.5 4.5-.1.7-.7 1.3-1.4 1.3h-43.1z"
              />
            </svg>
          </div>

          {/* Adobe Premiere Pro */}
          <div
            title="Adobe Premiere Pro"
            className="h-12 w-12 overflow-hidden rounded-xl shadow-lg transition hover:scale-110"
          >
            <svg viewBox="0 0 240 234" className="h-full w-full">
              <rect width="240" height="234" rx="42" fill="#00005B" />
              <path
                fill="#9999FF"
                d="M57 164V61c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 1 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3s-9.6 9.8-16.1 12.2c-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1s-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4H58.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.7 8.2-5.1 2.1-2.5 3.1-5.9 3.1-10.3 0-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1zm72 6.8h17.5c1 0 1.8.7 2.1 1.6.3.8.5 1.6.6 2.5.2 1 .4 2.1.5 3.1.1 1.1.2 2.3.2 3.6 3-3.5 6.6-6.4 10.7-8.6 4.6-2.6 9.9-4 15.2-3.9.7-.1 1.3.4 1.4 1.1v19.5c0 .8-.5 1.1-1.6 1.1-3.4-.2-6.8.1-10.1.9-2.8.6-5.5 1.5-8 2.8-2 1-3.7 2.4-5 4.2v51c0 1-.4 1.4-1.3 1.4h-19.5c-.8.1-1.5-.4-1.6-1.2v-55.6c0-2.4 0-4.9-.1-7.5s-.1-5.2-.2-7.8c0-2.3-.2-4.5-.4-6.8-.1-.5.2-1 .7-1.1 0-.2.3-.3.6-.3z"
              />
            </svg>
          </div>

          {/* CapCut */}
          <div
            title="CapCut"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2 shadow-lg transition hover:scale-110"
          >
            <svg viewBox="0 0 24 24" className="h-full w-full fill-[#111827]">
              <path d="M18.6 5.5H4.2a1.7 1.7 0 0 0-1.7 1.7v2.4l7.8 3.9-7.8 3.9v2.4a1.7 1.7 0 0 0 1.7 1.7h14.4a1.7 1.7 0 0 0 1.7-1.7v-2.1l-7.2-3.6 7.2-3.6V7.2a1.7 1.7 0 0 0-1.7-1.7Zm-1.2 9.1-3.1-1.5 3.1-1.5v3ZM4.6 7.6h13.5v1.5L11.4 12.4 4.6 9.1V7.6Zm0 10.8v-1.5l6.8-3.3 6.7 3.3v1.5H4.6Z" />
            </svg>
          </div>

          {/* Meta */}
          <div
            title="Meta Ads"
            className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-white shadow-lg transition hover:scale-110"
          >
            <svg viewBox="0 0 36 24" className="h-5 w-7">
              <defs>
                <linearGradient id="metaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0081FB" />
                  <stop offset="100%" stopColor="#0064E0" />
                </linearGradient>
              </defs>
              <path
                fill="none"
                stroke="url(#metaGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                d="M9.5 18.5C5.6 18.5 3 15.2 3 11.4 3 6.8 6.4 3.5 10.4 3.5c3.2 0 5.7 2.4 8.1 7.1 2.4 4.7 4.9 7.9 8.1 7.9 3.9 0 6.4-3.3 6.4-7.2 0-4.4-3-7.8-6.8-7.8-3 0-5.4 2.1-7.7 6.3"
              />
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

        {/* Botones principales apilados con animación CTA */}
        <div className="mt-6 flex flex-col items-center gap-4">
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
            className="w-64 rounded-full bg-white py-3.5 text-center text-xl font-black text-[#1E0B4B] shadow-[0_0_25px_rgba(255,255,255,0.35)] transition-colors hover:bg-purple-100 sm:w-72 sm:text-2xl"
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
            className="w-72 rounded-full bg-[#22C55E] py-3.5 text-center text-xl font-black text-[#052E16] shadow-[0_0_28px_rgba(34,197,94,0.45)] transition-colors hover:bg-[#16A34A] sm:w-80 sm:text-2xl"
          >
            Grupo WhatsApp
          </motion.a>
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
            className="w-72 rounded-full bg-[#22C55E] py-3.5 text-center text-xl font-black text-[#052E16] shadow-[0_0_28px_rgba(34,197,94,0.45)] transition-colors hover:bg-[#16A34A] sm:w-80 sm:text-2xl"
          >
            Grupo WhatsApp
          </motion.a>
        </div>
      </main>

      {/* Banner de inscripción */}
      <section
        id="inscripcion"
        className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#6D28D9] px-5 py-10 text-center shadow-2xl"
      >
        <div className="mx-auto max-w-xl">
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
