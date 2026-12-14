import Link from "next/link";

interface BotonAccionProps {
  texto: string;
  href: string;
  variante?: "primario" | "secundario";
}

export default function BotonAccion({
  texto,
  href,
  variante = "primario",
}: BotonAccionProps) {
  const estilosBase =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-bold transition-all duration-200 cursor-pointer";

  const estilosVariante =
    variante === "primario"
      ? "bg-white text-[#2E1065] shadow-lg hover:bg-purple-100 hover:scale-105"
      : "border border-white/40 text-white hover:bg-white/10";

  return (
    <Link href={href} className={`${estilosBase} ${estilosVariante}`}>
      {texto}
    </Link>
  );
}