import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const DEFAULT_TITLE = "Kalina Iwaszko - UX/UI & Motion Designer";
const DEFAULT_DESCRIPTION = "Kalina iwaszko - Smart design with an edge";

/**
 * Updates document title, meta description, and Open Graph tags per case study,
 * restoring the site defaults when leaving the page.
 */
export const useCaseStudyMeta = ({ title, description }) => {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }

    const upsertMeta = (attrName, attrValue, content) => {
      if (!content) return null;
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      const existed = Boolean(el);
      const prevContent = existed ? el.getAttribute("content") : null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
      return { el, existed, prevContent };
    };

    const updates = [
      upsertMeta("name", "description", description),
      upsertMeta("property", "og:title", title),
      upsertMeta("property", "og:description", description),
    ].filter(Boolean);

    return () => {
      document.title = prevTitle || DEFAULT_TITLE;
      updates.forEach(({ el, existed, prevContent }) => {
        if (existed) {
          el.setAttribute("content", prevContent ?? DEFAULT_DESCRIPTION);
        } else {
          el.remove();
        }
      });
    };
  }, [title, description]);
};

export const StoryTopNav = ({ prevTo, nextTo }) => (
  <div className="container">
    <div className="navigation-wrapper">
      <Link to={prevTo} className="back_button">
        ← PREVIOUS PROJECT
      </Link>
      <Link to={nextTo} className="back_button">
        NEXT PROJECT →
      </Link>
    </div>
  </div>
);

export const StoryFooterNav = ({ nextTo }) => (
  <div className="story_footer_nav">
    <div className="story_column">
      <div className="navigation-wrapper">
        <Link to="/#portfolio" className="back_button">
          ← PORTFOLIO / UX/UI PROJECTS
        </Link>
        <Link to={nextTo} className="back_button">
          NEXT PROJECT →
        </Link>
      </div>
    </div>
  </div>
);

const ExternalLinkIcon = () => (
  <svg
    className="story_external_icon"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6.5 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3" />
    <path d="M9.5 2.5h4v4" />
    <path d="M13.5 2.5 7 9" />
  </svg>
);

export const StorySnapshot = ({ items, outcome }) => (
  <div className="story_snapshot_wrap">
    <dl
      className={`story_snapshot_grid ${
        items.length === 3 ? "story_snapshot_grid--cols-3" : ""
      }`}
    >
      {items.map((item) => (
        <div key={item.label} className="story_snapshot_item">
          <dt>{item.label}</dt>
          <dd>
            <span className="story_snapshot_value">{item.value}</span>
            {item.href && (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="story_snapshot_link"
              >
                <span>{item.linkLabel || item.href}</span>
                <ExternalLinkIcon />
              </a>
            )}
            {item.tags && item.tags.length > 0 && (
              <ul className="story_snapshot_tags" aria-label="Project tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      ))}
    </dl>
    {outcome && <p className="story_outcome_line">{outcome}</p>}
  </div>
);

export const StoryVideo = ({
  src,
  ariaLabel,
  autoPlay = true,
  loop = true,
  variant = "full",
  caption,
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event) => setPrefersReducedMotion(event.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return (
    <figure className={`story_figure story_figure--${variant}`}>
      <div className="story_media_frame">
        <video
          src={src}
          aria-label={ariaLabel}
          autoPlay={autoPlay && !prefersReducedMotion}
          loop={loop}
          muted
          playsInline
          controls
          controlsList="nodownload"
          preload="metadata"
        />
      </div>
      {caption && <figcaption className="story_caption">{caption}</figcaption>}
    </figure>
  );
};

export const StoryFigure = ({
  src,
  alt,
  caption,
  variant = "full",
  onOpenLightbox,
  lazy = true,
}) => {
  const isFullWidth = variant === "full" || variant === "wide";
  const canOpenLightbox = Boolean(onOpenLightbox) && !isFullWidth;

  const handleKeyDown = (event) => {
    if (!canOpenLightbox) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenLightbox(src, alt);
    }
  };

  return (
    <figure className={`story_figure story_figure--${variant}`}>
      <div
        className={`story_media_frame ${canOpenLightbox ? "is-clickable" : ""}`}
        onClick={canOpenLightbox ? () => onOpenLightbox(src, alt) : undefined}
        onKeyDown={canOpenLightbox ? handleKeyDown : undefined}
        role={canOpenLightbox ? "button" : undefined}
        tabIndex={canOpenLightbox ? 0 : undefined}
        aria-label={canOpenLightbox ? `Enlarge image: ${alt}` : undefined}
      >
        <img
          src={src}
          alt={alt}
          loading={lazy ? "lazy" : undefined}
        />
      </div>
      {caption && <figcaption className="story_caption">{caption}</figcaption>}
    </figure>
  );
};

export const StoryLightbox = ({ open, src, alt, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="story_lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={alt || "Enlarged case study image"}
      onClick={onClose}
    >
      <button
        type="button"
        className="story_lightbox_close"
        onClick={onClose}
        aria-label="Close enlarged image"
        autoFocus
      >
        × Close
      </button>
      <div
        className="story_lightbox_inner"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={src} alt={alt || "Enlarged case study visual"} />
      </div>
    </div>
  );
};
