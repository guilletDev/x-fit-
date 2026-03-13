const galleryImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcupDqgXAC5R48PtD0lXxFFuHDVahZPhlMXKfKxODHvAjaH5E7Wxf75QUFooRwyUqf50D7d4xsMGOL0J2V6V8Ow-yMk_87_l6bKGIOmOaEOwtInzkz5H2anv90xKek2PyvDVFQ2p8pDLdhxIPBnuOjZyRre4OGpSiHLwXCvoZc-D7CEdg5xbtBPkx0fhKyWO0y25rJ1wTWgyKDFsrzqm1rBOMR3zyJMoZ5Wl4zWE2_ieSjg683p44EbnDIeZAu67wiPu3rZDuNQE8",
    alt: "Zona de mancuernas",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYXXNUXjl5iVkY7RraPrY7GSSPKdvmtEOyTcFwa5yTg4hBY1CU5QufpDJr02nk2Gv1OEqq2RiknvEcxmMdLWNleMFC2FiVKftQ4vw1_6A0Lg60ASLZsb-zVRQFNiuWqOAVqELN_UxtYV857CAcBJrgWP-rCg3XgIlIcqVi_LGhrcWdVPdDpXTmZcsW2fGsIwr13FfQim6MujzapTGX9uUk3ZYfNHjY0Zs4dBxyJLNTSjxpoK4t5KAHzPwNGbwp9CPzUVAl0wHc1IU",
    alt: "Máquina de press de pecho",
    span: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB94o3y5SZ78cVLAJXRLZVOevLNHjSR9ryspbZYb12COMovHKfiDrXQlB7156NxkVkqF8rkpn7VLsrNw8twAuJSqrZxD8o1R1f6PjOnNtlqhYqhdRa5-avTot0rW5L4HrYCnh0O1hy9B7k-cP8wsn3BGg8p50aUMKLgLXNcRmLEgBzYE0WwMyE4vXEAwhg89Kgnhl_a-_0J1Z6FHje9mL-nnM8uP3i-yl7QBuhZJqQ1JTwgiYJcDptnhhzMZcZAlKwtj2j_YqAU1YY",
    alt: "Área de leg press",
    span: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZOmA9atDltQx4vBqjsP1C0smpdnjbHCMThrC7nftGt95lZQ0sqi2O_QpOQb6auEHQE6s0qjJQF-1O4k7xgivYMMHUSfi-M_hvYrxy-moQezH4E3-IRxIFp8aSv_FvvcjEf3tp_dtFZx8QOivZo657dxThCTRknvCbXlU7-Q-O3sf5goqQQYIG9vsqK7r4-BF_bFqoc8VrcnxcUe0b8L8N1RJXuSxDvhVhvnLijo7u5y7H7q7cGPaNgmvABEIgwNCPsWtmEb2JD1w",
    alt: "Discos olímpicos",
    span: "col-span-2",
  },
];

export default function Gallery() {
  return (
    <section
      className="py-24 bg-brand-black overflow-hidden"
      id="galeria"
      data-purpose="gallery"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <h2 className="text-4xl font-black uppercase tracking-tight italic">
            Nuestras Instalaciones
          </h2>
          <span className="text-brand-red font-bold uppercase tracking-widest text-sm">
            Equipamiento de primer nivel
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 h-auto lg:h-[600px]">
          {/* Large featured image */}
          <div
            className={`relative overflow-hidden rounded-[4px] border border-white/10 group lg:col-span-2 lg:row-span-2`}
          >
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              className="w-full h-full object-cover min-h-[250px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Top-right image */}
          <div className="relative overflow-hidden rounded-[4px] border border-white/10 group">
            <img
              src={galleryImages[1].src}
              alt={galleryImages[1].alt}
              className="w-full h-full object-cover min-h-[180px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Top-far-right image */}
          <div className="relative overflow-hidden rounded-[4px] border border-white/10 group">
            <img
              src={galleryImages[2].src}
              alt={galleryImages[2].alt}
              className="w-full h-full object-cover min-h-[180px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Bottom wide image */}
          <div className="relative overflow-hidden rounded-[4px] border border-white/10 group col-span-2">
            <img
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
              className="w-full h-full object-cover min-h-[180px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </section>
  );
}
