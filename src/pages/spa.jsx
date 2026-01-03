import CardRegular from '../components/common/cardRegular'
import spa1 from '../assets/pexels-john-tekeridis-21837-3212164.jpg'
import spa2 from '../assets/pexels-cottonbro-3998013.jpg'
import spa3 from '../assets/pexels-elly-fairytale-3865792.jpg'
function Spa(){
   return (
    <>
    <div className="flex justify-center mt-4">
      <h1 className=" text-4xl lg:text-5xl mt-4 w-4xl md:w-2xl lg:w-4xl ml-4 font-display text-emerald-300">Spa</h1>
    </div>
      <div className="flex justify-center">
        <div className="w-4xl mt-4 md:w-2xl lg:w-4xl ml-4">
          <p className="text-md lg:text-xl font-sansFlex">
           Sumérgete en una <b>experiencia de bienestar única.</b> Nuestro spa combina tratamientos terapéuticos, aromas naturales y tecnología de relajación para revitalizar cuerpo y mente.
          </p>
        </div>
      </div>
      <div className="max-w-screen m-4 flex flex-col gap-4 justify-center items-center mt-8 sm:items-stretch sm:flex-row flex-wrap">
        <CardRegular
          title="Circuito de Aguas"
          info="Disfruta de un recorrido relajante por jacuzzi, sauna finlandesa, baño turco y piscina de hidromasaje con vistas al jardín zen."
          img={spa1}
        />
        <CardRegular
          title="Masaje Relajante"
          info="Tratamiento corporal de 60 minutos con aceites esenciales y técnicas de aromaterapia para eliminar el estrés y mejorar la circulación."
          img={spa2}
        />
        <CardRegular
          title="Spa Premium 90 min"
          info="Experiencia completa con exfoliación, masaje corporal y acceso privado al jacuzzi. Perfecto para parejas o momentos especiales."
          img={spa3}
        />
      </div>
    </>
   )
}
export default Spa;