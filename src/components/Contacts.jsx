import React from "react";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      <div className="contact-title">
        <h2>Contact Me</h2>
        <p>Let's work together</p>
      </div>

      <div className="contact-container">

        <div className="contact-left">

          <h3>Get In Touch</h3>

          <p>
            If you have any project or internship opportunity,
            feel free to contact me.
          </p>

          <div className="contact-info">
            <h4>📧 antima@gmail.com</h4>
            <h4>📱 +91 xxxxxx3210</h4>
            <h4>📍 Lucknow, India</h4>
          </div>

     </div>

        <div className="contact-right">

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;