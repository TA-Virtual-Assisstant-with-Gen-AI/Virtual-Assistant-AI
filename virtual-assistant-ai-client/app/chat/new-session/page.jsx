'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import logo_virtual_assistant from '@/public/img/logo_virtual_assistant.png';
import ProtectedRoute from '@/components/auth/protectedRoute';
import axiosInstance from '@/components/auth/axiosInstance';
import Image from 'next/image';

export default function NewSession() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const API_URI = process.env.NEXT_PUBLIC_API_URI;

  const handleCreateSession = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const userId = user.id;

      const response = await axiosInstance.post(`${API_URI}/chat/session`, {
        userId: userId,
      });
      console.log(response.data);
      const sessionId = response.data.id;
      router.push(`/chat/${sessionId}`);
    } catch (error) {
      console.error('Failed to create session:', error);
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className='flex min-h-screen items-center justify-center bg-gray-100'>
        <div className='text-center'>
          <Image
            src={logo_virtual_assistant.src}
            alt='Virtual Assistant'
            className='mx-auto mb-4 w-1/2'
            width={500} // sesuaikan dengan ukuran yang dibutuhkan
            height={500} // sesuaikan dengan ukuran yang dibutuhkan
          />
          <h2 className='mb-4 text-2xl font-semibold'>
            Apa yang Virtual Assistant AI bisa bantu?
          </h2>
          <button
            onClick={handleCreateSession}
            disabled={loading}
            className='rounded bg-blue-500 px-6 py-3 text-white hover:bg-blue-700'
          >
            {loading ? 'Creating...' : 'Start New Session'}
          </button>
        </div>
      </div>
    </ProtectedRoute>
  );
}
