"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carrussel() {
    const [api, setApi] = useState<CarouselApi>();
  const tag = "Arte en Repostería";
  const title =
    "Nuestros productos están hechos con amor para poder alegrarte el día";


  const packages = [
    {
      id: 1,
      image: "/img/lemon.png",
      category: "Premium",
      title: "Lemon Pye",
      description: "Base crocante, cremosa capa de limón con el equilibrio perfecto entre dulce y ácido, con suave merengue.",
      duration: "S/12.00",
      price: "Producto línea premium",
    },
    {
      id: 2,
      image: "/img/cremav.png",
      category: "Artesanal",
      title: "Crema Volteada",
      description: "Delicada crema de vainilla con textura sedosa, cubierta con caramelo dorado que se derrite en la boca.",
       duration: "S/12.00",
        price: "Producto línea artesanal",
    },
    {
      id: 3,
     image: "/img/cross2.png",
      category: "Gourmet",
      title: "Facturas de choco",
      description: "Suaves masas dulces bañadas con chocolate, recién horneadas y perfectas para un antojo irresistible.",
      duration: "S/12.00",
   price: "Producto línea gourmet",
    },
    {
      id: 4,
      image: "/img/flyer.png",
      category: "Gourmet",
      title: "Café Dulce Ciudad",
      description: "Aromático café recién preparado, de sabor intenso y notas tostadas que despiertan los sentidos.",
      duration: "S/12.00",
   price: "Producto línea gourmet",
    },
     {
      id: 5,
      image: "/img/misxto.png",
      category: "Artesanal",
      title: "Sandwich mixto",
      description: "Pan dorado y crujiente relleno de jamón y queso derretido, caliente y delicioso en cada bocado.",
      duration: "S/12.00",
   price: "Producto línea artesanal",
    },
     {
      id: 6,
     image: "/img/tiram.png",
      category: "Premium",
      title: "Tiramisú",
      description: "Suaves capas de bizcocho bañadas en café y crema mascarpone, espolvoreadas con cacao. Un clásico italiano irresistible.",
      duration: "S/12.00",
   price: "Producto línea premium",
    },
  ];

  return (
    <section className="relative z-20 bg-gray-600 md:pl-40 py-12 md:py-32">
      {/* Background */}
    <div className="absolute inset-0">
  <Image
    src="/img/volante3.png"
    alt="Background"
    fill
    className="object-cover"
    priority
  />

  {/* Capa oscura */}
  <div className="absolute inset-0 md:bg-black/60 bg-black/80" />
</div>
      <div className="px-0 md:pl-0 pl-8 relative z-10">
        {/* Header */}
        <div className="text-start mb-4 md:mb-0">
          <p className="text-xl  font-semibold pl-2 md:pl-0 text-yellow-100 font-dosis mb-4">{tag}</p>

          <h2 className="text-3xl md:text-5xl md:px-0 pl-2 md:pl-0 font-semibold text-white mb-6 md:max-w-5xl">
            {title}
          </h2>
        </div>

        {/* CTA + Controls */}
        <div className="flex flex-row justify-between">
          <Button size="lg" className="text-lg backdrop-blur-xs bg-black/20 font-dosis text-yellow-100 font-semibold px-8 py-6">
            Pastelería fina Artesanal
          </Button>

          <div className="md:flex hidden mr-40 gap-4 mb-6">
            <button
              onClick={() => api?.scrollPrev()}
              className="inline-flex items-center py-6 justify-center cursor-pointer rounded-md bg-black/40 hover:bg-white/10 text-white border border-white/30 size-12"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              onClick={() => api?.scrollNext()}
              className="inline-flex items-center py-6 cursor-pointer justify-center rounded-md bg-white hover:bg-white/90 text-black size-12"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 sm:-ml-4 md:pt-0 pt-6 lg:-ml-5">
            {packages.map((pkg) => (
              <CarouselItem
                key={pkg.id}
                className="pl-3 sm:pl-4 lg:pl-5 basis-[87vw] md:basis-[29%]"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg h-full flex flex-col">
                  <div className="relative aspect-4/3 p-3">
                    <div className="relative w-full h-[360px] rounded-xl overflow-hidden">
                      <Image
                        src={pkg.image}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="absolute bottom-8 bg-white/40 backdrop-blur-md  p-1 rounded-md px-4 left-8">
                    <button>{pkg.category}</button>
                    </div>
                  </div>

                  <div className="px-3 pb-3 flex flex-col flex-1">
                    <h3 className="text-xl font-semibold mb-2">{pkg.title}</h3>

                    <p className="text-sm font-medium mb-4">
                      {pkg.description}
                    </p>

                    <p className="text-sm font-medium mb-4">
                      {pkg.duration}
                    </p>

                    <Button className="w-full">{pkg.price}</Button>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Mobile Controls */}
        <div className="md:hidden justify-end mr-8 flex pt-6 gap-4">
          <button
            onClick={() => api?.scrollPrev()}
            className="inline-flex items-center py-6 justify-center rounded-md bg-black/80 text-white border border-white/20 size-12"
          >
            <ChevronLeft className="size-5" />
          </button>

          <button
            onClick={() => api?.scrollNext()}
            className="inline-flex items-center py-6 justify-center rounded-md bg-white hover:bg-white/90 text-black size-12"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}