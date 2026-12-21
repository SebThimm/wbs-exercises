import FruitPick from './components/FruitPick.jsx';
import Greeting from './components/Greeting.jsx';
import PromoBanner from './components/PromoBanner.jsx';
import StatusBadge from './components/StatusBadge.jsx';
import { user } from './utils.js';

/* -----------------------------------------
 * Root component
 * ---------------------------------------*/
const App = () => (
  <main className="p-8 font-sans space-y-6 max-w-md mx-auto">
    <h3 className="text-2xl font-bold text-center mb-4">
      Conditional Rendering
    </h3>

    <Greeting user={user} />
    <StatusBadge status={serverStatus} />
    <FruitPick />
    <PromoBanner />
  </main>
);

const serverStatus = ['online', 'maintenance', 'offline'][
  Math.floor(Math.random() * 3)
];

export default App;
