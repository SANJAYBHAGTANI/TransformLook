import './thanks.css';
import poseSoot from '../../../images/PoseShoot.png';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import DoneSign from '../../../images/Success.lottie';

function ThanksPannel({ isVisible, onGoBack }) {
  return (
    <section className={`thankingPage ${isVisible ? 'activeThanks' : ''}`}>
      <div className="poseImage">
        <img src={poseSoot} alt="Salon Team" />
      </div>
      <div className="ThanksLabel">
        <div className="animationLogo">
          <DotLottieReact
            src={DoneSign}
            loop
            autoplay
          />
        </div>
        <div className="ActualThanks">
          <h1 className="ThanksHeading">Form Submitted Successfully!</h1>
          <p className="SubHeading">
            Thank you for reaching out to us. We will reply to you soon.
          </p>
          <button
            type="button"
            className="thanksLink"
            onClick={onGoBack}
          >
            ← Go Back
          </button>
        </div>
      </div>
    </section>
  );
}

export default ThanksPannel;