"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  Database,
  Server,
  Code2,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const stackItems = [
  { name: "C#", icon: Code2 },
  { name: ".NET Core", icon: Server },
  { name: "ASP.NET", icon: Server },
  { name: "Python", icon: Code2 },
  { name: "SQL Server", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "MySQL", icon: Database },
  { name: "MongoDB", icon: Database },
];

const projects = [
  {
    title: "SoundList",
    description: "Red social de reseñas musicales",
    stack: ["C#", ".NET", "PostgreSQL", "EF Core"],
    href: "https://github.com/SoundList",
  },
  {
    title: "Gestión Restaurante",
    description: "Administración gastronómica y comandas",
    stack: ["C#", "SQL Server", "EF Core"],
    href: "https://github.com/lulibar/Proyecto-Restaurante-UNAJ",
  },
  {
    title: "Café El Mejor",
    description: "Control de inventario y ventas",
    stack: [".NET", "MySQL"],
    href: null,
  },
];

function Card({
  children,
  className = "",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className={`bg-[#1a1a2e] border border-white/[0.06] rounded-2xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SocialCard({
  href,
  icon: Icon,
  label,
  value,
  index,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  value: string;
  index: number;
}) {
  return (
    <Card index={index}>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="flex flex-col h-full justify-between group"
      >
        <div className="p-2.5 bg-violet-500/10 rounded-xl w-fit mb-4 group-hover:bg-violet-500/20 transition-colors">
          <Icon className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
            {label}
          </p>
          <p className="text-sm text-zinc-200 font-medium group-hover:text-violet-400 transition-colors">
            {value}
          </p>
        </div>
      </a>
    </Card>
  );
}

export default function BentoPage() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-zinc-100">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <p className="text-sm text-zinc-500 font-mono">portafolio/2025</p>
          <a
            href="/"
            className="text-xs text-zinc-500 hover:text-violet-400 transition-colors flex items-center gap-1"
          >
            Ver landing
            <ChevronRight className="w-3 h-3" />
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* ──────────── Card Principal ──────────── */}
          <Card className="md:col-span-2 lg:col-span-2 lg:row-span-2" index={0}>
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-3xl font-bold mb-6">
                  LB
                </div>
                <p className="text-sm text-violet-400 font-mono mb-2">
                  Hola, soy
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                  Lourdes
                  <br />
                  Barrientos
                </h1>
              </div>
              <div>
                <p className="text-lg text-zinc-300 font-medium mb-2">
                  Backend Developer .NET
                </p>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  Especializada en lógica de negocio, gestión de datos y
                  construcción de sistemas escalables.
                </p>
              </div>
            </div>
          </Card>

          {/* ──────────── Card Sobre Mí ──────────── */}
          <Card className="md:col-span-1 lg:col-span-2" index={1}>
            <div className="flex items-start gap-4">
              <div className="p-2.5 bg-violet-500/10 rounded-xl shrink-0">
                <GraduationCap className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <h2 className="text-base font-semibold mb-3">Sobre mí</h2>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-violet-400 mt-0.5 shrink-0">
                      &bull;
                    </span>
                    Estudiante avanzada de Ing. en Informática - UNAJ (54%)
                  </li>
                  <li className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-violet-400 mt-0.5 shrink-0">
                      &bull;
                    </span>
                    Analista Programadora (título intermedio)
                  </li>
                  <li className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-violet-400 mt-0.5 shrink-0">
                      &bull;
                    </span>
                    Promedio académico:{" "}
                    <span className="text-white font-semibold">8.25</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* ──────────── Card Ubicación ──────────── */}
          <Card className="md:col-span-1 lg:col-span-1" index={2}>
            <div className="flex flex-col h-full justify-between">
              <div className="p-2.5 bg-violet-500/10 rounded-xl w-fit mb-4">
                <MapPin className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Ubicación
                </p>
                <p className="text-sm text-zinc-200 font-medium">
                  Florencio Varela
                </p>
                <p className="text-sm text-zinc-400">Argentina</p>
              </div>
            </div>
          </Card>

          {/* ──────────── Card Disponibilidad ──────────── */}
          <Card className="md:col-span-1 lg:col-span-1" index={3}>
            <div className="flex flex-col h-full justify-between">
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-xs text-green-400 font-medium">
                  Open to work
                </span>
              </div>
              <p className="text-sm text-zinc-400">
                En búsqueda de mi primera experiencia laboral IT.
              </p>
            </div>
          </Card>

          {/* ──────────── Card Stack ──────────── */}
          <Card className="md:col-span-3 lg:col-span-4" index={4}>
            <h2 className="text-base font-semibold mb-5">Tech Stack</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stackItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.04] rounded-xl px-4 py-3 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-violet-400 shrink-0" />
                    <span className="text-sm text-zinc-300">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* ──────────── Card Proyectos ──────────── */}
          <Card className="md:col-span-3 lg:col-span-4" index={5}>
            <h2 className="text-base font-semibold mb-5">Proyectos</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 hover:border-violet-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-sm font-semibold text-zinc-200 group-hover:text-violet-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-600 hover:text-violet-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-violet-500/10 text-violet-400 text-[11px] rounded-md font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* ──────────── Cards Redes Sociales ──────────── */}
          <SocialCard
            href="https://linkedin.com/in/lourdes-barrientos-dev"
            icon={Linkedin}
            label="LinkedIn"
            value="lourdes-barrientos-dev"
            index={6}
          />
          <SocialCard
            href="https://github.com/lulibar"
            icon={Github}
            label="GitHub"
            value="lulibar"
            index={7}
          />
          <SocialCard
            href="mailto:barrientoslourdesm@gmail.com"
            icon={Mail}
            label="Email"
            value="barrientoslourdesm@gmail.com"
            index={8}
          />

          {/* ──────────── Card CV ──────────── */}
          <Card index={9}>
            <a
              href="/cv-lourdes-barrientos.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col h-full justify-between group"
            >
              <div className="p-2.5 bg-violet-500/10 rounded-xl w-fit mb-4 group-hover:bg-violet-500/20 transition-colors">
                <Code2 className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">
                  Curriculum
                </p>
                <p className="text-sm text-zinc-200 font-medium group-hover:text-violet-400 transition-colors">
                  Descargar CV
                </p>
              </div>
            </a>
          </Card>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center text-xs text-zinc-600 mt-12"
        >
          &copy; {new Date().getFullYear()} Lourdes Barrientos &mdash; Hecho con
          Next.js & Tailwind CSS
        </motion.p>
      </div>
    </div>
  );
}
