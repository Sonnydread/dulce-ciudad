"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/portada.jpg')" }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 text-center pt-230 text-white px-6 max-w-3xl">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-5xl md:text-7xl font-semibold font-dosis leading-tight"
        >
          Café <br /> & <br /> Pastelería Artesanal
        </motion.h1>

       

       
      </div>

    </section>
  )
}