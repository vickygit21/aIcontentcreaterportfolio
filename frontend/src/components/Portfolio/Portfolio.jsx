import { useState } from 'react'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import './Portfolio.css'

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'AI Videos', 'Thumbnails', 'Social Media']

  const projects = [
    {
      title: 'AI Product Advertisement',
      category: 'AI Videos',
      image:
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
      description: 'AI-powered product advertisement video concept.',
    },
    {
      title: 'YouTube Thumbnail Design',
      category: 'Thumbnails',
      image:
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80',
      description: 'High-click thumbnail design for a YouTube video.',
    },
    {
      title: 'Instagram Content Campaign',
      category: 'Social Media',
      image:
        'https://images.unsplash.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&w=900&q=80',
      description: 'Creative post design for an Instagram campaign.',
    },
    {
      title: 'AI Fashion Reel',
      category: 'AI Videos',
      image:
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
      description: 'Short-form AI fashion reel concept.',
    },
    {
      title: 'Podcast Thumbnail',
      category: 'Thumbnails',
      image:
        'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80',
      description: 'Podcast episode thumbnail design.',
    },
    {
      title: 'Brand Launch Creatives',
      category: 'Social Media',
      image:
        'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
      description: 'Social media creatives for a brand launch.',
    },
  ]

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-heading">
        <p className="section-tag">PORTFOLIO</p>
        <h2>Selected <span>Creative Work</span></h2>
        <p>
          A few examples of AI-powered videos, designs and social media
          content.
        </p>
      </div>

      <div className="portfolio-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <div className="project-overlay">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>

              <a href="#contact" aria-label={`Ask about ${project.title}`}>
                <FaArrowUpRightFromSquare />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Portfolio