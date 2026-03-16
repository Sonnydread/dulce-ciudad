import Menu from "./landing/menu";
import Filosof from "./landing/filosofia";
import Experi from "./landing/experiencia";
import Gallery from "./landing/galeria";
import Horarios from "./landing/horarios";
import Reservation from "./landing/reservas";
import Hero from "./landing/hero";
import ItemsPro from "./landing/items";
import Carrussel from "./landing/carrusel";
import ScrollRevealSection from "./landing/scroll-reveal";
import Footer from "./landing/footer";
import Media from "./landing/video";

export default function Page() {
  return(
    <>
    <Hero />
    <Menu />
    <Filosof />
    <Experi />
    <Carrussel />
    <Gallery />
    <ScrollRevealSection />
    <ItemsPro />
    <Media />
    <Horarios />
    <Reservation />
    <Footer />
    </>
  )
}