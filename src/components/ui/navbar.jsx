import React, { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
  { id: 1, title: "Home", url: "/" },
  { id: 2, title: "Resume", url: "https://example.com/" },
];

const socialLinks = [
  {
    id: 1,
    icon: <FaLinkedinIn />,
    url: "https://www.linkedin.com/in/piyushpardeshi/",
  },
  {
    id: 2,
    icon: <FaGithub />,
    url: "https://github.com/piyushPb/",
  },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full h-fit z-50">
      <div className="relative max-w-[100%] mx-auto">
        {/* Nav Bar */}
        <nav className="bg-dark rounded-full flex items-center py-5 px-6 relative justify-between">
          {/* Left: Mobile Name */}
          <div className="md:hidden text-white text-[1rem] font-bold leading-tight">
            <h1>
              Piyush
              <br />
              Pardeshi
            </h1>
          </div>

          {/* Left: Nav (Desktop) */}
          <div className="hidden md:flex flex-1">
            <ul className="flex justify-start items-center gap-5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.url} className="text-white">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Center Name (Desktop) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 text-center">
            <h1 className="text-white text-[1rem] font-bold leading-tight">
              Piyush
              <br />
              Pardeshi
            </h1>
          </div>

          {/* Right: Social Icons (Desktop) */}
          <div className="hidden md:flex flex-1 justify-end">
            <ul className="flex justify-end items-center gap-4">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    className="text-white text-[20px]"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Hamburger (Mobile) */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="text-white text-2xl"
            >
              {isMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown (Absolutely Positioned) */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 w-full bg-dark rounded-xl py-4 px-6 mt-2 z-40 md:hidden"
            >
              <ul className="flex flex-col gap-4 text-white mb-4">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="flex justify-center gap-4 text-white">
                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[20px]"
                    >
                      {link.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
