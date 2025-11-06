import React from "react";
import Image from "next/image";

const Footer = () => {
  const showPopup = () => {
    document.getElementById("popupBackground").classList.remove("hidden");
    document.getElementById("popupForm").classList.remove("hidden");
  };

  const closePopup = () => {
    document.getElementById("popupBackground").classList.add("hidden");
    document.getElementById("popupForm").classList.add("hidden");
  };

  return (
    <footer data-v-8daa8809="" id="contact" className="contact w-full mb-5 pt-8 md:mb-10 px-6 md:px-20">
      <h1 data-v-8daa8809="" className="titles">
        <span style={{ fontFamily: "'Druk Text Wide Trial'" }} className="font-black">GET </span>
        <span style={{ fontFamily: "'Druk Cond Trial'" }} data-v-8daa8809="">IN</span>
        <span data-v-8daa8809="" style={{ fontFamily: "'Druk Wide Trial'" }} className="italic">TOUCH</span>
      </h1>
      <div data-v-8daa8809="" className="listNumbered">
        <div data-v-661a9fb4="" data-v-8daa8809="" className="numberedRow hasTitle">
          <div data-v-661a9fb4="" className="italic numberedRow__title">
            <h4 data-v-661a9fb4="">CONTACT</h4>
          </div>
          <h4 data-v-661a9fb4="" className="numberedRow__info">
            <a className="text-xl lg:text-3xl uppercase" data-v-661a9fb4="" href="mailto:CONTACT@dx.tn">CONTACT@dx.tn</a>
          </h4>
        </div>
        <div data-v-661a9fb4="" data-v-8daa8809="" className="numberedRow hasTitle">
          <div data-v-661a9fb4="" className="italic numberedRow__title">
            <h4 data-v-661a9fb4="">PARTNERS</h4>
          </div>
          <h4 data-v-661a9fb4="" className="numberedRow__info">
            <a className="text-xl lg:text-3xl uppercase" data-v-661a9fb4="" href="mailto:PARTENAIRE@dx.tn">PARTENAIRE@dx.tn</a>
          </h4>
        </div>
      </div>
      <button onClick={showPopup} className="border-none w-full" id="contactbtn">
        <div data-v-8daa8809="">
          <div data-v-5122aac9="" data-v-8daa8809="" href="#" className="contactButton">
            <span data-v-5122aac9="">CONTACT US</span>
          </div>
        </div>
      </button>

      <div id="popupBackground" className="hidden fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40"></div>

      {/* Popup Form */}
      <div id="popupForm" className="hidden fixed inset-0 z-50 flex justify-center items-center">
  <div className="bg-gray-800 rounded-lg shadow-lg w-11/12 max-w-2xl p-8 text-white">
    <div className="text-right">
      <button onClick={closePopup} className="text-gray-400 hover:text-gray-100 text-2xl">&times;</button>
    </div>
    <div id="top" style={{ fontFamily: "'Druk Wide Trial'" }}>
      <h2 className="text-2xl font-bold mb-6 text-center uppercase text-gray-100" style={{ fontFamily: "'Druk Wide Trial'" }}>
        Contact <span style={{ fontFamily: "'Druk Wide Trial'" }} className="italic">Us</span>
      </h2>
      <form className="grid grid-cols-2 gap-5 text-lg">
        <div className="col-span-2 md:col-span-1">
          <input type="text" id="first_name" className="input" placeholder="First name" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <input type="text" id="last_name" className="input" placeholder="Last name" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <input type="email" id="email_address" className="input" placeholder="Email" />
        </div>
        <div className="col-span-2 md:col-span-1">
          <input type="tel" id="phone_number" className="input" placeholder="Phone number" />
        </div>
        <div className="col-span-2 resize-none">
          <textarea id="message" className="textarea resize-none" placeholder="Message"></textarea>
        </div>
        <div className="col-span-2 flex justify-center">
          <div data-v-8daa8809="" className="w-full mainButton">
            <button data-v-5122aac9="" data-v-8daa8809="" className="w-full mainButton">
              <span data-v-5122aac9="" className="w-full">Send</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</div>


<section
        id="nav1"
        className="text-xl lg:text-2xl flex justify-between items-center pt-16 pb-4 w-[100%] duration-500 mx-auto"
      >
        <div>
          
        </div>
        <div
          className="duration-500 static bg-[#0F0F0F] w-auto flex items-center px-5"
        >
          <ul className="text-white flex flex-row items-center gap-[4vw]">
            <li>
              <a
                href="https://www.linkedin.com/company/dxhackathon"
                target="_blank"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                LINKEDIN
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/profile.php?id=61567533556417"
                target="_blank"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                FACEBOOK
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/dx.tn"
                target="_blank"
                className="relative cursor-pointer w-fit block after:block after:content-[''] after:absolute after:h-[2px] after:bg-white after:w-full after:scale-x-0 after:hover:scale-x-100 after:transition after:duration-300 after:origin-center"
              >
                INSTAGRAM
              </a>
            </li>
          </ul>
        </div>
        <div>
          
        </div>
      </section>
    </footer>
  );
};

export default Footer;
