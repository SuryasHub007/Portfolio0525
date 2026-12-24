import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("sending");
    emailjs.sendForm(
      "service_8808j26",
      "template_u6m17z8",
      formRef.current,
      "YYU-p1n729eOSG89q"
    ).then(
      () => {
        setStatus("success");
        formRef.current.reset();
      },
      () => setStatus("error")
    );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h2>Let’s build something <span>great together.</span></h2>
          <p>Have a project, opportunity, or an idea worth exploring? Send me a message.</p>
          <div className="contact-details">
            <a href="mailto:suryasankarsivam786@gmail.com">suryasankarsivam786@gmail.com</a>
            <a href="tel:+916374170141">+91 63741 70141</a>
          </div>
        </div>
        <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <label>Name<input type="text" name="user_name" placeholder="Your name" required /></label>
            <label>Email<input type="email" name="user_email" placeholder="you@email.com" required /></label>
          </div>
          <label>Message<textarea name="message" rows="5" placeholder="Tell me about your project..." required /></label>
          <button type="submit" className="contact-btn" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"} <span>→</span>
          </button>
          {status === "success" && <p className="form-status success">Thanks! Your message has been sent.</p>}
          {status === "error" && <p className="form-status error">Message could not be sent. Please email me directly.</p>}
        </form>
      </div>
      <footer>© 2026 Surya Sankar Paramasivam. All rights reserved.</footer>
    </section>
  );
};

export default Contact;
