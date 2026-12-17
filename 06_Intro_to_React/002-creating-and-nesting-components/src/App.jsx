import FeatureList from './components/FeatureList.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';

/* -----------------------------------------
 * Root component — UI = f(appState)
 * ---------------------------------------*/
const App = () => (
  <div className="font-sans text-gray-900 antialiased">
    <Header />
    <main>
      <Hero />
      <FeatureList />
    </main>
    <Footer />
  </div>
);

export default App;
