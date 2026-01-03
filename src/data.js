import desayunoImg from "./assets/mesa-plana-llena-de-deliciosa-composicion-de-comida.jpg";
import spaImg from "./assets/persona-que-disfruta-de-una-sesion-de-spa.jpg";
import suiteImg from "./assets/pexels-heyho-8134808.jpg";
import cenaImg from "./assets/pexels-bp-1396861-2739250.jpg";
import masajeImg from "./assets/pexels-cottonbro-3998013.jpg";
import piscinaImg from "./assets/pexels-asadphoto-1268871.jpg";
let productos = [
  {
    id: 1,
    titulo: "Desayuno Buffet",
    categoria: "restaurante",
    precio: 17.0,
    info: "Variedad de productos locales, frutas de temporada y repostería artesanal.",
    url: desayunoImg,
  },
  {
    id: 2,
    titulo: "Circuito Spa",
    categoria: "bienestar",
    precio: 25.0,
    info: "Acceso completo a spa, sauna, baño turco y zona de relax.",
    url: spaImg,
  },
  {
    id: 3,
    titulo: "Suite Premium",
    categoria: "habitacion",
    precio: 120.0,
    info: "Amplia suite con terraza privada, vistas y servicios exclusivos.",
    url: suiteImg,
  },
  {
    id: 4,
    titulo: "Cena Gourmet",
    categoria: "restaurante",
    precio: 35.0,
    info: "Menú degustación con platos de autor y productos de calidad.",
    url: cenaImg,
  },
  {
    id: 5,
    titulo: "Masaje Relax",
    categoria: "spa",
    precio: 40.0,
    info: "Masaje corporal de 45 minutos para liberar tensión y estrés.",
    url: masajeImg,
  },
  {
    id: 6,
    titulo: "Piscina Infinity",
    categoria: "exterior",
    precio: 10.0,
    info: "Acceso a piscina infinity con hamacas y servicio de bar.",
    url: piscinaImg,
  },
];
export default productos;
