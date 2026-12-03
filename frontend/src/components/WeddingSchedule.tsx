import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Heart,
  MapPin,
  Sparkles,
  Church,
  Users,
  Wine,
  Camera,
  BookOpen,
  Music,
  PartyPopper,
  Gift,
  Cake,
  Footprints,
  CalendarCheck,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

interface ActivityItem {
  time: string;
  title: string;
  duration: string;
  icon?: any;
}

interface ScheduleBlock {
  id: string;
  number: string;
  title: string;
  badgeTime: string;
  place: string;
  rangeTime?: string;
  durationTotal?: string;
  metaInfo?: string;
  description: string;
  mainIcon: any;
  items?: ActivityItem[];
}

const scheduleData: ScheduleBlock[] = [
  {
    id: "civil",
    number: "1",
    title: "Boda Civil",
    badgeTime: "2:00 p. m.",
    rangeTime: "2:00 – 2:30 p. m.",
    durationTotal: "30 min",
    place: "Registro Civil",
    description:
      "Ceremonia civil. Podrán asistir libremente los familiares y amigos que deseen acompañar a los novios en este momento especial.",
    mainIcon: Heart,
  },
  {
    id: "recepcion",
    number: "2",
    title: "Recepción de Invitados en el Local",
    badgeTime: "3:00 p. m.",
    rangeTime: "3:00 – 4:00 p. m.",
    durationTotal: "60 min",
    place: "Local del Evento",
    description:
      "Llegada y recepción de invitados. Se dará la bienvenida a los invitados, quienes podrán ubicarse y compartir un momento de confraternidad antes del inicio de la ceremonia cristiana.",
    mainIcon: Users,
  },
  {
    id: "ceremonia",
    number: "3",
    title: "Ceremonia Cristiana",
    badgeTime: "4:00 p. m.",
    rangeTime: "4:00 – 5:15 p. m.",
    durationTotal: "aprox. 1 h 15 min",
    place: "Local del Evento",
    description:
      "Momento solemne y emotivo donde uniremos nuestras vidas ante Dios, rodeados de nuestras familias y seres queridos.",
    mainIcon: Church,
    items: [
      {
        time: "4:00 – 4:05 p. m.",
        title: "Apertura, saludos y texto bíblico",
        duration: "5 min",
        icon: BookOpen,
      },
      {
        time: "4:05 – 4:10 p. m.",
        title: "Desfile de padres, familiares",
        duration: "5 min",
        icon: Footprints,
      },
      {
        time: "4:10 – 4:15 p. m.",
        title: "Entrada de los niños con la Biblia y los anillos",
        duration: "5 min",
        icon: Sparkles,
      },
      {
        time: "4:15 – 4:17 p. m.",
        title: "Entrada de los pajes y damas",
        duration: "3 min",
        icon: Users,
      },
      {
        time: "4:17 – 4:19 p. m.",
        title: "Entrada del novio acompañado de su mamá",
        duration: "2 min",
        icon: Heart,
      },
      {
        time: "4:19 – 4:21 p. m.",
        title: "Entrada de la niña con las flores",
        duration: "2 min",
        icon: Sparkles,
      },
      {
        time: "4:21 – 4:26 p. m.",
        title: "Entrada de la novia acompañada de su papá",
        duration: "5 min",
        icon: Heart,
      },
      {
        time: "4:30 – 4:45 p. m.",
        title: "Reflexión y ceremonia a cargo del pastor Lorgio",
        duration: "15 min",
        icon: Church,
      },
      {
        time: "4:49 – 4:55 p. m.",
        title: "Intercambio de votos nupciales",
        duration: "6 min",
        icon: Heart,
      },
      {
        time: "4:55 – 4:57 p. m.",
        title: "Entrega de anillos",
        duration: "2 min",
        icon: Sparkles,
      },
      {
        time: "4:59 – 5:15 p. m.",
        title: "Fotografías con familiares",
        duration: "16 min",
        icon: Camera,
      },
    ],
  },
  {
    id: "celebracion",
    number: "4",
    title: "Programa de Recepción y Celebración",
    badgeTime: "5:15 p. m.",
    rangeTime: "5:15 – 9:00 p. m.",
    durationTotal: "5 horas estimadas",
    metaInfo:
      "Hora estimada de inicio: 5:15 p. m. | Duración estimada: 5 horas | Finalización aproximada: 9:00 p. m.",
    place: "Local del Evento",
    description:
      "Gran celebración de nuestra unión con banquete, brindis, baile, música y momentos inolvidables.",
    mainIcon: Wine,
    items: [
      {
        time: "5:15 – 5:20 p. m.",
        title: "Apertura y bienvenida",
        duration: "5 min",
        icon: Sparkles,
      },
      {
        time: "5:20 – 5:25 p. m.",
        title: "Entrada de los novios con coreografía de damas y pajes",
        duration: "5 min",
        icon: Footprints,
      },
      {
        time: "5:25 – 5:40 p. m.",
        title: "Palabras de los familiares del novio",
        duration: "15 min",
        icon: Users,
      },
      {
        time: "5:40 – 5:50 p. m.",
        title: "Palabra del hijo de los novios",
        duration: "10 min",
        icon: Users,
      },
      {
        time: "5:50 – 6:00 p. m.",
        title: "Coreografía especial de los novios",
        duration: "10 min",
        icon: Music,
      },
      {
        time: "6:00 – 6:20 p. m.",
        title: "Vals con los familiares",
        duration: "20 min",
        icon: Heart,
      },
      {
        time: "6:20 – 6:30 p. m.",
        title: "Brindis",
        duration: "10 min",
        icon: Wine,
      },
      {
        time: "6:30 – 6:40 p. m.",
        title: "Partir la torta",
        duration: "10 min",
        icon: Cake,
      },
      {
        time: "6:40 – 6:45 p. m.",
        title: "Lanzamiento del buqué",
        duration: "5 min",
        icon: Sparkles,
      },

      {
        time: "6:45 – 6:50 p. m.",
        title: "Lanzamiento del botonier",
        duration: "5 min",
        icon: Sparkles,
      },

      {
        time: "6:50 – 7:00 p. m.",
        title: "Palabras de agradecimiento de los esposos",
        duration: "10 min",
        icon: Heart,
      },
      {
        time: "7:00 – 8:00 p. m.",
        title: "Cena y danzas",
        duration: "60 min",
        icon: Music,
      },
      {
        time: "8:00 – 8:20 p. m.",
        title: "Entrega de sobres y regalos",
        duration: "20 min",
        icon: Gift,
      },
      {
        time: "8:20 – 9:00 p. m.",
        title: "Hora loca",
        duration: "45 min",
        icon: PartyPopper,
      },
    ],
  },
];

export default function WeddingSchedule() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleBlocks =
    activeTab === "all"
      ? scheduleData
      : scheduleData.filter((block) => block.id === activeTab);

  return (
    <section id="cronograma" className="relative bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Itinerario del gran día"
          title="Cronograma de Actividades"
        />

        <p className="mx-auto mb-10 max-w-2xl text-center font-body text-base leading-relaxed text-charcoal/80 sm:text-lg">
          Nos hace mucha ilusión compartir cada uno de estos momentos contigo.
          Aquí te presentamos el programa detallado para que disfrutes junto a
          nosotros de principio a fin.
        </p>

        {/* Resumen rápido de bloques principales */}
        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {scheduleData.map((block) => {
            const Icon = block.mainIcon;
            const isSelected = activeTab === block.id;
            return (
              <button
                key={block.id}
                onClick={() =>
                  setActiveTab(activeTab === block.id ? "all" : block.id)
                }
                className={`group flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-300 ${
                  isSelected
                    ? "border-wine bg-wine/5 shadow-md ring-2 ring-wine/20"
                    : "border-gold/25 bg-ivory/60 hover:border-gold/60 hover:bg-ivory hover:shadow-sm"
                }`}
              >
                <div
                  className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${
                    isSelected
                      ? "bg-wine text-ivory"
                      : "bg-gold/20 text-wine"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-gold">
                  Etapa {block.number}
                </span>
                <span className="mt-0.5 font-display text-base font-medium italic text-wine line-clamp-1">
                  {block.title.replace(/^\d+\.\s*/, "")}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-body text-xs font-semibold text-charcoal/80">
                  <Clock size={12} className="text-gold" />
                  {block.badgeTime}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selector de pestañas */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`rounded-full px-4 py-1.5 font-body text-xs sm:text-sm font-medium tracking-wide transition-all ${
              activeTab === "all"
                ? "bg-wine text-ivory shadow-sm"
                : "border border-gold/30 bg-ivory/80 text-charcoal/80 hover:bg-gold/15"
            }`}
          >
            Ver todo el cronograma
          </button>
          {scheduleData.map((block) => (
            <button
              key={block.id}
              onClick={() => setActiveTab(block.id)}
              className={`rounded-full px-4 py-1.5 font-body text-xs sm:text-sm font-medium tracking-wide transition-all ${
                activeTab === block.id
                  ? "bg-wine text-ivory shadow-sm"
                  : "border border-gold/30 bg-ivory/80 text-charcoal/80 hover:bg-gold/15"
              }`}
            >
              {block.number}. {block.title.replace(/^\d+\.\s*/, "")}
            </button>
          ))}
        </div>

        {/* Lista de bloques */}
        <div className="space-y-12">
          <AnimatePresence mode="wait">
            {visibleBlocks.map((block, index) => {
              const MainIcon = block.mainIcon;

              return (
                <motion.article
                  key={block.id}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory/80 shadow-sm transition-shadow hover:shadow-md"
                >
                  {/* Encabezado del bloque */}
                  <div className="border-b border-gold/20 bg-gradient-to-r from-ivory via-[#f5ede0] to-ivory p-6 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-wine text-ivory shadow-sm">
                          <MainIcon size={24} strokeWidth={1.8} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-gold/20 px-2.5 py-0.5 font-body text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Parte {block.number}
                            </span>
                            <span className="inline-flex items-center gap-1 font-body text-xs font-semibold text-wine">
                              <Clock size={13} className="text-gold" />
                              {block.badgeTime}
                            </span>
                            {block.durationTotal && (
                              <span className="rounded-full border border-gold/30 bg-white/60 px-2.5 py-0.5 font-body text-xs text-charcoal/70">
                                {block.durationTotal}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-2xl italic text-wine sm:text-3xl">
                            {block.title}
                          </h3>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-gold/30 bg-white/70 px-3.5 py-1.5 font-body text-xs text-charcoal/80 sm:self-center">
                        <MapPin size={14} className="text-gold" />
                        <span>{block.place}</span>
                      </div>
                    </div>

                    {block.metaInfo && (
                      <div className="mt-4 rounded-xl border border-gold/30 bg-white/70 px-4 py-2 font-body text-xs font-medium text-charcoal/85 sm:text-sm">
                        {block.metaInfo}
                      </div>
                    )}

                    <p className="mt-4 font-body text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {block.description}
                    </p>
                  </div>

                  {/* Detalle de actividades minuto a minuto (si tiene sub-items) */}
                  {block.items && block.items.length > 0 && (
                    <div className="p-5 sm:p-8">
                      <div className="mb-4 flex items-center justify-between border-b border-gold/20 pb-3">
                        <div className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-wider text-wine">
                          <CalendarCheck size={16} className="text-gold" />
                          <span>Programa detallado de actividades</span>
                        </div>
                        <span className="font-body text-xs text-charcoal/60">
                          {block.items.length} momentos
                        </span>
                      </div>

                      <div className="divide-y divide-gold/15">
                        {block.items.map((item, idx) => {
                          const ItemIcon = item.icon || Sparkles;
                          return (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.3, delay: idx * 0.02 }}
                              className="group flex flex-col gap-2 py-3.5 transition-colors hover:bg-gold/10 rounded-xl px-3 sm:flex-row sm:items-center sm:justify-between"
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine/5 text-wine transition-transform group-hover:scale-110">
                                  <ItemIcon size={15} strokeWidth={1.8} />
                                </span>
                                <div>
                                  <div className="font-body text-xs font-bold tracking-wide text-wine sm:hidden">
                                    {item.time}
                                  </div>
                                  <p className="font-body text-sm font-medium text-charcoal/90 sm:text-base">
                                    {item.title}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 self-end sm:self-center">
                                <span className="hidden font-body text-xs font-bold tracking-wide text-wine sm:inline-block">
                                  {item.time}
                                </span>
                                <span className="inline-flex shrink-0 items-center rounded-full border border-gold/40 bg-white/80 px-2.5 py-0.5 font-body text-xs font-semibold text-charcoal/75 shadow-2xs">
                                  {item.duration}
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Si es un bloque simple (1 y 2) */}
                  {(!block.items || block.items.length === 0) && (
                    <div className="flex items-center justify-between bg-ivory/40 px-6 py-4 border-t border-gold/10">
                      <div className="flex items-center gap-2 font-body text-sm font-medium text-charcoal/70">
                        <Clock size={15} className="text-gold" />
                        <span>Horario estimado: {block.rangeTime}</span>
                      </div>
                      <span className="rounded-full bg-gold/20 px-3 py-1 font-body text-xs font-semibold text-wine">
                        Duración: {block.durationTotal}
                      </span>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Nota final */}
        <div className="mt-14 text-center">
          <p className="font-display text-xl italic text-wine sm:text-2xl">
            "Gracias por ser parte fundamental de cada instante de este día tan
            especial."
          </p>
          <div className="ornament-divider mt-4">
            <span className="text-base">✦</span>
          </div>
        </div>
      </div>
    </section>
  );
}
