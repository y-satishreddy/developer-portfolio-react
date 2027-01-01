import React, { useState, useEffect } from 'react';

const projects = [
  {
    title: ' E-commerce PayPal Integration (Backend Development)',
    stack: 'Spring Boot, Spring, Java, MySQL',
    description:
      ' Designed and developed the Merchant Server to manage payment transactions, process PayPal orders, and ensure secure communication between the buyer, merchant page, and PayPal’s API. Handled order creation, order capture, and managed PayPal’s REST API for order and transaction management. Integrated callback functionalities such as onApprove, onShippingAddressChange, and onShippingOptionsChange to handle order and payment updates dynamically. Implemented server-side logic to interact with PayPal’s Orders API for capturing orders after successful checkout. ',
    githubLink: 'https://github.com/y-satishreddy',
    // videoLink: Quiz, // Add a real video link or embed URL
  },
  {
    title: 'Placement Management System',
    stack: 'Spring Boot, ReactJS, MySQL',
    description:
      ' Developed a Spring Boot and ReactJS application to automate student placement processes for an edutech firm. The system allowed students to input academic details, skills, and preferences, matching them with relevant job opportunities. Implemented MySQL database for secure data storage. Achieved 50% reduction in manual effort for placement coordination. Enhanced student satisfaction with transparent tracking of placement status. Received positive feedback for efficiency and user friendliness.',
    githubLink: 'https://github.com/y-satishreddy',
    // videoLink: 'https://www.example.com/project-video', // Add a real video link or embed URL
  },
  {
    title: 'POFO Website Clone',
    stack: 'HTML, CSS, JavaScript',
    description:
      'Created a functional clone of the POFO website using HTML, CSS, and JavaScript. Implemented responsive design and interactive elements for a true-to-original user experience.',
    githubLink: 'https://github.com/y-satishreddy',
    // videoLink: 'https://www.example.com/project-video', // Add a real video link or embed URL
  },
];

const ProjectsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 10 seconds
  useEffect(() => {
    const slideInterval = setInterval(() => {
      nextSlide();
    }, 10000);

    return () => clearInterval(slideInterval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === projects.length - 1 ? 0 : prevSlide + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? projects.length - 1 : prevSlide - 1
    );
  };

  return (
    <section id="projects" className="bg-black text-white relative overflow-hidden p-4 h-screen">
      {/* Heading */}
      <div className="absolute top-0 left-0 right-0 text-center pt-8">
        <h2 className="text-4xl md:text-5xl font-bold text-red-500 opacity-0 animate-slideUp delay-100">Projects</h2>
      </div>

      {/* Carousel Container */}
      <div className="relative h-full pt-8">
        {/* Project Slides */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div key={index} className="min-w-full h-screen flex items-center justify-center">
              <div className="flex flex-col md:flex-row items-center justify-center h-full w-full p-4">
                {/* Left side - Project details */}
                <div className="md:w-1/2 w-full px-6 py-8 md:px-12 md:py-12 flex flex-col justify-center h-full text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-semibold mb-4 opacity-0 animate-slideUp delay-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-2 text-base md:text-lg opacity-0 animate-slideUp delay-400">
                    <strong>Tech Stack:</strong> {project.stack}
                  </p>
                  <p className="text-sm md:text-lg mb-6 opacity-0 animate-slideUp delay-500">{project.description}</p>
                  <a
                    href={project.githubLink}
                    className="text-blue-500 hover:text-blue-400 underline mb-6 opacity-0 animate-slideUp delay-600"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Repo
                  </a>
                </div>

                {/* Right side - Video */}
                <div className="md:w-1/2 w-full h-full flex items-center justify-center opacity-0 animate-slideUp delay-700">
                  <iframe
                    src={project.videoLink}
                    className="w-full h-60 md:h-96 max-w-lg"
                    title={project.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <button
          className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-black text-white p-3 text-bold text-[25px] rounded-full hover:text-red-500 transition-colors"
          onClick={prevSlide}
        >
          &larr;
        </button>
        <button
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-black text-white text-bold text-[25px] p-3 rounded-full hover:text-red-500 transition-colors"
          onClick={nextSlide}
        >
          &rarr;
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
          {projects.map((_, index) => (
            <span
              key={index}
              className={`cursor-pointer h-3 w-3 rounded-full bg-gray-300 ${currentSlide === index ? 'bg-blue-500' : ''}`}
              onClick={() => setCurrentSlide(index)}
            ></span>
          ))}
        </div>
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

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-500 {
          animation-delay: 0.5s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }

        .delay-700 {
          animation-delay: 0.7s;
        }
      `}</style>
    </section>
  );
};

export default ProjectsCarousel;
