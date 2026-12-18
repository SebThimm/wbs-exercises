import UserCard from './components/UserCard.jsx';
import { user } from './utils.js';

/* -----------------------------------------
 * Root component renders the card
 * ---------------------------------------*/
const App = () => (
  <main className="p-8 font-sans bg-gray-50 min-h-screen flex items-center justify-center">
    <UserCard user={user} />
  </main>
);

export default App;
