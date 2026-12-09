import './feedback.css';

function Testimonials() {
  return (
    <section className="testimonialSection" id='Feedback'>
      <div className="testimonialHeader">
        <span className="testimonialLabel">OUR CLIENTS SAY</span>
        <h2 className="testimonialHeading">Trusted By Thousands Of Happy Clients</h2>
        <div className="testimonialDivider">&#10087; &#10087;</div>
      </div>

      <div className="testimonialGrid">
        <div className="reviewCard">
          <div className="quoteBadge">&ldquo;</div>

          <div className="reviewBody">
            <p className="reviewText">
              Amazing experience! The staff is so friendly and professional. I loved my haircut and
              the overall service.
            </p>
            <div className="clientName">&ndash; Sarah M.</div>
            <div className="starRating" aria-label="5 out of 5 stars">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </div>
          </div>

          <img src="./images/user4.avif" alt="Sarah M." className="clientAvatar" />
        </div>

        <div className="reviewCard">
          <div className="quoteBadge">&ldquo;</div>

          <div className="reviewBody">
            <p className="reviewText">
              Best salon in town! They understand exactly what you want. Highly recommended.
            </p>
            <div className="clientName">&ndash; Amanda L.</div>
            <div className="starRating" aria-label="5 out of 5 stars">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </div>
          </div>

          <img src="./images/user2.avif" alt="Amanda L." className="clientAvatar" />
        </div>

        <div className="reviewCard">
          <div className="quoteBadge">&ldquo;</div>

          <div className="reviewBody">
            <p className="reviewText">
              Very clean, relaxing and the results are always beyond my expectations.
            </p>
            <div className="clientName">&ndash; Priya S.</div>
            <div className="starRating" aria-label="5 out of 5 stars">
              &#9733;&#9733;&#9733;&#9733;&#9733;
            </div>
          </div>

          <img src="./images/user1.avif" alt="Priya S." className="clientAvatar" />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;