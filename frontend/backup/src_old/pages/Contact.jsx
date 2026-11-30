import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    alert(`Thank you, ${name}! Your message is received.`);

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="page">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default Contact;