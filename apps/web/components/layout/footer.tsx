/**
 * Storefront footer — server component.
 * Minimal brand + tagline + placeholder columns for Phase 2.
 */

import Image from 'next/image';
import Link from 'next/link';
import { BookOpenTextIcon } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#1A1B22] bg-[#1A1B22] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <Link
            href="/"
            aria-label="AltaCocina — inicio"
            className="flex items-center"
          >
            <Image
              src="/img/alta_logo.png"
              alt="AltaCocina"
              width={48}
              height={48}
              className="size-12 object-contain"
            />
          </Link>
          <p className="text-sm font-semibold">Alta Cocina - Horeca Peru</p>
          <p className="text-sm text-white/70">
            Equipamiento Gastronómico
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Atención comercial</p>
          <ul className="space-y-1.5 text-sm text-white/70">
            <li>ventas@altacocina.com.pe</li>
            <li>Lun a Vie 9–19 h y Sáb de 10-14 h</li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Nuestras Tiendas en Lince</p>
          <ul className="space-y-1.5 text-sm text-white/70">
            <li>Jr. José Galvez 1901</li>
            <li>Showroom: Av. Prol. Iquitos 2511</li>
          </ul>
        </div>

        <div className="space-y-2 text-center">
          <p className="text-sm text-white/70">Visítanos también en</p>
          <div
            role="img"
            aria-label="Facebook, Instagram y TikTok"
            className="flex items-center justify-center gap-4 text-white"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current">
              <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
              <path d="M16.6 3c.3 2 1.4 3.2 3.4 3.3v3.2a8 8 0 0 1-3.4-.9v6.2c0 3.4-2.7 5.7-6.1 5.2-2.6-.4-4.3-2.7-4-5.3.4-2.9 3.2-4.7 6.1-4.1v3.4c-1.6-.5-2.9.4-2.8 1.7.1 1.1 1.2 1.8 2.3 1.4.8-.3 1.2-1 1.2-2.1V3h3.3Z" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <BookOpenTextIcon
            aria-hidden="true"
            className="size-10 text-red-400"
            strokeWidth={1.5}
          />
          <p className="text-sm font-semibold">Libro de Reclamaciones</p>
        </div>
      </div>

      <div className="border-t border-white/15 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} AltaCocina · Proveedor mayorista de equipos
      </div>
    </footer>
  );
}
