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
    d: "Envías tu archivo 3D (STL, OBJ, 3MF) o nos describes lo que buscas por nuestro formulario o WhatsApp.",
    img: "/mascotas/ethan_pixel.png",
    mascot: "Ethan",
    role: "Recepción",
  },
  {
    n: "02",
    t: "Kuro revisa y optimiza",
    d: "Kuro analiza la geometría, corrige mallas y configura el laminado (slicing) para máxima resistencia y detalle.",
    img: "/mascotas/kuro_head.png",
    mascot: "Kuro",
    role: "Modelado & Slicing",
  },
  {
    n: "03",
    t: "Ethan calibra e imprime",
    d: "Ethan selecciona la bobina de filamento adecuada, nivela la cama e inicia la fabricación capa por capa.",
    img: "/mascotas/ethan_head.png",
    mascot: "Ethan",
    role: "Técnico de Taller",
  },
  {
    n: "04",
    t: "Control de Calidad y Entrega",
    d: "Inspeccionamos cada detalle, retiramos soportes con precisión y despachamos tu pedido con tarjeta de calidad.",
    img: "/mascotas/kuro_pixel.png",
    mascot: "Ethan & Kuro",
    role: "Inspección Final",
  },
];

const MATERIALES = MATERIALS.map((material) => [
  material,
  "Filamento termoplástico biodegradable de alta precisión y rigidez. Acabado brillante o mate, perfecto para decoración, figuras y soportes de setup.",
]);

const FAQ = [
  ["¿No tengo archivo 3D, igual pueden ayudarme?", "¡Por supuesto! Si tienes una idea, fotos de referencia o medidas, te ayudamos a buscar un modelo compatible o te orientamos para diseñarlo."],
  ["¿Qué tamaño máximo imprimen?", "Nuestras impresoras admiten piezas continuas de hasta 25 × 25 × 25 cm. Para modelos más grandes (cascos, espadas, bustos), los imprimimos por partes con encastres perfectos."],
  ["¿Hacen envíos a todo Chile?", "Sí, realizamos envíos a todo el país vía Starken, Blue Express o Chilexpress, con embalaje acolchado especial para figuras frágiles."],
  ["¿Qué colores tienen disponibles?", "Contamos con una amplia variedad de colores en stock (negro mate, blanco seda, rojo, azul, dorado, etc.). Puedes consultarnos por el tono exacto que quieras."],
];

function Como() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// Proceso del Taller</p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">Cómo trabajamos</h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
            Desde el archivo digital hasta la pieza en tus manos: así opera el equipo de RetroGamez3D.
          </p>
        </div>

        {/* Mascot Team pill badge */}
        <div className="flex items-center gap-3 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 self-start md:self-auto">
          <div className="flex -space-x-2">
            <img src="/mascotas/ethan_head.png" alt="Ethan" className="h-8 w-8 rounded-full border-2 border-background object-cover bg-card" />
            <img src="/mascotas/kuro_head.png" alt="Kuro" className="h-8 w-8 rounded-full border-2 border-background object-cover bg-card" />
          </div>
          <div className="font-mono text-xs">
            <span className="font-bold text-foreground">Equipo Oficial</span>
            <span className="block text-[10px] text-primary">Ethan & Kuro</span>
          </div>
        </div>
      </div>

      {/* Step Cards with Mascot Integrations */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map((p) => (
          <div key={p.n} className="group relative flex flex-col justify-between rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary/60">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-extrabold text-primary">{p.n}</span>
                <div className="relative h-12 w-12 overflow-hidden rounded-md border border-border/60 bg-muted/30 p-1 group-hover:border-primary/40 transition-colors">
                  <img src={p.img} alt={p.mascot} className="h-full w-full object-contain" />
                </div>
              </div>

              <div className="mt-4">
                <span className="inline-block rounded-sm bg-accent/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary uppercase tracking-wider">
                  {p.role}
                </span>
                <h2 className="mt-2 text-lg font-bold text-foreground">{p.t}</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.d}</p>
              </div>
            </div>

            <div className="mt-5 border-t border-border/40 pt-3 font-mono text-[11px] text-muted-foreground">
              🐾 A cargo de: <strong className="text-foreground">{p.mascot}</strong>
            </div>
          </div>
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
