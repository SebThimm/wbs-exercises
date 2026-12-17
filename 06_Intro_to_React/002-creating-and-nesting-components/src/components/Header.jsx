import { appState } from '../utils.js';

/* -----------------------------------------
 * Presentational components
 * ---------------------------------------*/
const Header = () => (
  <header className="py-6 text-center">
    <h1 className="text-3xl font-extrabold tracking-tight">
      {appState.siteTitle}
    </h1>
    <p className="text-lg text-pink-600 font-medium">{appState.tagline}</p>
  </header>
);

export default Header;
