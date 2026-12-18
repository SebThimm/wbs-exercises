// TODO 1: Import Navigation (this file is in the same folder as Navigation.jsx — what's the path then?)
import Navigation from "./Navigation";

const Header = () => {
  // TODO 2: Return a <header> that contains:
  //   - an <h1> with your site's name
  //   - the <Navigation /> component, nested right below the <h1>
  // Hint: same return ( ... ); shape as in Navigation.jsx — <header> is the one root element.
  return (
    <header>
        <h1>My Site's Name</h1>
        <Navigation />
    </header>
  );
};

export default Header;
