import Logo from './Logo.jsx';

const Header = () => (
  <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
    <Logo />

    <nav>
      <ul className="flex space-x-6 text-brown-700 font-medium">
        <li className="hover:text-yellow-700 cursor-pointer">Home</li>
        <li className="hover:text-yellow-700 cursor-pointer">Menu</li>
        <li className="hover:text-yellow-700 cursor-pointer">Contact</li>
      </ul>
    </nav>
  </header>
);

export default Header;
