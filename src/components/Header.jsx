import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 ${
      isActive
        ? "text-[#C97B63] font-semibold"
        : "text-[#2D1B16] hover:text-[#C97B63]"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0]/95 backdrop-blur border-b border-[#E8D8C8] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <NavLink to="/" className="block">
          <h1 className="text-4xl font-extrabold text-[#4A2C2A]">
            Happy Bakery
          </h1>

          <p className="text-xs uppercase tracking-[0.25em] text-[#C97B63] mt-1">
            A HOUSE OF CAKE
          </p>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/menu" className={navLinkClass}>
            Menu
          </NavLink>

          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>

          <a
            href="https://wa.me/919155926688?text=Hi Happy Bakery, I'd like to place an order."
            target="_blank"
            rel="noreferrer"
            className="bg-[#C97B63] text-white px-6 py-3 rounded-full hover:bg-[#B86D56] transition-all duration-300 shadow-md"
          >
            Order Now
          </a>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden text-[#4A2C2A] text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#FFF8F0] border-t border-[#E8D8C8]">
          <div className="flex flex-col px-6 py-5 gap-4">

            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/menu"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Menu
            </NavLink>

            <NavLink
              to="/gallery"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Gallery
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Contact
            </NavLink>

            <a
              href="https://wa.me/919155926688?text=Hi Happy Bakery, I'd like to place an order."
              target="_blank"
              rel="noreferrer"
              className="bg-[#25D366] text-white text-center py-3 rounded-full font-medium"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;