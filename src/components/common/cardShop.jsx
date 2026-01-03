import { useContext } from "react";
import { CarritoContext } from "../../context/context";
function CardShop({ listado }) {
  const { addCarrito } = useContext(CarritoContext);
  return (
    <div className="w-full flex flex-col items-center gap-3  md:flex-row md:flex-wrap md:gap-3 md:justify-center">
      {listado.map((item) => (
        <div key={item.titulo} className="w-xs md:w-sm border-2 rounded-lg shadow-xs bg-[#fcfffe] shadow-black hover:scale-101">
          <img
            className="w-full h-50 object-cover rounded-t-lg"
            loading="lazy"
            src={item.url}
          ></img>
          <div className="p-2">
            <div className="h-12 flex gap-4 items-center justify-start">
              <p className="text-2xl font-extrabold font-display">{item.titulo}</p>
              <span className="bg-emerald-300 rounded-3xl p-0.5 pl-2 pr-2 text-xs font-sansFlex">
                {item.categoria}
              </span>
            </div>
            <p className="font-sansFlex">{item.info}</p>
            <div className="flex justify-between m-2">
              <p className="price text-2xl font-extrabold font-sansFlex">{item.precio}€</p>
              <button
                className="bg-[#fcff57] w-1/2 rounded-2xl hover:cursor-pointer hover:bg-amber-600 hover:text-white border-2 hover:border-amber-500 font-sansFlex"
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
                {" "}
                + Añadir
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default CardShop;
