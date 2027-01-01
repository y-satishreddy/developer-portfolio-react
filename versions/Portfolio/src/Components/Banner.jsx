import React from 'react';
import banner from '../assets/person1-banner.jpg';

export const Banner = ({ children }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <img
        src={banner}
        alt="Banner"
        className="absolute inset-0 object-cover w-full h-full"
      />
      {/* Optional dark overlay */}
      {/* <div className="absolute inset-0 bg-black opacity-70" /> */}

      {/* Container for child components with padding and flex layout */}
      <div className="relative z-10 flex flex-col justify-between h-full p-4 md:p-8 lg:p-12">
        {children}
      </div>
    </div>
  );
};
