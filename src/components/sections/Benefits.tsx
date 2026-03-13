const benefits = [
  {
    icon: (
      <svg
        className="w-6 h-6 text-brand-red"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
    ),
    title: "Equipamiento Pro",
    description:
      "Máquinas de última generación y peso libre para cada grupo muscular.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-brand-red"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
    ),
    title: "Entrenadores",
    description:
      "Staff capacitado para corregir tu técnica y maximizar tu rendimiento.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-brand-red"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M13 10V3L4 14h7v7l9-11h-7z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
    ),
    title: "Motivación",
    description:
      "Un ambiente intenso donde todos compartimos el mismo objetivo de fuerza.",
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-brand-red"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
    ),
    title: "Amplios Horarios",
    description:
      "Abierto desde temprano para que el tiempo no sea una limitación.",
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-brand-dark" data-purpose="benefits">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="p-8 bg-brand-black border border-white/5 rounded-[4px] transition-all card-hover"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-full flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-bold uppercase mb-3 tracking-tight">
                {benefit.title}
              </h4>
              <p className="text-gray-400 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
