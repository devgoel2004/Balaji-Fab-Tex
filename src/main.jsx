import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Factory,
  Layers3,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Truck,
  X,
} from 'lucide-react';
import logo from './assets/logo-transparent.png';
import logoLuxury from './assets/logo-luxury.png';
import './styles.css';

const businessPhone = '+91 9897525611';
const additionalPhone = '+91 98370 66828';
const whatsappNumber = '919690011021';
const businessAddress =
  'Agarsen Rd, near Sai Mandir, Market, Muradnagar, Ghaziabad, Uttar Pradesh 201206';
const mapUrl =
  'https://www.google.com/maps?query=Agarsen+Rd,+near+Sai+Mandir,+Market,+Muradnagar,+Ghaziabad,+Uttar+Pradesh+201206';

const collections = [
  {
    slug: 'bedsheets',
    title: 'Bedsheets',
    keyword: 'Bedsheet manufacturers',
    text: 'Printed designs and coordinated bedding for bedroom collections.',
    image: '/images/Bedsheets/Alankar.png',
    tag: 'Bedroom',
    products: [
      { name: 'Alankar', image: '/images/Bedsheets/Alankar.png' },
      { name: 'Black Cherry', image: '/images/Bedsheets/Black-Cherry.png' },
      { name: 'Gold Leaf', image: '/images/Bedsheets/Gold-Leaf.png' },
      { name: 'Gravity', image: '/images/Bedsheets/Gravity.png' },
      { name: 'Smooth', image: '/images/Bedsheets/Smooth.png' },
    ],
    description:
      'Explore bedsheet designs from Balaji Fab Tex, a home textile manufacturer based in Ghaziabad, India. Retailers, wholesalers and distributors can enquire directly for current designs, available sizes, wholesale pricing and bulk order details.',
  },
  {
    slug: 'sofa-covers',
    title: 'Sofa Covers',
    keyword: 'Sofa cover manufacturers',
    text: 'Living-room textile designs for home furnishing and retail assortments.',
    image: '/images/Sofa Covers/Chirag.webp',
    tag: 'Living room',
    products: [
      { name: 'Archie', image: '/images/Sofa Covers/Archie.png' },
      { name: 'Chirag', image: '/images/Sofa Covers/Chirag.webp' },
      { name: 'Rose', image: '/images/Sofa Covers/Rose.png' },
      { name: 'Sagun', image: '/images/Sofa Covers/Sagun.png' },
      { name: 'Charmis', image: '/images/Sofa Covers/Charmis.webp' },
      { name: 'Fronks', image: '/images/Sofa Covers/Fronks.webp' },
      { name: 'Seven Horses', image: '/images/Sofa Covers/Seven-Horses.webp' },
      { name: 'Magnet', image: '/images/Sofa Covers/Magnet.webp' },
      { name: 'Rajshree', image: '/images/Sofa Covers/Rajshree.webp' },
    ],
    description:
      'View sofa cover designs from Balaji Fab Tex, a Ghaziabad-based home textile manufacturer. Contact our team to confirm current designs, compatible sizes, wholesale pricing and availability for your store or distribution business.',
  },
  {
    slug: 'cushion-covers',
    title: 'Cushion Covers',
    keyword: 'Cushion cover manufacturers',
    text: 'Decorative cushion cover designs to complement home furnishing ranges.',
    image: '/images/Cusion Cover/introduction-cusion.webp',
    tag: 'Home accents',
    products: [
      { name: 'Bentely', image: '/images/Cusion Cover/Bentely.webp' },
      { name: 'Golden Dove', image: '/images/Cusion Cover/Golden-Dove.webp' },
      { name: 'Triangle', image: '/images/Cusion Cover/Triangle.webp' },
      { name: 'Crystal', image: '/images/Cusion Cover/Crystal.webp' },
      { name: 'Shagun', image: '/images/Cusion Cover/Shagun.webp' },
      { name: 'Heritage', image: '/images/Cusion Cover/Heritage.webp' },

    ],
    description:
      'Discover cushion cover designs by Balaji Fab Tex in Ghaziabad, India. Wholesalers and retailers can request current catalogue details, available designs, pricing and bulk order information directly from our team.',
  },
  {
    slug: 'doormats',
    title: 'Doormats',
    keyword: 'Doormat dealers',
    text: 'Useful everyday styles for home textile, homeware and furnishing buyers.',
    image: '/images/doormats.png',
    tag: 'Everyday essentials',
    products: [
      { name: 'Smart Mat', image: '/images/Doormats/Smart.webp' },
      { name: 'Brush Mat', image: '/images/Doormats/Brush.webp' },
      { name: 'PVC Net Mat', image: '/images/Doormats/PVC-Net.webp' },
      { name: 'Softy Mat', image: '/images/Doormats/Softy.webp' },
      { name: 'Glory Mat', image: '/images/Doormats/Glory.webp' },
      { name: 'Magic Mat', image: '/images/Doormats/Magic.webp' },


    ],
    description:
      'Ask Balaji Fab Tex about doormats for your homeware or furnishing assortment. We are based in Ghaziabad, India; contact us to check current designs, availability and wholesale order details.',
  },
  {
    slug: 'table-covers',
    title: 'Table Covers',
    keyword: 'Table cover manufacturers',
    text: 'Dining textile designs for retailers, distributors and bulk buyers.',
    image: '/images/table-covers.webp',
    tag: 'Dining',
    products: [
      { name: 'Seven Horses', image: '/images/Table Cover/Seven Horses.webp' },
      { name: 'Heritage', image: '/images/Table Cover/Heritage.webp' },
      { name: 'Octave', image: '/images/Table Cover/Octave.webp' },
      { name: 'Flora', image: '/images/Table Cover/Flora.webp' },
      { name: 'Shagun', image: '/images/Table Cover/Shagun.webp' },
      { name: 'Sparkle', image: '/images/Table Cover/Sparkle.webp' },
    ],
    description:
      'Explore table cover designs from Balaji Fab Tex in Ghaziabad. Contact us for the current range and to confirm table runner availability, product details and wholesale pricing for bulk orders.',
  },
];

function getEnquiryUrl(productName) {
  const message = productName
    ? `Hello Balaji Fab Tex! I am interested in ${productName}. Please share current wholesale pricing, availability and minimum order details.`
    : 'Hello Balaji Fab Tex! Please share your latest wholesale catalogue, pricing and bulk order details.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function phoneHref(phone) {
  return `tel:${phone.replaceAll(' ', '')}`;
}

function Header({ menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="utility-bar">
        <span>HOME TEXTILE MANUFACTURERS · GHAZIABAD, INDIA</span>
        <span className="utility-center">WHOLESALE · BULK ORDERS · RETAIL PARTNERS</span>
        <span className="utility-right">BUSINESS ENQUIRIES <span className="gold-dot">✦</span></span>
      </div>
      <header className="header">
        <a href="/" className="brand" aria-label="Balaji Fab Tex homepage">
          <img src={logo} alt="Balaji Fab Tex" />
        </a>
        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/#collections" onClick={closeMenu}>Products</a>
          <a href="/#about" onClick={closeMenu}>About Us</a>
          <a href="/#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="header-cta" href={getEnquiryUrl()} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> Request Catalogue
        </a>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}

function ProductCards({ items }) {
  return (
    <div className="collection-grid">
      {items.map((item, index) => (
        <article className="collection-card" key={item.slug}>
          <a className="collection-photo" href={`/products/${item.slug}/`} aria-label={`Explore ${item.title}`}>
            <img src={item.image} alt={`${item.title} by Balaji Fab Tex`} loading="lazy" />
            <span className="photo-tag">{item.tag}</span>
            <span className="photo-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="round-arrow"><ArrowUpRight /></span>
          </a>
          <div className="collection-details">
            <h3><a href={`/products/${item.slug}/`}>{item.title}</a></h3>
            <p>{item.text}</p>
            <a className="collection-explore" href={`/products/${item.slug}/`}>
              View collection <ArrowRight size={15} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function CatalogueCallout() {
  return (
    <section className="catalogue-section" id="catalogue">
      <div className="catalogue-image">
        <img src="/images/cushion-covers.jpg" alt="Home textile products styled in a living room" loading="lazy" />
      </div>
      <div className="catalogue-copy">
        <p className="eyebrow light">FOR WHOLESALERS & RETAILERS</p>
        <h2>Find the right range<br /><em>for your business.</em></h2>
        <p>Browse our product catalogue, then contact us for current wholesale prices, availability and bulk order information.</p>
        <div className="catalogue-actions">
          <a className="button-light" href={getEnquiryUrl()} target="_blank" rel="noreferrer">
            Request catalogue on WhatsApp <MessageCircle size={17} />
          </a>
          <a className="catalogue-whatsapp" href={getEnquiryUrl()} target="_blank" rel="noreferrer">
            Ask about wholesale pricing <ArrowUpRight size={16} />
          </a>
        </div>
        <span className="catalogue-note">Product details and availability are confirmed on enquiry.</span>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-photo">
        <img src="/images/about.jpg" alt="Home textile products in a welcoming living space" loading="lazy" />
        <div className="about-seal">BALAJI<br />FAB TEX</div>
      </div>
      <div className="about-text">
        <p className="eyebrow">ABOUT BALAJI FAB TEX <span className="eyebrow-line" /></p>
        <h2>A home textile partner<br /><em>for your business.</em></h2>
        <p>Based in Muradnagar, Ghaziabad, Balaji Fab Tex makes home furnishing products for buyers sourcing bedsheets, sofa covers and more. We work with wholesalers, retailers, distributors and bulk buyers looking for a direct business connection.</p>
        <div className="about-points">
          <div><Factory /><strong>Manufacturer-led sourcing</strong><span>Talk directly with our team</span></div>
          <div><Layers3 /><strong>Multiple product categories</strong><span>Build a range for your market</span></div>
        </div>
        <a href="/#contact" className="button-outline">Discuss a bulk order <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section section" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2>Let’s talk<br /><em>wholesale.</em></h2>
        <p>Ask about the catalogue, current pricing and product availability. We welcome enquiries from retailers, distributors and bulk buyers.</p>
      </div>
      <div className="contact-box">
        <span className="contact-label">BUSINESS ENQUIRIES</span>
        <a className="contact-whatsapp" href={getEnquiryUrl()} target="_blank" rel="noreferrer">
          <MessageCircle /> Request catalogue & pricing <ArrowUpRight className="contact-arrow" />
        </a>
        <div className="contact-meta">
          <div className="phone-list">
            <a href={phoneHref(businessPhone)}><Phone /> {businessPhone}</a>
            <a href={phoneHref(additionalPhone)}><Phone /> {additionalPhone}</a>
          </div>
          <a className="contact-location" href={mapUrl} target="_blank" rel="noreferrer">
            <MapPin /> {businessAddress}
          </a>
        </div>
        <span className="contact-hours"><Clock /> Monday–Saturday, 9am–7pm</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" aria-label="Balaji Fab Tex homepage"><img src={logoLuxury} alt="Balaji Fab Tex" /></a>
          <p>Home textiles for<br />wholesale partners.</p>
        </div>
        <div className="footer-nav">
          <div>
            <span>EXPLORE</span>
            <a href="/">Home</a>
            <a href="/#collections">Product collections</a>
            <a href="/#about">About us</a>
            <a href={getEnquiryUrl()} target="_blank" rel="noreferrer">Request catalogue on WhatsApp</a>
          </div>
          <div>
            <span>BUSINESS ENQUIRIES</span>
            <a href="/#contact">Contact our team</a>
            <a href={phoneHref(businessPhone)}>{businessPhone}</a>
            <a href={phoneHref(additionalPhone)}>{additionalPhone}</a>
            <a href={getEnquiryUrl()} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
          <div className="footer-business">
            <span>VISIT US</span>
            <a href={mapUrl} target="_blank" rel="noreferrer"><MapPin />{businessAddress}</a>
            <span className="footer-hours"><Clock /> Mon–Sat, 9am–7pm</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BALAJI FAB TEX. ALL RIGHTS RESERVED.</span>
        <span>HOME TEXTILE MANUFACTURER · GHAZIABAD, INDIA</span>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">HOME TEXTILE MANUFACTURER <span className="eyebrow-line" /></p>
          <h1 className="homepage-heading">Bedsheet &amp; Sofa<br />Cover Manufacturers<br /><em>in Ghaziabad, India</em></h1>
          <p className="hero-description">Balaji Fab Tex makes bedsheets, sofa covers and home furnishing textiles for wholesalers, retailers and bulk buyers. Explore our collections and contact us for wholesale pricing.</p>
          <div className="hero-buttons">
            <a className="button-primary" href={getEnquiryUrl()} target="_blank" rel="noreferrer">Request Wholesale Catalogue <MessageCircle size={17} /></a>
            <a className="button-secondary" href="#collections">Explore Products <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-small-note">
            <span className="note-mark">BFT</span>
            <span>Based in Ghaziabad<br />Serving business buyers across India</span>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src="/images/hero.png" alt="Balaji Fab Tex sofa covers styled in a bright living room" className="hero-image" />
          <div className="hero-photo-shade" />
          <div className="hero-photo-caption">
            <span>BALAJI FAB TEX · WHOLESALE COLLECTIONS</span>
            <strong>Textiles for living,<br />sourced for business.</strong>
            <a href="#collections">Explore our products <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Why source from Balaji Fab Tex">
        <div className="trust-item"><Factory /><div><strong>Manufacturer-led</strong><span>Connect with our textile team</span></div></div>
        <div className="trust-item"><Layers3 /><div><strong>Five product categories</strong><span>Home textiles &amp; furnishing</span></div></div>
        <div className="trust-item"><BadgeCheck /><div><strong>Wholesale enquiries</strong><span>Pricing and availability on request</span></div></div>
        <div className="trust-item"><Truck /><div><strong>Bulk buyer support</strong><span>For retailers &amp; distributors</span></div></div>
      </section>

      <section className="collections section" id="collections">
        <div className="collections-heading">
          <p className="eyebrow centered">PRODUCTS FOR YOUR RANGE</p>
          <h2>Explore our <em>collections</em></h2>
          <p className="collections-intro">Browse home textile collections and ask our team about designs, availability and wholesale orders.</p>
        </div>
        <ProductCards items={collections} />
        <div className="collection-bottom">
          <span>FOR WHOLESALERS · RETAILERS · DISTRIBUTORS</span>
          <a href="#catalogue">Get the product catalogue <ArrowRight size={16} /></a>
        </div>
      </section>

      <CatalogueCallout />
      <AboutSection />
      <section className="wholesale-band">
        <div className="wholesale-symbol"><Truck /></div>
        <div className="wholesale-copy">
          <p className="eyebrow light">SOURCE DIRECT FROM BALAJI FAB TEX</p>
          <h2>Building your next<br /><em>home textile range?</em></h2>
          <p>Share what you’re looking for and our team can help with catalogue and wholesale details.</p>
        </div>
        <a href={getEnquiryUrl()} target="_blank" rel="noreferrer" className="button-light">Contact for bulk orders <ArrowUpRight size={17} /></a>
      </section>
      <ContactSection />
    </main>
  );
}

function ProductPage({ product }) {
  const hasMultiple = product.products.length > 1;
  return (
    <main className="product-page">
      <section className="product-hero">
        <div className="product-hero-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a><span>/</span><a href="/#collections">Products</a><span>/</span><span>{product.title}</span>
          </nav>
          <p className="eyebrow">{product.keyword.toUpperCase()} · GHAZIABAD, INDIA</p>
          <h1>{product.keyword}<br /><em>in Ghaziabad, India</em></h1>
          <p>{product.description}</p>
          <div className="hero-buttons">
            <a className="button-primary" href={getEnquiryUrl(product.title)} target="_blank" rel="noreferrer">Enquire about {product.title.toLowerCase()} <MessageCircle size={16} /></a>
            <a className="button-secondary" href={getEnquiryUrl(product.title)} target="_blank" rel="noreferrer">Request catalogue on WhatsApp <MessageCircle size={16} /></a>
          </div>
        </div>
        <div className="product-hero-image">
          <img src={product.image} alt={`${product.title} collection by Balaji Fab Tex`} />
        </div>
      </section>
      <section className="product-listing section">
        <div className="collections-heading">
          <p className="eyebrow centered">BALAJI FAB TEX COLLECTION</p>
          <h2>{hasMultiple ? 'Featured designs' : 'Explore the collection'}</h2>
          <p className="collections-intro">Ask our team to confirm current designs, sizes, availability and wholesale pricing.</p>
        </div>
        <div className={`product-design-grid ${hasMultiple ? '' : 'single'}`}>
          {product.products.map((item) => (
            <article className="design-card" key={item.name}>
              <a className="design-image" href={getEnquiryUrl(`${product.title} — ${item.name}`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${item.name}`}>
                <img src={item.image} alt={`${item.name} ${product.title.toLowerCase()} design`} loading="lazy" />
              </a>
              <div className="design-details">
                <h3>{item.name}</h3>
                <a href={getEnquiryUrl(`${product.title} — ${item.name}`)} target="_blank" rel="noreferrer">Enquire about this design <ArrowUpRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="product-enquiry-band">
        <div>
          <p className="eyebrow light">WHOLESALE &amp; BULK ORDERS</p>
          <h2>Need {product.title.toLowerCase()}<br /><em>for your business?</em></h2>
          <p>Contact us for the latest catalogue, current wholesale prices and order information.</p>
        </div>
        <a className="button-light" href={getEnquiryUrl(product.title)} target="_blank" rel="noreferrer">Ask for wholesale pricing <ArrowUpRight size={17} /></a>
      </section>
      <section className="product-link-section">
        <p className="eyebrow centered">MORE FROM BALAJI FAB TEX</p>
        <div className="related-products">
          {collections.filter((item) => item.slug !== product.slug).map((item) => (
            <a key={item.slug} href={`/products/${item.slug}/`}>{item.title}<ArrowRight size={15} /></a>
          ))}
        </div>
      </section>
      <ContactSection />
    </main>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const product = collections.find(
    (item) => window.location.pathname.replace(/\/+$/, '') === `/products/${item.slug}`,
  );
  const isHome = window.location.pathname === '/' || window.location.pathname === '/index.html';

  useEffect(() => {
    const productTitle = product?.keyword
      .split(' ')
      .map((word) => `${word[0].toUpperCase()}${word.slice(1)}`)
      .join(' ');
    const title = product
      ? `${productTitle} in Ghaziabad, India | Balaji Fab Tex`
      : 'Bedsheet & Sofa Cover Manufacturers in Ghaziabad, India | Balaji Fab Tex';
    const description = product
      ? product.description
      : 'Balaji Fab Tex is a Ghaziabad-based home textile manufacturer. Explore bedsheets, sofa covers, cushion covers, doormats and table covers, then request the wholesale catalogue and pricing.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute(
      'href',
      `https://www.balajifabtex.com${product ? `/products/${product.slug}/` : '/'}`,
    );
  }, [product]);

  return (
    <div className="site-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {product ? <ProductPage product={product} /> : isHome ? <HomePage /> : (
        <main className="not-found">
          <p className="eyebrow centered">BALAJI FAB TEX</p>
          <h1>Page not found</h1>
          <a className="button-primary" href="/">Return to homepage <ArrowRight size={16} /></a>
        </main>
      )}
      <Footer />
      <a className="floating-whatsapp" href={getEnquiryUrl()} target="_blank" rel="noreferrer" aria-label="Request wholesale details on WhatsApp">
        <MessageCircle />
      </a>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
