function CardRegular({ title, info, img }) {
  return (
    <div className="w-xs border-2 rounded-xl bg-[#fcfffe] shadow-xs shadow-black flex flex-col justify-between">
      <img className="w-full rounded-t-xl h-50 object-cover" src={img}></img>
      <p className="ml-1 text-2xl font-bold p-0.5 font-display">{title}</p>
      <p className="text-lg p-2 font-sansFlex">{info}</p>
    </div>
  );
}
export default CardRegular;
