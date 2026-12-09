import './gallary.css';

import havyBride from '../../../images/havyBride.jpg';
import havycouple from '../../../images/havycouple.jpg';
import havyGroom from '../../../images/havyGroom.jpg';
import havystyle from '../../../images/havystyle.jpg';
import havyshave from '../../../images/havyshave.jpg';
import havyStright from '../../../images/havyStright.jpg';


function Gallery() {
  return (
    <section className="gallerySection" id="Gallaryy">
      <div className="galleryTop">
        <div>
          <span className="galleryLabel">OUR GALLERY</span>
          <h2 className="galleryHeading">Look Our Recent Work</h2>
          <div className="galleryDivider">&#10087; &#10087;</div>
        </div>

        {/* <button type="button" className="viewGalleryBtn">
          VIEW FULL GALLERY
        </button> */}
      </div>

      <div className="galleryRowWrapper">
        

        <div className="galleryGridRow">
          <div className="galleryCard">
            <img src={havyBride} alt="Wavy Hair Styling" />
          </div>

          <div className="galleryCard">
            <img src={havycouple} alt="Bridal Makeup Look" />
          </div>

          <div className="galleryCard">
            <img src={havyGroom} alt="Sleek Straight Hair" />
          </div>

          <div className="galleryCard">
            <img src={havystyle} alt="Blonde Waves" />
          </div>

          <div className="galleryCard">
            <img src={havyshave} alt="Glam Makeup" />
          </div>

          <div className="galleryCard">
            <img src={havyStright} alt="Red Nail Art" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;