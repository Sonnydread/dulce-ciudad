"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const images = [
  {
    src: "/img/break.png",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/img/desayunos.png",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/img/frutos.png",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "/img/cheesecake.png",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/img/choco.png",
    className: "md:col-span-1 md:row-span-1",
  },
]

export default function Gallery() {
  return (
    <section className="md:py-36 py-20 relative z-20 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-dosis font-medium"
          >
            Nuestro ambiente
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-gray-700 text-base font-inter"
          >
            Un espacio pensado para disfrutar del café, la pastelería y
            los pequeños momentos que hacen especial cada visita.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px] md:auto-rows-[260px]">

          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-xl ${img.className}`}
            >
              <Image
                src={img.src}
                alt="Galería cafetería"
                fill
                className="object-cover object-center transition duration-700 hover:scale-105"
              />
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}