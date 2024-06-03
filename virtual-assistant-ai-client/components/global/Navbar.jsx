'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { handleLogout } from '@/components/auth/auth';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get('token');
    setIsAuthenticated(!!token);
  }, []);

  const handleLogoutClick = async () => {
    const { success } = await handleLogout();
    if (success) {
      setIsAuthenticated(false);
      router.push('/login'); // Redirect to the login page after successful logout
    } else {
      console.error('Failed to logout');
    }
  };

  return (
    <div className='border-b bg-white p-2'>
      <div className='container mx-auto flex items-center justify-between'>
        {/* Logo */}
        <div className='flex items-center'>
          <Link legacyBehavior href='/'>
            <a>
              <Image
                src='/img/logo_fasilkom_navbar.png'
                alt='Fasilkom Logo'
                width={175}
                height={75}
              />
            </a>
          </Link>
        </div>

        {/* Menu items for larger screens */}
        <div className='hidden items-center space-x-4 md:flex'>
          <Link legacyBehavior href='/'>
            <a className='font-poppins text-biru_fasilkom hover:text-blue-600'>
              Home
            </a>
          </Link>
          {isAuthenticated ? (
            <button
              className='rounded bg-merah_fasilkom px-4 py-2 font-poppins text-white hover:bg-red-800'
              onClick={handleLogoutClick}
            >
              Log Out
            </button>
          ) : (
            <Link legacyBehavior href='/login'>
              <a className='rounded bg-biru_fasilkom px-4 py-2 font-poppins text-white hover:bg-blue-800'>
                Sign In
              </a>
            </Link>
          )}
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
              <button
                className='rounded bg-merah_fasilkom px-4 py-2 font-poppins text-white hover:bg-red-800'
                onClick={handleLogoutClick}
              >
                Log Out
              </button>
            ) : (
              <Link legacyBehavior href='/login'>
                <a className='rounded bg-biru_fasilkom px-4 py-2 font-poppins text-white hover:bg-blue-800'>
                  Sign In
                </a>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
