import { FaFacebookF, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>UdhaarPay</h3>
          <p>
            Smarter udhaar management for retailers, customers, and wholesalers.
          </p>
        </div>
        <div>
          <h4>Core Value</h4>
          <p>Trust Score, live credit tracking, and WhatsApp-first payment reminders.</p>
          <div className="policy-links">
            <Link to="/terms-of-use">Terms of Use</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <p>support@udhaarpay.in</p>
          <p>+91 90000 12345</p>
          <div className="social-row">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bar">© {new Date().getFullYear()} UdhaarPay. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
