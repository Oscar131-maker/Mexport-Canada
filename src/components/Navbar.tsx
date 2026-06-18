"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/catalogo", label: "Red Comercial" },
  { href: "/sobre-nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contáctanos" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm" style={{ zIndex: 9999 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Mexport<span className="text-green-cta">Canada</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.filter((l) => l.href !== "/" && l.href !== "/contacto").map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === l.href
                    ? "text-red-primary"
                    : "text-gray-600 hover:text-red-primary"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-green-cta hover:bg-green-cta-hover text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Contáctanos
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors"
            style={{ position: "relative", zIndex: 10000 }}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label="Menú de navegación"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        ref={menuRef}
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: menuOpen ? "400px" : "0px",
          opacity: menuOpen ? 1 : 0,
        }}
      >
        <div className="bg-white border-t border-gray-100 px-4 pt-4 pb-6 space-y-1 shadow-lg">
          {navLinks.map((l) => {
            const isContact = l.href === "/contacto";
            const isActive = pathname === l.href;

            if (isContact) {
              return (
                <div key={l.href} className="pt-3">
                  <Link
                    href={l.href}
                    onClick={closeMenu}
                    className={`block text-center font-semibold px-5 py-3 rounded-full transition-colors ${
                      isActive
                        ? "bg-red-primary text-white"
                        : "bg-green-cta hover:bg-green-cta-hover text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </div>
              );
            }

            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={closeMenu}
                className={`block text-base font-medium px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? "text-red-primary bg-red-primary/5"
                    : "text-gray-700 hover:text-red-primary hover:bg-gray-50"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Backdrop overlay when menu is open */}
      {menuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/20"
          style={{ zIndex: -1, top: "0" }}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
