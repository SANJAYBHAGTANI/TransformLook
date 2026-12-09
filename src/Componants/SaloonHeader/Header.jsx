import './Header.css';
import logo from '../../../images/pinkLOGO.png';

function Header({
  ScrollButton = () => {},
  showBookingOnly = false,
  setShowBookingOnly = () => {},
  onCloseAllServices = () => {},
  activeSection = 'Home',
  setActiveSection = () => {},
}) {
  const handleClick = (section) => {
    onCloseAllServices();
    setShowBookingOnly(false);
    setActiveSection(section);
    ScrollButton(section);
  };

  const handleAppointmentClick = () => {
    onCloseAllServices();
    setActiveSection('Appointment');
    setShowBookingOnly(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="headerArea">
      <section className="logoPannel" onClick={() => handleClick('Home')}>
        <img src={logo} alt="saloonLogo" className="salooonLogo" />
      </section>

      <section className="linkPannel">
        <nav
          className={!showBookingOnly && activeSection === 'Home' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Home')}
        >
          Home
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Services' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Services')}
        >
          Services
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Offers' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Offers')}
        >
          Offers
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'AboutID' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('AboutID')}
        >
          About Us
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Gallaryy' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Gallaryy')}
        >
          Gallary
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Feedback' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Feedback')}
        >
          Feedback
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Blog' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Blog')}
        >
          Blog
        </nav>

        <nav
          className={!showBookingOnly && activeSection === 'Contact' ? 'navLink active' : 'navLink'}
          onClick={() => handleClick('Contact')}
        >
          Contact
        </nav>
      </section>

      <section className="contact">
        <div className="callLogo">
          <p>📞</p>
        </div>
        <div className="callText">
          <p>Call Us Now</p>
          <p>+91 89XX6138XX</p>
        </div>
      </section>

      <section
        className={showBookingOnly || activeSection === 'Appointment' ? 'Appointment active' : 'Appointment'}
        onClick={handleAppointmentClick}
      >
        <h3>Book Appointment</h3>
      </section>
    </header>
  );
}

export default Header;