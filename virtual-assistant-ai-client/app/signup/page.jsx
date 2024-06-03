'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { handleSignUp as apiHandleSignUp } from '@/components/auth/auth'; // Import handleSignUp from auth component
import { validateEmail, validatePassword } from './validateEmailPassword';
import logo_virtual_assistant from '@/public/img/logo_virtual_assistant.png';
import Image from 'next/image';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSignUp = async () => {
    const newErrors = {};
    if (!validateEmail(email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const { success, message } = await apiHandleSignUp(
        email,
        username,
        password
      );
      if (success) {
        console.log('Sign-up successful');
        router.push('/login'); // Navigate to login page after successful sign-up
      } else {
        setError(message);
      }
    }
  };

  return (
    <div className='flex min-h-screen justify-center bg-gray-100 text-gray-900'>
      <div className='m-0 flex max-w-screen-xl flex-1 justify-center bg-white shadow sm:m-10 sm:rounded-lg'>
        <div className='p-6 sm:p-12 lg:w-1/2 xl:w-5/12'>
          <div className='mt-12 flex flex-col items-center'>
            <h1 className='font-poppins text-2xl font-bold font-extrabold xl:text-3xl'>
              Sign up
            </h1>
            <div className='mt-8 w-full flex-1'>
              <div className='mx-auto max-w-xs'>
                <input
                  className='w-full rounded-lg border border-gray-200 bg-gray-100 px-8 py-4 text-sm font-medium placeholder-gray-500 focus:border-gray-400 focus:bg-white focus:outline-none'
                  type='email'
                  placeholder='Email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <div className='mt-1 text-xs text-red-500'>
                    {errors.email}
                  </div>
                )}

                <input
                  className='mt-5 w-full rounded-lg border border-gray-200 bg-gray-100 px-8 py-4 text-sm font-medium placeholder-gray-500 focus:border-gray-400 focus:bg-white focus:outline-none'
                  type='text'
                  placeholder='Username'
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />

                <input
                  className='mt-5 w-full rounded-lg border border-gray-200 bg-gray-100 px-8 py-4 text-sm font-medium placeholder-gray-500 focus:border-gray-400 focus:bg-white focus:outline-none'
                  type='password'
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {errors.password && (
                  <div className='mt-1 text-xs text-red-500'>
                    {errors.password}
                  </div>
                )}

                <input
                  className='mt-5 w-full rounded-lg border border-gray-200 bg-gray-100 px-8 py-4 text-sm font-medium placeholder-gray-500 focus:border-gray-400 focus:bg-white focus:outline-none'
                  type='password'
                  placeholder='Confirm Password'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                {errors.confirmPassword && (
                  <div className='mt-1 text-xs text-red-500'>
                    {errors.confirmPassword}
                  </div>
                )}

                <button
                  className='focus:shadow-outline mt-5 flex w-full items-center justify-center rounded-lg bg-biru_fasilkom py-4 font-semibold tracking-wide text-gray-100 transition-all duration-300 ease-in-out hover:bg-blue-800 focus:outline-none'
                  onClick={handleSignUp}
                  disabled={
                    !email || !username || !password || !confirmPassword
                  }
                >
                  <svg
                    className='-ml-2 h-6 w-6'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2' />
                    <circle cx='8.5' cy='7' r='4' />
                    <path d='M20 8v6M23 11h-6' />
                  </svg>
                  <span className='ml-3'>Sign Up</span>
                </button>
                {error && (
                  <div className='mt-5 text-xs text-red-500'>{error}</div>
                )}
                <div className='text-s mt-4 text-gray-500'>
                  Already have an account?
                  <a
                    href='/login'
                    className='ml-1 font-bold text-blue-500 hover:text-blue-700'
                  >
                    Sign in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-10 hidden flex-1 bg-white text-center lg:flex'>
          <div className='m-12 w-full xl:m-16'>
            <Image
              className='w-full bg-contain bg-center bg-no-repeat'
              src={logo_virtual_assistant}
              alt='Virtual Assistant Logo'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
