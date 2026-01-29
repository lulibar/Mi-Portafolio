export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center pt-16 px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in-up">
          <p className="text-accent font-mono text-sm mb-4 tracking-wider">
            Hola, soy
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Lourdes Barrientos</span>
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl text-muted font-medium mb-6">
            Backend Developer .NET | Estudiante de Ingeniería en Informática
          </h2>

          <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Especializada en lógica de negocio, gestión de datos y construcción
            de sistemas escalables.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#proyectos"
              className="px-8 py-3 bg-accent hover:bg-accent-dark text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/25"
            >
              Ver Proyectos
            </a>
            <a
              href="#contacto"
              className="px-8 py-3 border border-accent text-accent hover:bg-accent/10 font-medium rounded-lg transition-all duration-300"
            >
              Contactar
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float hidden md:block">
          <a href="#sobre-mi" className="text-muted hover:text-accent transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
