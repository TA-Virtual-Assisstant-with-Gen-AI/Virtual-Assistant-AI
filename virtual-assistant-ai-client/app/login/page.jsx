'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { handleLogin } from '@/components/auth/auth';
import logo_virtual_assistant from '@/public/img/logo_virtual_assistant.png';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { success, message, user } = await handleLogin(email, password);
    if (success) {
      console.log('Login successful:', user);
      router.push('/');
    } else {
      setError(message);
    }
  };

  return (
    <div className='py-16'>
      <div className='mx-auto flex max-w-sm overflow-hidden rounded-lg bg-white shadow-lg lg:max-w-4xl'>
        <div className='hidden lg:block lg:w-1/2'>
          <Image
            className='h-full w-full object-contain'
            src={logo_virtual_assistant}
            alt='Virtual Assistant Logo'
          />
        </div>
        <div className='w-full p-8 lg:w-1/2'>
          <h2 className='text-center text-2xl font-semibold text-gray-700'>
            Hello
          </h2>
          <p className='text-center text-xl text-gray-600'>Welcome back!</p>
          <form onSubmit={handleSubmit}>
            <div className='mt-4'>
              <label className='mb-2 block text-sm font-bold text-gray-700'>
                Email Address
              </label>
              <input
                className='focus:shadow-outline block w-full appearance-none rounded border border-gray-300 bg-gray-200 px-4 py-2 text-gray-700 focus:outline-none'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className='mt-4'>
              <div className='flex justify-between'>
                <label className='mb-2 block text-sm font-bold text-gray-700'>
                  Password
                </label>
              </div>
              <input
                className='focus:shadow-outline block w-full appearance-none rounded border border-gray-300 bg-gray-200 px-4 py-2 text-gray-700 focus:outline-none'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className='mt-4 text-sm text-red-500'>{error}</p>}
            <div className='mt-8'>
              <button
                type='submit'
                className='w-full rounded bg-gray-700 px-4 py-2 font-bold text-white hover:bg-gray-600'
              >
                Login
              </button>
            </div>
          </form>
          <div className='mt-4 flex items-center justify-between'>
            <span className='w-1/5 border-b md:w-1/4'></span>
            <div className='text-xs text-gray-500'>
              Don&apos;t have an account?
              <a
                href='/signup'
                className='ml-1 font-bold text-blue-500 hover:text-blue-700'
              >
                Sign up
              </a>
            </div>
            <span className='w-1/5 border-b md:w-1/4'></span>
          </div>
        </div>
      </div>
    </div>
  );
}
