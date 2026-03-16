"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative z-20 min-h-dvh w-full flex items-center justify-center bg-black overflow-hidden">

      {/* IMÁGENES DESKTOP (NO SE TOCAN) */}
      <div className="hidden md:block absolute left-0 top-0 h-full w-1/3">
        <Image
          src="/img/cheesecake.png"
          alt="Pastelería"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="hidden md:block absolute right-0 top-0 h-full w-1/3">
        <Image
          src="/img/tost.png"
          alt="Desayuno"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* MOBILE */}
      <div className="flex flex-col items-center text-center text-white w-full md:hidden">

        {/* Imagen superior FULL WIDTH */}
        <div className="relative w-full h-[260px]">
          <Image
            src="/img/cheesecake.png"
            alt="Pastelería"
            fill
            className="object-cover"
          />
        </div>

        {/* CONTENIDO CENTRAL */}
        <div className="flex flex-col items-center gap-6 py-12">

          {/* Logo */}
          <Image
            src="/img/dc.jpg"
            alt="Dulce Ciudad"
            width={200}
            height={200}
            className="w-[280px] h-auto"
          />

          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="font-dosis font-semibold leading-tight text-3xl"
          >
            Café <br />
            & <br />
            Pastelería Artesanal
          </motion.h1>

        </div>

        {/* Imagen inferior FULL WIDTH */}
        <div className="relative w-full h-[260px]">
          <Image
            src="/img/tost.png"
            alt="Desayuno"
            fill
            className="object-cover"
          />
        </div>

      </div>

      {/* CONTENIDO DESKTOP ORIGINAL */}
      <div className="hidden md:flex relative z-10 text-center text-white px-6 flex-col items-center gap-6">

        <Image
          src="/img/dc.jpg"
          alt="Dulce Ciudad"
          width={420}
          height={420}
          className="w-[220px] lg:w-[280px] xl:w-[320px] h-auto"
        />

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="font-dosis font-semibold leading-tight text-[clamp(2rem,4vw,4rem)]"
        >
          Café <br />
          & <br />
          Pastelería Artesanal
        </motion.h1>

      </div>

    </section>
  )
}