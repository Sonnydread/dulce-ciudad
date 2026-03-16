import type { Metadata } from "next"
import localFont from "next/font/local"

import "./globals.css"

const dosis = localFont({
  src: [
    {
      path: "./landing/fonts/Dosis-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./landing/fonts/Dosis-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./landing/fonts/Dosis-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./landing/fonts/Dosis-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dosis",
})

const inter = localFont({
  src: [
    {
      path: "./landing/fonts/Inter_18pt-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./landing/fonts/Inter_18pt-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./landing/fonts/Inter_18pt-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./landing/fonts/Inter_18pt-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Dulce Ciudad",
  description: "Café & Pastelería Fina Artesanal",
   icons: {
    icon: "/img/log.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body
        className={`${dosis.variable} ${inter.variable} antialiased h-full`}
      >
        {children}
      </body>
    </html>
  )
}