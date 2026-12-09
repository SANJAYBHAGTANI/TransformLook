import { useState } from 'react';
import './Modal.css';
import user1 from '../../../images/user1.avif';
import user2 from '../../../images/user2.avif';
import user3 from '../../../images/user3.jpg';
import user4 from '../../../images/user4.avif';

const Modal = ({
  showBookingOnly = false,
  setShowBookingOnly = () => {},
  ScrollButton,
  onExploreServices,
}) => {
  const [showServiceOnly, setShowServiceOnly] = useState(false);

  const handleAppointmentClick = () => {
    setShowBookingOnly(true);
  };

  const handleServiceClick = () => {
    setShowServiceOnly(true);
    if (ScrollButton) {
      ScrollButton('Services');
    }
    if (onExploreServices) {
      onExploreServices();
    }
  };

  return (
    <div className={`MainSection ${showBookingOnly ? 'hideModalOnly' : ''}`} id='Home'>
      <h4 className='TextTheme'>LOOK GOOD, FEEL BEAUTIFUL.</h4>
      <h1 className='HeadingTheme'>beauty that<br /> makes you shine⟡˚♡</h1>
      <p className='pTagTheme'>experience premium salon & spa services in a luxurious and relaxing environment.</p>
      <div className="buttonPannel">
        <button
          type="button"
          className={showBookingOnly ? "ModalAppointment active" : "ModalAppointment"}
          onClick={handleAppointmentClick}
        >
          BOOK APPOINTMENT
        </button>

        <button
          type="button"
          className={showServiceOnly ? "services active" : "services"}
          onClick={handleServiceClick}
        >
          Explore Service ⮕
        </button>
      </div>
      <div className="userReview">
        <div className="userimage">
          <img src={user1} alt="user1" />
          <img src={user2} alt="user2" />
          <img src={user3} alt="user3" />
          <img src={user4} alt="user4" />
        </div>
        <div className="userResponce">
          <h4>Trusted by 4000+ Happy Clients</h4>
        </div>
      </div>
      <h4 className="experience"><strong>♛</strong><p>14+ Year experience</p></h4>
    </div>
  );
};

export default Modal;