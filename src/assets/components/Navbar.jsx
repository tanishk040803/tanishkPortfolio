import { useState } from "react";
import { MobileMenu } from "./MobileMenu";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black text-white">
      <h1 className="text-xl font-bold">Tanishk<span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">.Portfolio</span></h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 space-x-8">
        <a href="#home"
        className=" text-gray-300 hover:text-white transition-colors">
         Home</a>
        <a href="#about" className="text-gray-300 hover:text-white transition-colors">
         About</a>
        <a href="#projects" className="text-gray-300 hover:text-white transition-colors">
         Projects</a>
        <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
      </div>

      {/* Hamburger Button (visible only on mobile) */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)} 
        className="md:hidden text-3xl focus:outline-none"
      >
        &#9776;
      </button>

      {/* Mobile Menu Component */}
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </nav>
  );
};