// pages/signin.js

import React from 'react';

const SignIn = () => {
  return (
    <form className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20">
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">
          COMING
        </span>
        <span className="italic font-bold">SOON</span>
      </div>
      {/*  
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">
          LOG-
        </span>
        <span className="italic font-bold">IN</span>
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
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            placeholder="ENTER PASSWORD"
            required
          />
        </div>
      </div>
      <br />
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
          <input type="submit" className="cursor-pointer" value="LOG-IN" />
          <div className="w-12 h-12 bg-[--green] hover:bg-pink-500 rounded-full"></div>
        </div>
      </div>
      <p className="text-center text-lg pt-4">
        Don't have an account?
        <a className="text-[--green] underline" href="/signup">
          Create One
        </a>
      </p>
      */}
      <p className="text-center text-lg pt-4">
        Forgot your password?
        <a className="text-[--green] underline" href="/forgetpwd">
          Reset it
        </a>
      </p>
    </form>
  );
};

export default SignIn;
