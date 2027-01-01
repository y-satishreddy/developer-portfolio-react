import React from 'react';

function AboutMe() {
  return (
    <section
      id="about"
      className="bg-black text-white h-screen flex items-center justify-center px-4 md:px-8 lg:px-16"
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-red-500 mb-4 tracking-wide animate-fadeIn delay-200">
            About Me
          </h2>

          {/* Description */}
          <p className="text-base md:text-lg leading-relaxed max-w-4xl mb-12 opacity-100 animate-fadeIn delay-400">
            Hello! I’m <span className="text-red-500 font-semibold">Satish Reddy</span>, a passionate Full-Stack Developer
            with experience in building web applications that solve real-world problems. I specialize in frontend and
            backend technologies, including <span className="text-red-500">React.js, Java, Spring Boot</span>, and
            creating intuitive and scalable web solutions. I love to explore new technologies and apply them to deliver
            optimized solutions.
          </p>

          {/* Skills Section */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <div className="group w-full sm:w-80 md:w-60 bg-gray-900 p-6 rounded-lg shadow-lg transform opacity-0 scale-95 transition-all duration-500 delay-600 hover:scale-105 animate-fadeInUp">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-red-500">
                Frontend Development
              </h3>
              <p className="text-sm md:text-base">
                Expert in creating responsive and interactive user interfaces with HTML, CSS, JavaScript, React.js, and
                Angular.
              </p>
            </div>

            <div className="group w-full sm:w-80 md:w-60 bg-gray-900 p-6 rounded-lg shadow-lg transform opacity-0 scale-95 transition-all duration-500 delay-800 hover:scale-105 animate-fadeInUp">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-red-500">
                Backend Development
              </h3>
              <p className="text-sm md:text-base">
                Proficient in building robust backend systems using Java, Spring Boot, and MySQL for high-performing applications.
              </p>
            </div>

            <div className="group w-full sm:w-80 md:w-60 bg-gray-900 p-6 rounded-lg shadow-lg transform opacity-0 scale-95 transition-all duration-500 delay-1000 hover:scale-105 animate-fadeInUp">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-white group-hover:text-red-500">
                DevOps & Version Control
              </h3>
              <p className="text-sm md:text-base">
                Skilled in Git for version control and Docker for efficient containerization and deployment processes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
