"use client"

import { motion } from "framer-motion"
import { Coffee, Croissant, Bean } from "lucide-react"

const items = [
  {
    icon: Coffee,
    title: "Café de especialidad",
    description:
      "Seleccionamos granos de origen único cuidadosamente tostados para resaltar cada nota aromática.",
  },
  {
    icon: Croissant,
    title: "Pastelería artesanal",
    description:
      "Elaboramos cada pieza diariamente con técnicas tradicionales y materias primas de alta calidad.",
  },
  {
    icon: Bean,
    title: "Ingredientes premium",
    description:
      "Utilizamos chocolate belga, mantequilla europea y productos seleccionados para cada receta.",
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
}

export default function Experi() {
  return (
    <section className="md:py-36 py-20 relative z-20 bg-white text-black">

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-dosis font-medium"
          >
            La experiencia del café
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-gray-500 font-inter md:text-lg text-base"
          >
            Cada detalle está pensado para crear un momento especial,
            desde la selección de los granos hasta el último toque en
            nuestra pastelería artesanal.
          </motion.p>

        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-16"
        >
          {items.map((itemData, index) => {
            const Icon = itemData.icon

            return (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="group text-center"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 border border-gray-200 rounded-full group-hover:border-black transition">
                    <Icon size={26} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-3xl font-medium font-dosis mb-3">
                  {itemData.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 font-inter leading-relaxed text-base max-w-xs mx-auto">
                  {itemData.description}
                </p>

              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}