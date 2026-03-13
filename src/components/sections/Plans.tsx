const WHATSAPP_NUMBER = "543876051991";

const PLANS = [
  {
    name: "Plan Mensual",
    price: "35.000",
    period: "/mes",
    featured: false,
    features: [
      "Acceso libre Musculación",
      "Rutina de inicio",
      "Uso de lockers y duchas",
    ],
    whatsappMsg:
      "Hola! Me interesa el Plan Mensual de X-Fit ($35.000/mes). ¿Pueden darme más información?",
  },
  {
    name: "Plan Trimestral",
    price: "90.000",
    period: "/trim",
    featured: true,
    features: [
      "Todo lo del plan mensual",
      "15% Descuento total",
      "Re-evaluación mensual",
    ],
    whatsappMsg:
      "Hola! Me interesa el Plan Trimestral de X-Fit ($90.000/trim). ¿Pueden darme más información?",
  },
];

export default function Plans() {
  return (
    <section
      className="py-24 bg-brand-black"
      data-purpose="pricing"
      id="planes"
    >
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black uppercase mb-4 text-gradient tracking-tight">
            Elegí tu plan
          </h2>
          <p className="text-gray-400">Sin contratos ocultos. Sin vueltas.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PLANS.map((plan) => {
            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(plan.whatsappMsg)}`;
            return (
              <div
                key={plan.name}
                className={`relative p-10 rounded-[4px] transition-all ${
                  plan.featured
                    ? "bg-brand-dark border-2 border-brand-red red-glow"
                    : "bg-brand-dark border border-white/10 hover:border-brand-red"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-red text-white text-[10px] font-black uppercase px-4 py-1 rounded">
                    Más Elegido
                  </div>
                )}
                <h3 className="text-2xl font-bold uppercase mb-4 tracking-tight">
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-black text-brand-red">$</span>
                  <span className="text-6xl font-black ml-1">{plan.price}</span>
                  <span className="text-gray-500 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-10 text-gray-300">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <svg
                        className="w-5 h-5 text-brand-red mr-2 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          clipRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          fillRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-4 font-bold uppercase tracking-widest transition-all ${
                    plan.featured
                      ? "bg-brand-red hover:bg-red-700"
                      : "border-2 border-brand-red hover:bg-brand-red"
                  }`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Consultar por WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
