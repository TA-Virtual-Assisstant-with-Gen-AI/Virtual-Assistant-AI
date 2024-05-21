import React from 'react';
import logo_virtual_assistant from "../../public/img/logo_virtual_assistant.png";

export default function LoginPage() {
  return (
    <main className='min-h-screen'>
      <div className='flex min-h-screen flex-col justify-center bg-white text-black lg:flex-row'>
        <div className='basis-1/2 bg-white'>
          <img
            className='center w-full bg-white'
            src={logo_virtual_assistant.src}
          />
        </div>
        <div className='mx-10 my-28 basis-1/2 font-poppins text-2xl leading-tight text-black'>
          <form>
            <p className='mb-1 text-black font-semibold'>Username</p>
            <input
              className='focus:[#1E2E56] mb-4 h-10 w-full rounded-lg border border-black p-4 py-8 font-normal'
              placeholder='Username'
              // value={}
              // onChange={}
              type='text'
            />

            <p className='mb-1 text-black font-semibold'>Password</p>
            <input
              className='focus:[#1E2E56] mb-4 h-10 w-full rounded-lg border border-black p-4 py-8 font-normal'
              placeholder='Password'
              // value={}
              // onChange={}
              type='password'
            />

            <div className='text-2xl font-semibold leading-tight text-black'>
              <input
                type='checkbox'
                // checked={checked}
                // onChange={handleChange}
                className='mr-2 h-5 w-5 rounded-none border'
              />
              Remember me
            </div>

            <div className='mt-20 flex justify-center'>
              <button className='justify-center rounded-lg border border-[#1E2E56] bg-[#1E2E56] px-20 py-2 font-semibold text-center text-2xl text-white'>
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
