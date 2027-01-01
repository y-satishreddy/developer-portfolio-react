import React from 'react';

function Skills() {
  return (
    <section id="skills" className="bg-black text-white min-h-screen flex items-center justify-center py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-red-500 mb-6 tracking-widest opacity-0 animate-slideUp delay-100">
            My Skills
          </h2>

          {/* Subheading */}
          <p className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-12 opacity-0 animate-slideUp delay-200">
            I have a diverse skill set that spans across frontend, backend, and DevOps technologies. I’m passionate about delivering high-quality, performant, and user-centric applications.
          </p>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Frontend Skill */}
            <div className="group bg-gray-900 p-6 sm:p-8 rounded-lg shadow-lg transition-transform duration-500 hover:scale-105 opacity-0 animate-slideUp delay-300">
              <div className="text-5xl md:text-6xl mb-4 text-red-500 group-hover:text-white transition-colors duration-300">
                🖥️
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors duration-300">
                Frontend Development
              </h3>
              <p className="text-sm md:text-base">
                Creating interactive and visually appealing user interfaces using <span className="text-red-500">React.js, HTML5, CSS3, Tailwind CSS,</span> and <span className="text-red-500">JavaScript.</span>
              </p>
            </div>

            {/* Backend Skill */}
            <div className="group bg-gray-900 p-6 sm:p-8 rounded-lg shadow-lg transition-transform duration-500 hover:scale-105 opacity-0 animate-slideUp delay-400">
              <div className="text-5xl md:text-6xl mb-4 text-red-500 group-hover:text-white transition-colors duration-300">
                💻
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors duration-300">
                Backend Development
              </h3>
              <p className="text-sm md:text-base">
                Building scalable backend systems with <span className="text-red-500">Java, Spring, Spring Boot, Microservices</span> and managing data using <span className="text-red-500">MySQL</span> and other databases.
              </p>
            </div>

            {/* DevOps Skill */}
            <div className="group bg-gray-900 p-6 sm:p-8 rounded-lg shadow-lg transition-transform duration-500 hover:scale-105 opacity-0 animate-slideUp delay-500">
              <div className="text-5xl md:text-6xl mb-4 text-red-500 group-hover:text-white transition-colors duration-300">
                🚀
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors duration-300">
                AWS & Version Control
              </h3>
              <p className="text-sm md:text-base">
                Experience in Application deployment in <span className="text-red-500"></span><span className="text-red-500">AWS</span> and Experience in <span className="text-red-500">Git</span> for version control.
              </p>
            </div>
          </div>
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

        .delay-200 {
          animation-delay: 0.2s;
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
      `}</style>
    </section>
  );
}

export default Skills;
