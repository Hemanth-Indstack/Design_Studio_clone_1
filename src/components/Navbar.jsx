import { useState } from "react";
import { motion } from "framer-motion";
import { fadeDown, fadeRight } from "../animations/variants";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false); // close mobile menu after click
  };

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        variants={fadeDown}
        initial="hidden"
        animate="visible"
        className="fixed top-0 left-0 w-full z-50 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo (image only, not text) */}
          <img
            src="https://images.unsplash.com/photo-1581091870627-3b9c8a4c7a0a"
            alt="Logo"
            className="h-10 w-auto object-contain"
          />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 text-sm">
            <button onClick={() => scrollTo("hero")} className="hover:opacity-70">
              Home
            </button>
            <button onClick={() => scrollTo("about")} className="hover:opacity-70">
              About
            </button>
            <button onClick={() => scrollTo("features")} className="hover:opacity-70">
              Features
            </button>
            <button onClick={() => scrollTo("details")} className="hover:opacity-70">
              Details
            </button>
            <button onClick={() => scrollTo("contact")} className="hover:opacity-70">
              Contact
            </button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-sm"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </motion.header>

      {/* MOBILE OFF-CANVAS MENU */}
      {open && (
        <motion.aside
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          className="fixed inset-0 z-40 bg-white flex"
        >
          <div className="w-3/4 max-w-xs p-8 flex flex-col gap-8 text-lg">
            <button onClick={() => scrollTo("hero")}>Home</button>
            <button onClick={() => scrollTo("about")}>About</button>
            <button onClick={() => scrollTo("features")}>Features</button>
            <button onClick={() => scrollTo("details")}>Details</button>
            <button onClick={() => scrollTo("contact")}>Contact</button>
          </div>

          {/* Click area to close */}
          <div
            className="flex-1"
            onClick={() => setOpen(false)}
          />
        </motion.aside>
      )}
    </>
  );
}
