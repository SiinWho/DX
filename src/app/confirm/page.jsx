"use client"; // Ensure this is a client-side component

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation'; // Use useRouter from next/navigation

const ConfirmEmail = () => {
  const [status, setStatus] = useState('');  // Track the status message
  const [loading, setLoading] = useState(true);  // Loading state
  const [token, setToken] = useState(null);  // Token from the URL
  const [id, setId] = useState(null);  // User ID from the URL
  const router = useRouter();  // Router for redirection

  useEffect(() => {
    // Extract the token and id from the URL query string
    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get('token');
    const id = queryParams.get('id');

    if (token && id) {
      setToken(token);  // Set token from URL query string
      setId(id);  // Set id from URL query string
    } else {
      setStatus('No token or id found in the URL.');
      setLoading(false);
    }
  }, []);  // Runs only once after the component mounts

  useEffect(() => {
    if (!token || !id) return;  // If no token or id, don't proceed

    const confirmEmail = async () => {
      try {
        setLoading(true); // Set loading state while waiting for API response

        // Pass both token and id to the API
        const response = await fetch(`/api/confirm-email?token=${token}&id=${id}`);

        // Log the raw response to check the actual content
        const text = await response.text(); // Get the raw response as text
        console.log("Raw Response:", text);

        // Check if the response is OK (2xx range)
        if (!response.ok) {
          throw new Error('Failed to confirm email. Status: ' + response.status);
        }

        // Try parsing the response as JSON
        const data = JSON.parse(text);
        setStatus(data.message || 'Unknown error occurred.');

        if (response.ok) {
          // If confirmation is successful
          setStatus('Email confirmed successfully! Redirecting...');
          setTimeout(() => {
            router.push('/signin');  // Redirect after a successful email confirmation
          }, 2000);
        } else {
          // If there's an error with confirmation
          setStatus(data.error || 'Failed to confirm email.');
        }
      } catch (error) {
        // Log the error and set the error message
        console.error('Error confirming email:', error);
        setStatus('An error occurred while confirming your email.');
      } finally {
        setLoading(false);  // Stop loading once the process is complete
      }
    };

    confirmEmail();  // Call email confirmation API once token and id are available
  }, [token, id, router]);  // Trigger when token, id, or router changes

  // If loading, display a loading message
  if (loading) return <p>Loading...</p>;

  // Display the status message once the API response is received
  return (
    <div className="w-full mb-16 pt-8 md:mb-40 px-6 md:px-20">
      <div className="titles">
        <span style={{ fontFamily: "'Druk Wide Trial'" }} className="font-black">
          CONFIRM
        </span>
        <span className="italic font-bold">EMAIL</span>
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
        STATUS
      </span>

      <div className="bg-[--green] px-0.5 py-0.5">
        <div className="flex items-center justify-between bg-black rounded-full px-2 py-2">
          <input
            type="text"
            className="flex-1 bg-black text-white outline-none px-4 text-2xl sm:text-base"
            value={status}
            disabled
          />
          <div className="w-12 h-12 bg-[--purple] rounded-full"></div>
        </div>
      </div>
      <br />

      <div className="flex justify-center mt-8">
        <span className="font-bold text-xl text-white">{status}</span>
      </div>
    </div>
  );
};

export default ConfirmEmail;
