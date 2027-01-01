import React from 'react';
import resume from '../assets/Resume.pdf';

const ContactDetails = () => {
  return (
    <section className="bg-black text-white min-h-screen flex flex-col items-center justify-center py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-5xl font-bold text-red-600 mb-12 opacity-0 animate-slideUp delay-100">
          Contact Details
        </h2>

        {/* Contact Info */}
        <div className="text-gray-300 mb-12 opacity-0 animate-slideUp delay-300">
          <p className="text-xl mb-2">Yettapu Satish Reddy</p>
          <p className="mb-2">
            Email: <a href="mailto:yettapusatishreddy@gmail.com" className="text-red-400 hover:underline">yettapusatishreddy@gmail.com</a>
          </p>
          <p className="mb-2">
            Phone: <a href="tel:+91 9390526524" className="text-red-400 hover:underline">+91 9390526524</a>
          </p>
          <p className="mb-2">
            LinkedIn: <a href="https://www.linkedin.com/in/satish-reddy" className="text-red-400 hover:underline" target="_blank" rel="noopener noreferrer">linkedin.com/in/satish-reddy</a>
          </p>
          <p className="mb-2">
            GitHub: <a href="https://github.com/satish-reddy" className="text-red-400 hover:underline" target="_blank" rel="noopener noreferrer">github.com/satish-reddy</a>
          </p>
        </div>

        {/* Resume Download Button */}
        <a
          href={resume} // Path updated to assets folder
          download="Satish_Reddy_Resume.pdf"  // Optional: Custom name for the downloaded file
          className="bg-red-600 text-white py-3 px-6 rounded-lg shadow-lg hover:bg-red-700 transition-colors duration-300 transform hover:scale-105 opacity-0 animate-slideUp delay-500"
        >
          Download Resume
        </a>
      </div>

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>
    </section>
  );
};

export default ContactDetails;
