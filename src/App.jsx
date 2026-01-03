import "./App.css";
import { Routes, Route } from "react-router-dom";
import Habitaciones from "./pages/habitaciones";
import Home from "./pages/home";
import Spa from "./pages/spa";
import Contacto from "./pages/contacto";
import Header from "./components/header";
import Footer from "./components/footer";
import Carrito from "./pages/carrito";
import CarritoProvider from "./context/context";
function App() {
  return (
    <>
      <CarritoProvider>
        <div className="min-h-screen flex flex-col bg-[#ffffff]">
          <Header></Header>
          <main className="flex-grow pt-18 lg:pt-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/habitaciones" element={<Habitaciones />} />
              <Route path="/spa" element={<Spa />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/carrito" element={<Carrito />} />
            </Routes>
          </main>
          <Footer></Footer>
        </div>
      </CarritoProvider>
    </>
  );
}

export default App;
