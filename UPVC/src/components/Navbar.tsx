import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const logo = import.meta.env.BASE_URL + "logo.svg";
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur shadow-soft">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Company logo" className="h-8 w-8" />
          <span className="font-bold">S.V.S Products</span>
        </Link>
        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded border border-anthracite"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block w-6 h-[2px] bg-mattBlack mb-1" />
          <span className="block w-6 h-[2px] bg-mattBlack mb-1" />
          <span className="block w-6 h-[2px] bg-mattBlack" />
        </button>
        <nav
          className={`${
            open ? "block" : "hidden"
          } absolute md:static left-0 right-0 top-full md:top-auto bg-white md:bg-transparent md:block`}
        >
          <ul className="md:flex md:items-center md:gap-6 p-4 md:p-0">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Products", "/products"],
              ["Colours", "/colours"],
              ["Gallery", "/gallery"],
              ["Specs", "/specs"],
              ["Clients", "/clients"],
              ["Quote", "/quote"],
              ["Contact", "/contact"]
            ].map(([label, to]) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `block py-2 px-3 rounded hover:bg-accent-soft/30 transition ${
                      isActive ? "text-goldenOak font-semibold" : ""
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
