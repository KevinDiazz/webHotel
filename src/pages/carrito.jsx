import trash from "../assets/icons8-trash-24.png";
import menos from "../assets/icons8-subtract-64.png";
import mas from "../assets/icons8-plus-30.png";
import { CarritoContext } from "../context/context";
import { Link } from "react-router-dom";
import { useContext } from "react";
function Carrito() {
  const {
    carrito,
    restarCarrito,
    addCarrito,
    deleteProduct,
    setCarrito,
    total,
  } = useContext(CarritoContext);
  if (carrito.length > 0) {
    return (
      <div className="bg-white flex flex-col items-center min-h-screen mt-5">
        <h2 className="text-center p-1 mb-3 font-extrabold mt-3 text-4xl font-display">Resumen</h2>
        <div className="w-5/6 lg:w-3/6 bg-[#EAF3FA] p-4 rounded-2xl font-sansFlex">
          {carrito.map((item) => (
            <div key={item.id}>
              <div className="flex justify-between mb-1">
                <div className="w-1/2 mr-1">
                  <p className="font-bold">{item.titulo}</p>
                  <p>
                    {item.precio}€ - {item.categoria}
                  </p>
                </div>

                <div className="flex gap-5 items-center">
                  <button
                    className="bg-[#eefde9] w-8  border-2 rounded-lg p-1 cursor-pointer hover:bg-[#ead4ce] md:w-10"
                    onClick={() =>
                      restarCarrito({
                        id: item.id,
                        titulo: item.titulo,
                        categoria: item.categoria,
                        precio: item.precio,
                        cantidad: 1,
                      })
                    }
                  >
                    <img className="w-8" src={menos} />
                  </button>

                  <span className="text-2xl w-3 text-center md:w-9">{item.cantidad}</span>

                  <button
                    className="bg-[#eefde9] w-8 border-2 rounded-lg p-1 cursor-pointer hover:bg-[#ead4ce] md:w-10"
                    onClick={() =>
                      addCarrito({
                        id: item.id,
                        titulo: item.titulo,
                        categoria: item.categoria,
                        precio: item.precio,
                        cantidad: 1,
                      })
                    }
                  >
                    <img className="w-7" src={mas} />
                  </button>
                  <button
                    className="cursor-pointer"
                    onClick={() => deleteProduct(item.id)}
                  >
                    <img className="w-7 object-contain" src={trash} />
                  </button>
                </div>
              </div>

              <div className="h-px bg-gray-300 my-3" />
            </div>
          ))}
          {/* BOTONES SOLO UNA VEZ */}
          <div className="flex justify-center mb-6 font-sansFlex">
            <span className="text-lg font-extrabold">Total : {total}€</span>
          </div>
          <div className="flex justify-evenly mt-4 pb-4">
            <button
              className="bg-red-500 w-18 p-2 rounded-md hover:bg-red-300 cursor-pointer"
              onClick={() => setCarrito([])}
            >
              Vaciar
            </button>
            <button className="bg-green-500 w-18 rounded-md hover:bg-green-300 cursor-pointer">
              Comprar
            </button>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="bg-gray-200 flex justify-center min-h-screen font-sansFlex">
        <div className="text-xl mt-10 mb-5">
          <p>Sin articulos en Carrito</p>
          <p className="text-lg mt-5">
            Explora el{" "}
            <Link
              to="/"
              className="text-blue-600 hover:text-blue-700 hover:font-semibold"
            >
              Catalogo
            </Link>
          </p>
        </div>
      </div>
    );
  }
}
export default Carrito;
