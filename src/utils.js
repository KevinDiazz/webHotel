export function orderProduct(data, direcion) {
  console.log(direcion)
  const copia = [...data];
  if (!direcion || direcion === "none") {
    console.log("estoy funcionando");
    return copia;
  }
  if (direcion === "asc") {
    console.log(copia.sort((a, b) => {
      return a.precio - b.precio;
    }))
    return copia.sort((a, b) => {
      return a.precio - b.precio;
    });
  } else if (direcion === "desc") {
    return copia.sort((a, b) => {
      return b.precio - a.precio;
    });
  }
  return copia;
}

export function filterProduct(data, category) {
  if (category === "all") {
    console.log("estoy funcionando categorias");
    return data;
  } else {
    console.log(data.filter((item) => item.categoria === category));
    return data.filter((item) => item.categoria === category);
  }
}
