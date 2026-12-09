import './works.css';
import product from '../../../images/4K+.jpg';
import hygnic from '../../../images/14+year.png';
import stylish from '../../../images/expertSTYLE.jpg';
import prosnal from '../../../images/service.webp';
import relaxing from '../../../images/all.jpg';

function About() {
  return (
    <section className="aboutwork">
      <div className="servicesData" id="work1">
        <div className="logo">
          <img src={product} alt="Premium Products" />
        </div>
        <div className="text">
          <h4>Premium Products</h4>
          <p>We use 100% original and trusted products.</p>
        </div>
      </div>

      <div className="servicesData" id="work2">
        <div className="logo">
          <img src={hygnic} alt="Hygienic & Safety" />
        </div>
        <div className="text">
          <h4>Hygienic &amp; Safety</h4>
          <p>High standards of cleanliness &amp; safety.</p>
        </div>
      </div>

      <div className="servicesData" id="work3">
        <div className="logo">
          <img src={stylish} alt="Expert Stylists" />
        </div>
        <div className="text">
          <h4>Expert Stylists</h4>
          <p>Trained professionals for every style.</p>
        </div>
      </div>

      <div className="servicesData" id="work4">
        <div className="logo">
          <img src={prosnal} alt="Personalised Care" />
        </div>
        <div className="text">
          <h4>Personalised Care</h4>
          <p>Customized services just for you.</p>
        </div>
      </div>

      <div className="servicesData" id="work5">
        <div className="logo">
          <img src={relaxing} alt="Relaxing Ambience" />
        </div>
        <div className="text">
          <h4>Relaxing Ambience</h4>
          <p>Luxury environment for your comfort.</p>
        </div>
      </div>
    </section>
  );
}

export default About;