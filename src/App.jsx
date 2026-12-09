import { useEffect, useRef, useState } from 'react';

import Header from './Componants/SaloonHeader/Header';
import Modal from './Componants/ModalPage/Modal';
import About from './Componants/AboutUs/about';
import Service from './Componants/Services/service';
import Offers from './Componants/Offers/Offers';
import Works from './Componants/Works/works';
import Gallery from './Componants/Gallary/gallary';
import Feedback from './Componants/Feedback/feedback';
import Footer from './Componants/footer/footer';
import Booking from './Componants/BookingSection/booking';
import ThanksPannel from './Componants/Thanks/thanks';
import AllServices from './Componants/AllServices/AllServices';
import NewUser from './Componants/NewUser/newUser';

import './App.css';

const NAV_SECTION_IDS = [
  'Home',
  'Services',
  'Offers',
  'AboutID',
  'Gallaryy',
  'Feedback',
  'Blog',
  'Contact',
];

function App() {
  const [showBookingOnly, setShowBookingOnly] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [isAllServiceOpen, setIsAllServiceOpen] = useState(false);
  const [showLoginOnly, setShowLoginOnly] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  const isManualScrollingRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  useEffect(() => {
    if (showBookingOnly || showThanks || isAllServiceOpen || showLoginOnly) return;

    const handleScrollSpy = () => {
      if (isManualScrollingRef.current) return;

      const header = document.querySelector('.headerArea');
      const headerOffset = (header ? header.offsetHeight : 120) + 60;
      const scrollPos = window.scrollY + headerOffset;

      if (window.scrollY < 120) {
        setActiveSection('Home');
        return;
      }

      let currentId = 'Home';
      for (const id of NAV_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentId = id;
          break;
        }
      }

      setActiveSection(currentId);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [showBookingOnly, showThanks, isAllServiceOpen, showLoginOnly]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });
  }, []);

  useEffect(() => {
    if (showBookingOnly || showThanks || showLoginOnly) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
    }
  }, [showBookingOnly, showThanks, showLoginOnly]);

  useEffect(() => {
    return () => clearTimeout(scrollLockTimerRef.current);
  }, []);

  const ScrollAbout = (aboutPosition) => {
    const target = document.getElementById(aboutPosition);

    if (!target) return;

    const header = document.querySelector('.headerArea');
    const headerHeight = header ? header.offsetHeight : 0;
    const extraSpace = 0;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerHeight -
      extraSpace;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
  };

  const handleNavClick = (sectionId) => {
    const wasModalOpen = isAllServiceOpen;

    setIsAllServiceOpen(false);
    setShowBookingOnly(false);
    setShowThanks(false);
    setShowLoginOnly(false);
    setActiveSection(sectionId);

    isManualScrollingRef.current = true;
    clearTimeout(scrollLockTimerRef.current);

    requestAnimationFrame(() => {
      setTimeout(() => {
        ScrollAbout(sectionId);
      }, wasModalOpen ? 100 : 40);
    });

    scrollLockTimerRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 800);
  };

  const openBookingOnly = () => {
    setIsAllServiceOpen(false);
    setShowThanks(false);
    setShowLoginOnly(false);
    setShowBookingOnly(true);
  };

  const handleOpenLogin = () => {
    setIsAllServiceOpen(false);
    setShowBookingOnly(false);
    setShowThanks(false);
    setShowLoginOnly(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmitted = () => {
    setIsAllServiceOpen(false);
    setShowBookingOnly(false);
    setShowLoginOnly(false);
    setShowThanks(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    setIsAllServiceOpen(false);
    setShowThanks(false);
    setShowBookingOnly(false);
    setShowLoginOnly(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSelectServiceFromModal = () => {
    setIsAllServiceOpen(false);
    setShowThanks(false);
    setShowLoginOnly(false);
    setShowBookingOnly(true);
  };

  const isAnyOverlayActive = showBookingOnly || showThanks || showLoginOnly;

  return (
    <>
      <Header
        ScrollButton={handleNavClick}
        showBookingOnly={showBookingOnly}
        setShowBookingOnly={setShowBookingOnly}
        onCloseAllServices={() => setIsAllServiceOpen(false)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <div className={isAnyOverlayActive ? 'hideAllSections' : 'showAllSections'}>
        <Modal
          showBookingOnly={showBookingOnly}
          setShowBookingOnly={openBookingOnly}
          ScrollButton={handleNavClick}
        />

        <About />
        <Service onOpenAllServices={() => setIsAllServiceOpen(true)} />
        <Offers onClaimOffer={handleOpenLogin} />
        <Works />
        <Gallery />
        <Feedback />

        <Footer
          showBookingOnly={showBookingOnly}
          setShowBookingOnly={openBookingOnly}
        />
      </div>

      <Booking
        showBookingOnly={showBookingOnly && !showThanks && !showLoginOnly}
        onFormSubmit={handleFormSubmitted}
      />

      <ThanksPannel
        isVisible={showThanks && !showBookingOnly && !showLoginOnly}
        onGoBack={handleGoBack}
      />

      <AllServices
        isOpen={isAllServiceOpen}
        onClose={() => setIsAllServiceOpen(false)}
        onSelectService={handleSelectServiceFromModal}
      />

      {showLoginOnly && <NewUser onClose={handleGoBack} />}
    </>
  );
}

export default App;