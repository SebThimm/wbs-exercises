This is a small Vite + React app. It shows a list of three Pokémon in two ways: as a grid of cards, and as a filtered inline list. There are four source files, and data moves through them in one direction.

## 1. How it boots

- [index.html](index.html) contains an empty `<div id="root">` and loads `/src/main.jsx`.
- [main.jsx](src/main.jsx) creates a React root on that div and renders `<App />` inside `<StrictMode>`. `StrictMode` adds extra development-only checks. It also imports [App.css](src/App.css).
- [App.css](src/App.css) only pulls in Tailwind v2 from a CDN. That's why `className="grid gap-6 ..."` works without any Tailwind setup.

## 2. The data: `starters` in [App.jsx:28-50](src/App.jsx#L28-L50)

```js
const starters = [
  { id: 1, name: 'Bulbasaur', sprite: '...1.png', type: 'Grass · Poison' },
  { id: 4, name: 'Charmander', ... type: 'Fire' },
  { id: 7, name: 'Squirtle',   ... type: 'Water' },
];
```

It's a plain array of objects. Each object has an `id` taken from its Pokédex number, and that `id` becomes the `key`.

You might wonder why `starters` can be declared *below* `App` and still work. `App` is a function, and its body only runs when React calls it. That happens after the whole module has loaded, so `starters` exists by then.

## 3. Pattern A: mapping to a component ([PokeGrid.jsx](src/components/PokeGrid.jsx))

`App` passes the array down as a prop:

```jsx
<PokeGrid pokemon={starters} />
```

`PokeGrid` turns each data object into a `<PokeCard>`:

```jsx
{pokemon.map((p) => (
  <PokeCard key={p.id} poke={p} />
))}
```

Step by step:
- `.map()` runs the arrow function once per Pokémon and returns a **new array of JSX elements**: `[<PokeCard/>, <PokeCard/>, <PokeCard/>]`.
- Putting that array inside `{ }` in JSX tells React to render every element in it.
- `key={p.id}` goes on the **outermost element returned from map**, which here is `<PokeCard>`. It does *not* go inside PokeCard. `key` is used by React itself and is **not** passed to the component as a prop, so `PokeCard` can't read `props.key`.
- `poke={p}` is the actual data prop.
- `md:grid-cols-3` makes it a single column on small screens and three columns from the `md` breakpoint up.

## 4. One card ([PokeCard.jsx](src/components/PokeCard.jsx))

```jsx
const PokeCard = ({ poke }) => (
  <article ...>
    <img src={poke.sprite} alt={poke.name} />
    <h4>{poke.name}</h4>
    <p>{poke.type}</p>
  </article>
);
```

This is a purely presentational component. It takes one object, destructured from props as `{ poke }`, and displays its fields. It doesn't know about lists or keys at all, which is the point: the grid handles the list, and the card handles a single item.

## 5. Pattern B: inline `filter().map()` ([App.jsx:15-21](src/App.jsx#L15-L21))

```jsx
{starters
  .filter((p) => p.type.includes('Water'))
  .map((p) => (
    <span key={p.id} className="inline-block mr-2">{p.name}</span>
  ))}
```

- `.filter()` keeps only the items whose `type` string contains `'Water'`, which leaves just Squirtle.
- `.map()` turns what's left into `<span>`s, each with its own `key`.
- There's no separate component here. For a tiny list, chaining directly in JSX is fine. Once the markup per item grows, pull it out into a component the way Pattern A does.

## 6. Why `key` matters

When the array changes, React compares the old list of elements with the new one. Keys tell it which item is which:

- With `key={p.id}`, if you put a new Pokémon at the front, React sees that ids 1, 4 and 7 still exist and only inserts the new one.
- With `key={index}`, every item's index shifts by one. React then thinks item 0 *became* the new Pokémon, item 1 became Bulbasaur, and so on. That re-renders everything, and if the cards held state (like a "favourite" toggle or an input field), that state would stay attached to the wrong Pokémon.

Keys only need to be unique **among siblings**. The grid and the "Water squad" list both use `p.id`, which is fine because they're separate lists.

## What you see on screen

```
		 First-generation Starters
┌────────────┐ ┌────────────┐ ┌────────────┐
│ [sprite]   │ │  [sprite]  │ │  [sprite]  │
│ Bulbasaur  │ │ Charmander │ │  Squirtle  │
│Grass·Poison│ │    Fire    │ │    Water   │
└────────────┘ └────────────┘ └────────────┘

Water squad
Squirtle
```

To try it yourself, run `npm run dev`. Then remove `key={p.id}` from PokeGrid and look at the browser console: React will warn *"Each child in a list should have a unique 'key' prop."*
