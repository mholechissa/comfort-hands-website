import "./index.css";

function App() {
  return (
    <div>
     <nav className="nav">
  <div className="logo">🤝 Comfort Hands</div>

  <div className="navLinks">
    <a href="#services">Services</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
   <a className="primaryBtn" href="tel:4159966687">Call Now</a>
  </div>
</nav>

  <section className="section">
  <h2>Trusted Care You Can Rely On</h2>
  <div className="serviceGrid">
    <div className="serviceCard">✔ Licensed & Insured</div>
    <div className="serviceCard">✔ Background-Checked Caregivers</div>
    <div className="serviceCard">✔ Flexible Scheduling</div>
    <div className="serviceCard">✔ Affordable Care Plans</div>
  </div>
</section>

      <section id="services" className="section">
        <p className="smallTitle">Our Services</p>
        <h2>Support for Daily Living</h2>

        <div className="serviceGrid">
          <div className="serviceCard">Companionship</div>
          <div className="serviceCard">Meal Preparation</div>
          <div className="serviceCard">Transportation & Errands</div>
          <div className="serviceCard">Medication Reminders</div>
          <div className="serviceCard">Light Housekeeping</div>
          <div className="serviceCard">Personal Care Assistance</div>
        </div>
      </section>

      <section id="about" className="aboutSection">
        <div>
          <p className="smallTitle">Why Choose Us</p>
          <h2>Family-Run Care With Heart</h2>
          <p>
            We provide respectful, reliable, and compassionate support for
            seniors and families. Our goal is to bring peace of mind while
            helping loved ones remain safe and comfortable at home.
          </p>
        </div>

        <div className="promiseBox">
          “We treat your loved ones like family.”
        </div>
      </section>

      <section id="contact" className="contactSection">
        <h2>Schedule a Free Consultation</h2>
        <p>Serving Novato, San Rafael, and Marin County</p>
        <p><strong>Phone:</strong> (415) 996-6687</p>
        <p><strong>Email:</strong> comforthandshomecare@gmail.com</p>
        <a className="primaryBtn" href="tel:4159966687">Call Comfort Hands</a>
      </section>

      <footer>
        © 2026 Comfort Hands Home Care, LLC. All rights reserved.
      </footer>
    </div>
  );
}

export default App;