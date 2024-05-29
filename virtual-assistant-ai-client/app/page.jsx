"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await fetch('http://localhost:8080/chat/sessions');
        const data = await response.json();
        setSessions(data);
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      }
    };

    fetchSessions();
  }, []);

  return (
    <div className='min-h-screen bg-gray-100'>
      <div className='container mx-auto p-4'>
        <header className='flex items-center justify-between border-b py-[51px]'>
          <div className='flex items-center'>
            {/* <Image src={logo} alt='Logo' width={150} height={150} /> */}
            <h1 className='ml-4 text-4xl font-bold'>Virtual Assistant AI</h1>
          </div>
          <button className='rounded bg-biru_fasilkom px-4 py-2 text-white hover:bg-blue-700'>
            Add new discussion thread
          </button>
        </header>
        <div className='mt-6 overflow-hidden rounded-lg bg-white shadow'>
          <table className='min-w-full bg-white'>
            <thead>
              <tr>
                <th className='bg-gray-50 px-4 py-2 text-left text-sm font-semibold text-gray-600'>
                  Discussion
                </th>
                <th className='bg-gray-50 px-4 py-2 text-left text-sm font-semibold text-gray-600'>
                  Started by
                </th>
                <th className='bg-gray-50 px-4 py-2 text-left text-sm font-semibold text-gray-600'>
                  Replies
                </th>
                <th className='bg-gray-50 px-4 py-2 text-left text-sm font-semibold text-gray-600'>
                  Last Post
                </th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, index) => (
                <tr key={session.id} className='border-t'>
                  <td className='px-6 py-4 border border-2'>
                    <a
                      href={`/chat/sessions/${session.id}`}
                      className='text-blue-500 hover:text-blue-700'
                    >
                      Apa itu Scrum Framework?
                    </a>
                  </td>
                  <td className='items-center px-6 py-4 border border-2'>
                    {/* <Image
                      src={`https://scele.cs.ui.ac.id/pluginfile.php/1941/user/icon/lambda/f2?rev=${session.User.id}`}
                      alt={session.User.username}
                      width={35}
                      height={35}
                      className='rounded-full'
                    /> */}
                    <span className='ml-2'>{session.User.username}</span>
                  </td>
                  <td className='px-6 py-4 text-center border border-2'>
                    {session.messages.length}
                  </td>
                  <td className='px-6 py-4 border border-2'>
                    <a
                      className='text-black'
                    >
                      {session.User.username}
                    </a>
                    <br />
                    <span className='text-gray-500'>
                      {new Date(
                        session.messages[session.messages.length - 1].createdAt
                      ).toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
