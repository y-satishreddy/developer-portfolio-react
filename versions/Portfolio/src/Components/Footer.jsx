import React from 'react';
import { FaHackerrank, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-4">
      <div className="container mx-auto flex justify-center space-x-6">
        <a
          href="https://www.hackerrank.com/profile/y_satishreddy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-2xl hover:text-gray-400 px-3"
        >
          <div className="rounded-full p-2 transition-all duration-300 hover:bg-white hover:text-black">
            <FaHackerrank size={24} />
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/satishreddy-y"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-2xl hover:text-gray-400 px-3"
        >
          <div className="rounded-full p-2 transition-all duration-300 hover:bg-white hover:text-black">
            <FaLinkedin size={24} />
          </div>
        </a>
        <a
          href="https://github.com/y-satishreddy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-2xl hover:text-gray-400 px-3"
        >
          <div className="rounded-full p-2 transition-all duration-300 hover:bg-white hover:text-black">
            <FaGithub size={24} />
          </div>
        </a>
        <a
          href="https://www.instagram.com/satish_05/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-2xl hover:text-gray-400"
        >
          <div className="rounded-full p-2 transition-all duration-300 hover:bg-white hover:text-black">
            <FaInstagram size={24} />
          </div>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
