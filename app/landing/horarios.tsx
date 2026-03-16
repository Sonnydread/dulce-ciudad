"use client"

import { motion } from "framer-motion"
import { MapPin, Clock } from "lucide-react"
import { useState } from "react"

const locations = [
  {
    name: "Miraflores",
    address: "Av. Cantuarias 262",
    city: "Lima, Perú",
    mapEmbed:
      "https://maps.google.com/maps?q=Av.%20Cantuarias%20262%20Miraflores%20Lima&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    name: "Surco",
    address: "Av. Primavera 1467",
    city: "Lima, Perú",
    mapEmbed:
      "https://maps.google.com/maps?q=Av.%20Primavera%201467%20Surco%20Lima&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
]

export default function Horarios() {

  const [activeLocation, setActiveLocation] = useState(0)

  return (
    <section className="md:py-36 py-20 md:px-0 px-6 relative z-20 bg-black text-black">
      <div className="max-w-[1500px] mx-auto">

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* INFO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h2 className="text-3xl md:text-5xl mb-8 md:mb-10 text-white font-semibold font-dosis">
              Visítanos
            </h2>

            {/* LOCACIONES */}
            {locations.map((loc, index) => {

              const isActive = activeLocation === index

              return (
                <div
                  key={index}
                  onClick={() => setActiveLocation(index)}
                  className={`flex items-start gap-3 md:gap-4 mb-4 md:mb-6 p-3 md:p-4 rounded-xl text-white cursor-pointer transition
                  
                  ${isActive
                    ? "border-white bg-black border text-white"
                    : "border-gray-700 border"
                  }`}
                >

                  <div className={`p-2 md:p-3 rounded-full border 
                  ${isActive ? "border-white, " : ""}`}>
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className={`text-xs md:text-sm mb-1 
                    ${isActive ? "text-gray-300" : "text-white"}`}>
                      {loc.name}
                    </p>

                    <p className="font-medium text-sm md:text-base leading-snug">
                      {loc.address}
                      <br />
                      {loc.city}
                    </p>
                  </div>

                </div>
              )
            })}

            {/* HORARIOS */}
            <div className="flex items-start gap-3 md:gap-4 mt-8 md:mt-10">

              <div className="p-2 md:p-3 border text-white rounded-full">
                <Clock size={20} />
              </div>

              <div>
                <p className="text-xs md:text-sm text-white mb-1">
                  Horarios (ambos locales)
                </p>

                <p className="font-medium text-white text-sm md:text-base">
                  Lun – Sab
                  <br />
                  7:30 AM – 9:30 PM
                </p>
              </div>

            </div>

          </motion.div>

          {/* MAPA DINÁMICO */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-full h-[320px] md:h-[450px] rounded-xl overflow-hidden border"
          >

            <iframe
              key={locations[activeLocation].mapEmbed}
              src={locations[activeLocation].mapEmbed}
              className="w-full h-full border-0"
              loading="lazy"
            />

          </motion.div>

        </div>

      </div>
    </section>
  )
}