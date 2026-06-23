import {
  FaVideo,
  FaPenNib,
  FaImage,
  FaBullhorn,
  FaCalendarDays,
  FaArrowRight,
} from 'react-icons/fa6'

import './Services.css'

function Services() {
  const services = [
    {
      icon: <FaVideo />,
      title: 'AI Video Creation',
      description:
        'Engaging AI videos, product ads, reels and YouTube shorts created for your brand.',
      features: ['AI Reels & Shorts', 'Product Advertisement', 'Voiceover Videos'],
    },
    {
      icon: <FaPenNib />,
      title: 'Script & Content Writing',
      description:
        'Attention-grabbing hooks, scripts, captions and content ideas for your audience.',
      features: ['Video Scripts', 'Instagram Captions', 'Content Ideas'],
    },
    {
      icon: <FaImage />,
      title: 'Thumbnail & Design',
      description:
        'Creative thumbnails and social media designs that improve clicks and engagement.',
      features: ['YouTube Thumbnails', 'Instagram Posts', 'Brand Creatives'],
    },
    {
      icon: <FaBullhorn />,
      title: 'Social Media Content',
      description:
        'Content plans and creatives that keep your social media active and professional.',
      features: ['Content Strategy', 'Reels Planning', 'Monthly Content'],
    },
    {
      icon: <FaCalendarDays />,
      title: 'Content Calendar',
      description:
        'A clear content schedule with post ideas, formats and publishing plans.',
      features: ['30-Day Calendar', 'Post Topics', 'Growth Plan'],
    },
  ]

  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <p className="section-tag">SERVICES</p>
        <h2>How I Can Help Your <span>Brand Grow</span></h2>
        <p className="services-subtitle">
          Creative AI-powered content services built to save time and get attention.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>
            <p className="service-description">{service.description}</p>

            <ul className="service-features">
              {service.features.map((feature, featureIndex) => (
                <li key={featureIndex}>{feature}</li>
              ))}
            </ul>

            <a href="#contact" className="service-link">
              Get Started <FaArrowRight />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services