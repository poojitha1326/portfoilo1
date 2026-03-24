import React from "react";

const Contact = () => {
  return (
    <div className="contact-section">
      <h2>Contact Me</h2>

      <p>Email: jujjavarapupoojitha@gmail.com</p>
      <p>Phone: +91 8790848471</p>

      <div className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Message"></textarea>
        <button>Send Message</button>
      </div>
    </div>
  );
};

export default Contact;