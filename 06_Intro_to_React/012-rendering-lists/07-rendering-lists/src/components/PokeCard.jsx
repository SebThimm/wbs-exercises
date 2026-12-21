const PokeCard = ({ poke }) => (
  <article className="flex flex-col items-center p-4 bg-white rounded-lg shadow space-y-2">
    <img src={poke.sprite} alt={poke.name} className="w-20 h-20" />
    <h4 className="font-semibold">{poke.name}</h4>
    <p className="text-xs text-gray-600">{poke.type}</p>
  </article>
);

export default PokeCard;
