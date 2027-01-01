import React, { useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import AboutMe from './AboutMe.jsx';
import Skills from './Skills.jsx';
import Projects from './Projects.jsx';
import WorkExperience from './WorkExp&Cert.jsx';
import ContactInfo from './ContactDetails.jsx';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState(null);
  const [closing, setClosing] = useState(false);

  const toggleMenu = () => {
    if (menuOpen) {
      setClosing(true);
      setTimeout(() => {
        setMenuOpen(false);
        setClosing(false);
      }, 500); // Matches duration with the `fadeOutMenu` animation
    } else {
      setMenuOpen(true);
      setActiveComponent(null); // Reset active component when toggling the menu
    }
  };

  const handleComponentDisplay = (componentName) => {
    setActiveComponent(componentName); // Set the clicked component to be displayed
  };

  const closeComponent = () => {
    setActiveComponent(null); // Close active component and return to the menu
  };

  return (
    <div>
      <nav className="bg-transparent absolute top-0 left-0 w-full z-10 sm:ml-5px md:ml-0">
        <div className="container mx-auto flex items-center justify-start px-6 py-4">
          <div className="flex items-center bg-black h-10 ml-[250px] md:ml-0">
            {/* Menu Icon */}
            <div
              className="text-red-500 text-[18px] ml-[150px] cursor-pointer"
              onClick={toggleMenu}
            >
              ☰
            </div>
            <div className="text-white font-bold text-[18px] tracking-widest ml-2">
              Satish
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Menu with Animation */}
      {menuOpen && !activeComponent && (
        <div
          className={`fixed top-0 left-0 w-full h-full bg-black text-white p-8 z-20 transition-opacity duration-700 ease-in-out ${
            closing ? 'animate-fadeOutMenu' : 'animate-fadeInMenu'
          }`}
        >
          <div className="flex justify-end">
            <IoMdClose
              className="text-white hover:text-red-500 text-[30px] cursor-pointer"
              onClick={toggleMenu}
            />
          </div>

          {/* Menu Items with Animation */}
          <ul className="space-y-6 text-lg flex flex-col justify-center items-center h-full">
            {['about', 'skills', 'projects', 'workExperience', 'contact'].map(
              (item, index) => (
                <li
                  key={item}
                  onClick={() => handleComponentDisplay(item)}
                  className={`hover:text-red-500 cursor-pointer relative transition-all duration-300 hover-animate hover-underline opacity-0 animate-fadeInItem delay-${index * 200}`}
                >
                  {item.charAt(0).toUpperCase() +
                    item.slice(1).replace(/([A-Z])/g, ' $1')}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-red-500 transition-all duration-300 hover:w-full"></span>
                </li>
              )
            )}
          </ul>
        </div>
      )}

      {/* Render Selected Component in Full-Screen (100vh) with Animation */}
      {activeComponent && (
        <div className="fixed top-0 left-0 w-full h-full bg-black text-white p-6 animate-fadeInComponent transition-opacity duration-700 ease-in-out z-20">
          {/* Close Icon for Component */}
          <div className="flex justify-end">
            <IoMdClose
              className="text-white hover:text-red-500 text-[30px] cursor-pointer"
              onClick={closeComponent}
            />
          </div>

          {/* Conditional Rendering Based on Active Component */}
          {activeComponent === 'about' && (
            <div className="animate-fadeInContent transition-opacity duration-700">
              <AboutMe />
            </div>
          )}
          {activeComponent === 'skills' && (
            <div className="animate-fadeInContent transition-opacity duration-700">
              <Skills />
            </div>
          )}
          {activeComponent === 'projects' && (
            <div className="animate-fadeInContent transition-opacity duration-700">
              <Projects />
            </div>
          )}
          {activeComponent === 'workExperience' && (
            <div className="animate-fadeInContent transition-opacity duration-700">
              <WorkExperience />
            </div>
          )}
          {activeComponent === 'contact' && (
            <div className="animate-fadeInContent transition-opacity duration-700">
              <ContactInfo />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Navbar;