const reviews = [
  {
    text: "\"El mejor gimnasio para entrenar pesado. Las máquinas están siempre impecables y el ambiente te obliga a dar el máximo.\"",
    author: "Juan Pérez",
  },
  {
    text: "\"Staff super profesional. Me armaron una rutina de fuerza que me cambió el cuerpo en 3 meses.\"",
    author: "Romina Lopez",
  },
  {
    text: "\"Excelente limpieza y máquinas de primera. Los horarios son muy cómodos para los que trabajamos.\"",
    author: "Lucas García",
  },
];

export default function Testimonials() {
  return (
    <section
      className="py-24 bg-brand-dark overflow-hidden"
      data-purpose="testimonials"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-black uppercase text-center mb-16 tracking-tight">
          Lo que dicen nuestros socios
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.author}
              className="p-8 bg-brand-black border border-white/5 rounded-[4px] italic"
            >
              <div className="flex text-brand-red mb-4 text-xl">★★★★★</div>
              <p className="text-gray-300 mb-6">{review.text}</p>
              <p className="text-sm font-bold uppercase not-italic">
                — {review.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
