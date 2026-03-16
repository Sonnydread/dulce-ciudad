"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, Facebook } from "lucide-react";
import { SiTiktok } from "react-icons/si";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const navItems = [
    { label: "Inicio", href: "/" },
    { label: "¿Quiénes somos?", href: "/" },
    { label: "Pastelería Artesanal", href: "/" },
    { label: "Preguntas frecuentes", href: "/" },
    { label: "Pedidos", href: "/" },
  ];

  return (
    <footer className="relative bg-white z-20">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          {/* LOGO + SOCIAL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative w-40 h-40 overflow-hidden p-2  rounded-full">
              <video
                src="/vid/logotipo.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain scale-150"
              />
            </div>

            <div className="flex flex-col gap-2">
              <p className="max-w-sm text-lg font-inter pt-8 leading-relaxed text-black">
                Pastelería Casera Artesanal
              </p>

              <p className="max-w-sm text-lg font-inter pt-2 leading-relaxed text-black">
                Síguenos en nuestras redes sociales:
              </p>

              <div className="flex pt-2 items-center">
                <Link
                  href="https://www.instagram.com/dulceciudadlima/"
                  target="_blank"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity pr-4"
                >
                  <Instagram className="w-5 h-5 text-black hover:scale-120 transition-transform" />
                </Link>

                <div className="w-px h-5 bg-black" />

                <Link
                  href="https://www.tiktok.com"
                  target="_blank"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity pl-4 pr-4"
                >
                  <SiTiktok className="w-5 h-5 text-black hover:scale-120 transition-transform" />
                </Link>

                <div className="w-px h-5 bg-black" />
                <Link
                  href="https://www.facebook.com"
                  target="_blank"
                  className="flex items-center gap-2 hover:opacity-70 transition-opacity pl-4"
                >
                  <Facebook className="w-5 h-5 text-black hover:scale-120 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* NAV */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-sm"
          >
            <h4 className="mb-4 md:ml-50 font-semibold text-xl text-black">
              Navegación
            </h4>

            <ul className="space-y-3 md:ml-50 text-black text-nowrap text-base">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-black"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-s md:ml-20"
          >
            <h4 className="mb-4 font-semibold text-xl text-black">Contacto</h4>

            <ul className="space-y-4 text-black text-md">
              {/* Dirección */}
              <li className="flex items-center gap-3 text-black">
                <MapPin size={18} className="text-black" />
                <span>Miraflores - Lima, Perú</span>
              </li>
 <li className="flex items-center gap-3 text-black">
                <MapPin size={18} className="text-black" />
                <span>Surco - Lima, Perú</span>
              </li>
              {/* WhatsApp */}
              <li>
                <a
                  href="https://wa.me/51976845373?text=Hola!%20Quisiera%20mayor%20información%20sobre%20sus%20servicios."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-white text-base text-black transition-colors duration-300"
                >
                  <Phone size={18} className="text-black" />
                  WhatsApp
                </a>
              </li>

              {/* Email */}
              <li>
                <a className="flex items-center gap-3 hover:text-white text-base text-black cursor-pointer transition-colors duration-300">
                  <Mail size={18} className="text-black" />
                  dulceciudad@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col md:flex-row items-center md:items-center justify-between text-black gap-6 border-t-[0.2px] border-white/40 pt-8 text-sm">
          <p className="text-center md:text-left w-full md:w-auto">
            © {new Date().getFullYear()} Dulce Ciudad. Todos los derechos
            reservados.
          </p>

          <p className="text-sm font-hatton text-center md:text-right w-full md:w-auto">
            Desarrollado por:{" "}
            <a
              href="https://digital-strategy-kappa.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#5A5B61] transition-colors duration-300"
            >
              Impacto Digital Estratégico
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
