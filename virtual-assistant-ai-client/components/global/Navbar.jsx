'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

// const Navbar = ({ isAuthenticated }) => {
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='border-b bg-white p-2'>
      <div className='container mx-auto flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center'>
          <Image
            src='/img/logo_fasilkom_navbar.png'
            alt='Fasilkom Logo'
            width={175}
            height={75}
          />
        </div>

        {/* Menu items for larger screens */}
        <div className='hidden items-center space-x-4 md:flex'>
          <Link legacyBehavior href='/'>
            <a className='font-poppins text-biru_fasilkom hover:text-blue-600'>
              Home
            </a>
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
          {/* <Link legacyBehavior href="/profile">
            <a className="text-biru_fasilkom hover:text-blue-600 font-poppins">
              Profile
            </a>
          </Link> */}
          <button className='rounded bg-merah_fasilkom px-4 py-2 font-poppins text-white hover:bg-red-800'>
            Log Out
          </button>
          <button className='rounded bg-biru_fasilkom px-4 py-2 font-poppins text-white hover:bg-blue-800'>
            Sign In
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className='md:hidden'>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile menu items */}
        {menuOpen && (
          <div className='absolute left-0 top-[66px] flex w-full flex-col items-center space-y-2 bg-white p-4 md:hidden'>
            <Link legacyBehavior href='/'>
              <a className='font-poppins text-blue-600 hover:text-blue-800'>
                Home
              </a>
            </Link>
            {isAuthenticated ? (
              // <Link legacyBehavior href="/profile">
              //   <a className="text-blue-600 hover:text-blue-800 font-poppins">
              //     Profile
              //   </a>
              // </Link>
              <button className='rounded bg-merah_fasilkom px-4 py-2 font-poppins text-white hover:bg-red-800'>
                Log Out
              </button>
            ) : (
              <button className='rounded bg-biru_fasilkom px-4 py-2 font-poppins text-white hover:bg-blue-800'>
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
