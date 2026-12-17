import { appState } from '../utils.js';
import CTAButton from './CTAButton.jsx';

const Hero = () => (
  <section className="relative">
    <img
      src={appState.coverImage.url}
      alt={appState.tagline}
      className="w-full h-80 object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-transparent opacity-40" />
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white">
      <p className="max-w-xl text-xl md:text-2xl font-semibold">
        {appState.heroCopy}
      </p>
      <CTAButton />
    </div>
    <p className="absolute bottom-1 right-3 text-xs text-white">
      <a
        href={appState.coverImage.creditUrl}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        {appState.coverImage.creditText}
      </a>
    </p>
  </section>
);

export default Hero;
