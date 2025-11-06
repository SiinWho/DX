"use client"
import React, { useState } from 'react';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      setStatus(data.message);

      if (response.ok) {
        setEmail('');
      }
    } catch (error) {
      setStatus('An error occurred while processing your request.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20" onSubmit={handleSubmit}>
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">
          REQUEST
        </span>
        <span className="italic font-bold"> NEW PASSWORD</span>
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
        E-MAIL
      </span>
      <div className="px-0.5 py-0.5" style={{ backgroundColor: 'var(--violet)' }}>
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <input
            type="email"
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER E-MAIL"
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="w-12 h-12 rounded-full" style={{ backgroundColor: 'var(--yellow)' }}></div>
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
          <input type="submit" className="cursor-pointer" value={loading ? 'Submitting...' : 'SUBMIT'} disabled={loading} />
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

export default ForgetPassword;
