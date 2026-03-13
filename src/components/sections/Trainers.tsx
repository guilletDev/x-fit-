const trainers = [
  {
    name: "Ricardo Gómez",
    role: "Powerlifting Coach",
    image: "/trainer_1.png",
  },
  {
    name: "Marta Soler",
    role: "Bodybuilding Pro",
    image: "/trainer_2.png",
  },
  {
    name: "Carlos Ruiz",
    role: "Hipertrofia & Nutrición",
    image: "/trainer_3.png",
  },
  {
    name: "Julia Benítez",
    role: "Fuerza Funcional",
    image: "/trainer_4.png",
  },
];

export default function Trainers() {
  return (
    <section
      className="py-24 bg-brand-dark"
      data-purpose="trainers"
      id="entrenadores"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <h2 className="text-4xl font-black uppercase tracking-tight">
            Entrenadores
          </h2>
          <span className="text-brand-red font-bold uppercase tracking-widest text-sm">
            Expertos en fuerza
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="bg-brand-black p-4 rounded-[4px] border border-white/5 hover:border-brand-red transition-all group"
            >
              <div className="h-80 overflow-hidden rounded mb-4">
                <img
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  src={trainer.image}
                />
              </div>
              <h6 className="text-xl font-bold uppercase tracking-tight">
                {trainer.name}
              </h6>
              <p className="text-brand-red text-sm font-bold">{trainer.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
