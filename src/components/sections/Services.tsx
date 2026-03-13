const services = [
  {
    image: "/service_1.png",
    title: "Musculación",
    description: "Entrenamiento puro de fuerza y estética.",
  },
  {
    image: "/service_2.png",
    title: "Rutinas Personalizadas",
    description: "Planes adaptados a tus objetivos específicos.",
  },
  {
    image: "/wifi_gym.png",
    title: "Conexión Wi-Fi",
    description: "Internet de alta velocidad en todo el gimnasio para tu comodidad.",
  },
];

export default function Services() {
  return (
    <section
      className="py-24 bg-brand-black"
      data-purpose="services"
      id="servicios"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-black uppercase mb-16 tracking-tight">
          Nuestros Servicios
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service) => (
            <div key={service.title} className="group">
              <div className="aspect-square overflow-hidden rounded-[4px] mb-6 border border-white/5 bg-brand-dark">
                <img
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src={service.image}
                  loading="lazy"
                />
              </div>
              <h5 className="text-2xl font-bold uppercase mb-2 tracking-tight">
                {service.title}
              </h5>
              <p className="text-gray-400 italic">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
