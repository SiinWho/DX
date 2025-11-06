"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Script from 'next/script';

const Header = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

  return (
    <>
<Script type="module" src="https://unpkg.com/ionicons@4.5.10-0/dist/ionicons/ionicons.esm.js" />
<Script nomodule="" src="https://unpkg.com/ionicons@4.5.10-0/dist/ionicons/ionicons.js" />
    <header className="bg-[#0F0F0F] z-40">
      <section
        id="nav1"
        className="text-xl flex justify-between items-center pt-2 px-6 md:px-20 w-[100%] duration-500 mx-auto"
      >
        {/* Logo */}
        <div>
      <Link href="/">

          <Image
            className="relative z-40 duration-500 p-3 w-20 cursor-pointer"
            id="logo-img"
            src="/images/dx.png"
            alt="DX Logo"
            width={80}
            height={80}
          />

      </Link>
    </div>

        {/* Navigation Links */}
        <div
          className={`nav-links duration-500 md:static absolute bg-[#0F0F0F] md:min-h-fit min-h-[60vh] left-0 ${
            isMenuOpen ? "top-[8.5%]" : "top-[-600%]"
          } md:w-auto w-full flex items-center px-5`}
        >
          <ul className="text-white flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8">
            <li>
              <Link
                href="/"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                href="/agenda"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                AGENDA
              </Link>
            </li>
            <li>
              <Link
                href="/speakers"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                SPEAKERS
              </Link>
            </li>
            <li>
              <Link
                href="/daysbefore"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                DAYS BEFORE DX
              </Link>
            </li>
          </ul>
        </div>

        {/* Join DX Button & Menu Icon */}
        <div className="flex cursor-pointer items-center gap-6">
          <div className="relative cursor-pointer inline-flex max-md:scale-75 group">
            <div className="absolute cursor-pointer inset-0 duration-1000 scale-90 -mr-10 md:mr-0 opacity-60 transition-all bg-gradient-to-r from-[#D62C9D] via-[#E9E9E9] to-[#5DD62C] rounded-xl blur-lg filter group-hover:opacity-100 group-hover:duration-200"></div>
            <Link
              href="/signup"
              title="Sign Up"
              className="group cursor-pointer relative inline-flex scale-90 -mr-10 md:mr-0 items-center bg-[#0F0F0F] justify-center rounded-xl px-8 py-3 text-white transition-all duration-200 hover:bg-[#0F0F0F] hover:shadow-lg hover:-translate-y-0.5 hover:shadow-gray-600/30"
              role="button"
            >
              JOIN DX
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <ion-icon
            onClick={toggleMenu}
            name={isMenuOpen ? "close" : "menu"}
            className="text-white text-3xl relative z-40 cursor-pointer md:hidden"
          ></ion-icon>
        </div>
      </section>
    </header>
    </>
  );
};

export default Header;
