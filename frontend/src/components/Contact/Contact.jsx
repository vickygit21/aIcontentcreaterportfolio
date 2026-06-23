import {
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaPaperPlane,
} from 'react-icons/fa6'

import './Contact.css'

function Contact() {
  function handleSubmit(e) {
    e.preventDefault()

    alert('Thank you! Your message has been received.')
    e.target.reset()
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <p className="section-tag">CONTACT</p>
        <h2>Let’s Create Something <span>Great Together</span></h2>
        <p>
          Have a project idea? Send a message and I’ll get back to you.
        </p>
      </div>

      <div className="contact-container">
        {/* Left side */}
        <div className="contact-info">
          <h3>Start Your Project</h3>

          <p className="contact-description">
            Need AI videos, reels, thumbnails, scripts, or social media
            content? Let’s discuss your idea.
          </p>

          <a
            href="mailto:vigneshaki2118@gmail.com"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaEnvelope />
            </div>

            <div>
              <span>Email Me</span>
              <p>vigneshaki2118@gmail.com</p>
            </div>
          </a>

          <a
            href="https://wa.me/919360611792"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaWhatsapp />
            </div>

            <div>
              <span>WhatsApp</span>
              <p>+91 93606 11792</p>
            </div>
          </a>

          <a
            href="https://instagram.com/itz_crazy_boy.21"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <div className="contact-icon">
              <FaInstagram />
            </div>

            <div>
              <span>Instagram</span>
              <p>@itz_crazy_boy.21</p>
            </div>
          </a>
        </div>

        {/* Right side */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Service Needed</label>

            <select required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>AI Video Creation</option>
              <option>Script & Content Writing</option>
              <option>Thumbnail & Design</option>
              <option>Social Media Content</option>
              <option>Content Calendar</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              rows="6"
              placeholder="Tell me about your project..."
              required
            ></textarea>
          </div>

          <button type="submit" className="send-btn">
            Send Message <FaPaperPlane />
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact