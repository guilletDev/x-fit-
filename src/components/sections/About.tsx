export default function About() {
  return (
    <section
      className="py-24 bg-brand-black"
      data-purpose="about"
    >
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-brand-red text-sm font-bold tracking-[0.3em] uppercase mb-4">
          Filosofía X-Fit
        </h2>
        <h3 className="text-4xl md:text-5xl font-black uppercase mb-8 leading-tight tracking-tight">
          Un gimnasio hecho para los que entrenan en serio
        </h3>
        <p className="text-gray-400 text-lg leading-relaxed">
          No somos solo un espacio con pesas. En X-Fit fomentamos la cultura del
          esfuerzo, la disciplina y la superación constante. Aquí no hay
          excusas, solo resultados. Nuestro ambiente está diseñado para eliminar
          distracciones y enfocarte en tu fuerza.
        </p>
      </div>
    </section>
  );
}
