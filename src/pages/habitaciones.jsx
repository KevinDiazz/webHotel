import Header from "../components/header";
import CardRegular from "../components/common/cardRegular";
import habitacion1 from "../assets/pexels-jvdm-1457842.jpg";
import habitacion2 from "../assets/pexels-pixabay-262048.jpg";
import habitacion3 from "../assets/pexels-pixabay-271624.jpg";
import wifiLogo from '../assets/iconsRooms/icons8-wifi-30.png'
import cocinaIcon from  '../assets/iconsRooms/icons8-kitchen-48.png'
import frigoIcon from  '../assets/iconsRooms/icons8-fridge-50.png'
import microIcon from  '../assets/iconsRooms/icons8-microwave-50.png'
import cafeteraIcon from  '../assets/iconsRooms/icons8-coffee-machine-50.png'
import hervidorIcon from  '../assets/iconsRooms/icons8-pour-over-kettle-50.png'
import airIcon from  '../assets/iconsRooms/icons8-air-conditioning-96.png'
import tvIcon from  '../assets/iconsRooms/icons8-tv-24.png'
import camaIcon from  '../assets/iconsRooms/icons8-towel-50.png'
import bathIcon from  '../assets/iconsRooms/icons8-bathroom-50.png'
import amenitiesIcon from  '../assets/iconsRooms/icons8-amenities-48.png'
import armarioIcon from  '../assets/iconsRooms/icons8-cupboard-80.png'
function Habitaciones() {
  return (
    <>
    <div className="flex justify-center ml-4 mt-4">
      <h1 className="text-4xl mt-4 w-4xl md:w-2xl lg:text-5xl lg:w-4xl font-display text-emerald-300">Habitaciones </h1>
    </div>
      <div className="flex justify-center ml-4 font-sansFlex">
        <div className="w-4xl mt-4 md:w-2xl lg:w-4xl">
          <p className="text-l lg:text-xl">
            Nuestro hotel dispone de una amplia variedad de{" "}
            <b>habitaciones diseñadas para garantizar tu descanso</b> y
            comodidad. Todas las estancias cuentan con los siguientes servicios:
          </p>
          <div className="flex justify-between text-md md:text-lg flex-col md:flex-row">
            <ul className="list-disc list-inside mt-4 space-y-1">
              <li className="flex items-end justify-between w-full gap-2">
               · Wi-Fi gratuito<img className="w-8 mr-4" src={wifiLogo}></img>
              </li>
              <li className="flex items-end justify-between w-full gap-2">· Cocina totalmente equipada<img className="w-8 mr-4" src={cocinaIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Frigorífico<img className="w-8 mr-4" src={frigoIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Microondas<img className="w-8 mr-4" src={microIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Cafetera<img className="w-8 mr-4" src={cafeteraIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Hervidor de agua<img className="w-8 mr-4" src={hervidorIcon}></img></li>
            </ul>
            <ul className="list-disc list-inside mt-4 space-y-1">
              <li className="flex items-end justify-between w-full gap-2">· Aire acondicionado<img className="w-8 mr-4" src={airIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Televisión de pantalla plana<img className="w-8 mr-4" src={tvIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Ropa de cama y toallas<img className="w-8 mr-4" src={camaIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Baño privado con ducha<img className="w-8 mr-4" src={bathIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Armario o espacio de almacenamiento<img className="w-8 mr-4" src={armarioIcon}></img></li>
              <li className="flex items-end justify-between w-full gap-2">· Productos de higiene básicos<img className="w-8 mr-4" src={amenitiesIcon}></img></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-screen h-full m-4 flex flex-col gap-4 justify-center items-center mt-8 md:flex-row md:items-stretch">
        <CardRegular
          title="Suite Deluxe"
          info="Amplia habitación con cama king size, terraza privada y vistas panorámicas al mar. Ideal para escapadas románticas y estancias de lujo."
          img={habitacion1}
        />
        <CardRegular
          title="Habitación Doble"
          info="Perfecta para parejas o amigos, equipada con dos camas individuales o una doble. Espacio acogedor y funcional, con decoración moderna."
          img={habitacion2}
        />
        <CardRegular
          title="Habitación Familiar"
          info="Espaciosa habitación para familias, con capacidad para cuatro personas. Dispone de zona de estar, sofá cama y servicios adaptados para niños."
          img={habitacion3}
        />
      </div>
    </>
  );
}
export default Habitaciones;
