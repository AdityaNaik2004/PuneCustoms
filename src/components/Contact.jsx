import { useState } from "react";

const emptyForm = { name: "", email: "", phone: "", interest: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = e => {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.name.trim() || !emailPattern.test(form.email.trim())) {
      setStatus({ type: "error", text: "Please enter your name and a valid email address." });
      return;
    }

    // Replace this with a real service (e.g. Formspree) to receive messages
    setStatus({ type: "success", text: `Thank you, ${form.name}. A member of our team will contact you shortly.` });
    setForm(emptyForm);
  };

  return (
    <section id="contact" className="section">
      <div className="container two-col">
        <div>
          <h2 className="section-title">Contact Us</h2>
          <p><strong>Address:</strong> Kharadi, Pune</p>
          <p><strong>Phone:</strong> <a href="tel:+7845154782">+7845154782</a></p>
          <p><strong>Email:</strong> <a href="mailto:sales@example.com">Punecustoms@gmail.com</a></p>
          <p><strong>Hours:</strong> Mon–Sat 9:00–18:00, Sun Closed</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input id="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
          <input id="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} />
          <input id="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
          <select id="interest" value={form.interest} onChange={handleChange}>
            <option value="">I am interested in...</option>
            <option>Buying a vehicle</option>
            <option>Selling my vehicle</option>
            <option>Trade-in appraisal</option>
            <option>Financing</option>
          </select>
          <textarea id="message" rows="4" placeholder="Your message" value={form.message} onChange={handleChange} />
          <button type="submit" className="btn btn-primary">Send Message</button>
          <p className={`form-status ${status.type}`} role="status">{status.text}</p>
        </form>
      </div>
    </section>
  );
}
