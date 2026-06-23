import {
  FaBrain,
  FaVideo,
  FaPenNib,
  FaInstagram,
  FaRobot,
  FaWandMagicSparkles,
  FaPalette,
  FaFilm,
} from 'react-icons/fa6'

import './About.css'

function About() {
  const skills = [
    {
      icon: <FaVideo />,
      title: 'AI Video Creation',
      description: 'Create engaging reels, shorts, ads and product videos.',
    },
    {
      icon: <FaPenNib />,
      title: 'Script Writing',
      description: 'Write hooks, captions, video scripts and content ideas.',
    },
    {
      icon: <FaInstagram />,
      title: 'Social Media Content',
      description: 'Create content strategies for Instagram, YouTube and brands.',
    },
  ]

  const tools = [
    {
      icon: <FaRobot />,
      name: 'ChatGPT',
      text: 'Scripts, captions and content ideas',
    },
    {
      icon: <FaWandMagicSparkles />,
      name: 'Midjourney',
      text: 'AI images and creative visuals',
    },
    {
      icon: <FaPalette />,
      name: 'Canva',
      text: 'Thumbnails and social media designs',
    },
    {
      icon: <FaFilm />,
      name: 'CapCut',
      text: 'Reels, shorts and video editing',
    },
  ]

  return (
    <section className="about-section" id="about">
      <div className="about-heading">
        <p className="section-tag">ABOUT ME</p>
        <h2>Turning Ideas Into <span>AI-Powered Content</span></h2>
      </div>

      <div className="about-intro">
        <div className="about-text">
          <h3>Creative content made for attention.</h3>

          <p>
            I am an AI Content Creator who helps brands and creators create
            engaging videos, reels, thumbnails, scripts and social media
            content.
          </p>

          <p>
            My goal is simple: create content that looks professional,
            captures attention and helps brands grow online.
          </p>

          <div className="experience-box">
            <div className="experience-number">2+</div>

            <div>
              <h4>Years of Creative Experience</h4>
              <p>Content creation, editing and AI workflows.</p>
            </div>
          </div>
        </div>

        <div className="about-highlight">
          <FaBrain className="brain-icon" />
          <h3>AI + Creativity</h3>
          <p>
            Combining creative thinking with modern AI tools to produce faster,
            smarter and high-quality content.
          </p>
        </div>
      </div>

      <div className="skills-area">
        <div className="section-small-heading">
          <p className="section-tag">WHAT I DO</p>
          <h3>My Skills</h3>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h4>{skill.title}</h4>
              <p>{skill.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="tools-area">
        <div className="section-small-heading">
          <p className="section-tag">MY TOOLKIT</p>
          <h3>AI Tools I Use</h3>
        </div>

        <div className="tools-grid">
          {tools.map((tool, index) => (
            <div className="tool-card" key={index}>
              <div className="tool-icon">{tool.icon}</div>

              <div>
                <h4>{tool.name}</h4>
                <p>{tool.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About