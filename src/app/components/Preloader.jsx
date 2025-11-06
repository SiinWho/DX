import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false); // Hide preloader after 3 seconds
    }, 3000); // Adjust time as needed

    return () => clearTimeout(timer); // Cleanup on component unmount
  }, []);

  if (loading) {
    return (
      <div
        id="loader-wrapper"
        className="bg-[#0F0F0F] z-50 w-full fixed items-center justify-center flex top-0 left-0 bottom-0 right-0"
      >
        <div id="loader" className="bg-[#0F0F0F] h-screen">
          <div
            id="loader-cube"
            className="bg-[#0F0F0F] fixed items-center justify-center flex top-0 left-0 bottom-0 right-0"
          >
            <main data-v-8daa8809="">
              <div data-v-8daa8809="" id="home">
                <div
                  data-v-bbfd8b70=""
                  data-v-8daa8809=""
                  className="hero-loader"
                  style={{ marginBottom: "0" }}
                >
                  {/* Row 1 */}
                  <div
                    data-v-bbfd8b70=""
                    className="row row-1 animated left"
                    style={{
                      height: "35px",
                      marginBottom: "100px",
                      width: "415px",
                      animationDuration: "2.5s",
                      animationDelay: "0",
                    }}
                  >
                    <h1 data-v-bbfd8b70="" className="hero-loader"></h1>
                    <div data-v-bbfd8b70="" className="ruler">
                      <span data-v-bbfd8b70=""></span>
                    </div>
                    <h1 data-v-bbfd8b70="" className="hero-loader">
                      &zwnj;
                    </h1>
                  </div>
                  {/* Row 2 */}
                  <div
                    data-v-bbfd8b70=""
                    className="row row-2 animated right"
                    style={{
                      height: "35px",
                      marginBottom: "100px",
                      width: "415px",
                      animationDuration: "2.5s",
                      animationDelay: "0",
                    }}
                  >
                    <h1 data-v-bbfd8b70="" className="hero-loader"></h1>
                    <div data-v-bbfd8b70="" className="ruler">
                      <span data-v-bbfd8b70=""></span>
                    </div>
                    <h1 data-v-bbfd8b70="" className="hero-loader">
                      &zwnj;
                    </h1>
                  </div>
                  {/* Row 3 */}
                  <div
                    data-v-bbfd8b70=""
                    className="row row-3 animated left"
                    style={{
                      height: "35px",
                      marginBottom: "100px",
                      width: "415px",
                      animationDuration: "2.5s",
                      animationDelay: "0",
                    }}
                  >
                    <h1 data-v-bbfd8b70="" className="hero-loader"></h1>
                    <div data-v-bbfd8b70="" className="ruler">
                      <span data-v-bbfd8b70=""></span>
                    </div>
                    <h1 data-v-bbfd8b70="" className="hero-loader">
                      &zwnj;
                    </h1>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  return null; // Return null once loading is complete
};

export default Preloader;
