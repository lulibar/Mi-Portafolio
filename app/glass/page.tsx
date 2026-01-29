"use client";

import { motion } from "framer-motion";
import {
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
  ChevronRight,
} from "lucide-react";
import type { ReactNode } from "react";

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

/* ─── Glass Card ─── */
function GlassCard({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`relative bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 sm:p-8 hover:border-white/[0.15] hover:bg-white/[0.06] transition-all duration-500 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ─── Badge ─── */
function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.06] backdrop-blur-sm border border-white/[0.08] rounded-full text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

/* ─── Background blobs ─── */
function BackgroundBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base */}
      <div className="absolute inset-0 bg-[#030308]" />

      {/* Blob 1 - Purple top-left */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"
      />

      {/* Blob 2 - Cyan right */}
      <motion.div
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px]"
      />

      {/* Blob 3 - Violet bottom */}
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-[120px]"
      />

      {/* Blob 4 - Blue center */}
      <motion.div
        animate={{
          x: [0, -20, 30, 0],
          y: [0, 30, -30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]"
      />

      {/* Noise overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjAzIi8+PC9zdmc+')] opacity-50" />
    </div>
  );
}

/* ─── Projects data ─── */
const projects = [
  {
    title: "SoundList",
    description:
      "Red social de reseñas musicales donde los usuarios comparten opiniones sobre álbumes y canciones.",
    stack: ["C#", ".NET", "PostgreSQL", "EF Core"],
    icon: Server,
    href: "https://github.com/SoundList",
    gradient: "from-purple-500/20 to-violet-600/20",
  },
  {
    title: "Gestión Restaurante",
    description:
      "Sistema completo de administración gastronómica con gestión de comandas, mesas e inventario.",
    stack: ["C#", "SQL Server", "EF Core"],
    icon: Database,
    href: "https://github.com/lulibar/Proyecto-Restaurante-UNAJ",
    gradient: "from-cyan-500/20 to-blue-600/20",
  },
  {
    title: "Café El Mejor",
    description:
      "Aplicación de control de inventario y ventas con reportes y gestión de productos.",
    stack: [".NET", "MySQL"],
    icon: Code2,
    href: null,
    gradient: "from-violet-500/20 to-purple-600/20",
  },
];

/* ─── Main page ─── */
export default function GlassPage() {
  return (
    <div className="relative min-h-screen text-white selection:bg-purple-500/30">
      <BackgroundBlobs />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-16">
        {/* Nav */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-16 sm:mb-24"
        >
          <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            LB
          </span>
          <a
            href="/"
            className="text-xs text-zinc-500 hover:text-purple-400 transition-colors flex items-center gap-1"
          >
            Ver landing
            <ChevronRight className="w-3 h-3" />
          </a>
        </motion.nav>

        {/* ──────── HERO ──────── */}
        <section className="text-center mb-20 sm:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm text-zinc-500 mb-4 tracking-widest uppercase">
              Hola, soy
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
              Lourdes
              <br />
              Barrientos
            </h1>
            <p className="text-xl sm:text-2xl text-zinc-300 mb-8">
              Backend Developer{" "}
              <span className="text-purple-400 font-semibold">.NET</span>
            </p>

            {/* Floating badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap justify-center gap-3"
            >
              <Badge className="text-purple-300">
                <Code2 className="w-3.5 h-3.5" /> C#
              </Badge>
              <Badge className="text-cyan-300">
                <Server className="w-3.5 h-3.5" /> .NET
              </Badge>
              <Badge className="text-blue-300">
                <Database className="w-3.5 h-3.5" /> SQL
              </Badge>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center mt-10"
          >
            <a
              href="#proyectos"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30"
            >
              Ver Proyectos
            </a>
            <a
              href="#contacto"
              className="px-6 py-3 bg-white/[0.05] backdrop-blur-sm border border-white/[0.1] hover:bg-white/[0.1] text-zinc-200 font-medium rounded-xl transition-all duration-300"
            >
              Contactar
            </a>
          </motion.div>
        </section>

        {/* ──────── SOBRE MÍ ──────── */}
        <section className="mb-20 sm:mb-28">
          <GlassCard index={0}>
            <div className="flex items-start gap-4 mb-5">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                <GraduationCap className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold pt-1">Sobre Mí</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4 text-zinc-400 text-sm leading-relaxed">
                <p>
                  Estudiante avanzada de{" "}
                  <span className="text-zinc-200">
                    Ingeniería en Informática
                  </span>{" "}
                  en la UNAJ, con el título intermedio de{" "}
                  <span className="text-zinc-200">Analista Programadora</span>.
                </p>
                <p>
                  Mi enfoque va más allá de escribir código: busco{" "}
                  <span className="text-purple-400">entender el negocio</span>{" "}
                  para crear soluciones eficientes que realmente aporten valor.
                </p>
                <p>
                  En búsqueda de mi primera experiencia laboral IT donde pueda
                  aplicar mis conocimientos y seguir creciendo.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "54%", label: "Carrera" },
                  { value: "8.25", label: "Promedio" },
                  { value: "UNAJ", label: "Universidad" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 text-center"
                  >
                    <p className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ──────── PROYECTOS ──────── */}
        <section id="proyectos" className="mb-20 sm:mb-28 scroll-mt-20">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-center mb-10"
          >
            Proyectos
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project, i) => {
              const Icon = project.icon;
              return (
                <GlassCard key={project.title} index={i} className="group">
                  {/* Glow on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`}
                  />

                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 group-hover:from-purple-500/20 group-hover:to-cyan-500/20 transition-colors">
                      <Icon className="w-5 h-5 text-purple-400" />
                    </div>
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-600 hover:text-purple-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-zinc-100 mb-2 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-zinc-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* ──────── CONTACTO ──────── */}
        <section id="contacto" className="mb-16 scroll-mt-20">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-center mb-10"
          >
            Contacto
          </motion.h2>

          <GlassCard index={0} className="text-center">
            <p className="text-zinc-400 text-sm mb-8 max-w-md mx-auto">
              Estoy en búsqueda de mi primera experiencia laboral IT.
              Si tenés una oportunidad o querés conectar, escribime.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              {[
                {
                  href: "https://linkedin.com/in/lourdes-barrientos-dev",
                  icon: Linkedin,
                  label: "LinkedIn",
                },
                {
                  href: "https://github.com/lulibar",
                  icon: Github,
                  label: "GitHub",
                },
                {
                  href: "mailto:barrientoslourdesm@gmail.com",
                  icon: Mail,
                  label: "Email",
                },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-xl text-sm text-zinc-300 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-zinc-600">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Florencio Varela, Argentina
              </span>
              <a
                href="/cv-lourdes-barrientos.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-purple-400/60 hover:text-purple-400 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Descargar CV
              </a>
            </div>
          </GlassCard>
        </section>

        {/* ──────── FOOTER ──────── */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-zinc-700 pt-4"
        >
          &copy; {new Date().getFullYear()} Lourdes Barrientos &mdash; Next.js &
          Tailwind CSS
        </motion.footer>
      </div>
    </div>
  );
}
