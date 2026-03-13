import Menu from "./landing/menu";
import Filosof from "./landing/filosofia";
import Experi from "./landing/experiencia";
import Gallery from "./landing/galeria";
import Horarios from "./landing/horarios";
import Reservation from "./landing/reservas";
import Hero from "./landing/hero";
import ItemsPro from "./landing/items";

export default function Page() {
  return(
    <>
    <Hero />
    <Menu />
    <Filosof />
    <Experi />
    <Gallery />
    <ItemsPro />
    <Horarios />
    <Reservation />
    </>
  )
}