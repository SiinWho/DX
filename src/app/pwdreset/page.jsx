'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // For navigation after successful reset

const PasswordReset = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Extract the reset token and user ID from the URL query string
    const tokenFromUrl = new URLSearchParams(window.location.search).get('token');
    const userIdFromUrl = new URLSearchParams(window.location.search).get('id');

    if (tokenFromUrl && userIdFromUrl) {
      setToken(tokenFromUrl); // Set token
      setUserId(userIdFromUrl); // Set user ID

      // Optionally, check token validity on the backend (make an API call here)
      // If invalid, redirect to an error page or login page
      verifyToken(tokenFromUrl, userIdFromUrl);
    } else {
      setStatus('Invalid or missing token or user ID.');
      router.push('/error'); // Redirect to an error page if the token or user ID is missing
    }
  }, []);

  const verifyToken = async (token, userId) => {
    try {
      const response = await fetch(`/api/verify-token?token=${token}&id=${userId}`);
      const data = await response.json();

      if (!response.ok || data.error) {
        setStatus('Invalid or expired token.');
        router.push('/error'); // Redirect to an error page if the token is invalid or expired
      }
    } catch (error) {
      setStatus('An error occurred while verifying the token.');
      router.push('/error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (newPassword !== confirmPassword) {
      setStatus('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/reset-password?token=${token}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          token: token,              
          id: userId,                
          newPassword: newPassword   
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.error || 'An error occurred while resetting your password.');
      } else {
        setStatus(data.message);
        setTimeout(() => {
          router.push('/signin');
        }, 2000);
      }
    } catch (error) {
      console.error('Error resetting password:', error);
      setStatus('An error occurred while resetting your password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20" onSubmit={handleSubmit}>
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">
          PASSWORD
        </span>
        <span className="italic font-bold">RESET</span>
      </div>

      <span
        className="sponsors__rs"
        style={{
          fontFamily: "'Druk Wide Trial'",
          fontStyle: 'italic',
          fontSize: 'xx-large',
        }}
        data-v-8daa8809=""
      >
        NEW PASSWORD
      </span>
      <div className="bg-[--green] px-0.5 py-0.5">
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <div className="w-12 h-12 bg-[--purple] rounded-full"></div>
          <input
            type="password"
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER NEW PASSWORD"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
      </div>
      <br />

      <span
        className="sponsors__rs"
        style={{
          fontFamily: "'Druk Wide Trial'",
          fontStyle: 'italic',
          fontSize: 'xx-large',
        }}
        data-v-8daa8809=""
      >
        CONFIRM PASSWORD
      </span>
      <div className="bg-[--green] px-0.5 py-0.5">
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <div className="w-12 h-12 bg-[--purple] rounded-full"></div>
          <input
            type="password"
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="CONFIRM NEW PASSWORD"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
      </div>
      <br />

      <div className="bg-[--purple] px-0.5 py-0.5 transition ease-in-out duration-700 hover:rounded-full cursor-pointer">
        <div
          className="flex items-center justify-between transition ease-in-out duration-700 bg-[#0F0F0F] hover:bg-[--purple] rounded-full px-2 py-2 cursor-pointer"
          style={{
            fontFamily: "'Druk Wide Trial'",
            fontStyle: 'italic',
            fontSize: 'xx-large',
          }}
        >
          <div className="w-12 h-12 bg-[--green] hover:bg-pink-500 rounded-full"></div>
          <input
            type="submit"
            className="cursor-pointer"
            value={loading ? 'Resetting...' : 'RESET PASSWORD'}
            disabled={loading}
          />
          <div className="w-12 h-12 bg-[--green] hover:bg-pink-500 rounded-full"></div>
        </div>
      </div>
      {status && <p className="text-center text-lg pt-4">{status}</p>}

      <p className="text-center text-lg pt-4">
        Remembered your password?{' '}
        <a className="text-[--green] underline" href="/signin">
          Log-In
        </a>
      </p>
    </form>
  );
};

export default PasswordReset;
