import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p className="hero-tag">AI • CONTENT • CREATOR</p>

        <h1>
          I Create Content That <span>Gets Attention.</span>
        </h1>

        <p className="hero-description">
          I create AI videos, reels, thumbnails, scripts and social media
          content that help brands grow online.
        </p>

        <div className="hero-buttons">
          <a href="#portfolio" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-right">
        <div className="image-box">
          <img
            src="./assets/ai.jpg"
            alt="AI content creator"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero