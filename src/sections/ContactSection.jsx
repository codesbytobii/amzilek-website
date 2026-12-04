import { useState } from "react";
import { company, contactEndpoint } from "../data/site";

const initial = { name: "", email: "", phone: "", subject: "", message: "" };

function ContactSection() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    // No endpoint configured: hand the message to the visitor's email app
    if (!contactEndpoint) {
      const subject = form.subject || `Website enquiry from ${form.name}`;
      const body = `${form.message}\n\n${form.name}\n${form.email}${form.phone ? `\n${form.phone}` : ""}`;
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ type: "ok", text: "Your email app should open with the message ready. Just press send." });
      return;
    }

    setSending(true);
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus({ type: "ok", text: "Thank you! Your message has been sent. We'll get back to you shortly." });
      setForm(initial);
    } catch {
      setStatus({ type: "error", text: `Sorry, something went wrong. Please call ${company.phone} or email us directly.` });
    } finally {
      setSending(false);
    }
  };

  const cards = [
    { icon: "fa-light fa-location-dot", title: "Visit Us", lines: [company.address.line1, company.address.line2] },
    { icon: "fa-light fa-phone", title: "Call Us", lines: [company.phone], href: company.phoneHref },
    { icon: "fa-light fa-envelope", title: "Email Us", lines: [company.email], href: company.emailHref },
  ];

  return (
    <section className="amz-section amz-contact">
      <div className="container">
        <div className="row g-4 mb-5">
          {cards.map((c) => (
            <div className="col-md-4" key={c.title}>
              <div className="amz-contact-card">
                <span className="amz-contact-card__icon"><i className={c.icon} /></span>
                <h3>{c.title}</h3>
                {c.lines.map((l) =>
                  c.href ? <a key={l} href={c.href}>{l}</a> : <p key={l}>{l}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="row g-5">
          <div className="col-lg-6">
            <span className="amz-eyebrow">Send a Message</span>
            <h2 className="amz-h2">We’d love to hear from you</h2>
            <p className="amz-lead">Ask about a product, a price or a delivery. Fields marked * are required.</p>

            <form className="amz-form" onSubmit={onSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="cf-name">Full name *</label>
                  <input id="cf-name" name="name" value={form.name} onChange={onChange} required autoComplete="name" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cf-email">Email address *</label>
                  <input id="cf-email" name="email" type="email" value={form.email} onChange={onChange} required autoComplete="email" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cf-phone">Phone number</label>
                  <input id="cf-phone" name="phone" type="tel" value={form.phone} onChange={onChange} autoComplete="tel" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cf-subject">Subject</label>
                  <input id="cf-subject" name="subject" value={form.subject} onChange={onChange} />
                </div>
                <div className="col-12">
                  <label htmlFor="cf-message">Message *</label>
                  <textarea id="cf-message" name="message" rows="5" value={form.message} onChange={onChange} required />
                </div>
                <div className="col-12">
                  <button className="btn-one" type="submit" disabled={sending}>
                    {sending ? "Sending…" : "Send Message"}
                  </button>
                </div>
              </div>
              {status.text && <p className={`amz-form__status is-${status.type}`} role="status">{status.text}</p>}
            </form>
          </div>

          <div className="col-lg-6">
            <div className="amz-map">
              <iframe
                title={`Map of ${company.address.mapQuery}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="amz-hours">
              <i className="fa-light fa-clock" />
              <div><strong>Business hours</strong><span>{company.hours}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
