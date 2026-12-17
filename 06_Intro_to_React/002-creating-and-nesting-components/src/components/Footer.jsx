import { appState } from '../utils.js';

const Footer = () => (
  <footer className="py-8 text-center text-sm text-gray-500">
    {appState.footerCopy}
  </footer>
);

export default Footer;
