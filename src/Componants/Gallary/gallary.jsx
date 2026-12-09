import './gallary.css';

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
            <img src="/images/havyBride.jpg" alt="Wavy Hair Styling" />
          </div>

          <div className="galleryCard">
            <img src="/images/havycouple.jpg" alt="Bridal Makeup Look" />
          </div>

          <div className="galleryCard">
            <img src="/images/havyGroom.jpg" alt="Sleek Straight Hair" />
          </div>

          <div className="galleryCard">
            <img src="/images/havystyle.jpg" alt="Blonde Waves" />
          </div>

          <div className="galleryCard">
            <img src="/images/havyshave.jpg" alt="Glam Makeup" />
          </div>

          <div className="galleryCard">
            <img src="/images/havyStright.jpg" alt="Red Nail Art" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;