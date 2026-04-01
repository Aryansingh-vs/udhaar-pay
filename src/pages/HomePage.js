import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiBell,
  FiBookOpen,
  FiBarChart2,
  FiShield,
  FiUsers,
  FiTrendingUp,
  FiPercent,
  FiDownload
} from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import CountUpStat from '../components/CountUpStat';
import { ModernHeroIllustration, PhoneMockupIllustration } from '../components/Illustrations';

const features = [
  {
    icon: FiBookOpen,
    title: 'Easy Udhaar Tracking',
    description: 'Capture every credit entry and payment record in one clean digital ledger.'
  },
  {
    icon: FiBell,
    title: 'Payment Reminders',
    description: 'Send timely reminders and reduce follow-up effort with smart nudges.'
  },
  {
    icon: FiShield,
    title: 'Secure Data',
    description: 'Keep your transaction history protected with reliable data handling.'
  },
  {
    icon: FiBarChart2,
    title: 'Smart Dashboard',
    description: 'Monitor due amounts, recovery trends, and business performance at a glance.'
  }
];

const brandNames = ['Kirana Plus', 'City Retail Hub', 'Bazaar One', 'FreshMart', 'DigiWholesales'];

const testimonials = [
  {
    name: 'Rakesh Sharma',
    role: 'Retailer, Delhi',
    review: 'Udhaar Pay reduced my follow-up time by half. Payments are faster and records are finally clean.'
  },
  {
    name: 'Neha Verma',
    role: 'Pharmacy Owner, Jaipur',
    review: 'The reminder flow and trust insights helped me reduce overdue accounts in just one month.'
  },
  {
    name: 'Sohail Khan',
    role: 'Distributor, Lucknow',
    review: 'Role dashboards make it easy to monitor customer credit and decide limits confidently.'
  }
];

function HomePage() {
  const location = useLocation();

  return (
    <>
      <motion.section
        id="home"
        className="hero fintech-hero premium-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="hero-blur hero-blur-one" />
        <div className="hero-blur hero-blur-two" />

        <div className="container fintech-hero-grid">
          <div className="hero-left">
            <span className="hero-badge">India&apos;s Smart Udhaar Management Platform</span>
            <h1>Manage Customer Udhaar Easily and Grow Your Business</h1>
            <p className="lead">
              Track credit, collect payments faster, and manage your business digitally with Udhaar Pay.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/signup">
                Get Started Free
              </Link>
              <a className="btn btn-secondary" href="/#how-it-works">
                Watch Demo
              </a>
            </div>
            <p className="trust-line">Trusted by thousands of shopkeepers</p>
          </div>

          <div className="hero-right">
            <motion.div
              className="hero-gradient-card"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ModernHeroIllustration />
            </motion.div>
          </div>
        </div>
      </motion.section>

      <AnimatedSection className="section stats-section">
        <div className="container stats-grid">
          <CountUpStat
            resetKey={`${location.key}-retailers`}
            icon={FiUsers}
            target={1200}
            suffix="+"
            label="Retailers onboarded"
            duration={2.8}
          />
          <CountUpStat
            resetKey={`${location.key}-monthly`}
            icon={FiTrendingUp}
            target={3.4}
            prefix="Rs "
            suffix="Cr+"
            decimals={1}
            label="Udhaar tracked monthly"
            duration={2.8}
          />
          <CountUpStat
            resetKey={`${location.key}-recovery`}
            icon={FiPercent}
            target={78}
            suffix="%"
            label="Reminder recovery rate"
            duration={2.8}
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="section trusted-section" delay={0.05}>
        <div className="container">
          <div className="section-head center-head">
            <h2>Trusted by growing businesses</h2>
          </div>
          <div className="brand-logo-grid">
            {brandNames.map((name) => (
              <motion.div
                key={name}
                className="logo-placeholder"
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="features" className="section" delay={0.06}>
        <div className="container">
          <div className="section-head">
            <h2>Features Built for Fast-Moving Credit Businesses</h2>
            <p>Modern tools for tracking udhaar, improving collections, and scaling daily operations.</p>
          </div>

          <div className="feature-grid fintech-feature-grid">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className="feature-card fintech-feature-card premium-feature-card"
                  whileHover={{ y: -7, boxShadow: '0 22px 30px rgba(37,99,235,0.14)' }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="feature-icon feature-icon-circle">
                    <Icon />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section app-preview-section" delay={0.06}>
        <div className="container app-preview-grid">
          <div>
            <div className="section-head">
              <h2>Manage your business from anywhere</h2>
              <p>Use the Udhaar Pay app to record credit, check dues, and send reminders on the go.</p>
            </div>
            <button className="btn btn-primary" type="button">
              <FiDownload /> Download App
            </button>
          </div>
          <motion.div
            className="phone-mock-wrap"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <PhoneMockupIllustration />
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="how-it-works" className="section section-soft" delay={0.05}>
        <div className="container">
          <div className="section-head">
            <h2>How it Works</h2>
            <p>Set up quickly and start collecting faster in three simple steps.</p>
          </div>
          <div className="how-grid">
            <article className="how-card">
              <span>1</span>
              <h3>Add Customers</h3>
              <p>Create customer profiles and record udhaar entries instantly.</p>
            </article>
            <article className="how-card">
              <span>2</span>
              <h3>Send Reminders</h3>
              <p>Trigger payment reminders with due details and track responses.</p>
            </article>
            <article className="how-card">
              <span>3</span>
              <h3>Collect and Grow</h3>
              <p>Close dues, improve trust, and manage business cash flow with confidence.</p>
            </article>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section testimonials-section" delay={0.05}>
        <div className="container">
          <div className="section-head center-head">
            <h2>What customers say</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <motion.article
                key={item.name}
                className="testimonial-card"
                whileHover={{ y: -6, boxShadow: '0 18px 26px rgba(15,23,42,0.1)' }}
                transition={{ duration: 0.2 }}
              >
                <div className="avatar-placeholder">{item.name.split(' ').map((n) => n[0]).join('')}</div>
                <p className="testimonial-review">{item.review}</p>
                <p className="testimonial-name">{item.name}</p>
                <p className="testimonial-role">{item.role}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

    </>
  );
}

export default HomePage;
