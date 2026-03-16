"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function ItemsPro() {
  const [active, setActive] = useState(0);

  const categories = [
    {
      name: "Desayunos",
      description: "Organización con estética y funcionalidad.",
      image: "/img/desayunos.png",
    },
    {
      name: "Postres",
      description: "Objetos que aportan carácter y calidez.",
      image: "/img/lemon.png",
    },
    {
      name: "Panadería",
      description: "Detalles que transforman lo cotidiano en especial.",
      image: "/img/cross2.png",
    },
    {
      name: "Cuchareables",
      description: "Diseños minimalistas pensados para acompañar tu día.",
      image: "/img/vaso.png",
    },
  ];

  return (
    <section 
    id="categorias"
    className="relative md:px-40 px-4 md:py-32 py-20 bg-black overflow-hidden">
      <div className="max-w-8xl mx-auto">
      <div className="text-center max-w-5xl mx-auto md:mb-24 mb-12">
  <h2 className="text-4xl md:text-7xl md:text-center text-start font-semibold font-dosis text-white tracking-tight mb-6">
   ¿Qué se te antoja hoy?
  </h2>

  <p className="md:text-lg md:text-center text-start text-base md:px-0 text-white font-semibold font-inter leading-relaxed">
 El dulce ciudad cada detalle está pensado para que disfrutes un momento especial.
Preparamos café de especialidad y pastelería artesanal todos los días, con ingredientes seleccionados y el cariño de una cocina familiar.
  </p>
</div>
        <div className="grid md:grid-cols-5 gap-16 items-center">
          {/* IZQUIERDA */}
          <div className="md:col-span-2 max-w-xl mx-auto md:mx-0">
            <h3 className="md:text-5xl text-4xl text-start text-white font-dosis font-medium md:mb-6 mb-6">
              Sabores que se sienten como en casa
            </h3>

            <p className="text-white text-start font-inter leading-relaxed text-lg">
             Creemos que un buen café merece ser acompañado por algo hecho con dedicación.
Por eso elaboramos cada receta de forma artesanal, combinando tradición, calidad y el gusto por compartir momentos alrededor de la mesa.
            </p>
          </div>

          {/* DERECHA */}
          <div className="md:col-span-3 relative h-[660px] w-full">
            {/* Wrapper estable con rounded permanente */}
            <div
              className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl isolate"
              style={{ transform: "translateZ(0)" }}
            >
              <div className="flex h-full">
                {categories.map((category, index) => {
                  const isActive = active === index;
                  const hasImage = category.image !== "";

                  return (
                    <motion.div
                      key={category.name}
                      layout
                      onMouseEnter={() => setActive(index)}
                        onClick={() => setActive(index)} 
                      animate={{ flex: isActive ? 3 : 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 20,
                      }}
                      className="relative cursor-pointer overflow-hidden h-full"
                      style={{ willChange: "flex" }}
                    >
                      {/* IMAGEN */}
                      {hasImage && (
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          className="object-cover"
                        />
                      )}

                      {/* FONDO PREMIUM SIN BACKDROP */}
                   {!hasImage && (
  <div
    className={`absolute inset-0 ${
      category.name === "Papelería"
        ? "bg-[#ffc0cb]"
        : category.name === "Style"
        ? "bg-[#7E6B27]"
        : "bg-[#7E6B27]"
    }`}
  >
  </div>
)}

                      {/* Overlay animado */}
                   {hasImage && (
  <motion.div
    animate={{
      backgroundColor: isActive
        ? "rgba(0,0,0,0.15)"
        : "rgba(0,0,0,0.35)",
    }}
    transition={{ duration: 0.3 }}
    className="absolute inset-0"
  />
)}

                      {/* LABEL DIAGONAL */}
                      {!hasImage && (
                        <div className="absolute top-12 right-[-50px] rotate-45 bg-white text-black text-xs font-semibold tracking-widest px-14 py-2 shadow-xl">
                          PRÓXIMAMENTE
                        </div>
                      )}

                      {/* CONTENIDO ACTIVO */}
                      <motion.div
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          y: isActive ? 0 : 20,
                        }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-8 left-8 right-8 text-white"
                      >
                        <h4 className="text-2xl font-semibold">
                          {category.name}
                        </h4>
                      </motion.div>

                      {/* TÍTULO VERTICAL CUANDO ESTÁ CERRADO */}
                      {!isActive && (
                        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white rotate-[-90deg] origin-bottom text-xl font-medium tracking-wide">
                          {category.name}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
