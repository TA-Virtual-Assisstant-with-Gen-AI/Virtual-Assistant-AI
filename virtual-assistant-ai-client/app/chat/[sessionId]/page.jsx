'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProtectedRoute from '@/components/auth/protectedRoute';
import axiosInstance from '@/components/auth/axiosInstance';

export default function ChatSession() {
  const [session, setSession] = useState(null);
  const [message, setMessage] = useState('');
  const { sessionId } = useParams();
  const API_URI = process.env.NEXT_PUBLIC_API_URI;

  useEffect(() => {
    console.log('MASUK CHAT SESSION PAGE 1!!!!');
    const fetchSession = async () => {
      try {
        const response = await axiosInstance.get(
          `${API_URI}/chat/session/${sessionId}`
        );
        setSession(response.data);
      } catch (error) {
        console.error('Failed to fetch session:', error);
      }
    };

    fetchSession();
  }, [sessionId, API_URI]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.id;

    try {
      const response = await axiosInstance.post(`${API_URI}/chat/message`, {
        sessionId,
        userId: userId,
        message,
      });
      setSession((prevSession) => ({
        ...prevSession,
        messages: [
          ...prevSession.messages,
          response.data.userMessage,
          response.data.botMessage,
        ],
      }));
      setMessage('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return (
    <ProtectedRoute>
      <div className='flex min-h-screen flex-col items-center bg-gray-100 p-4'>
        {session ? (
          <>
            <header className='mx-auto mb-8 mt-4 w-full max-w-4xl text-center'>
              <h1 className='text-3xl font-bold'>{session.title}</h1>
            </header>
            <div className='w-full max-w-4xl flex-grow rounded bg-white p-4 shadow-md'>
              {session.messages.map((msg) => (
                <div key={msg.id} className='mb-4'>
                  <div
                    className={`rounded p-4 ${msg.userId === 0 ? 'bg-gray-200' : 'bg-blue-100'}`}
                  >
                    <small className='text-gray-500'>
                      {msg.User?.username || ''} -{' '}
                      {new Date(msg.createdAt).toLocaleString()}
                    </small>
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className='mx-auto mt-4 w-full max-w-4xl'>
              <div className='flex items-center rounded bg-white p-4 shadow-md'>
                <input
                  type='text'
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder='Kirim pesan Virtual Assistant AI'
                  className='mr-2 flex-grow rounded border border-gray-300 p-2'
                />
                <button
                  onClick={handleSendMessage}
                  className='rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-700'
                >
                  Send
                </button>
              </div>
            </div>
          </>
        ) : (
          <div>Loading...</div>
        )}
      </div>
    </ProtectedRoute>
  );
}
