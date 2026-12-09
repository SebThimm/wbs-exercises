// ### Fetch API: GET data and add to DOM II

/*
Objective:

Learn how to fetch data from an API and display it on a webpage using JavaScript and Tailwind CSS by creating cards for the first 150 Pokémon.

Instructions:

* Fetch Data: Write JavaScript to fetch data for the first 150 Pokémon from the Pokémon API. More info can be found here: https://pokeapi.co/
* Display Data: Populate the DOM with the fetched Pokémon data as styled cards. Show us the name, image and type. The grid is already set up in the HTML file.

Pokémon API: A free API that provides information about Pokémon.
*/

const pokemonContainer = document.querySelector('#pokemon-container');
const howManyToFetch = 150;

const getPokemon = async () => {
    for (let i = 1; i <= howManyToFetch; i++) {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
            if (!response.ok) throw new Error(`Request failed: ${response.status}`);
            const data = await response.json();
            
            const pokemonName = data.name;
            const pokemonImageUrl = data.sprites.front_shiny;
            const pokemonTypes = data.types.map((t) => t.type.name);
            
            const pNumber = document.createElement('p');
            pNumber.textContent = `#${String(data.id).padStart(3, '0')}`;
            pNumber.classList.add('absolute', 'top-2', 'right-3', 'text-xs', 'font-mono', 'font-semibold', 'text-gray-400');

            const img = document.createElement('img');
            img.src = pokemonImageUrl;
            img.alt = pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1);
            img.classList.add('w-32', 'h-32', '[image-rendering:pixelated]');

            const pName = document.createElement('p');
            pName.textContent = pokemonName;
            pName.classList.add('text-lg', 'font-bold', 'capitalize');

            const typeColors = {
                grass: 'bg-green-500',
                fire: 'bg-orange-500',
                water: 'bg-blue-500',
                bug: 'bg-lime-500',
                normal: 'bg-stone-400',
                poison: 'bg-purple-500',
                electric: 'bg-yellow-400',
                ground: 'bg-amber-600',
                fairy: 'bg-pink-400',
                fighting: 'bg-red-700',
                psychic: 'bg-pink-500',
                rock: 'bg-yellow-700',
                ghost: 'bg-indigo-700',
                ice: 'bg-cyan-300',
                dragon: 'bg-violet-600',
                flying: 'bg-sky-400',
                steel: 'bg-slate-400',
                dark: 'bg-neutral-700',
            };

            const typesWrapper = document.createElement('div');
            typesWrapper.classList.add('flex', 'gap-2');

            pokemonTypes.forEach((type) => {
            const badge = document.createElement('span');
            badge.textContent = type;
            badge.classList.add(typeColors[type] ?? 'bg-gray-400', 'text-white', 'text-xs', 'font-semibold', 'uppercase', 'px-2', 'py-1', 'rounded-full');
            typesWrapper.append(badge);
            });

            const div = document.createElement('div');
            div.append(pNumber, img, pName, typesWrapper);
            div.classList.add('relative', 'bg-white', 'rounded-xl', 'shadow-md', 'p-4', 'flex', 'flex-col', 'items-center', 'gap-2','transition', 'hover:shadow-xl', 'hover:-translate-y-1');
            pokemonContainer.append(div);
        } catch (error) {
            console.error(error);

            const errNumber = document.createElement('p');
            errNumber.textContent = `#${String(i).padStart(3, '0')}`;
            errNumber.classList.add('absolute', 'top-2', 'right-3', 'text-xs', 'font-mono', 'font-semibold', 'text-red-300');

            const errIcon = document.createElement('p');
            errIcon.textContent = '?';
            errIcon.classList.add('w-32', 'h-32', 'flex', 'items-center', 'justify-center', 'text-6xl', 'font-bold', 'text-red-200');

            const errTitle = document.createElement('p');
            errTitle.textContent = 'Could not load';
            errTitle.classList.add('text-lg', 'font-bold', 'text-red-600');

            const errMessage = document.createElement('p');
            errMessage.textContent = error.message;
            errMessage.classList.add('text-xs', 'text-red-400', 'text-center');

            const errorCard = document.createElement('div');
            errorCard.append(errNumber, errIcon, errTitle, errMessage);
            errorCard.classList.add('relative', 'bg-red-50', 'border-2', 'border-dashed', 'border-red-300', 'rounded-xl', 'p-4', 'flex', 'flex-col', 'items-center', 'gap-2');
            pokemonContainer.append(errorCard);
        }
    }
}

getPokemon();