import React from 'react';

const BannerContent = ({ onButtonClick }) => {
  return (
    <div className="relative flex items-center justify-center h-[80vh] transition-opacity duration-500 ease-in-out">
      <div className="text-center text-white">
        <h2 className="text-red-500 text-lg font-semibold tracking-wide mb-4">HELLO, WORLD..!!</h2>
        <h1 className="text-5xl font-bold mb-4">I'm Satish Reddy</h1>
        <p className="text-lg font-medium mb-4">Java Developer | Frontend Developer | Fullstack Developer</p>
        <button 
          className="mt-4 px-6 py-2 border border-red-500 text-red-500 bg-black"
          onMouseOver={(e) => {
            e.target.style.border = "1px solid #ef4444"; 
            e.target.style.color = "#ef4444";
          }}
          onMouseOut={(e) => {
            e.target.style.border = "1px solid white"; 
            e.target.style.color = "white";
          }}
          onClick={onButtonClick} // Trigger component display on click
        >
          More About Me
        </button>
      </div>
    </div>
  );
};

export default BannerContent;
