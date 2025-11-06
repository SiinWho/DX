import React from "react";

const Venue = () => {
  return (
    <div id="venue" className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20">
      <div id="venue-header" className="mb-4">
        <h1 className="titles text-white">
          <span style={{ fontFamily: "'Druk Wide Trial'", fontWeight: 500 }}>THE</span>
          <span> VENUE</span>
        </h1>
      </div>
      <div className="row flex flex-col xl:flex-row">
        {/* Left Column */}
        <div className="column flex-1 p-1 pb-4">
          <img
            src="/images/iit-logo.jpg"
            alt="IIT Logo"
            className="aspect-square rounded-xl w-full"
          />
        </div>

        {/* Center Column */}
        <div className="column flex-1 p-1 text-center">
          <p
            id="venue-text"
            className="text-white rounded-xl uppercase w-full"
          >
            The International Institute of Technology in Sfax, is a higher education institution
            specializing in technology and engineering, with a strong focus on practical learning and
            industry collaboration.
          </p>
        </div>

        {/* Right Column */}
        <div className="column flex-1 p-1">
          <img
            src="/images/iit.webp"
            alt="IIT Building"
            className="aspect-square object-cover rounded-xl w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Venue;
