"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import {
  GitBranch,
  CheckCircle2,
  Rocket,
  Package,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

/* ─── Typing animation hook ─── */
function useTyping(text: string, speed = 40, delay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  return { displayed, done };
}

/* ─── Blinking cursor ─── */
function Cursor({ visible = true }: { visible?: boolean }) {
  if (!visible) return null;
  return (
    <span className="inline-block w-2.5 h-5 bg-green-400 ml-0.5 animate-pulse" />
  );
}

/* ─── Prompt component ─── */
function Prompt({ command, delay = 0, onDone }: { command: string; delay?: number; onDone?: () => void }) {
  const { displayed, done } = useTyping(command, 50, delay);

  useEffect(() => {
    if (done && onDone) onDone();
  }, [done, onDone]);

  return (
    <div className="flex items-center gap-0">
      <span className="text-green-400 select-none">{">"}</span>
      <span className="text-green-400 ml-2">{displayed}</span>
      <Cursor visible={!done} />
    </div>
  );
}

/* ─── Fade-in block ─── */
function FadeBlock({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Skills JSON ─── */
const skillsJson = `{
  "backend":    ["C#", ".NET Core", "ASP.NET", "Python"],
  "databases":  ["SQL Server", "PostgreSQL", "MySQL", "MongoDB"],
  "tools":      ["Git", "GitHub", "Visual Studio", "VS Code"]
}`;

/* ─── Projects data ─── */
const projects = [
  {
    name: "SoundList",
    status: "SUCCESS",
    statusColor: "text-green-400",
    statusIcon: CheckCircle2,
    description: "Red social de reseñas musicales",
    stack: [".NET", "PostgreSQL", "EF Core"],
    href: "https://github.com/SoundList",
  },
  {
    name: "Gestión Restaurante",
    status: "DEPLOY READY",
    statusColor: "text-cyan-400",
    statusIcon: Rocket,
    description: "Administración gastronómica y comandas",
    stack: ["C#", "SQL Server", "EF Core"],
    href: "https://github.com/lulibar/Proyecto-Restaurante-UNAJ",
  },
  {
    name: "Café El Mejor",
    status: "COMPLETED",
    statusColor: "text-violet-400",
    statusIcon: Package,
    description: "Control de inventario y ventas",
    stack: [".NET", "MySQL"],
    href: null,
  },
];

/* ─── Syntax highlight helpers ─── */
function JsonBlock({ content, delay }: { content: string; delay: number }) {
  const highlighted = content.split("\n").map((line, i) => {
    const colored = line
      // Keys
      .replace(/"(\w+)"(\s*:)/g, '<span class="text-violet-400">"$1"</span>$2')
      // String values inside arrays
      .replace(
        /\"([^"]+)\"/g,
        '<span class="text-yellow-300">"$1"</span>'
      )
      // Brackets
      .replace(/[\[\]{}]/g, (m) => `<span class="text-zinc-500">${m}</span>`);

    return (
      <div key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: colored }} />
    );
  });

  return (
    <FadeBlock delay={delay}>
      <div className="text-sm">{highlighted}</div>
    </FadeBlock>
  );
}

/* ─── Main page ─── */
export default function TerminalPage() {
  const [step, setStep] = useState(0);

  return (
    <div className="min-h-screen bg-[#05050a] text-zinc-300 font-mono selection:bg-green-400/20">
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10">

        {/* ──── Window Chrome ──── */}
        <FadeBlock>
          <div className="bg-[#0d0d14] border border-white/[0.06] rounded-xl overflow-hidden shadow-2xl shadow-black/50">

            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0a0a12] border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-zinc-600 hidden sm:block">
                root@lourdes-barrientos:~/portfolio
              </span>
              <a
                href="/"
                className="text-xs text-zinc-600 hover:text-green-400 transition-colors flex items-center gap-1"
              >
                landing
                <ChevronRight className="w-3 h-3" />
              </a>
            </div>

            {/* Terminal Body */}
            <div className="p-5 sm:p-8 space-y-6 min-h-[70vh] text-sm sm:text-base">

              {/* ── whoami ── */}
              <div className="space-y-2">
                <Prompt command="whoami" delay={300} onDone={() => setStep(1)} />
                {step >= 1 && (
                  <FadeBlock delay={0.2} className="pl-4 space-y-1">
                    <p className="text-2xl sm:text-3xl font-bold text-white">
                      Lourdes Barrientos
                    </p>
                    <p className="text-green-400">
                      Backend Developer .NET{" "}
                      <span className="text-zinc-600">|</span>{" "}
                      <span className="text-violet-400">Futura Ingeniera</span>
                    </p>
                    <p className="text-zinc-500 text-sm mt-1">
                      Ing. en Informática @ UNAJ &mdash; Analista Programadora &mdash; Promedio 8.25
                    </p>
                  </FadeBlock>
                )}
              </div>

              {/* ── cat about.txt ── */}
              {step >= 1 && (
                <div className="space-y-2">
                  <Prompt command="cat about.txt" delay={800} onDone={() => setStep(2)} />
                  {step >= 2 && (
                    <FadeBlock delay={0.2} className="pl-4 border-l-2 border-zinc-800 space-y-1">
                      <p className="text-zinc-400">
                        Especializada en lógica de negocio, gestión de datos
                      </p>
                      <p className="text-zinc-400">
                        y construcción de sistemas escalables.
                      </p>
                      <p className="text-zinc-500 text-sm mt-2">
                        Buscando mi primera experiencia laboral IT{" "}
                        <span className="text-green-400 animate-pulse">●</span>
                      </p>
                    </FadeBlock>
                  )}
                </div>
              )}

              {/* ── cat skills.json ── */}
              {step >= 2 && (
                <div className="space-y-2">
                  <Prompt command="cat skills.json" delay={600} onDone={() => setStep(3)} />
                  {step >= 3 && (
                    <div className="pl-4">
                      <JsonBlock content={skillsJson} delay={0.2} />
                    </div>
                  )}
                </div>
              )}

              {/* ── ls ./projects ── */}
              {step >= 3 && (
                <div className="space-y-2">
                  <Prompt command="ls ./projects --status" delay={600} onDone={() => setStep(4)} />
                  {step >= 4 && (
                    <FadeBlock delay={0.2} className="pl-4 space-y-3">
                      {projects.map((project, i) => {
                        const StatusIcon = project.statusIcon;
                        return (
                          <motion.div
                            key={project.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 * i, duration: 0.3 }}
                            className="bg-white/[0.02] border border-white/[0.05] rounded-lg p-4 hover:border-green-500/20 transition-colors group"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <StatusIcon className={`w-4 h-4 ${project.statusColor}`} />
                                <span className="text-white font-semibold">
                                  {project.name}
                                </span>
                                <span className={`text-xs ${project.statusColor} font-mono`}>
                                  [{project.status}]
                                </span>
                              </div>
                              {project.href && (
                                <a
                                  href={project.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-zinc-700 hover:text-green-400 transition-colors"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </a>
                              )}
                            </div>
                            <p className="text-zinc-500 text-sm mb-2">
                              {project.description}
                            </p>
                            <div className="flex gap-2">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="text-[11px] text-cyan-400/80 bg-cyan-400/5 border border-cyan-400/10 px-2 py-0.5 rounded font-mono"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        );
                      })}
                    </FadeBlock>
                  )}
                </div>
              )}

              {/* ── contact ── */}
              {step >= 4 && (
                <div className="space-y-2">
                  <Prompt command="cat contact.md" delay={800} onDone={() => setStep(5)} />
                  {step >= 5 && (
                    <FadeBlock delay={0.2} className="pl-4 space-y-1.5">
                      <a
                        href="mailto:barrientoslourdesm@gmail.com"
                        className="block text-zinc-400 hover:text-green-400 transition-colors"
                      >
                        <span className="text-violet-400">email:</span>{" "}
                        barrientoslourdesm@gmail.com
                      </a>
                      <a
                        href="https://linkedin.com/in/lourdes-barrientos-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-zinc-400 hover:text-green-400 transition-colors"
                      >
                        <span className="text-cyan-400">linkedin:</span>{" "}
                        lourdes-barrientos-dev
                      </a>
                      <a
                        href="https://github.com/lulibar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-zinc-400 hover:text-green-400 transition-colors"
                      >
                        <span className="text-yellow-300">github:</span>{" "}
                        lulibar
                      </a>
                      <p className="text-zinc-400">
                        <span className="text-zinc-600">ubicación:</span>{" "}
                        Florencio Varela, Argentina
                      </p>
                      <a
                        href="/cv-lourdes-barrientos.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-green-400 hover:text-green-300 transition-colors"
                      >
                        [↓ Descargar CV]
                      </a>
                    </FadeBlock>
                  )}
                </div>
              )}

              {/* ── Waiting cursor ── */}
              {step >= 5 && (
                <FadeBlock delay={1}>
                  <div className="flex items-center gap-0 pt-2">
                    <span className="text-green-400 select-none">{">"}</span>
                    <Cursor />
                  </div>
                </FadeBlock>
              )}
            </div>
          </div>
        </FadeBlock>

        {/* ──── VS Code Status Bar ──── */}
        <FadeBlock delay={0.5}>
          <div className="mt-4 bg-[#0d0d14] border border-white/[0.06] rounded-lg px-4 py-2 flex items-center justify-between text-[11px] text-zinc-600">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <GitBranch className="w-3 h-3" />
                main
              </span>
              <span>&copy; {new Date().getFullYear()} Lourdes Barrientos</span>
            </div>
            <div className="flex items-center gap-4">
              <span>UTF-8</span>
              <span>Ln 1, Col 1</span>
              <span>TypeScript</span>
            </div>
          </div>
        </FadeBlock>
      </div>
    </div>
  );
}
