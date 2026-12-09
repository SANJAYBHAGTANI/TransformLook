import './about.css';
import product from '../../../images/product.jpg';
import hygnic from '../../../images/hyganic.jpg';
import stylish from '../../../images/expert.png';
import prosnal from '../../../images/care.jpg';
import relaxing from '../../../images/relex.webp';


function About() {
  return (
    <section className='aboutUS'>
        <div className="OURWORKK" id='about1'>
            <div className="logo">
                <img src={product} alt=""/>
            </div>
            <div className="text">
                <h4>Premium Products</h4>
                <p>we use 100% original and trusted products.</p>
            </div>
        </div>
        <div className="OURWORKK" id='about2'>
            <div className="logo">
                <img src={hygnic} alt=""/>
            </div>
            <div className="text">
                <h4>Hyganic & Safety</h4>
                <p>High standards of clearness & safety.</p>
            </div>
        </div>
        <div className="OURWORKK" id='about3'>
            <div className="logo">
                <img src={stylish} alt=""/>
            </div>
            <div className="text">
                <h4>Expert stylists</h4>
                <p>Trained professionals for every style</p>
            </div>
        </div>
        <div className="OURWORKK" id='about4'>
            <div className="logo">
                <img src={prosnal} alt=""/>
            </div>
            <div className="text">
                <h4>Prasonalised Care</h4>
                <p>Customized services just for you.</p>
            </div>
        </div>
        <div className="OURWORKK" id='about5'>
            <div className="logo">
                <img src={relaxing} alt=""/>
            </div>
            <div className="text">
                <h4>relaxing Ambience</h4>
                <p>Luxury environment for your comfort.</p>
            </div>
        </div>
    </section>
  )
}

export default About;