import UserList from './components/UserList.jsx';

/* -----------------------------------------
 * Root component — UI = f(state)
 * ---------------------------------------*/
const App = () => {
  return (
    <div className="p-6 space-y-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">What is React?</h1>
      <UserList users={appState.users} />
    </div>
  );
};

/* -----------------------------------------
 * This is our state, the single source of truth for our tiny app
 * ---------------------------------------*/
const appState = {
  /* Flip any `online` flag, change the names of any user or even add new one, React will update the UI */
  users: [
    { id: 1, name: 'Ada Lovelace', online: true },
    { id: 2, name: 'Grace Hopper', online: false },
    { id: 3, name: 'Alan Turing', online: true },
  ],
};

export default App;
