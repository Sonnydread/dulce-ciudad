"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Filosof() {
  return (
    <section className="w-full relative z-20 md:py-36 py-20 md:px-0 px-6 bg-black text-white">

      <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Imagen */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative md:w-[80%] w-[100%] h-[520px] md:h-[800px] md:ml-20 ml-0 overflow-hidden rounded-xl"
        >
          <Image
            src="/img/barra.png"
            alt="Interior de la cafetería"
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Texto */}
        <div className="max-w-2xl">

          {/* Línea decorativa */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="h-[1px] bg-white mb-8"
          />

          {/* Título */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl leading-tight font-dosis font-medium"
          >
            Nuestra esencia
          </motion.h2>

          {/* Texto */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 text-gray-300 leading-relaxed font-inter md:text-xl text-base"
          >
            En <span className="text-white">Dulce Ciudad</span> creemos que el café es más que una bebida:
            es un ritual diario que invita a detener el tiempo.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-4 text-gray-300 leading-relaxed font-inter md:text-xl text-base"
          >
            Seleccionamos granos de origen y elaboramos pastelería artesanal cada
            mañana para ofrecer una experiencia auténtica y memorable.
          </motion.p>

        </div>

      </div>

    </section>
  )
}