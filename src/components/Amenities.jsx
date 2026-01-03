import fondoImagenHotel from "../assets/resumen-borroso-hotel-piscina-resort.jpg";
import logoHotel from '../assets/pngegg (11).png'
function Amenities() {
  return (
    <>
      <div className="flex flex-col items-center">
        <div
          className="bg-cover bg-center w-full h-50 flex items-center justify-center"
          style={{ backgroundImage: `url(${fondoImagenHotel})` }}
        > <img className="hidden w-28 brightness-0 invert md:block" src={logoHotel} /></div>
        <p className="text-center text-xl w-full p-2 mt-2 md:w-1/2 font-sansFlex">
          El hotel dispone de servicios pensados para su comodidad, como
          <b> restaurante buffet, piscina y zona de spa</b>, para que disfrute de una
          estancia relajante y completa.
        </p>
      </div>
    </>
  );
}
export default Amenities;
