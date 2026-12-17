import { appState } from '../utils.js';

const CTAButton = () => (
  <button className="mt-6 px-6 py-3 rounded-lg bg-pink-600 text-white hover:bg-pink-700 shadow">
    {appState.ctaText}
  </button>
);

export default CTAButton;
