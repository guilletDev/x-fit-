export default function Footer() {
  return (
    <footer
      className="py-12 bg-brand-black border-t border-white/5 text-center"
      data-purpose="footer"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <span className="text-2xl font-black italic tracking-tighter">
            <span className="text-brand-red">X</span>-FIT
          </span>
        </div>
        <div className="flex justify-center space-x-6 mb-8">
          <a
            className="text-gray-500 hover:text-white transition-colors"
            href="#"
          >
            Instagram
          </a>
          <a
            className="text-gray-500 hover:text-white transition-colors"
            href="#"
          >
            Facebook
          </a>
          <a
            className="text-gray-500 hover:text-white transition-colors"
            href="#"
          >
            YouTube
          </a>
        </div>
        <p className="text-gray-600 text-xs uppercase tracking-widest">
          © 2026 X-FIT Gym. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
