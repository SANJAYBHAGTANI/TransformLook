// import React from "react";
import "./footer.css";

const blogData = [
  {
    id: 1,
    month: "Sep",
    day: "20",
    year: "2026",
    title: "Top 5 Hair Care Tips For Healthy Hair",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    month: "Sep",
    day: "18",
    year: "2026",
    title: "How To Choose The Right Hair Color",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    month: "Sep",
    day: "25",
    year: "2026",
    title: "Skincare Routine For Glowing Skin",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    month: "Nov",
    day: "12",
    year: "2026",
    title: "Benefits Of Regular Facial Treatments",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80",
  },
];

const BlogFooter = ({ showBookingOnly = false, setShowBookingOnly = () => {} }) => {
  const handleAppointmentClick = () => {
    setShowBookingOnly(true);
  }
  return (
      <div className={`bf-wrapper ${showBookingOnly ? "hideFooterOnly" : ""}`}>      
      <section className="blog-section" id="Blog">
        <div className="blog-header">
          <div>
            <span className="blog-subtitle">FROM OUR BLOG</span>
            <h2 className="blog-title">Beauty Tips & Latest Updates</h2>
          </div>
          {/* <button className="view-all-btn">VIEW ALL ARTICLES</button> */}
        </div>

        <div className="blog-grid">
          {blogData.map((item) => (
            <div key={item.id} className="blog-card">
              <img src={item.image} alt={item.title} className="blog-card-img" />
              <div className="blog-card-overlay"></div>

              <div className="date-badge">
                <span className="date-month">{item.month}</span>
                <span className="date-day">{item.day}</span>
                <span className="date-year">{item.year}</span>
              </div>

              <div className="blog-card-content">
                <h3>{item.title}</h3>
                
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-container" id="Contact">
        <div className="cta-banner">
          <div className="cta-left">
            <div className="cta-icon">📅</div>
            <div>
              <h3>Ready To Transform Yourself?</h3>
              <p>Book your appointment now and get pampered by our experts.</p>
            </div>
          </div>

          <div className="cta-right">
            <button
              type="button"
              className={showBookingOnly ? "cta-btn-white active" : "cta-btn-white"}
              onClick={handleAppointmentClick}
            >
              BOOK APPOINTMENT
            </button>

            <div className="cta-divider"></div>
            <a  href="#89XX6138XX" className="cta-btn-white">CALL US NOW 📞</a>
          </div>
        </div>
      </section>

      <footer className="salon-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <span><img src="./images/pinkLOGO.png" alt="" className="logo-icon" /></span>
            </div>
            <p className="brand-desc">
              We provide premium salon & spa services with a luxurious experience.
            </p>
            <div className="social-links">
              <a href="#fb" className="social-circle">f</a>
              <a href="#ig" className="social-circle">ig</a>
              <a href="#yt" className="social-circle">▶</a>
              <a href="#pt" className="social-circle">p</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>QUICK LINKS</h4>
            <ul>
              <li><span>›</span> Home</li>
              <li><span>›</span> About Us</li>
              <li><span>›</span> Services</li>
              <li><span>›</span> Stylists</li>
              <li><span>›</span> Gallery</li>
              <li><span>›</span> Offers</li>
              <li><span>›</span> Blog</li>
              <li><span>›</span> Contact</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>OUR SERVICES</h4>
            <ul>
              <li><span>›</span> Hair Services</li>
              <li><span>›</span> Skin Care</li>
              <li><span>›</span> Nail Care</li>
              <li><span>›</span> Makeup</li>
              <li><span>›</span> Spa & Massage</li>
              <li><span>›</span> Bridal Services</li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h4>CONTACT US</h4>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <span>+91 89XX6138XX</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <span>hello@Transformsalon.com</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>123 Beauty Street,<br />Location, 306XX3, India</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕒</span>
              <span>Mon - Sat: 11:30 AM - 11:00 PM<br />Sunday: Closed</span>
            </div>
          </div>

          <div className="footer-col newsletter-col">
            <h4>NEWSLETTER</h4>
            <p>Subscribe to get special offers and beauty tips.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit">↗</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 The Transform Look. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span>|</span>
            <a href="#terms">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogFooter;