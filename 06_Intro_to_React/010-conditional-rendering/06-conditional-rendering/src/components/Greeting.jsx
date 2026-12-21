import { user } from '../utils.js';

/* -----------------------------------------
 * Components that illustrate each pattern
 * ---------------------------------------*/

/* if / else ---------------------------------------*/
const Greeting = ({ user }) => {
  if (!user.loggedIn) {
    return (
      <p className="text-gray-700">
        Welcome, guest.{' '}
        <button className="underline text-yellow-700">Log in</button>
      </p>
    );
  }
  return (
    <p className="text-gray-700">
      Hello, <span className="font-semibold">{user.name}</span>!
    </p>
  );
};

export default Greeting;
