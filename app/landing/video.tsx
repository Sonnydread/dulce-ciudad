"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Media() {
  return (
    <section className="relative z-20 bg-white">
      <div className="relative grid md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* COLUMNA IZQUIERDA */}
        <div className="absolute left-6 top-10 md:pt-0 pt-4 z-20 flex flex-col gap-6 md:static md:flex md:flex-col md:items-center md:justify-center md:gap-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative w-[140px] md:w-[280px] h-[100px] md:h-[220px] md:ml-40 rounded-xl overflow-hidden"
          >
            <Image
              src="/img/logo-black.jpg"
              alt="Café artesanal"
              fill
              className="object-contain"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative w-[140px] md:w-[560px] h-[180px] md:h-[560px] md:ml-40 rounded-xl overflow-hidden"
          >
            <Image
              src="/img/flyer.png"
              alt="Pastelería"
              fill
              className="object-cover"
            />
          </motion.div>

        </div>

        {/* VIDEO */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative w-full h-[520px] md:h-screen rounded-xl overflow-hidden"
        >
          <video
            src="/vid/granos.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  )
}