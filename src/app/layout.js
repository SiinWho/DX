"use client"; // Ensure this marks the component as a client component
import React, { useState, useEffect } from 'react';
import Head from 'next/head'; // Corrected import
import "../styles/globals.css";
import "../styles/hero.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";

export default function Layout({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);  // Adjust the time as per your requirement

    return () => clearTimeout(timer); // Cleanup on component unmount
  }, []);

  return (
    <>
      <html lang="en">
        <Head>
          {/* Meta Tags */}
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content="DX | Innovating Today, Shaping Tomorrow!" />
          <meta name="author" content="DX Team" />
          <link rel="icon" href="/images/favicon.png" type="image/png" />

          <title>DX | Innovating Today, Shaping Tomorrow!</title>
          <script src="https://unpkg.com/ionicons@4.5.10-0/dist/ionicons.js"></script>
        </Head>

        <body>
          <Header />
          {isLoading ? <Preloader /> : <main>{children}</main>}
          <Footer />
        </body>
      </html>
    </>
  );
}
