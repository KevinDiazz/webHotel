import CardRegular from "../components/common/cardRegular";
function Contacto() {
  return (
    <>
      <div className="flex justify-center mt-5">
        <h1 className="text-5xl mt-4 w-4xl text-center lg:text-start font-display text-emerald-300">Contacto</h1>
      </div>
      <div className="flex justify-center font-sansFlex">
        <div className="w-4xl mt-4 flex flex-col gap-4 items-center lg:items-start">
          <p className="text-xl">¿Cómo contactarnos?</p>
          <p className="text-start">
            <span className="text-2xl">📧</span>Email: reservas@hotel.example
          </p>
          <p className="text-start">
            <span className="text-2xl">📞</span>Teléfono: 900 000 000
          </p>
          <p className="text-start">
            <span className="text-2xl">⏱️</span>Horario: 9:00 — 20:00
          </p>
        </div>
      </div>
    </>
  );
}
export default Contacto;
