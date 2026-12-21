import PokeCard from './PokeCard.jsx';

/* -----------------------------------------
 * Presentational parts
 * ---------------------------------------*/
const PokeGrid = ({ pokemon }) => (
  <section className="grid gap-6 md:grid-cols-3">
    {pokemon.map((p) => (
      <PokeCard key={p.id} poke={p} />
    ))}
  </section>
);

export default PokeGrid;
