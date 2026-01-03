import { useState } from "react";
import logoHotel from "../assets/pngegg (11).png";
import { Link } from "react-router-dom";
import cart from "../assets/icons8-cart-48.png";
import { CarritoContext } from "../context/context";
import { useContext } from "react";
function Header() {
  const [open, setOpen] = useState(false);
  const { carrito } = useContext(CarritoContext);
  return (
    <header className="bg-gradient-to-r from-emerald-300 to-[#ebd4ce] p-2  fixed  top-0 left-0 w-full z-99 shadow-lg">
      <nav className="hidden md:flex md:justify-between md:items-center">
        <img className="w-28 brightness-0 invert" src={logoHotel} />
        <ul className="flex gap-5 text-lg tracking-wide">
          <Link to="/">
            <li className="hover:text-white hover:cursor-pointer">Catálogo</li>
          </Link>
          <Link to="/habitaciones">
            <li className="hover:text-white hover:cursor-pointer">
              Habitaciones
            </li>
          </Link>
          <Link to="/spa">
            <li className="hover:text-white hover:cursor-pointer">Spa</li>
          </Link>
          <Link to="/contacto">
            <li className="hover:text-white hover:cursor-pointer">Contacto</li>
          </Link>
        </ul>
        <Link to="/carrito">
          <button className="flex  justify-evenly items-center bg-[#ffc2c5] h-10 w-16 rounded-xl hover:bg-[#61e9b3] hover:cursor-pointer p-2 shadow-lg border-2">
            <img className=" w-7 object-contain" src={cart} />
            <span className="text-white text-md font-bold m-1">
              {carrito.length}
            </span>
          </button>
        </Link>
      </nav>

      {/*Menu repsonsive */}
      <div className="flex justify-evenly items-center">
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
        <Link to="/">
          <img className="w-20 md:hidden brightness-0 invert" src={logoHotel} />
        </Link>
        <Link to="/carrito">
          <button className="flex justify-evenly items-center md:hidden bg-[#ffc2c5] h-12 w-12 rounded-xl hover:bg-[#61e9b3] hover:cursor-pointer p-1 border-2 shadow-lg">
            <img className="w-6 object-contain" src={cart} />{" "}
            <span className="text-white text-xs font-bold m-1">
              {carrito.length}
            </span>
          </button>
        </Link>
      </div>
      {open && (
        <nav
          className="flex flex-col justify-between items-start ml-2"
          onClick={() => setOpen(!open)}
        >
          <ul className="flex flex-col gap-5 text-lg w-full md:hidden">
            <Link to="/">
              <li className="hover:text-white hover:cursor-pointer">
                Catálogo
              </li>
            </Link>
            <Link to="/habitaciones">
              <li className="hover:text-white hover:cursor-pointer">
                Habitaciones
              </li>
            </Link>
            <Link to="/spa">
              <li className="hover:text-white hover:cursor-pointer">Spa</li>
            </Link>
            <Link to="/contacto">
              <li className="hover:text-white hover:cursor-pointer">
                Contacto
              </li>
            </Link>
          </ul>
        </nav>
      )}
    </header>
  );
}
export default Header;
