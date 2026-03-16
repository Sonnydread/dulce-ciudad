"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle } from "lucide-react"

export default function Reservation() {
  return (
    <section className="md:py-40 py-20 relative z-20 bg-black text-white">

      <div className="max-w-3xl mx-auto px-6 text-center">

        {/* Título */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-medium mb-6 font-dosis"
        >
          Reserva tu mesa
        </motion.h2>

        {/* Texto */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 mb-12 text-lg font-inter"
        >
          Reserva tu mesa y vive la experiencia Dulce Ciudad.
          Café de especialidad, pastelería artesanal y un ambiente
          pensado para disfrutar cada momento.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >

          {/* WhatsApp */}
          <a
            href="https://wa.me/51999999999"
            target="_blank"
            className="flex items-center justify-center gap-3 font-medium rounded-xl font-inter md:text-xl text-base border border-white px-8 py-4 hover:bg-white hover:text-black transition"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>

          {/* Teléfono */}
          <a
            href="tel:+51999999999"
             className="flex items-center justify-center gap-3 font-medium rounded-xl font-inter md:text-xl text-base border border-white px-8 py-4 hover:bg-white hover:text-black transition"
          >
            <Phone size={20} />
            Llamar ahora
          </a>

          {/* Reservar */}
          <button className="bg-white text-black px-8 rounded-xl py-4 hover:opacity-80 md:text-xl text-base font-inter transition">
            Realiza tu pedido
          </button>

        </motion.div>

      </div>

    </section>
  )
}