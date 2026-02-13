import React, { useState, useEffect } from "react";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false); 
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-white border-b border-black">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 no-underline focus:outline-none"
          aria-label="Private Notes home"
        >
          <div
            className="w-10 h-10 flex items-center justify-center border border-black rounded-sm"
            aria-hidden="true"
          >
            <span className="text-sm font-extrabold">N</span>
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-black">Private Notes</span>
            <span className="text-xs text-gray-600">secure • private • simple</span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-4"
          role="navigation"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-4 py-2 border border-black rounded-md text-sm font-medium hover:bg-gray-100 focus:ring-2 focus:ring-offset-1 focus:ring-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen((p) => !p)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="p-2 border border-black rounded-md bg-white focus:ring-2 focus:ring-black"
          >
            <FiMenu size={20} />
          </button>
        </div>
      </div>
      
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="md:hidden w-full border-t border-black bg-white z-50"
          role="menu"
          aria-label="Mobile main navigation"
        >
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                role="menuitem"
                className="block w-full text-left px-4 py-2 border border-black rounded-md text-sm font-medium hover:bg-gray-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
