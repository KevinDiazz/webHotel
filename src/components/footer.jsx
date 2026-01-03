import logo from "../assets/pngegg (11).png";
function Footer() {
  return (
    <div className="h-auto pb-5 bg-gradient-to-r from-emerald-300 to-gray-300 flex items-center justify-between lg:h-20">
      <div className="m-2 w-full flex items-center justify-evenly mt-8">
        <ul className="flex flex-col lg:flex-row lg:gap-3">
          <li className="underline">Aviso Legal</li>
          <li className="underline">Aviso cookies</li>
          <li className="underline">Política de privacidad</li>
          <li className="underline">Política de Empresa</li>
          <li className="underline">Terminos y condiciones generales</li>
        </ul>
        <img className="w-30 object-contain h-15 brightness-0 invert" src={logo}></img>
      </div>
    </div>
  );
}

export default Footer;
