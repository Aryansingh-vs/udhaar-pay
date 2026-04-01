import SectionTitle from '../components/SectionTitle';

function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          tag="Get Started"
          title="Book a UdhaarPay walkthrough"
          subtitle="Tell us your business type and we will help you deploy workflows for faster collections."
        />

        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" placeholder="Your name" required />

          <label htmlFor="business">Business Type</label>
          <input id="business" type="text" placeholder="Retailer / Wholesaler / Distributor" required />

          <label htmlFor="phone">Phone Number</label>
          <input id="phone" type="tel" placeholder="+91" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="4" placeholder="Share your current udhaar process" />

          <button className="btn btn-primary" type="submit">
            Submit Request
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactPage;
