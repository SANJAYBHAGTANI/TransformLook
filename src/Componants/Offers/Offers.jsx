import './Offers.css';
import relex3Img from '../../../images/relex3.jpg';
import relaxImg from '../../../images/relax.jpg';
import replx2Img from '../../../images/replx2.jpg';


function AboutOffer({ onClaimOffer }) {
  return (
    <div className="pageWrapper">
      <section className="offerBanner" id="Offers">
        <div className="offerLeft">
          <div className="offerText">
            <span className="offerTag">New Client Special Offer!</span>
            <h2 className="offerTitle">Get 20% OFF On Your First Visit</h2>
            <button
              type="button"
              className="claimBtn"
              onClick={onClaimOffer}
            >
              CLAIM OFFER NOW &rarr;
            </button>
          </div>
        </div>

        <div className="countdownBox">
          <div className="timeCard">
            <strong>05</strong>
            <span>Days</span>
          </div>
          <div className="timeCard">
            <strong>12</strong>
            <span>Hours</span>
          </div>
          <div className="timeCard">
            <strong>45</strong>
            <span>Minutes</span>
          </div>
          <div className="timeCard">
            <strong>30</strong>
            <span>Seconds</span>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN SECTION: GALLERY + ABOUT US + WHY CHOOSE US */}
      <section className="aboutSection" id="AboutID">
        {/* LEFT GALLERY */}
        <div className="galleryGrid">
          <div className="galleryMain">
            <img src={relex3Img} alt="Bellaura Beauty Salon" />
            <div className="relaxBadge">
              <span className="badgeIcon">&#10047;</span>
              <p>Relax<br />Refresh<br />Rejuvenate</p>
            </div>
          </div>

          <div className="gallerySide">
            <div className="sidePhoto">
              <img src={relaxImg} alt="Skin Care Treat" />
            </div>
            <div className="sidePhoto">
              <img src={replx2Img} alt="Hair Styling" />
            </div>
          </div>
        </div>

        {/* MIDDLE: ABOUT US */}
        <div className="aboutContent">
          <span className="sectionEyebrow">ABOUT US</span>
          <h2>
            Where Beauty <br />
            Meets <span>Excellence</span>
          </h2>
          <p className="aboutDesc">
            At Bellaura Beauty Salon, we believe beauty is more than just looks &ndash;
            it&apos;s about confidence, self-care, and feeling your best every day.
          </p>

          <ul className="featureList">
            <li>&#10003; Luxurious &amp; relaxing environment</li>
            <li>&#10003; Experienced &amp; certified professionals</li>
            <li>&#10003; Personalized beauty solutions</li>
            <li>&#10003; Affordable pricing with best results</li>
          </ul>

          {/* <button type="button" className="readMoreBtn">READ MORE ABOUT US &rarr;</button> */}
        </div>

        {/* RIGHT: WHY CHOOSE US */}
        <div className="whyChooseUs">
          <span className="sectionEyebrow">WHY CHOOSE US</span>

          <div className="reasonItem">
            <div className="reasonIcon">&#9670;</div>
            <div>
              <h4>Premium Quality</h4>
              <p>We use top quality products for the best results.</p>
            </div>
          </div>

          <div className="reasonItem">
            <div className="reasonIcon">&#9986;</div>
            <div>
              <h4>Expert Stylists</h4>
              <p>Our team is trained, skilled and passionate.</p>
            </div>
          </div>

          <div className="reasonItem">
            <div className="reasonIcon">&#10048;</div>
            <div>
              <h4>Customer Satisfaction</h4>
              <p>We prioritize your satisfaction above everything.</p>
            </div>
          </div>

          <div className="reasonItem">
            <div className="reasonIcon">&#128197;</div>
            <div>
              <h4>Easy Booking</h4>
              <p>Book your appointment easily online or by phone.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutOffer;