"use client";

import { useState } from "react";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#entrenadores", label: "Entrenadores" },
  { href: "#planes", label: "Planes" },
  { href: "#ubicacion", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className="fixed top-0 w-full z-50 bg-brand-black/90 backdrop-blur-md border-b border-white/5"
      data-purpose="main-nav"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center">
            <span className="text-3xl font-bold tracking-tighter italic">
              <span className="text-brand-red">X</span>-FIT
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 uppercase text-xs font-bold tracking-widest">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  className="hover:text-brand-red transition-colors"
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              className="bg-brand-red px-6 py-2 rounded-[4px] font-bold text-sm red-glow hover:bg-red-700 transition-all uppercase"
              href="#planes"
            >
              Inscribite
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 group"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-brand-black/95 backdrop-blur-md border-t border-white/10 px-4 py-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block py-3 px-4 text-sm font-bold uppercase tracking-widest hover:text-brand-red hover:bg-white/5 rounded-[4px] transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 mt-2">
            <a
              href="#planes"
              onClick={closeMenu}
              className="block w-full text-center bg-brand-red px-6 py-3 rounded-[4px] font-bold text-sm uppercase tracking-wider hover:bg-red-700 transition-all"
            >
              Inscribite
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
