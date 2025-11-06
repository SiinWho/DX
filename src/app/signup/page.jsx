'use client'

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    university: ''
  });


  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);  // Start loading
  
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.error || 'Signup failed');
      }
  
      setSuccess('Signup successful! Please check your email to confirm.');
  
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);  // End loading
    }
  };
  
  
  
  return (
    <form onSubmit={handleSubmit} className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20">
      {error && (
        <div className="bg-red-500 text-white text-center rounded px-4 py-2 mb-4">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-green-500 text-white text-center rounded px-4 py-2 mb-4">
          {success}
        </div>
      )}  

      <div className="titles">
        <span
          style={{ fontFamily: "'Druk Wide Trial'" }}
          className="font-black"
        >
          REGI
        </span>
        <span className="italic font-bold">STER</span>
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
        FULL
      </span>
      <span
        className="sponsors__nso"
        style={{ fontSize: 'xx-large' }}
        data-v-8daa8809=""
      >
        NAME
      </span>
      <div className="bg-[--purple] px-0.5 py-0.5">
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <div className="w-12 h-12 bg-[--green] rounded-full"></div>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            disabled={loading}
            onChange={handleChange}
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER FULL NAME"
            required
          />
        </div>
      </div>
      <br />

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
        E-MAIL
      </span>
      <div className="px-0.5 py-0.5" style={{ backgroundColor: 'var(--violet)' }}>
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <input
            type="email"
            name="email"
            value={formData.email}
            disabled={loading}
            onChange={handleChange}
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER E-MAIL"
            required
          />
          <div className="w-12 h-12 rounded-full" style={{ backgroundColor: 'var(--yellow)' }}></div>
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
        PASSWORD
      </span>
      <div className="bg-[--green] px-0.5 py-0.5">
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <div className="w-12 h-12 bg-[--purple] rounded-full"></div>
          <input
            type="password"
            name="password"
            value={formData.password}
            disabled={loading}
            onChange={handleChange}
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER PASSWORD"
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
        NUMBER
      </span>
      <div className="px-0.5 py-0.5" style={{ backgroundColor: 'var(--yellow)' }}>
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            disabled={loading}
            onChange={handleChange}
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="12 345 678"
            required
          />
          <div className="w-12 h-12 rounded-full" style={{ backgroundColor: 'var(--violet)' }}></div>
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
        UNIVERSITY
      </span>
      <div className="px-0.5 py-0.5" style={{ backgroundColor: 'var(--y)' }}>
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <select
            name="university"
            value={formData.university}
            disabled={loading}
            onChange={handleChange}
            className="inset-0 w-full h-full flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base appearance-none"
            required
          >
            <option value="" disabled>
              CHOOSE ONE
            </option>
            <option value="ISIMS">ISIMS</option>
            <option value="IIT">IIT</option>
            <option value="Other">OTHERS</option>
          </select>
          <div
            className="w-12 h-12 rounded-full custom-arrow relative flex-shrink-0 pointer-events-none"
            style={{ backgroundColor: 'var(--blue)' }}
          ></div>
        </div>
      </div>
      <br />
      <br />
      
      <div className="bg-[--green] px-0.5 py-0.5 transition ease-in-out duration-700 hover:rounded-full cursor-pointer">
  <div
    className="flex items-center justify-between transition ease-in-out duration-700 bg-[#0F0F0F] hover:bg-[--green] rounded-full px-2 py-2 cursor-pointer"
    style={{
      fontFamily: "'Druk Wide Trial'",
      fontStyle: 'italic',
      fontSize: 'xx-large',
    }}
  >
    <div className="w-12 h-12 bg-[--purple] hover:bg-pink-500 rounded-full"></div>
    <input
      type="submit"
      className="cursor-pointer"
      value="SIGN-UP"
      disabled={loading}  // Disable button while loading
    />
    <div className="w-12 h-12 bg-[--purple] hover:bg-pink-500 rounded-full"></div>
  </div>
</div>

      {/* 
      <p className="text-center text-lg pt-4">
        Already have an account?
        <a className="text-[--green] underline" href="/signin">
          Sign-In
        </a>
      </p> */}
    </form>  
  );
};

export default SignUp;
