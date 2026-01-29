"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import {
  ArrowDown,
  Database,
  Server,
  Code2,
  ExternalLink,
  Linkedin,
  Github,
  Mail,
  MapPin,
  GraduationCap,
  Download,
  Briefcase,
} from "lucide-react";

/* ─── Animation ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

function Animate({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section heading ─── */
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-zinc-100 mb-2">{children}</h2>
      <div className="w-12 h-0.5 bg-rose-500 rounded-full" />
    </div>
  );
}

/* ─── Data ─── */
const skillCategories = [
  {
    title: "Backend",
    icon: Server,
    skills: ["C#", ".NET Core", "ASP.NET", "Python"],
  },
  {
    title: "Bases de Datos",
    icon: Database,
    skills: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Herramientas",
    icon: Code2,
    skills: ["JavaScript", "HTML5", "Git", "GitHub", "Visual Studio"],
  },
];

const projects = [
  {
    title: "SoundList",
    date: "Nov 2025",
    description:
      "Red social de reseñas musicales. Los usuarios comparten y descubren opiniones sobre álbumes y canciones.",
    stack: ["C#", ".NET", "PostgreSQL", "EF Core"],
    href: "https://github.com/SoundList",
  },
  {
    title: "Sistema de Gestión de Restaurante",
    date: "Oct 2025",
    description:
      "Administración gastronómica completa con gestión de comandas, mesas y control de inventario.",
    stack: ["C#", "SQL Server", "EF Core"],
    href: "https://github.com/lulibar/Proyecto-Restaurante-UNAJ",
  },
];

const navLinks = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#skills", label: "Skills" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

/* ─── Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-zinc-300 selection:bg-rose-500/20">
      {/* ──── NAVBAR ──── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/[0.04]"
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="#" className="text-lg font-bold text-rose-400">
            LB
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-zinc-500 hover:text-rose-400 transition-colors tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="/cv-lourdes-barrientos.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-rose-400 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CV</span>
          </a>
        </div>
      </motion.nav>

      <div className="max-w-5xl mx-auto px-6">
        {/* ──── HERO ──── */}
        <section className="min-h-screen flex flex-col justify-center pt-14">
          <Animate index={0}>
            <p className="text-xs text-rose-400 uppercase tracking-[0.2em] mb-6 font-medium">
              Backend Developer
            </p>
          </Animate>

          <Animate index={1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              Lourdes
              <br />
              <span className="text-rose-400">Barrientos</span>
            </h1>
          </Animate>

          <Animate index={2}>
            <h2 className="text-lg sm:text-xl text-zinc-400 mb-6 max-w-xl">
              Backend Developer .NET{" "}
              <span className="text-zinc-600">|</span> Futura Ingeniera
            </h2>
          </Animate>

          <Animate index={3}>
            <p className="text-zinc-500 max-w-lg leading-relaxed mb-10">
              Transformando lógica de negocio compleja en sistemas eficientes y
              escalables.
            </p>
          </Animate>

          <Animate index={4} className="flex gap-4">
            <a
              href="#proyectos"
              className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium rounded-lg transition-colors duration-300"
            >
              Ver Proyectos
            </a>
            <a
              href="#contacto"
              className="px-6 py-2.5 border border-zinc-800 hover:border-rose-500/40 text-zinc-300 text-sm font-medium rounded-lg transition-colors duration-300"
            >
              Contactar
            </a>
          </Animate>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-auto pb-12 hidden md:block"
          >
            <a href="#sobre-mi" className="text-rose-400 hover:text-rose-300 transition-colors">
              <ArrowDown className="w-5 h-5 animate-bounce" />
            </a>
          </motion.div>
        </section>

        {/* ──── SOBRE MÍ ──── */}
        <section id="sobre-mi" className="py-20 sm:py-28 scroll-mt-16">
          <Animate>
            <SectionTitle>Sobre mí</SectionTitle>
          </Animate>

          <div className="grid md:grid-cols-5 gap-10">
            {/* Text */}
            <Animate index={1} className="md:col-span-3 space-y-5">
              <p className="text-zinc-400 leading-relaxed">
                Estudiante avanzada de{" "}
                <span className="text-zinc-200">
                  Ingeniería en Informática
                </span>{" "}
                en la Universidad Nacional Arturo Jauretche. Actualmente en etapa
                final para obtener el título intermedio de{" "}
                <span className="text-zinc-200">Analista Programadora</span>{" "}
                <span className="text-rose-400/80">(faltan 4 materias)</span>.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                No me limito a escribir código. Me interesa{" "}
                <span className="text-rose-400">entender el negocio</span>,
                identificar problemas reales y diseñar soluciones que aporten
                valor concreto.
              </p>
              <div className="flex items-center gap-2 pt-2">
                <Briefcase className="w-4 h-4 text-rose-400" />
                <p className="text-sm text-zinc-500">
                  En búsqueda de mi primera experiencia laboral IT.
                </p>
              </div>
            </Animate>

            {/* Metrics */}
            <Animate index={2} className="md:col-span-2">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "54%", label: "Carrera aprobada", accent: true },
                  { value: "8.25", label: "Promedio académico", accent: true },
                  { value: "UNAJ", label: "Universidad", accent: false },
                  {
                    value: "4",
                    label: "Materias para AP",
                    accent: true,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/[0.02] border border-zinc-800/80 rounded-xl p-5 text-center hover:border-rose-500/20 transition-colors duration-300"
                  >
                    <p
                      className={`text-2xl sm:text-3xl font-bold mb-1 ${
                        stat.accent ? "text-rose-400" : "text-zinc-300"
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-zinc-600 uppercase tracking-wider leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Animate>
          </div>
        </section>

        {/* ──── SKILLS ──── */}
        <section id="skills" className="py-20 sm:py-28 scroll-mt-16">
          <Animate>
            <SectionTitle>Tech Stack</SectionTitle>
          </Animate>

          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((category, i) => {
              const Icon = category.icon;
              return (
                <Animate key={category.title} index={i + 1}>
                  <div className="bg-white/[0.02] border border-zinc-800/80 rounded-xl p-6 hover:border-rose-500/20 transition-colors duration-300 h-full">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 bg-rose-500/5 border border-rose-500/10 rounded-lg">
                        <Icon className="w-4 h-4 text-rose-400" />
                      </div>
                      <h3 className="text-sm font-semibold text-zinc-200">
                        {category.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 bg-slate-900 border border-zinc-800/60 rounded-md text-xs text-zinc-400 hover:text-rose-400 hover:border-rose-500/30 transition-colors duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Animate>
              );
            })}
          </div>
        </section>

        {/* ──── PROYECTOS ──── */}
        <section id="proyectos" className="py-20 sm:py-28 scroll-mt-16">
          <Animate>
            <SectionTitle>Proyectos</SectionTitle>
          </Animate>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <Animate key={project.title} index={i + 1}>
                <article className="bg-white/[0.02] border border-rose-500/[0.08] rounded-xl p-6 hover:border-rose-500/30 transition-all duration-500 group h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100 group-hover:text-rose-400 transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-[11px] text-zinc-600 font-mono">
                        {project.date}
                      </span>
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-zinc-700 hover:text-rose-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-sm text-zinc-500 leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/60">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-1 bg-rose-500/5 border border-rose-500/10 text-rose-400/80 rounded-md font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Animate>
            ))}
          </div>

          <Animate index={3} className="mt-8">
            <a
              href="https://github.com/lulibar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-rose-400 transition-colors"
            >
              <Github className="w-4 h-4" />
              Ver más en GitHub
            </a>
          </Animate>
        </section>

        {/* ──── CONTACTO ──── */}
        <section id="contacto" className="py-20 sm:py-28 scroll-mt-16">
          <Animate>
            <SectionTitle>Contacto</SectionTitle>
          </Animate>

          <Animate index={1}>
            <p className="text-zinc-500 mb-10 max-w-lg">
              Estoy en búsqueda de mi primera experiencia laboral IT. Si tenés
              una oportunidad o querés conectar, escribime.
            </p>
          </Animate>

          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "barrientoslourdesm@gmail.com",
                href: "mailto:barrientoslourdesm@gmail.com",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "lourdes-barrientos-dev",
                href: "https://linkedin.com/in/lourdes-barrientos-dev",
              },
              {
                icon: Github,
                label: "GitHub",
                value: "lulibar",
                href: "https://github.com/lulibar",
              },
              {
                icon: MapPin,
                label: "Ubicación",
                value: "Florencio Varela, Argentina",
                href: null,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-rose-500/5 border border-rose-500/10 rounded-lg">
                    <Icon className="w-4 h-4 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-600 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-zinc-300 group-hover:text-rose-400 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return (
                <Animate key={item.label} index={i + 2}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="block bg-white/[0.02] border border-zinc-800/80 rounded-xl p-4 hover:border-rose-500/20 transition-colors duration-300 group"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="bg-white/[0.02] border border-zinc-800/80 rounded-xl p-4 group">
                      {content}
                    </div>
                  )}
                </Animate>
              );
            })}
          </div>
        </section>
      </div>

      {/* ──── FOOTER ──── */}
      <footer className="border-t border-zinc-800/40 mt-8">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-rose-400">LB</span>
            <span className="text-xs text-zinc-700">
              &copy; {new Date().getFullYear()} Lourdes Barrientos
            </span>
          </div>
          <div className="flex items-center gap-5">
            {[
              { href: "https://github.com/lulibar", icon: Github },
              { href: "https://linkedin.com/in/lourdes-barrientos-dev", icon: Linkedin },
              { href: "mailto:barrientoslourdesm@gmail.com", icon: Mail },
            ].map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-zinc-700 hover:text-rose-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
          <span className="text-[11px] text-zinc-800">
            Next.js & Tailwind CSS
          </span>
        </div>
      </footer>
    </div>
  );
}
