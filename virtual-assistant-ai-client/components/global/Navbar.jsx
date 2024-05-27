"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// const Navbar = ({ isAuthenticated }) => {
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white p-2 border-b">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/img/logo_fasilkom_navbar.png"
            alt="Fasilkom Logo"
            width={175}
            height={75}
          />
        </div>

        {/* Menu items for larger screens */}
        <div className="hidden md:flex items-center space-x-4">
          <Link legacyBehavior href="/">
            <a className="text-biru_fasilkom hover:text-blue-600 font-poppins">Home</a>
          </Link>
          {/* {isAuthenticated ? (
            <Link legacyBehavior href="/profile">
              <a className="text-biru_fasilkom hover:text-blue-600 font-poppins">Profile</a>
            </Link>
          ) : (
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800 font-poppins">
              Sign In
            </button>
          )} */}
          <Link legacyBehavior href="/profile">
            <a className="text-biru_fasilkom hover:text-blue-600 font-poppins">
              Profile
            </a>
          </Link>
          <button className="bg-biru_fasilkom text-white px-4 py-2 rounded hover:bg-blue-800 font-poppins">
            Sign In
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile menu items */}
        {menuOpen && (
          <div className="md:hidden absolute bg-white w-full left-0 top-[66px] flex flex-col items-center space-y-2 p-4">
            <Link legacyBehavior href="/">
              <a className="text-blue-600 hover:text-blue-800 font-poppins">
                Home
              </a>
            </Link>
            {isAuthenticated ? (
              <Link legacyBehavior href="/profile">
                <a className="text-blue-600 hover:text-blue-800 font-poppins">
                  Profile
                </a>
              </Link>
            ) : (
              <button className="bg-biru_fasilkom text-white px-4 py-2 rounded hover:bg-blue-800 font-poppins">
                Sign In
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
