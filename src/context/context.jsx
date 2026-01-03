import { Children, useContext, useState } from "react";
import React from "react";
export const CarritoContext = React.createContext();
function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const addCarrito = (infoProducto) => {
    const productoExistente = carrito.find(
      (item) => item.id === infoProducto.id
    );
    if (productoExistente) {
      const carritoActualizado = carrito.map((item) =>
        item.id === infoProducto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );
      setCarrito(carritoActualizado);
    } else {
      setCarrito([...carrito, infoProducto]);
    }
  };
  const restarCarrito = (infoProducto) => {
    const checkCantidad = carrito.some(
      (item) => item.id === infoProducto.id && item.cantidad - 1 >= 1
    );
    if (checkCantidad) {
      const carritoActualizado = carrito.map((item) =>
        item.id === infoProducto.id
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      );
      setCarrito(carritoActualizado);
    } else {
      const carritoActualizado = carrito.filter(
        (item) => item.id !== infoProducto.id
      );
      setCarrito(carritoActualizado);
    }
  };
  const deleteProduct = (itemId) => {
    const carritoActualizado = carrito.filter((item) => item.id !== itemId);
    setCarrito(carritoActualizado);
  };
  console.log(carrito);
  return (
    <CarritoContext.Provider
      value={{
        carrito,
        setCarrito,
        addCarrito,
        restarCarrito,
        deleteProduct,
        total,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}
export default CarritoProvider;
