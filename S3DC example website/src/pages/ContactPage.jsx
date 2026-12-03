import "../styles/ContactPage.css";

function ContactPage() {
  return (
    <section id="contact-page">

      <div className="contact-hero">

        <p className="section-label">
          CONTACT · BUILD WITH US
        </p>

        <div className="section-top">

          <div className="left-content">
            <h1>
              Let's build
              <span>.</span>
              Together
              <span>.</span>
            </h1>
          </div>

          <div className="right-content">
            <p>
              Business owners, partners and
              innovators. We'd love to hear
              about your ideas, challenges
              and opportunities.
            </p>
          </div>

        </div>

      </div>

      <div className="contact-container">

        <div className="contact-form">

          <h2>Send Us a Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Tell us about your project..."
            ></textarea>

            <button type="submit">
              Send Message ↗
            </button>

          </form>

        </div>

        <div className="contact-info">

          <h2>Contact Information</h2>

          <div className="info-card">
            <h3>Location</h3>
            <p>Hyderabad, India</p>
          </div>

          <div className="info-card">
            <h3>Email</h3>
            <p>contact@s3datacomsolutions.com</p>
          </div>

          <div className="info-card">
            <h3>Response Time</h3>
            <p>Within one working day</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default ContactPage;