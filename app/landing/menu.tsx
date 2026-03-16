"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const products = [
  {
    name: "Cheesecake artesanal",
    description: "Receta clásica con base de galleta dorada.",
    price: "$7",
    image: "/img/vaso.png",
  },
  {
    name: "Café de especialidad",
    description: "Granos seleccionados de origen único.",
    price: "$4",
    image: "/img/cofe.png",
  },
  {
    name: "Carrot Cake",
    description: "Intenso cacao belga con textura suave.",
    price: "$8",
    image: "/img/carrot.png",
  },
  {
    name: "Croissant de mantequilla",
    description: "Horneado cada mañana con mantequilla francesa.",
    price: "$6",
    image: "/img/crioss.png",
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export default function Menu() {
  return (
    <section className="py-20 md:py-28 relative z-20 bg-white text-black">

      {/* Header */}
      <div className="text-center mb-14 md:mb-20 px-6 md:px-0">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-6xl font-dosis font-semibold tracking-wide"
        >
          Productos Destacados
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-500 md:max-w-3xl md:mx-auto text-base md:text-xl font-inter"
        >
          Una selección de nuestras creaciones más apreciadas,
          elaboradas cada día con ingredientes de la más alta calidad.
        </motion.p>

      </div>

      {/* Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="
        max-w-[1500px]
        mx-auto
        px-6 md:px-0
        grid
        gap-12
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
        "
      >
        {products.map((product, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            className="group"
          >
            {/* Imagen */}
            <div className="relative w-full h-[320px] md:h-110 overflow-hidden rounded-xl">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Contenido */}
            <div className="mt-6 space-y-2">

              <h3 className="text-2xl md:text-3xl font-medium font-dosis">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500 font-medium font-inter">
                {product.description}
              </p>

              <p className="text-base font-semibold font-inter">
                {product.price}
              </p>

            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}