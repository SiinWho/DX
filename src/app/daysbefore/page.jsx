
import React from 'react';
import Head from 'next/head';
const DaysBefore = () => {
  return (
    <>
    <Head>
    <link rel="stylesheet" href="https://atugatran.github.io/FontAwesome6Pro/css/all.min.css" />

    </Head>
    
    <section className="bg-[#0F0F0F] cursor-not-allowed">
           
      <div className="overlay w-full mb-16 pt-8 md:mb-40 px-6 md:px-20 absolute flex justify-center items-center bg-transparent h-full z-30">
      <i className="fa-duotone fa-solid fa-lock mb-6"></i>

        <h1 className="[text-shadow:_0_7px_0_rgb(255_255_255_/_40%)] titles font-black">
          <br />
          
          <span style={{ fontFamily: "'Druk Wide Trial'" }}>
            COMING <span style={{ fontStyle: 'italic', fontFamily: "'Druk Wide Trial'" }}>SOON</span> !
          </span>
        </h1>
      </div>

      <div className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20 blur-lg pointer-events-none cursor-not-allowed">
        <section id="daysbeforeSection">
          <h2 className="titles text-white">
            <span style={{ fontFamily: "'Druk Wide Trial'" }} className="italic">
              Days Before DX
              <br />
              <span style={{ fontFamily: "'Druk Cond Trial'", fontWeight: 'bold' }}>
                Live Stream
              </span>
            </span>
          </h2>
          <div className="flex justify-center items-center">
            <iframe
              className="w-full rounded-3xl border border-white xl:w-3/4"
              style={{ aspectRatio: '16 / 9' }}
              src="https://www.youtube.com/embed/[F-gMIkSXO4I?si=jJkZlENolQqJTqbT]&autoplay=1&mute=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
            <br />
          </div>

          <div className="pt-4 scale-75 lg:scale-100 flex justify-center items-center">
            <button
              className="font-sans flex justify-center gap-2 items-center mx-auto shadow-xl text-lg text-gray-50 bg-[#0f0f0f] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FF0000] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group"
              type="submit"
            >
              Chat With Us!
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 19"
                className="w-8 h-8 justify-end bg-gray-50 group-hover:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-none p-2 rotate-45"
              >
                <path
                  className="fill-gray-800 group-hover:fill-gray-800"
                  d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                ></path>
              </svg>
            </button>
          </div>
        </section>
      </div>
    </section>
    </>
  );
};

export default DaysBefore;
