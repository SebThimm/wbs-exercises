const Hero = () => (
  <section className="relative h-96">
    <img
      src="https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
      alt="Barista pouring coffee"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-black opacity-50" />
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
        Crafted Coffee, Endless Aroma
      </h1>
      <p className="max-w-xl mb-6 text-lg md:text-xl">
        Enjoy artisan brews perfected by our master roasters.
      </p>
      <button className="px-6 py-3 rounded bg-yellow-600 hover:bg-yellow-700 text-brown-900 font-semibold">
        Browse the Menu
      </button>
    </div>
    <p className="absolute bottom-2 right-3 text-xs text-white opacity-80 z-20">
      Photo by:{' '}
      <a
        href="https://www.pexels.com/@apgpotr/"
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        Afta Putta Gunawan
      </a>{' '}
      on Pexels
    </p>
  </section>
);

export default Hero;
