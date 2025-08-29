import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  const [userName, setUserName] = useState('Guest');
  const [userEmail, setUserEmail] = useState('N/A');

  useEffect(() => {
    // Retrieve user details from local storage when the component mounts
    const storedUserName = localStorage.getItem('userName');
    const storedUserEmail = localStorage.getItem('userEmail'); // FIX: Added logic to get email

    if (storedUserName) {
      setUserName(storedUserName);
    }

    if (storedUserEmail) {
      setUserEmail(storedUserEmail); // FIX: The setUserEmail function is now being called
    }
  }, []); // The empty dependency array ensures this runs only once on mount

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-12">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">Welcome, {userName}!</h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">This is your profile page. You can view and manage your account details here.</p>
        </div>
        <div className="flex flex-wrap -m-4">
          <div className="p-4 md:w-1/2 w-full mx-auto">
            <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
              <div className="p-6">
                <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">USER DETAILS</h2>
                <h1 className="title-font text-lg font-medium text-gray-900 mb-3">Your Account Information</h1>
                <p className="leading-relaxed mb-3"><strong>Name:</strong> {userName}</p>
                <p className="leading-relaxed mb-3"><strong>Email:</strong> {userEmail}</p> {/* This will now show the correct email */}
                <div className="flex items-center flex-wrap ">
                  <Link to="#" className="text-indigo-500 inline-flex items-center md:mb-2 lg:mb-0">Edit Profile
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="M12 5l7 7-7 7"></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;