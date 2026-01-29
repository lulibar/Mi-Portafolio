export default function About() {
  const highlights = [
    { value: "54%", label: "Carrera completada" },
    { value: "8.25", label: "Promedio académico" },
    { value: "UNAJ", label: "Universidad" },
  ];

  return (
    <section id="sobre-mi" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Sobre <span className="gradient-text">Mí</span>
        </h2>
        <div className="w-20 h-1 bg-accent mx-auto mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-muted leading-relaxed">
              Soy estudiante avanzada de <span className="text-foreground font-medium">Ingeniería en Informática</span> en
              la Universidad Nacional Arturo Jauretche (UNAJ), con el título intermedio
              de <span className="text-foreground font-medium">Analista Programadora</span>.
            </p>

            <p className="text-muted leading-relaxed">
              Mi enfoque va más allá de escribir código: busco <span className="text-accent">entender el negocio</span> para
              crear soluciones eficientes que realmente aporten valor. Me apasiona
              la arquitectura de software y el diseño de sistemas escalables.
            </p>

            <p className="text-muted leading-relaxed">
              Actualmente estoy en búsqueda de mi <span className="text-foreground font-medium">primera experiencia laboral IT</span> donde
              pueda aplicar mis conocimientos y seguir creciendo profesionalmente.
            </p>

            <div className="pt-4">
              <a
                href="/cv-lourdes-barrientos.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-light transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Descargar CV
              </a>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="bg-card-bg border border-card-border rounded-xl p-6 text-center hover:border-accent/50 transition-colors duration-300"
              >
                <p className="text-2xl sm:text-3xl font-bold gradient-text mb-2">
                  {item.value}
                </p>
                <p className="text-muted text-xs sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
