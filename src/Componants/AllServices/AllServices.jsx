import { useMemo, useState } from 'react';
import './AllServices.css';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80';

const SERVICES_DATA = [
  {
    id: 1,
    name: 'Classic Men Haircut & Styling',
    category: 'Men',
    price: '₹250',
    duration: '30 min',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80',
    desc: 'Precision scissor and clipper cut with blow-dry finish.',
  },
  {
    id: 2,
    name: 'Skin Fade & Undercut',
    category: 'Men',
    price: '₹300',
    duration: '35 min',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    desc: 'Clean gradient fade with sharp hairline detailing.',
  },
  {
    id: 3,
    name: 'Beard Trim & Shape',
    category: 'Men',
    price: '₹150',
    duration: '20 min',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
    desc: 'Balanced beard sculpting with razor line-up.',
  },
  {
    id: 4,
    name: 'Royal Hot Towel Shave',
    category: 'Men',
    price: '₹220',
    duration: '25 min',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
    desc: 'Warm towel prep, rich lather, and soothing aftershave.',
  },
  {
    id: 5,
    name: 'Men Beard Colour & Touch-Up',
    category: 'Men',
    price: '₹350',
    duration: '30 min',
    image: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=800&q=80',
    desc: 'Natural-looking ammonia-free beard tinting.',
  },
  {
    id: 6,
    name: 'Men Detox & Tan Clear Facial',
    category: 'Men',
    price: '₹900',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    desc: 'Deep pore cleansing and sun-tan removal for men.',
  },
  {
    id: 7,
    name: 'Men Charcoal & Oil Control Facial',
    category: 'Men',
    price: '₹1,100',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80',
    desc: 'Activated charcoal mask for excess oil and dullness.',
  },
  {
    id: 8,
    name: 'Men Head Massage & Hair Spa',
    category: 'Men',
    price: '₹750',
    duration: '40 min',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    desc: 'Relaxing acupressure scalp massage with nourishing mask.',
  },
  {
    id: 9,
    name: 'Women Layered & Step Haircut',
    category: 'Women',
    price: '₹550',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Bouncy layers and face-framing cut with styling.',
  },
  {
    id: 10,
    name: 'Feather & Butterfly Cut',
    category: 'Women',
    price: '₹650',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Voluminous soft layers for medium to long hair.',
  },
  {
    id: 11,
    name: 'Fruit & Glow Parlour Facial',
    category: 'Women',
    price: '₹850',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
    desc: 'Hydrating fruit enzymes for instant freshness.',
  },
  {
    id: 12,
    name: 'Diamond & Gold Radiance Facial',
    category: 'Women',
    price: '₹1,600',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
    desc: 'Brightening facial treatment for party-ready glow.',
  },
  {
    id: 13,
    name: 'De-Tan Pack (Face & Neck)',
    category: 'Women',
    price: '₹500',
    duration: '30 min',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80',
    desc: 'Gentle tan removal pack for even skin tone.',
  },
  {
    id: 14,
    name: 'Full Arms & Underarms Waxing',
    category: 'Women',
    price: '₹600',
    duration: '35 min',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80',
    desc: 'Smooth wax finish with post-wax calming gel.',
  },
  {
    id: 15,
    name: 'Full Legs Waxing',
    category: 'Women',
    price: '₹750',
    duration: '40 min',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    desc: 'Silky smooth legs with hygienic roll-on or cream wax.',
  },
  {
    id: 16,
    name: 'Classic Manicure & Pedicure',
    category: 'Women',
    price: '₹1,150',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    desc: 'Nail shaping, cuticle care, scrub, and relaxing foot soak.',
  },
  {
    id: 17,
    name: 'Eyebrow Threading & Upper Lip',
    category: 'Women',
    price: '₹120',
    duration: '15 min',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    desc: 'Clean shaping and smooth upper-lip threading.',
  },
  {
    id: 18,
    name: 'Gel Nail Extensions & Art',
    category: 'Women',
    price: '₹1,800',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
    desc: 'Glossy gel extensions with custom nail art design.',
  },
  {
    id: 19,
    name: 'HD Bridal Makeup & Hairdo',
    category: 'Bride',
    price: '₹14,000',
    duration: '150 min',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80',
    desc: 'Sweat-proof HD bridal base, lashes, and traditional bun.',
  },
  {
    id: 20,
    name: 'Airbrush Bridal Makeup',
    category: 'Bride',
    price: '₹18,500',
    duration: '160 min',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80',
    desc: 'Lightweight, long-wear airbrush finish for wedding day.',
  },
  {
    id: 21,
    name: 'Engagement & Reception Makeup',
    category: 'Bride',
    price: '₹9,500',
    duration: '110 min',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
    desc: 'Glamorous eye makeup, glowing skin, and styled hair.',
  },
  {
    id: 22,
    name: 'Haldi & Mehndi Festive Look',
    category: 'Bride',
    price: '₹5,500',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=800&q=80',
    desc: 'Fresh dewy look with floral or braid hair styling.',
  },
  {
    id: 23,
    name: 'Bridal Pre-Glow Polishing & Facial',
    category: 'Bride',
    price: '₹3,800',
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    desc: 'Full body scrub, polish, and bridal glow facial.',
  },
  {
    id: 24,
    name: 'Bridal Dupatta & Saree Draping',
    category: 'Bride',
    price: '₹1,500',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    desc: 'Neat pleating and secure pinning for lehenga or saree.',
  },
  {
    id: 25,
    name: 'Groom Wedding & Reception Styling',
    category: 'Groom',
    price: '₹3,200',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    desc: 'Sharpened haircut, beard grooming, and subtle matte skin prep.',
  },
  {
    id: 26,
    name: 'Groom Pre-Wedding Glow Facial',
    category: 'Groom',
    price: '₹1,500',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    desc: 'Deep hydration and tan removal before big ceremonies.',
  },
  {
    id: 27,
    name: 'Groom Royal Beard & Hair Set',
    category: 'Groom',
    price: '₹700',
    duration: '40 min',
    image: 'https://images.unsplash.com/photo-1534297635766-a262cdcb8ee4?auto=format&fit=crop&w=800&q=80',
    desc: 'Coordinated beard shaping and styled hair finish.',
  },
  {
    id: 28,
    name: 'Safa / Pagdi Tying Service',
    category: 'Groom',
    price: '₹600',
    duration: '25 min',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    desc: 'Traditional wedding safa or pagdi tying with neat folds.',
  },
  {
    id: 29,
    name: 'Groom Manicure & Pedicure',
    category: 'Groom',
    price: '₹1,100',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=800&q=80',
    desc: 'Clean nails, tan care, and foot relaxation for wedding events.',
  },
  {
    id: 30,
    name: 'Keratin Smoothening Treatment',
    category: 'Hair & Parlour',
    price: '₹4,500',
    duration: '150 min',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80',
    desc: 'Frizz control and straight, manageable shine.',
  },
  {
    id: 31,
    name: 'Botox Hair Repair Therapy',
    category: 'Hair & Parlour',
    price: '₹5,200',
    duration: '150 min',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    desc: 'Deep conditioning repair for dry, damaged, or coloured hair.',
  },
  {
    id: 32,
    name: 'Global Hair Colour',
    category: 'Hair & Parlour',
    price: '₹2,800',
    duration: '90 min',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Rich, uniform all-over hair shade with shine.',
  },
  {
    id: 33,
    name: 'Balayage & Fashion Highlights',
    category: 'Hair & Parlour',
    price: '₹4,200',
    duration: '135 min',
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80',
    desc: 'Dimension-rich sun-kissed or fashion streaks.',
  },
  {
    id: 34,
    name: 'Deep Nourishing Hair Spa',
    category: 'Hair & Parlour',
    price: '₹1,250',
    duration: '50 min',
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=800&q=80',
    desc: 'Steam therapy, hair mask, and stress-relief massage.',
  },
  {
    id: 35,
    name: 'Anti-Dandruff Scalp Treatment',
    category: 'Hair & Parlour',
    price: '₹1,400',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
    desc: 'Soothing scalp therapy to reduce flakes and irritation.',
  },
  {
    id: 36,
    name: 'Blowout & Party Hair Styling',
    category: 'Hair & Parlour',
    price: '₹800',
    duration: '35 min',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Voluminous curls, waves, or sleek blowout for events.',
  },
];

const CATEGORIES = ['All', 'Men', 'Women', 'Bride', 'Groom', 'Hair & Parlour'];

function AllService({ isOpen = false, onClose, onSelectService }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  if (!isOpen) return null;

  const handleBookClick = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="allServicesOverlay" onClick={onClose}>
      <div className="allServicesContainer" onClick={(e) => e.stopPropagation()}>
        <section className="servicesSection" id="AllServicesModal">
          <div className="servicesHeader">
            <button
              type="button"
              className="closeModalBtn"
              onClick={onClose}
              aria-label="Close services panel"
            >
              ✕
            </button>
            <span className="servicesTag">SALON, PARLOUR & BRIDAL STUDIO</span>
            <h2 className="servicesTitle">Our Complete Service Menu</h2>
            <p className="servicesSubtitle">
              36+ specialized grooming, hair, parlour, bridal, and groom treatments tailored for every occasion.
            </p>
          </div>

          <div className="servicesControls">
            <div className="categoryTabs">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`categoryBtn ${selectedCategory === category ? 'activeCategory' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <input
              type="text"
              className="serviceSearchInput"
              placeholder="Search haircut, facial, bridal, groom, spa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="servicesGrid">
            {filteredServices.map((service) => (
              <article key={service.id} className="serviceCard">
                <div className="serviceImageBox">
                  <img
                    src={service.image}
                    alt={service.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <span className="serviceBadge">{service.category}</span>
                  <span className="serviceDuration">{service.duration}</span>
                </div>

                <div className="serviceCardBody">
                  <h3 className="serviceName">{service.name}</h3>
                  <p className="serviceDesc">{service.desc}</p>

                  <div className="serviceCardFooter">
                    <span className="servicePrice">{service.price}</span>
                    <button
                      type="button"
                      className="serviceBookBtn"
                      onClick={() => handleBookClick(service.name)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="noServiceFound">
              <p>No matching service found for your filter.</p>
              <button
                type="button"
                className="resetFilterBtn"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AllService;