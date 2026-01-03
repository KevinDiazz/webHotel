import CardShop from "./common/cardShop";
import { useState, useMemo } from "react";
import productos from "../data";
import { orderProduct, filterProduct } from "../utils";
function Catalogo() {
  const [direccion, setDireccion] = useState("none");
  const [categoria, setCategoria] = useState("all");

  const productosVisibles = useMemo(() => {
    const filtrados = filterProduct(productos, categoria);
    return orderProduct(filtrados, direccion);
  }, [categoria, direccion]);

  return (
    <div className="m-4 max-w-screen flex flex-col items-center">
      <div className="w-full flex flex-col items-center gap-3">
        <div className="w-5/6 flex justify-center mb-4 md:w-auto ">
          <form className="w-full text-md border-2 bg-[#f0ffeb] flex flex-col justify-center lg:items-center lg:justify-center rounded-xl p-3 md:flex-row lg:h-12 lg:w-full font-sansFlex gap-2 lg:text-lg">
            <label className="mr-1 tracking-wide">Ordenar por:</label>
            <select className="bg-[#ffc2c5]  p-1 rounded-md shadow-md shadow-amber-800 " value="">
              <option value="precio">Precio</option>
            </select>
            <label className="mr-1 ml-3 tracking-wide">Dirección:</label>
            <select
              className="bg-[#ffc2c5] p-1 rounded-md shadow-md shadow-amber-800"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            >
              <option value="desc">Descendente</option>
              <option value="asc">Ascendente</option>
            </select>
            <label className="mr-1 ml-3 tracking-wide">Categoria:</label>
            <select
              className="bg-[#ffc2c5] p-1 rounded-md shadow-md shadow-amber-800"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="all">Todas las Categorias</option>
              <option value="restaurante">Restaurante</option>
              <option value="bienestar">Bienestar</option>
              <option value="habitacion">Habitacion</option>
              <option value="spa">Spa</option>
              <option value="exterior">Exterior</option>
            </select>
          </form>
        </div>
        <div className="w-full flex justify-center">
          <CardShop listado={productosVisibles}></CardShop>
        </div>
      </div>
    </div>
  );
}
export default Catalogo;
