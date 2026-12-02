
import { useState } from "react";
import { X } from "lucide-react";

export default function ContactModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Demo only: no backend or email service is connected.
    setSubmitted(true);
  };

  const close = () => {
    setForm({ name: "", email: "", message: "" });
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={close} aria-label="Close modal">
          <X />
        </button>

        {submitted ? (
          <div className="success-message">
            <h2>Thank you!</h2>
            <p>Your demo message has been submitted.</p>
            <button className="primary-btn" onClick={close}>Close</button>
          </div>
        ) : (
          <>
            <span className="eyebrow">LET'S TALK</span>
            <h2 id="contact-title">Get in touch</h2>
            <p>Tell us a little about what you need.</p>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Your message"
                value={form.message}
                onChange={handleChange}
                required
                rows="4"
              />
              <button className="primary-btn" type="submit">
                Send message
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
