
import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="inner-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
          <h1>Let's talk food!</h1>
          <p>Have a question or suggestion? Send us a message.</p>
        </div>
      </section>

      <section className="container contact-layout">
        <div className="contact-info">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Every good idea starts with a conversation.</h2>
          <p>
            Share your thoughts, feedback or suggestions.
            We're always happy to hear from fellow food lovers.
          </p>

          <div className="contact-note">
            <span>🍊</span>
            <div>
              <strong>Food_Mood</strong>
              <p>Good food. Good mood. Always!</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send us a message</h2>

          {submitted && (
            <p className="message success">
              Thank you! Your message has been received in this form.
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              rows="5"
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <button type="submit" className="btn primary full-button">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
