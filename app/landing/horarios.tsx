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
    <section className="py-36 bg-white text-black">
      <div className="max-w-[1500px] mx-auto">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* INFO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h2 className="text-4xl md:text-5xl mb-10 font-[var(--font-dosis)]">
              Visítanos
            </h2>

            {/* LOCACIONES */}
            {locations.map((loc, index) => {

              const isActive = activeLocation === index

              return (
                <div
                  key={index}
                  onClick={() => setActiveLocation(index)}
                  className={`flex items-start gap-4 mb-6 p-4 rounded-xl cursor-pointer transition
                  
                  ${isActive
                    ? "border-black bg-black text-white"
                    : "border-gray-200 hover:bg-gray-100 border"
                  }`}
                >

                  <div className={`p-3 rounded-full border 
                  ${isActive ? "border-white" : ""}`}>
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p className={`text-sm mb-1 
                    ${isActive ? "text-gray-300" : "text-gray-500"}`}>
                      {loc.name}
                    </p>

                    <p className="font-medium">
                      {loc.address}
                      <br />
                      {loc.city}
                    </p>
                  </div>

                </div>
              )
            })}

            {/* HORARIOS */}
            <div className="flex items-start gap-4 mt-10">

              <div className="p-3 border rounded-full">
                <Clock size={22} />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Horarios (ambos locales)
                </p>

                <p className="font-medium">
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
            className="w-full h-[450px] rounded-xl overflow-hidden border"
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