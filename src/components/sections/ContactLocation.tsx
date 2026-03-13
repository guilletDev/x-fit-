const WHATSAPP_NUMBER = "543876051991";
const WHATSAPP_MESSAGE =
  "Hola! Me gustaría obtener más información sobre X-Fit y los planes disponibles.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const MAPS_URL =
  "https://www.google.com/maps/place/Arturo+Jaureche+890,+A4400+Salta/@-24.82634,-65.4230846,17z/data=!3m1!4b1!4m6!3m5!1s0x941bc32241736595:0x1b4bd160d0cbb9f1!8m2!3d-24.82634!4d-65.4205097!16s%2Fg%2F11r6rgyx6n";

// Mapa estático usando OpenStreetMap centrado en la ubicación
const MAP_IMAGE_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=-65.4260847%2C-24.8283400%2C-65.4185097%2C-24.8243400&layer=mapnik&marker=-24.82634%2C-65.4205097";

export default function ContactLocation() {
  return (
    <section
      className="py-24 bg-brand-black"
      data-purpose="location-hours"
      id="ubicacion"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <h2 className="text-4xl font-black uppercase mb-10 tracking-tight">
              Dónde estamos
            </h2>
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start">
                <div className="text-brand-red mr-4 mt-1 flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                    <path
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold uppercase mb-1 text-sm tracking-widest">
                    Dirección
                  </span>
                  <p className="text-gray-400">
                    Arturo Jauretche 890, A4400 Salta
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start">
                <div className="text-brand-red mr-4 mt-1 flex-shrink-0">
                  <svg
                    className="w-6 h-6"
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
                </div>
                <div className="space-y-2">
                  <span className="block font-bold uppercase mb-1 text-sm tracking-widest">
                    Horarios
                  </span>
                  <div className="border-l-2 border-brand-red pl-4 space-y-2">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">
                        Lunes a Viernes
                      </p>
                      <p className="text-white font-bold text-lg">
                        06:30 — 23:30
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">
                        Sábados
                      </p>
                      <p className="text-white font-bold text-lg">
                        10:00 — 13:00 &amp; 18:00 — 21:00
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-red-500 font-bold">
                        Domingos
                      </p>
                      <p className="text-white/40 font-bold text-lg">Cerrado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start">
                <div className="text-brand-red mr-4 mt-1 flex-shrink-0">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold uppercase mb-1 text-sm tracking-widest">
                    WhatsApp
                  </span>
                  <p className="text-gray-400">+54 387 605-1991</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-white/20 rounded-[4px] font-bold uppercase text-sm hover:bg-white hover:text-black transition-all"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
                Ver en Google Maps
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-red rounded-[4px] font-bold uppercase text-sm hover:bg-red-700 transition-all"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Escribinos
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-[500px] bg-brand-dark rounded-[4px] overflow-hidden border border-white/10 relative">
            {/* Overlay con branding */}
            <div className="absolute top-4 left-4 z-10 bg-brand-black/80 backdrop-blur-sm px-3 py-2 rounded-[4px] border border-white/10">
              <p className="text-[10px] uppercase tracking-widest text-gray-400">
                Ubicación
              </p>
              <p className="text-sm font-bold text-white">
                Jauretche 890 — Salta
              </p>
            </div>
            <iframe
              src={MAP_IMAGE_URL}
              className="w-full h-full border-0 grayscale contrast-125"
              title="Ubicación X-Fit Gym"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* CTA overlay al pie del mapa */}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-0 left-0 right-0 py-3 bg-brand-black/90 backdrop-blur-sm text-center text-xs font-bold uppercase tracking-widest hover:bg-brand-red transition-all border-t border-white/5"
            >
              Abrir en Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
