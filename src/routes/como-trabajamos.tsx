import { createFileRoute, Link } from "@tanstack/react-router";
import { MATERIALS } from "@/lib/catalog";
import { btn } from "@/components/ui-btn";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export const Route = createFileRoute("/como-trabajamos")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Cómo trabajamos y materiales — RetroGamez3D" },
      { name: "description", content: "Nuestro proceso de impresión 3D paso a paso con Ethan y Kuro, materiales disponibles y preguntas frecuentes." },
      { property: "og:title", content: "Cómo trabajamos — RetroGamez3D" },
      { property: "og:description", content: "Proceso, materiales y preguntas frecuentes de impresión 3D en RetroGamez3D." },
    ],
  }),
  component: Como,
});

const PASOS = [
  {
    n: "01",
    t: "Nos cuentas tu idea",
    d: "Nos envías tu archivo 3D (STL, OBJ, 3MF) o nos describes lo que buscas a través de nuestro formulario o Instagram.",
    img: "/pasos/paso-1.jpg",
    alt: "Recepción de proyectos y archivos 3D en el taller",
  },
  {
    n: "02",
    t: "Revisamos y optimizamos",
    d: "Analizamos la geometría de tu modelo, corregimos mallas y configuramos el laminado (slicing) para asegurar máxima resistencia y detalle.",
    img: "/pasos/paso-2.jpg",
    alt: "Preparación digital y slicing del modelo 3D",
  },
  {
    n: "03",
    t: "Calibramos e imprimimos",
    d: "Seleccionamos el filamento ideal, nivelamos la impresora y fabricamos tu pieza capa por capa con los mejores parámetros técnicos.",
    img: "/pasos/paso-3.jpg",
    alt: "Fabricación e impresión 3D en el taller",
  },
  {
    n: "04",
    t: "Control de calidad y entrega",
    d: "Inspeccionamos cada acabado, retiramos soportes cuidadosamente y embalamos tu pedido de forma protegida para despacho a todo Chile.",
    img: "/pasos/paso-4.jpg",
    alt: "Inspección final de calidad y despacho del pedido",
  },
];

const MATERIALES = MATERIALS.map((material) => [
  material,
  "Filamento termoplástico biodegradable de alta precisión y rigidez. Acabado brillante o mate, perfecto para decoración, figuras y soportes de setup.",
]);

const FAQ = [
  ["¿No tengo archivo 3D, igual pueden ayudarme?", "¡Por supuesto! Si tienes una idea, fotos de referencia o medidas, te ayudamos a buscar un modelo compatible o te orientamos para diseñarlo."],
  ["¿Hacen envíos a todo Chile?", "Sí, realizamos envíos a todo el país vía Starken, Blue Express o Chilexpress, con embalaje acolchado especial para figuras frágiles."],
  ["¿Qué colores tienen disponibles?", "Contamos con una amplia variedad de colores en stock (negro mate, blanco seda, rojo, azul, dorado, etc.). Puedes consultarnos por el tono exacto que quieras."],
];

function Como() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <div className="border-b border-border pb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// Proceso del Taller</p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">Cómo trabajamos</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
            Desde el archivo digital hasta la pieza en tus manos: así opera el equipo de RetroGamez3D.
          </p>
        </div>
      </div>

      {/* 2x2 Grid de Pasos según el bosquejo */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {PASOS.map((p) => (
          <article key={p.n} className="group flex flex-col">
            {/* Contenedor de la Imagen con Badge numérico */}
            <div className="relative overflow-hidden rounded-md border border-border bg-card transition-all duration-300 group-hover:border-primary/70 group-hover:shadow-[0_8px_30px_rgba(249,115,22,0.15)]">
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Badge 01, 02, 03, 04 en esquina superior izquierda */}
              <div className="absolute left-3.5 top-3.5 flex items-center justify-center rounded-sm bg-background/90 px-2.5 py-1 font-mono text-sm font-extrabold text-primary shadow backdrop-blur-md border border-border/80">
                {p.n}
              </div>
            </div>

            {/* Texto debajo de la imagen */}
            <div className="mt-4 px-1">
              <h2 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {p.t}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.d}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Quality Guarantee Banner */}
      <div className="mt-16 rounded-sm border border-primary/30 bg-gradient-to-r from-card via-card/90 to-primary/5 p-8 md:p-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-primary font-semibold uppercase tracking-wider">
              <ShieldCheck size={16} />
              <span>Sello de Calidad RetroGamez3D</span>
            </div>
            <h2 className="text-2xl font-bold md:text-3xl">Cada pedido incluye Tarjeta de Calidad</h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              Nuestras piezas son revisadas a mano antes de ser embaladas. Si alguna capa no queda como esperabas, la reimprimimos sin costo extra.
            </p>
          </div>
          <Link to="/tu-proyecto" className={btn() + " shrink-0"}>
            Cotizar mi proyecto
          </Link>
        </div>
      </div>

      {/* Materials */}
      <div className="mt-20">
        <div className="flex items-center gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// Filamentos</p>
        </div>
        <h2 className="mt-2 text-3xl font-bold">Materiales del Taller</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {MATERIALES.map(([m, d]) => (
            <div key={m} className="layer-grid rounded-sm border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-bold text-primary">{m} Premium</span>
                <span className="font-mono text-xs text-muted-foreground">1.75 mm</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-20">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// Dudas comunes</p>
        <h2 className="mt-2 text-3xl font-bold">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-5 transition-colors">
              <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-foreground group-open:text-primary">
                <span>{q}</span>
                <span className="font-mono text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
