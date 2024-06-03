'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import ProtectedRoute from '@/components/auth/protectedRoute';
import axiosInstance from '@/components/auth/axiosInstance';

export default function Home() {
  const [sessions, setSessions] = useState([]);
  const router = useRouter();
  const API_URI = process.env.NEXT_PUBLIC_API_URI;

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await axiosInstance.get(`${API_URI}/chat/sessions`);
        setSessions(response.data);
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      }
    };

    fetchSessions();
  }, [API_URI]);

  const handleRowClick = (sessionId) => {
    router.push(`/chat/${sessionId}`)
  };

  const handleAddNewSessionClick = () => {
    router.push('/chat/new-session');
  };

  return (
    <ProtectedRoute>
      <div className='min-h-screen bg-gray-100'>
        <div className='container mx-auto p-4'>
          <header className='flex items-center justify-between border-b py-[51px]'>
            <div className='flex items-center'>
              <h1 className='ml-4 text-4xl font-bold'>Virtual Assistant AI</h1>
            </div>
            <button className='rounded bg-biru_fasilkom px-4 py-2 text-white hover:bg-blue-700'
            onClick={handleAddNewSessionClick}>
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
                {sessions.map((session) => (
                  <tr
                    key={session.id}
                    className='cursor-pointer border-t'
                    onClick={() => handleRowClick(session.id)}
                  >
                    <td className='px-4 py-4'>
                      <a
                        href='#'
                        className='text-blue-500 hover:text-blue-700'
                        onClick={(e) => {
                          e.preventDefault();
                          handleRowClick(session.id);
                        }}
                      >
                        {session.title}
                      </a>
                    </td>

                    <td className='px-2.5 py-4'>
                      <span className='ml-2'>{session.User.username}</span>
                    </td>
                    <td className='px-6 py-4'>{session.messages.length}</td>
                    <td className='px-5 py-4'>
                      <a className='text-black'>{session.User.username}</a>
                      <br />
                      <span className='text-gray-500'>
                        {new Date(
                          session.messages[
                            session.messages.length - 1
                          ]?.createdAt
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
    </ProtectedRoute>
  );
}
