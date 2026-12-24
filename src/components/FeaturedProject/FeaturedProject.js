import React, { useEffect, useRef, useState } from 'react'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import './FeaturedProject.css'

const SLIDE_MS = 4500

const FeaturedProject = ({ project, eager = false, lead = false }) => {
  const { name, summary, description, stack, sourceCode, livePreview, liveLabel = 'Live demo', images } = project
  const primaryLink = livePreview || sourceCode
  const hasSlides = images.length > 1

  const mediaRef = useRef(null)
  const [active, setActive] = useState(0)
  // Slides advance on their own until the visitor picks one. They also wait while the card is
  // off screen, hovered or focused, and never move for people who prefer reduced motion.
  const [autoplay, setAutoplay] = useState(hasSlides)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (!hasSlides || !mediaRef.current || !window.IntersectionObserver) return undefined
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.5,
    })
    observer.observe(mediaRef.current)
    return () => observer.disconnect()
  }, [hasSlides])

  useEffect(() => {
    if (!autoplay || !visible || held) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => setActive((i) => (i + 1) % images.length), SLIDE_MS)
    return () => clearInterval(timer)
  }, [autoplay, visible, held, images.length])

  const pick = (index) => {
    setAutoplay(false)
    setActive(index)
  }

  const slides = (
    <div className="featured__slides">
      {images.map(({ src, alt, position }, index) => (
        <img
          key={src}
          src={src}
          alt={index === active ? alt : ''}
          aria-hidden={index !== active}
          className={`featured__image${index === active ? ' is-active' : ''}`}
          style={position ? { objectPosition: position } : undefined}
          loading={eager && index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
    </div>
  )

  return (
    <article className={`featured${lead ? ' featured--lead' : ''}`}>
      <div
        className="featured__media"
        ref={mediaRef}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        {primaryLink ? (
          <a href={primaryLink} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            {slides}
          </a>
        ) : (
          slides
        )}

        {hasSlides && (
          <div className="featured__dots" role="group" aria-label={`${name} screenshots`}>
            {images.map(({ src }, index) => (
              <button
                key={src}
                type="button"
                className={`featured__dot${index === active ? ' is-active' : ''}`}
                aria-label={`Show screenshot ${index + 1} of ${images.length}`}
                aria-pressed={index === active}
                onClick={() => pick(index)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="featured__body">
        <h3 className="featured__title">
          {primaryLink ? (
            <a href={primaryLink} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ) : (
            name
          )}
        </h3>

        <p className="featured__description">{summary}</p>

        <div className="featured__links">
          {sourceCode && (
            <a
              href={sourceCode}
              aria-label={`${name} source code on GitHub`}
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
              aria-label={`${liveLabel}: ${name}`}
              className="featured__demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              {liveLabel} <LaunchIcon />
            </a>
          )}
        </div>

        <details className="more">
          <summary>How it's built</summary>
          <p>{description}</p>
        {stack && (
          <ul className="featured__stack">
            {stack.map((tech) => (
              <li key={tech} className="featured__stack-item">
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

export default FeaturedProject
