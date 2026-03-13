export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-purpose="hero"
      id="inicio"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Gym Background"
          className="w-full h-full object-cover object-center"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Sgmu8lc-bktEAgcAeMaCqtpEmbMIWxeUAOwSKyO9iQ9JnExKz4f5SJlTybR2uCKmlCTJOYw_DdP0BtGzWoqhhApve81NGkQadvQy1J1DydG4Jc5qsIfwej0KxDCQz3ScKsk0Sp4Uz_tEkZkhPJ91BhRSEUupAZG684lebEb8U0ZtrW7qkQe9gUFzQXyhQ6bgM_hSQPpdz7RcVdaZLUsFRy3ElMfI-RQNz07TPs_IPSKxiH-jyEtMVhRcdGvn22P2DEVXMq2-EQ"
        />
        {/* Overlay gradiente */}
        <div className="absolute inset-0 hero-overlay" />
        {/* Viñeta lateral izquierda en desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/70 via-transparent to-transparent hidden lg:block" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-brand-red/40 bg-brand-red/10 px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          <span className="text-brand-red text-[10px] font-bold uppercase tracking-[0.3em]">
            Gimnasio Premium
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-7xl lg:text-[8rem] font-black uppercase tracking-tighter leading-[0.88] mb-6 lg:mb-8">
          Entrená más
          <br />
          fuerte en{" "}
          <span className="text-brand-red italic">X-Fit</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl text-sm sm:text-base lg:text-xl text-gray-300 mb-8 lg:mb-12 font-medium leading-relaxed">
          Gimnasio de musculación con equipamiento profesional y un ambiente
          pensado para entrenar al máximo nivel de exigencia.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 lg:mb-16">
          <a
            className="w-full sm:w-auto text-center px-8 py-4 bg-brand-red rounded-[4px] font-black uppercase tracking-wider red-glow hover:scale-105 transition-transform text-sm lg:text-base"
            href="#planes"
          >
            Empezar hoy
          </a>
          <a
            className="w-full sm:w-auto text-center px-8 py-4 border-2 border-white/30 text-white rounded-[4px] font-black uppercase tracking-wider hover:border-brand-red hover:text-brand-red transition-colors text-sm lg:text-base"
            href="#galeria"
          >
            Ver el gimnasio
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-row gap-8 border-t border-white/10 pt-10">
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-black text-brand-red">
              +300
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
              Socios Activos
            </span>
          </div>
          <div className="w-px bg-white/10" />
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-black text-brand-red">
              +40
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
              Máquinas Pro
            </span>
          </div>
          <div className="w-px bg-white/10" />
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-black text-brand-red">
              Pro
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">
              Entrenadores
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 opacity-50">
        <span className="text-[9px] uppercase tracking-widest text-gray-400">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
