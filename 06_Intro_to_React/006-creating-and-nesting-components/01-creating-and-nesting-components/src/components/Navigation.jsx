// A component = a function with a Capitalized name that returns JSX (or null).
const Navigation = () => {
  // TODO 1: Replace `null` with a <nav> containing a <ul> with 3–4 <li><a href="#...">...</a></li>
  // Hint: if your JSX spans several lines, wrap it in ( ) after `return`.
  // Hint: JSX needs ONE root element — here that's the <nav>.
  return (
    <nav>
      <ul>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#products">Products</a>
        </li>
        <li>
          <a href="#career">Career</a>
        </li>
        <li>
          <a href="#about-us">About us</a>
        </li>
      </ul>
    </nav> 
  );
};

// Default export so other files can do: import Navigation from './components/Navigation.jsx'
export default Navigation;
