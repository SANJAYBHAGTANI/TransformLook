import './service.css';

import hair from '../../../images/hairCutMAN.jpg';
import color from '../../../images/hairCOLOR.jpg';
import facial from '../../../images/facial.jpg';
import HairSPA from '../../../images/hairSPA.jpg';
import hairTret from '../../../images/hairTretment.jpg';
import manicure from '../../../images/manicureMAN.jpg';
import groom from '../../../images/mackupGROOM.webp';

function Service({ onOpenAllServices }) {
  return (
    <section className="sectionArea" id="Services">
      <h5>OUR SERVICES</h5>
      <div className="textButton">
        <h2>Pamper Yourself With Our Premium Services</h2>
        <button
          type="button"
          className="AllServices"
          onClick={onOpenAllServices}
        >
          View All Services ⮕
        </button>
      </div>

      <div className="servicePannel">
        <div className="service" id="pannel1">
          <img src={hair} alt="HairCut & Styling" />
          <h2>HairCut & Styling</h2>
          <p>Perfect Cuts & Perfect Styling For All Occasions</p>
          <h4>FROM ₹499</h4>
        </div>

        <div className="service" id="pannel2">
          <img src={color} alt="Hair Color" />
          <h2>Hair Color</h2>
          <p>Rich Shades & Glossy Finish For Every Style</p>
          <h4>FROM ₹1,499</h4>
        </div>

        <div className="service" id="pannel3">
          <img src={facial} alt="Skin Facial" />
          <h2>Skin Facial</h2>
          <p>Deep Cleansing & Radiant Glow For All Skin Types</p>
          <h4>FROM ₹999</h4>
        </div>

        <div className="service" id="pannel4">
          <img src={HairSPA} alt="Hair Spa" />
          <h2>Hair Spa</h2>
          <p>Nourishing Scalp Care & Silky Smooth Texture</p>
          <h4>FROM ₹1,199</h4>
        </div>

        <div className="service" id="pannel5">
          <img src={hairTret} alt="Hair Treatment" />
          <h2>Hair Treatment</h2>
          <p>Frizz Control, Keratin & Repair Therapy</p>
          <h4>FROM ₹2,999</h4>
        </div>

        <div className="service" id="pannel6">
          <img src={manicure} alt="Manicure & Grooming" />
          <h2>Manicure & Grooming</h2>
          <p>Clean Nail Care & Refreshing Grooming Sessions</p>
          <h4>FROM ₹799</h4>
        </div>

        <div className="service" id="pannel7">
          <img src={groom} alt="Bridal & Groom Styling" />
          <h2>Bridal & Groom Styling</h2>
          <p>Signature Wedding & Event Look Styling</p>
          <h4>FROM ₹3,499</h4>
        </div>
      </div>
    </section>
  );
}

export default Service;