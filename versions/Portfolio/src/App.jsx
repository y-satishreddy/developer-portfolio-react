import './App.css';
import { useState } from 'react'; // Import useState
import Navbar from './Components/Navbar.jsx';
import { Banner } from './Components/Banner.jsx';
import BannerContent from './Components/BannerContent.jsx';
import Footer from './Components/Footer.jsx';
import AboutMe from './Components/AboutMe.jsx';
import Skills from './Components/Skills.jsx';
import Projects from './Components/Projects.jsx';
import WorkExperienceAndCertifications from './Components/WorkExp&Cert.jsx';
import ContactDetails from './Components/ContactDetails.jsx';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

function App() {
  const [showComponents, setShowComponents] = useState(false); // State to control visibility of components
  const [bannerVisible, setBannerVisible] = useState(true); // State to control banner visibility

  const handleShowComponents = () => {
    setBannerVisible(false); // Hide the entire banner (Navbar + Footer + BannerContent)
    setTimeout(() => setShowComponents(true), 500); // Delay showing components to sync with banner fade-out
  };

  const handleReturnHome = () => {
    setShowComponents(false); // Hide components first
    setTimeout(() => setBannerVisible(true), 500); // Delay re-showing the banner to sync with components fade-out
  };

  return (
    <div>
      {/* Transition Group for the Banner */}
      <TransitionGroup>
        {bannerVisible && (
          <CSSTransition
            in={bannerVisible}
            timeout={500}
            classNames="fade-banner"
            unmountOnExit
          >
            <Banner>
              <Navbar />
              <BannerContent 
                onButtonClick={handleShowComponents} 
              />
              <Footer />
            </Banner>
          </CSSTransition>
        )}
      </TransitionGroup>

      {/* Transition for Components (AboutMe, Skills, etc.) */}
      <TransitionGroup>
        {showComponents && (
          <CSSTransition
            in={showComponents}
            timeout={500}
            classNames="fade"
            unmountOnExit
          >
            <div className="relative transition-all duration-500 ease-in-out">
              <AboutMe />
              <Skills />
              <Projects />
              <WorkExperienceAndCertifications />
              <ContactDetails />
              
              {/* Cross icon should be fixed, so it stays visible when scrolling */}
              <button 
                className="fixed top-4 right-4 text-white text-xl z-50"
                onClick={handleReturnHome}
              >
                ×
              </button>
            </div>
          </CSSTransition>
        )}
      </TransitionGroup>
    </div>
  );
}

export default App;
