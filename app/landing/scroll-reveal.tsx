"use client";

import Image from "next/image";

export default function ScrollRevealSection() {
  return (
    <>
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-contain"
          style={{
            backgroundImage: "url('/img/volante.png')",
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* 🧱 Contenido principal */}
      <div className="relative z-10">
        {/* 🟦 Sección 1 */}

        {/* 🟫 Espacio vacío que revela el fondo */}
        <div className="h-[80vh]" />

        {/* 🟦 Sección 2 */}
        <section className="w-full bg-white py-28 mb-120 md:px-40 px-6">
          <div className="max-w-8xl mx-auto text-center">
            <h2 className="md:text-6xl text-4xl font-dosis font-semibold mb-6">
              Pastelería Fina Artesanal
            </h2>

            <p className="text-neutral-600 font-dosis font-medium md:text-xl text-base max-w-5xl mx-auto">
              Somos un negocio familiar dedicado a la elaboración de postres y
              delicias artesanales, preparados con ingredientes seleccionados y
              recetas tradicionales. Cada creación nace con dedicación, cuidado
              y pasión por la repostería fina, para ofrecer sabores auténticos
              que convierten cada momento en una experiencia dulce y especial.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 md:flex md:gap-16 items-center justify-center">
              {["toston.png", "pekan.png", "m.luna.png", "flyer2.png"].map(
                (img, i) => (
                  <div
                    key={i}
                    className="w-full md:w-76 aspect-square relative rounded-xl overflow-hidden shadow-lg"
                  >
                    <Image
                      src={`/img/${img}`}
                      alt="Producto"
                      fill
                      className="object-cover"
                    />
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
