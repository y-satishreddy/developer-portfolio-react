import React from 'react';

const WorkExperience = () => {
  return (
    <section className="bg-black text-white min-h-screen flex flex-col items-center py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold text-red-600 mb-12 text-center animate-fadeIn animate-delay-1000">
          Work Experience
        </h2>

        <div className="flex flex-wrap justify-center gap-12">
          {/* Work Experience Item 1 */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md transform animate-fadeIn animate-delay-1500 hover:shadow-2xl hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold text-red-400 mb-2">Jr. Full Stack Developer</h3>
            <p className="text-gray-400 mb-1">EXCELR, Hyderabad</p>
            <p className="text-gray-500 mb-4">July 2023 - June 2024</p>
            
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Developed and maintained enterprise Java applications, following Agile practices and working across the 
              SDLC. </li>
              <li>Debugged and fixed bugs in complex systems while coordinating with QA to resolve issues. </li>
              <li>Implemented RESTful services and contributed to frontend UI development using React.js.</li>
              <li>Worked with relational databases, ensuring data integrity and performance optimization.</li>
            </ul>
          </div>

          {/* Work Experience Item 2 */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md transform animate-fadeIn animate-delay-2000 hover:shadow-2xl hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold text-red-400 mb-2">Intern FullStack</h3>
            <p className="text-gray-400 mb-1">EXCELR, Hyderabad</p>
            <p className="text-gray-500 mb-4">April 2023 - July 2023</p>
            <p className="text-gray-300 mb-4">
              Independently developed a basic CRUD application using Spring Boot (backend), MySQL (database), RESTful APIs, and React.js (frontend). Designed backend architecture integrated with MySQL and developed RESTful APIs for CRUD operations and frontend-backend communication.
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>Designed and implemented backend architecture integrated with MySQL database.</li>
              <li>Developed RESTful APIs for CRUD operations and frontend-backend communication.</li>
            </ul>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        .animate-delay-1000 {
          animation-delay: 1s;
        }

        .animate-delay-1500 {
          animation-delay: 1.5s;
        }

        .animate-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default WorkExperience;
