import React from 'react'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import './ProjectContainer.css'

const ProjectContainer = ({ project }) => {
  const { name, summary, subtitle, description, stack, sourceCode, livePreview, inProgress } = project
  const primaryLink = livePreview || sourceCode

  return (
    <article className="project">
      <div className="project__body">
        <h3 className="project__title">
          {primaryLink ? (
            <a href={primaryLink} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ) : (
            name
          )}
          {inProgress && <span className="project__badge">In Progress</span>}
        </h3>

        {subtitle && <h4 className="project__subtitle">{subtitle}</h4>}

        <p className="project__description">{summary}</p>

        <div className="project__links">
          {sourceCode && (
            <a
              href={sourceCode}
              aria-label="GitHub"
              className="link link--icon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </a>
          )}
          {livePreview && (
            <a
              href={livePreview}
              aria-label={`${name} live demo`}
              className="featured__demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo <LaunchIcon />
            </a>
          )}
        </div>

        <details className="more">
          <summary>How it's built</summary>
          <p>{description}</p>
        {stack && (
          <ul className="project__stack">
            {stack.map((tech) => (
              <li key={tech} className="project__stack-item">
                {tech}
              </li>
            ))}
          </ul>
        )}
        </details>
      </div>
    </article>
  )
}

export default ProjectContainer
