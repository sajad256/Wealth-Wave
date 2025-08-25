import { useState } from "react";
import navbarimges from "../../assets/NavbarIMG/navbarJSimg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="container flex justify-between items-center h-16  relative xl:h-20">
        {/* LOGO */}
        <div className="logo flex items-center gap-2">
          <img className="w-8" src={navbarimges.logo} alt="Logo" />
          <h3 className="text-blue-700 font-bold">Wealth Wave</h3>
        </div>

        {/* Desktop & iPad Lists */}
        <div className="hidden md:flex lg:flex list">
          <ul className="flex gap-6">
            <li>Home</li>
            <li>About</li>
            <li>Features</li>
            <li>Blog</li>
            <li>Pricing</li>
          </ul>
        </div>

        {/* Drop Down & Buttons */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <img className="w-8" src={navbarimges.usa} alt="" />
              <h6>EN</h6>
              <img className="w-5" src={navbarimges.down} alt="" />
            </div>
            <div>
              <h6 className="cursor-pointer">Join Waiting List</h6>
            </div>
            <div>
              <button className="border p-3 rounded-full bg-blue-600 text-white w-28">
                Get App
              </button>
            </div>
          </div>

          {/* Hamburger / Close Icon for md and below */}
          <div
            className="lg:hidden w-9 h-9 relative cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {/* Hamburger */}
            <img
              src={navbarimges.menu}
              alt="Menu"
              className={`absolute w-9 h-9 top-0 left-0 transition-all duration-300 ease-in-out ${
                isOpen
                  ? "opacity-0 scale-50 rotate-45"
                  : "opacity-100 scale-100 rotate-0"
              }`}
            />
            {/* Close */}
            <img
              src={navbarimges.close}
              alt="Close"
              className={`absolute w-9 h-9 top-0 left-0 transition-all duration-300 ease-in-out ${
                isOpen
                  ? "opacity-100 scale-100 rotate-0"
                  : "opacity-0 scale-50 -rotate-45"
              }`}
            />
          </div>
        </div>

        {/* Mobile & iPad Dropdown */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-md flex flex-col gap-4 p-4 transform transition-all duration-300 ease-in-out ${
            isOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-5 pointer-events-none"
          }`}
        >
          <ul className="flex flex-col gap-2">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer mt-2">About</li>
            <li className="cursor-pointer mt-2">Features</li>
            <li className="cursor-pointer mt-2">Blog</li>
            <li className="cursor-pointer mt-2">Pricing</li>
          </ul>
          <div className="flex items-center gap-2 cursor-pointer">
            <img className="w-8" src={navbarimges.usa} alt="" />
            <h6>EN</h6>
            <img className="w-5" src={navbarimges.down} alt="" />
          </div>
          <h6 className="cursor-pointer">Join Waiting List</h6>
          <button className="px-4 py-1 bg-blue-600 text-white rounded">
            Get App
          </button>
        </div>
      </nav>
    </>
  );
}
