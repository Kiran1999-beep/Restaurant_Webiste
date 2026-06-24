import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import {
  MapPin, Phone, Mail, Clock, Star, Users, Award,
  ChefHat, Wine, Leaf, Flame, ZoomIn, CheckCircle,
  Instagram, Facebook, Twitter, X, Menu as MenuIcon,
  Calendar, AlignLeft, Utensils
} from 'lucide-react';

// ─── DATA ──────────────────────────────────────────────────────
const MENU_CATEGORIES = ['Antipasti', 'Primi', 'Secondi', 'Dolci', 'Vini'];

const MENU_ITEMS = {
  Antipasti: [
    { name: 'Burrata con Pomodori', price: '₹890', desc: 'Creamy burrata with heirloom tomatoes, fresh basil oil & sea salt flakes', img: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=120&q=70', tags: ['veg', 'chef'] },
    { name: 'Carpaccio di Manzo', price: '₹1,150', desc: 'Thinly sliced beef tenderloin, rocket, capers & shaved Parmigiano', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=120&q=70', tags: ['new'] },
    { name: 'Bruschetta Tricolore', price: '₹650', desc: 'Toasted sourdough with three seasonal toppings, extra virgin olive oil', img: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=120&q=70', tags: ['veg'] },
    { name: 'Arancini di Riso', price: '₹720', desc: 'Crispy saffron rice balls stuffed with mozzarella and porcini mushrooms', img: 'https://images.unsplash.com/photo-1629389654754-84c08a2b2e98?w=120&q=70', tags: ['veg', 'chef'] },
  ],
  Primi: [
    { name: 'Tagliatelle al Tartufo', price: '₹1,890', desc: 'Fresh egg pasta with Umbrian black truffle, butter & Parmigiano Reggiano', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&q=70', tags: ['veg', 'chef', 'new'] },
    { name: 'Risotto alla Milanese', price: '₹1,450', desc: 'Carnaroli rice with saffron, bone marrow and aged Parmigiano', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=120&q=70', tags: ['chef'] },
    { name: 'Spaghetti alle Vongole', price: '₹1,620', desc: 'Spaghetti with fresh Manila clams, white wine, garlic & parsley', img: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=120&q=70', tags: ['new'] },
    { name: 'Pappardelle Cinghiale', price: '₹1,750', desc: 'Wide ribbon pasta with slow-braised wild boar ragù & juniper berries', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=120&q=70', tags: ['spicy'] },
  ],
  Secondi: [
    { name: 'Bistecca Fiorentina', price: '₹3,400', desc: 'T-bone Wagyu (for two), charcoal grilled, rosemary, garlic, & sea salt', img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=120&q=70', tags: ['chef'] },
    { name: 'Branzino in Crosta', price: '₹2,200', desc: 'Salt-crust sea bass, fennel cream & Sicilian olive oil', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=120&q=70', tags: ['new'] },
    { name: 'Pollo alla Diavola', price: '₹1,680', desc: 'Spatchcock chicken marinated in chilli, lemon & herbs, wood-fire roasted', img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c5?w=120&q=70', tags: ['spicy'] },
    { name: 'Melanzane alla Norma', price: '₹1,250', desc: 'Roasted aubergine, hand-crushed tomato, ricotta salata & fresh basil', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=120&q=70', tags: ['veg'] },
  ],
  Dolci: [
    { name: 'Tiramisù Classico', price: '₹680', desc: 'House recipe with Mascarpone, Savoiardi, Arabica espresso & dark cocoa', img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=120&q=70', tags: ['veg', 'chef'] },
    { name: 'Panna Cotta al Limone', price: '₹590', desc: 'Silky Amalfi lemon panna cotta with raspberry coulis', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&q=70', tags: ['veg'] },
    { name: 'Cannoli Siciliani', price: '₹620', desc: 'Crisp pastry shells filled with sweetened ricotta & candied orange peel', img: 'https://images.unsplash.com/photo-1599785209796-786bade57f8f?w=120&q=70', tags: ['veg', 'new'] },
    { name: 'Soufflé al Cioccolato', price: '₹750', desc: 'Warm dark chocolate soufflé with Madagascar vanilla gelato', img: 'https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=120&q=70', tags: ['veg', 'chef'] },
  ],
  Vini: [
    { name: 'Barolo 2018 – Giacomo Conterno', price: '₹8,500', desc: 'The king of Italian reds. Powerful tannins, dried roses, tar, and great depth', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=120&q=70', tags: ['chef'] },
    { name: 'Brunello di Montalcino 2017', price: '₹9,200', desc: 'Sangiovese Grosso at its finest — earthy, complex with a long finish', img: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=120&q=70', tags: ['new'] },
    { name: 'Prosecco Extra Brut DOC', price: '₹2,400', desc: 'Crisp, delicate bubbles with green apple and white peach notes', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=70', tags: [] },
    { name: 'Limoncello Artigianale', price: '₹580', desc: 'House-made Amalfi lemon liqueur — the perfect digestivo', img: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=120&q=70', tags: ['veg'] },
  ],
};

const GALLERY_ITEMS = [
  { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=75', cls: 'wide tall', alt: 'Dining room interior' },
  { url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=75', cls: '', alt: 'Fresh pasta dish' },
  { url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=75', cls: '', alt: 'Plated dessert' },
  { url: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=75', cls: 'wide', alt: 'Restaurant bar' },
  { url: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&q=75', cls: '', alt: 'Chef at work' },
];

const HOURS = [
  { day: 'Monday', time: 'Closed', closed: true },
  { day: 'Tuesday – Thursday', time: '12:00 – 15:00 & 19:00 – 23:00' },
  { day: 'Friday', time: '12:00 – 15:00 & 19:00 – 00:00' },
  { day: 'Saturday', time: '12:00 – 00:00' },
  { day: 'Sunday', time: '12:00 – 22:00' },
];

// ─── COMPONENTS ────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="gold-divider">
      <span /><div className="diamond" /><span />
    </div>
  );
}

function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: 'About' },
    { href: '#menu', label: 'Menu' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#contact', label: 'Contact' },
  ];

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">La <em>Stella</em> Nera</div>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={activeSection === l.href.slice(1) ? 'active' : ''}
                onClick={e => { e.preventDefault(); scrollTo(l.href); }}
              >{l.label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo('#reservation')}>Reserve a Table</button>
        <button
          className={`nav-hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>
      <div className={`nav-mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href); }}>
            {l.label}
          </a>
        ))}
        <button className="btn-primary" style={{marginTop: 8}} onClick={() => scrollTo('#reservation')}>Reserve a Table</button>
      </div>
    </>
  );
}

function Hero() {
  const bgRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) bgRef.current.style.transform = `scale(1.08) translateY(${window.scrollY * 0.25}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" ref={bgRef} />
      <div className="hero-content">
        <p className="hero-eyebrow">Established 2011 · Gurugram, India</p>
        <h1 className="hero-title">La <em>Stella</em><br />Nera</h1>
        <p className="hero-subtitle">Where the soul of Italy meets the heart of India</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}>
            <Calendar size={16} />Reserve a Table
          </button>
          <button className="btn-outline" onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}>
            <AlignLeft size={16} />View Menu
          </button>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function FeaturedStrip() {
  return (
    <div className="featured-strip">
      <div className="strip-item"><Star size={16} /><span>Michelin Recommended 2024</span></div>
      <div className="strip-sep" />
      <div className="strip-item"><Award size={16} /><span>Best Italian – Times Food Awards</span></div>
      <div className="strip-sep" />
      <div className="strip-item"><ChefHat size={16} /><span>Chef Alessandro Romano</span></div>
      <div className="strip-sep" />
      <div className="strip-item"><Wine size={16} /><span>300+ Curated Italian Wines</span></div>
    </div>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-images">
        <img
          className="about-img-main"
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=75"
          alt="Restaurant interior"
        />
        <img
          className="about-img-accent"
          src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&q=75"
          alt="Chef plating dish"
        />
        <div className="about-badge">
          <span className="badge-num">13</span>
          <span className="badge-text">Years of Excellence</span>
        </div>
      </div>
      <div className="about-text">
        <p className="section-eyebrow">Our Story</p>
        <h2 className="section-title">A Taste of Italy<br />in Every Bite</h2>
        <GoldDivider />
        <p className="about-para">
          Born in the kitchens of Bologna, Chef Alessandro Romano brought his grandmother's recipes across continents to create La Stella Nera — the Black Star — a dining room where authentic Italian tradition meets the finest seasonal produce of the Indian subcontinent.
        </p>
        <p className="about-para">
          Our menu changes with the seasons, our pasta is rolled each morning, and our wine cellar holds over three hundred labels curated from across the Italian peninsula. Every detail, from the hand-thrown ceramic plates to the low candlelight, is designed to make you feel 4,000 miles away.
        </p>
        <div className="about-stats">
          <div>
            <div className="stat-num">13+</div>
            <div className="stat-label">Years Open</div>
          </div>
          <div>
            <div className="stat-num">48k</div>
            <div className="stat-label">Happy Guests</div>
          </div>
          <div>
            <div className="stat-num">300+</div>
            <div className="stat-label">Wine Labels</div>
          </div>
        </div>
        <button className="btn-primary" onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}>
          <Users size={16} />Book Your Evening
        </button>
      </div>
    </section>
  );
}

function TagBadge({ tag }) {
  const map = { veg: ['Veg', 'veg'], new: ['New', 'new'], spicy: ['Spicy', 'spicy'], chef: ["Chef's Pick", 'chef'] };
  const [label, cls] = map[tag] || [tag, ''];
  return <span className={`menu-tag ${cls}`}>{label}</span>;
}

function MenuSection() {
  const [active, setActive] = useState('Antipasti');
  return (
    <section className="menu-section" id="menu">
      <div className="inner">
        <p className="section-eyebrow">What We Serve</p>
        <h2 className="section-title">Our Menu</h2>
        <GoldDivider />
        <p className="section-subtitle">Seasonal ingredients, time-honoured recipes, and a passion for Italian craft that has guided us for thirteen years.</p>

        <div className="menu-tabs">
          {MENU_CATEGORIES.map(c => (
            <button key={c} className={`menu-tab ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>

        <div className="menu-grid">
          {MENU_ITEMS[active].map((item, i) => (
            <div className="menu-item" key={i}>
              <img className="menu-item-img" src={item.img} alt={item.name} />
              <div className="menu-item-body">
                <div className="menu-item-header">
                  <span className="menu-item-name">{item.name}</span>
                  <span className="menu-item-price">{item.price}</span>
                </div>
                <p className="menu-item-desc">{item.desc}</p>
                {item.tags.length > 0 && (
                  <div className="menu-item-tags">{item.tags.map(t => <TagBadge key={t} tag={t} />)}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <section className="gallery-section" id="gallery">
      <div className="inner">
        <p className="section-eyebrow">A Glimpse Inside</p>
        <h2 className="section-title">Our Gallery</h2>
        <GoldDivider />
        <p className="section-subtitle">From the open kitchen to the candlelit dining room, every corner tells our story.</p>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((img, i) => (
            <div key={i} className={`gallery-cell ${img.cls}`} onClick={() => setLightbox(img.url)}>
              <img src={img.url} alt={img.alt} />
              <div className="gallery-overlay"><ZoomIn size={28} /></div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img className="lightbox-img" src={lightbox} alt="Gallery view" onClick={e => e.stopPropagation()} />
          <button className="lightbox-close" onClick={() => setLightbox(null)}><X size={20} /></button>
        </div>
      )}
    </section>
  );
}

function Reservation() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '', occasion: '', requests: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1600);
  };

  return (
    <section className="reservation-section" id="reservation">
      <div className="inner">
        <p className="section-eyebrow">Join Us</p>
        <h2 className="section-title">Reserve Your Table</h2>
        <GoldDivider />
        <p className="section-subtitle">A perfect evening begins with a reservation. We look forward to welcoming you.</p>

        <div className="res-form">
          {submitted ? (
            <div className="form-success">
              <CheckCircle size={48} />
              <h3>Reservation Confirmed!</h3>
              <p>Thank you, {form.name}. We've received your request and will confirm by email within two hours. Benvenuto!</p>
              <button className="btn-outline" style={{marginTop: 24}} onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'',occasion:'',requests:'' }); }}>
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" placeholder="Your name" value={form.name} onChange={set('name')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={set('email')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Number of Guests *</label>
                  <select className="form-select" value={form.guests} onChange={set('guests')} required>
                    <option value="">Select guests</option>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                    <option value="9+">9+ Guests (Private Dining)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Date *</label>
                  <input className="form-input" type="date" value={form.date} onChange={set('date')} required min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Time *</label>
                  <select className="form-select" value={form.time} onChange={set('time')} required>
                    <option value="">Select time</option>
                    {['12:00','12:30','13:00','13:30','14:00','14:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Occasion</label>
                  <select className="form-select" value={form.occasion} onChange={set('occasion')}>
                    <option value="">No special occasion</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Business Dinner</option>
                    <option>Proposal</option>
                    <option>Family Celebration</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Dietary / Special Requests</label>
                  <input className="form-input" placeholder="Allergies, dietary needs, seating preferences…" value={form.requests} onChange={set('requests')} />
                </div>
              </div>
              <div className="form-submit-row">
                <p className="form-note">We'll confirm your reservation within 2 hours via email.</p>
                <button className="btn-primary" type="submit" disabled={loading}>
                  {loading ? 'Sending…' : <><Calendar size={16} />Confirm Reservation</>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="inner">
        <div className="contact-info">
          <p className="section-eyebrow">Find Us</p>
          <h2 className="section-title" style={{textAlign:'left'}}>Get in Touch</h2>
          <GoldDivider />

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-icon"><MapPin size={20} /></div>
              <div>
                <p className="contact-card-label">Address</p>
                <p className="contact-card-value">DLF Phase 2, Sector 25<br />Gurugram, Haryana 122002</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><Phone size={20} /></div>
              <div>
                <p className="contact-card-label">Reservations & Enquiries</p>
                <p className="contact-card-value">+91 124 456 7890<br />+91 98765 43210</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><Mail size={20} /></div>
              <div>
                <p className="contact-card-label">Email</p>
                <p className="contact-card-value">hello@lastellanera.com<br />reservations@lastellanera.com</p>
              </div>
            </div>
          </div>

          <div className="hours-table" style={{marginTop: 32}}>
            {HOURS.map((h, i) => (
              <div key={i} className={`hours-row ${h.closed ? 'closed' : ''}`}>
                <span className="hours-day">{h.day}</span>
                <span className="hours-time">{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="map-container">
          <iframe
            title="La Stella Nera Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.2775847456!2d77.08785!3d28.47225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sDLF%20Phase%202%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">La <em style={{fontStyle:'italic', color:'var(--gold)'}}>Stella</em> Nera</div>
            <p className="footer-tagline">Where the soul of Italy meets the heart of India. Open since 2011.</p>
            <div className="footer-socials">
              <a href="#" className="social-btn" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#" className="social-btn" aria-label="Facebook"><Facebook size={16} /></a>
              <a href="#" className="social-btn" aria-label="Twitter"><Twitter size={16} /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {[['#about','Our Story'],['#menu','Menu'],['#gallery','Gallery'],['#reservation','Reservations'],['#contact','Contact']].map(([id,label]) => (
                <li key={id}><a href={id} onClick={e => { e.preventDefault(); scrollTo(id); }}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              {MENU_CATEGORIES.map(c => <li key={c}><a href="#menu" onClick={e => { e.preventDefault(); scrollTo('#menu'); }}>{c}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Hours</h4>
            <ul>
              <li><a href="#">Tue–Thu: 12–15 & 19–23</a></li>
              <li><a href="#">Fri: 12–15 & 19–00</a></li>
              <li><a href="#">Sat: 12–00</a></li>
              <li><a href="#">Sun: 12–22</a></li>
              <li style={{color:'var(--text-muted)', fontSize:'0.85rem', fontFamily:'var(--font-accent)', fontStyle:'italic', marginTop: 4}}>Closed Monday</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© 2024 <em>La Stella Nera</em>. All rights reserved. DLF Phase 2, Gurugram.</p>
          <p className="footer-copy">Designed with <em>♥</em> for fine dining experiences.</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'menu', 'gallery', 'reservation', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActiveSection(id);
      }, { threshold: 0.3 });
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  return (
    <div className="App">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <FeaturedStrip />
        <About />
        <MenuSection />
        <Gallery />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
