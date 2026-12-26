import logo from "../../assets/logo.png";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";
import { LOGIN_URL, PHONE_TEL, PRINT_URL } from "../../config";

const links = [
  { id: "about", label: "About Us" },
  { id: "process", label: "How It Works" },
];

const Navbar = ({ scrollToSection }) => {
  // On the terms page there is nothing to scroll to, so the links go back to the home page sections.
  const go = (id) => (e) => {
    if (scrollToSection) {
      e.preventDefault();
      scrollToSection(id);
    }
  };

  return (
    <div className="navbar fixed top-0 left-0 w-full z-50 justify-between px-4 md:px-8 bg-base-100/85 backdrop-blur border-b border-white/10">
      <div className="navbar-start gap-2">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex items-center justify-center rounded-lg bg-white p-1">
            <img className="w-7 h-7 md:w-8 md:h-8 object-contain" src={logo} alt="" />
          </span>
          <span className="font-bold text-lg md:text-xl text-white">KaagazPrint</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-6">
          <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
          {links.map((l) => (
            <li key={l.id}>
              <a href={`/#${l.id}`} onClick={go(l.id)} className="text-gray-300 hover:text-white">{l.label}</a>
            </li>
          ))}
          <li><Link to="/terms" className="text-gray-300 hover:text-white">Terms</Link></li>
        </ul>
      </div>

      <div className="navbar-end gap-3">
        <a href={LOGIN_URL} className="kp-btn-ghost kp-btn-sm hidden lg:inline-flex">Sign in</a>
        <a href={PRINT_URL} className="kp-btn-primary kp-btn-sm hidden sm:inline-flex">Upload &amp; Print</a>

        <div className="drawer drawer-end w-auto lg:hidden">
          <input id="kp-menu" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            <label htmlFor="kp-menu" aria-label="Open menu" className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-white hover:bg-white/10 cursor-pointer">
              <FiMenu />
            </label>
          </div>
          <div className="drawer-side z-50">
            <label htmlFor="kp-menu" aria-label="Close menu" className="drawer-overlay"></label>
            <div className="min-h-full w-72 bg-base-200 p-6 flex flex-col gap-2">
              <Link to="/" className="py-3 text-white">Home</Link>
              {links.map((l) => (
                <a key={l.id} href={`/#${l.id}`} onClick={(e) => { document.getElementById("kp-menu").checked = false; go(l.id)(e); }} className="py-3 text-white">{l.label}</a>
              ))}
              <Link to="/terms" className="py-3 text-white">Terms &amp; Conditions</Link>
              <a href={PHONE_TEL} className="py-3 text-white">Call us</a>
              <div className="mt-4 flex flex-col gap-3">
                <a href={PRINT_URL} className="kp-btn-primary w-full">Upload &amp; Print</a>
                <a href={LOGIN_URL} className="kp-btn-ghost w-full">Sign in</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
