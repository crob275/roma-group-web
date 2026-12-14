export interface Curso {
  id: string;
  titulo: string;
  descripcion: string;
  duracion: string;
  clases: number;
  herramienta: string;
  videoPreview: string;
}

export interface NivelRuta {
  numero: number;
  nivel: string;
  subtitulo: string;
  cursos: Curso[];
}

export const RUTAS_APRENDIZAJE: Record<"video" | "foto", NivelRuta[]> = {
  video: [
    {
      numero: 1,
      nivel: "Nivel Básico",
      subtitulo: "Domina el flujo de trabajo, cortes y narrativa visual",
      cursos: [
        {
          id: "vid-1",
          titulo: "Fundamentos de Edición de Video para Redes",
          descripcion:
            "Aprende estructura de guion, cortes dinámicos, ritmo y exportación en máxima calidad para Reels y TikTok.",
          duracion: "4h 30m",
          clases: 18,
          herramienta: "Premiere Pro / CapCut",
          videoPreview: "/videos/demo-basico.mp4",
        },
        {
          id: "vid-2",
          titulo: "Diseño Sonoro y Mezcla de Audio Profesional",
          descripcion:
            "Limpia voces, sincroniza efectos de sonido (SFX) y musicaliza anuncios publicitarios sin saturar el audio.",
          duracion: "3h 15m",
          clases: 14,
          herramienta: "Audition / Premiere",
          videoPreview: "/videos/demo-audio.mp4",
        },
      ],
    },
    {
      numero: 2,
      nivel: "Nivel Intermedio",
      subtitulo: "Eleva la estética con colorización y gráficos animados",
      cursos: [
        {
          id: "vid-3",
          titulo: "Corrección de Color y Look Cinematográfico",
          descripcion:
            "Maneja curvas RGB, nodos, LUTs y corrección de piel para darle acabado de comercial a tus videos.",
          duracion: "5h 40m",
          clases: 22,
          herramienta: "DaVinci Resolve",
          videoPreview: "/videos/demo-color.mp4",
        },
        {
          id: "vid-4",
          titulo: "Motion Graphics y Títulos Dinámicos",
          descripcion:
            "Crea animaciones de texto, transiciones personalizadas y gráficos llamativos para marcas.",
          duracion: "6h 10m",
          clases: 25,
          herramienta: "After Effects",
          videoPreview: "/videos/demo-motion.mp4",
        },
      ],
    },
    {
      numero: 3,
      nivel: "Nivel Agencia (Avanzado)",
      subtitulo: "Producción comercial lista para clientes reales",
      cursos: [
        {
          id: "vid-5",
          titulo: "Edición de Comerciales y Portafolio Rentable",
          descripcion:
            "Produce una campaña publicitaria completa de principio a fin y aprende a cotizar tus servicios.",
          duracion: "7h 00m",
          clases: 20,
          herramienta: "Flujo Completo",
          videoPreview: "/videos/demo-comercial.mp4",
        },
      ],
    },
  ],
  foto: [
    {
      numero: 1,
      nivel: "Nivel Básico",
      subtitulo: "Bases de luz, encuadre y revelado digital",
      cursos: [
        {
          id: "fot-1",
          titulo: "Revelado Digital y Manejo de Color en Lightroom",
          descripcion:
            "Domina exposición, contraste, perfiles de color y crea tus propios presets consistentes.",
          duracion: "4h 00m",
          clases: 16,
          herramienta: "Adobe Lightroom",
          videoPreview: "/videos/demo-foto-luz.mp4",
        },
      ],
    },
    {
      numero: 2,
      nivel: "Nivel Intermedio",
      subtitulo: "Retoque profesional y fotomontaje comercial",
      cursos: [
        {
          id: "fot-2",
          titulo: "Retoque Publicitario y Fotografía de Producto",
          descripcion:
            "Separación de frecuencias, limpieza de imperfecciones, sombras realistas y composición para e-commerce.",
          duracion: "6h 20m",
          clases: 24,
          herramienta: "Adobe Photoshop",
          videoPreview: "/videos/demo-producto.mp4",
        },
      ],
    },
    {
      numero: 3,
      nivel: "Nivel Agencia (Avanzado)",
      subtitulo: "Dirección de arte y campañas digitales",
      cursos: [
        {
          id: "fot-3",
          titulo: "Dirección Creativa y Piezas de Alto Impacto",
          descripcion:
            "Integra fotografía, tipografía e identidad visual para anuncios que convierten en redes sociales.",
          duracion: "5h 15m",
          clases: 19,
          herramienta: "Photoshop + IA",
          videoPreview: "/videos/demo-campana.mp4",
        },
      ],
    },
  ],
};
