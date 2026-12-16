import React, { useEffect, useId, useRef, useState } from "react";
import BlocksShuffle3Icon from "@iconify-react/svg-spinners/blocks-shuffle-3";

import Eyebrow from "@/app/components/eyebrow/eyebrow";
import api, { type Experience } from "@api/api";
import "./experience.css";

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "short",
  // "2025-06" parses as UTC, so format in UTC too or western visitors see May
  timeZone: "UTC",
};

const VISIBLE_TECHNOLOGIES = 4;

// "YYYY-MM" strings sort correctly as text. Newest first.
const sortedExperience = [...api.experience].sort((a, b) =>
  b.start_date.localeCompare(a.start_date),
);

function formatDate(date: string) {
  // en-US, not the visitor's locale, so the dates match the English page
  return new Date(date).toLocaleString("en-US", DATE_FORMAT);
}

// "YYYY-MM" for the current month
function getThisMonth() {
  return new Date().toISOString().slice(0, 7);
}

// Counts both ends, so Jun–Aug is 3 months. An empty end date means now.
function getDuration(start: string, end: string) {
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = (end || getThisMonth()).split("-").map(Number);
  const months = (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;

  if (years === 0) {
    return `${rest} mo`;
  }

  return rest === 0 ? `${years} yr` : `${years} yr ${rest} mo`;
}

type ExperienceSectionProps = {
  eyebrow: string;
};

export default function ExperienceSection({ eyebrow }: ExperienceSectionProps) {
  return (
    <section id="experience" className="experience">
      <h2 className="experience__heading">
        <Eyebrow text={eyebrow} />
      </h2>
      <ol className="experience__list">
        {sortedExperience.map((data: Experience) => (
          <ExperienceItem key={data.title + data.start_date} data={data} />
        ))}
      </ol>
    </section>
  );
}

type ExperienceItemProps = {
  data: Experience;
};

function ExperienceItem({ data }: ExperienceItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const storiesModal = useRef<HTMLDialogElement>(null);
  const id = useId();

  const isCurrent = data.end_date === "";
  const isGraduated =
    data.type === "academic" && !isCurrent && data.end_date <= getThisMonth();
  const hasHighlights = data.accomplishments.length > 0;
  const moreHighlights = data.accomplishments.length - 1;
  const hasTechnologies = data.technologies.length > 0;
  const hasImages = data.image_links.length > 0;
  const hasBadges = data.private || hasImages || data.project_links.length > 0;

  const technologies = isExpanded
    ? data.technologies
    : data.technologies.slice(0, VISIBLE_TECHNOLOGIES);
  const hiddenTechnologies = data.technologies.length - technologies.length;

  // Also when there's one highlight but too many chips, or the +N could never open
  const canExpand =
    moreHighlights > 0 || data.technologies.length > VISIBLE_TECHNOLOGIES;
  const highlightsId = `${id}-highlights`;
  const technologiesId = `${id}-technologies`;
  const titleId = `${id}-title`;

  function getExpandLabel() {
    if (isExpanded) {
      return "Show less";
    }

    // Counts the hidden chips when there are no more highlights to show
    return `Show more (${moreHighlights > 0 ? moreHighlights : hiddenTechnologies})`;
  }

  function showStory() {
    const current = storiesModal.current;

    if (current !== null) {
      current.showModal();
      setStoryVisible(true);
    }
  }

  function closeStory() {
    const current = storiesModal.current;

    if (current !== null) {
      current.close();
      setStoryVisible(false);
    }
  }

  return (
    <li
      className="experience__item"
      data-current={isCurrent}
      data-type={data.type}
    >
      {/* Separate elements: from 30em they stack into the date column */}
      <p className="item__dates font-mono fs-meta">
        <time className="date__start" dateTime={data.start_date}>
          {formatDate(data.start_date)}
        </time>
        <span className="date__sep"> – </span>
        {isCurrent ? (
          <span className="date__end">Now</span>
        ) : (
          <time className="date__end" dateTime={data.end_date}>
            {formatDate(data.end_date)}
          </time>
        )}
        {data.type === "work" && (
          <>
            <span className="date__sep"> · </span>
            <span className="date__duration">
              {getDuration(data.start_date, data.end_date)}
            </span>
          </>
        )}
      </p>

      <h3 id={titleId} className="item__title fs-title">
        {data.title}
      </h3>
      <div className="item__meta fs-small">
        <span className="icon__span">
          <svg aria-hidden="true" className="icon icon--size-s">
            <use href="icons.svg#organization" />
          </svg>
          {data.organization}
          {isGraduated && " · graduated"}
        </span>
        <span className="icon__span">
          <svg aria-hidden="true" className="icon icon--size-s">
            <use href="icons.svg#map-pin" />
          </svg>
          {data.location}
        </span>
      </div>

      {hasBadges && (
        <div className="item__badges fs-small">
          {data.private && (
            <span className="badge badge--label">
              <svg aria-hidden="true" className="icon icon--size-s">
                <use href="icons.svg#lock" />
              </svg>
              <span className="badge__label">Private · NDA</span>
            </span>
          )}

          {hasImages && (
            <button
              type="button"
              className="badge has__tooltip"
              onClick={() => showStory()}
            >
              <svg aria-hidden="true" className="icon icon--size-s">
                <use href="icons.svg#images" />
              </svg>
              <span className="badge__label tooltip">
                Photos ({data.image_links.length})
              </span>
            </button>
          )}

          {data.project_links.map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              className="badge has__tooltip"
            >
              <svg aria-hidden="true" className="icon icon--size-s">
                <use href="icons.svg#source-code" />
              </svg>
              <span className="badge__label tooltip">
                {project.label}
                <span className="visually__hidden"> (opens in a new tab)</span>
                <svg aria-hidden="true" className="icon icon--size-s">
                  <use href="icons.svg#arrow-up-right-small" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      )}

      {hasHighlights && (
        <ul
          id={highlightsId}
          data-expanded={isExpanded}
          className="item__accomplishments fs-body"
        >
          <li>{data.accomplishments[0]}</li>

          <li className="more" inert={!isExpanded}>
            <ul className="more__inner">
              {data.accomplishments
                .slice(1)
                .map((entry: string, index: number) => (
                  <li key={`accomplishment-${index}`}>{entry}</li>
                ))}
            </ul>
          </li>
        </ul>
      )}

      {hasTechnologies && (
        <div id={technologiesId} className="item__technologies">
          {technologies.map((tech: string) => (
            <span key={tech} className="technology__item font-mono">
              {tech}
            </span>
          ))}
          {hiddenTechnologies > 0 && (
            <span className="technology__item font-mono">
              +{hiddenTechnologies}
            </span>
          )}
        </div>
      )}

      {canExpand && (
        <button
          type="button"
          aria-expanded={isExpanded}
          // "Show more (3)" alone doesn't say which entry; this reads the title after it
          aria-describedby={titleId}
          aria-controls={[
            hasHighlights ? highlightsId : "",
            hasTechnologies ? technologiesId : "",
          ]
            .join(" ")
            .trim()}
          className="expand__button fs-body"
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          {getExpandLabel()}
          <svg aria-hidden="true" className="icon icon--size-m">
            <use href="icons.svg#chevron-down" />
          </svg>
        </button>
      )}

      {hasImages && (
        <Story
          ref={storiesModal}
          images={data.image_links}
          storyVisible={storyVisible}
          onClose={() => closeStory()}
        />
      )}
    </li>
  );
}

type StoryProps = {
  ref: React.RefObject<HTMLDialogElement | null>;
  images: {
    caption: string;
    url: string;
  }[];
  storyVisible: boolean;
  onClose: VoidFunction;
};

function Story({ ref, images, storyVisible, onClose }: StoryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  // Derived instead of set in an effect, so a cached image can't finish
  // loading before the flag is raised and leave the spinner stuck.
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const imageLoading = loadedUrl !== images[currentImageIndex].url;

  useEffect(() => {
    if (!storyVisible) {
      return;
    }

    // Preload and cache images
    images.forEach((image) => {
      const img = new Image();
      img.src = image.url;
    });
  }, [storyVisible, images]);

  // Compute the width percentange of the mini progress bar depending on the time.
  // ( currentTime / totalTime ) * 100 => the width of the mini progress bar.
  useEffect(() => {
    if (!storyVisible || imageLoading) {
      return;
    }

    const TOTAL_DURATION_MS = 5000;
    const startDuration = Date.now();

    const interval = setInterval(() => {
      const currentDuration = Date.now() - startDuration;
      const percentage = Math.min(
        (currentDuration / TOTAL_DURATION_MS) * 100,
        100,
      );

      setProgress(percentage);

      if (percentage >= 100) {
        clearInterval(interval);
        nextImage();
      }
    }, 16);

    return () => clearInterval(interval);
  }, [currentImageIndex, storyVisible, imageLoading]);

  function goTo(index: number) {
    // Clicking the current bar would only flicker it, since the timer doesn't restart
    if (index === currentImageIndex) {
      return;
    }
    setCurrentImageIndex(index);
    setProgress(0);
  }

  function previousImage() {
    if (currentImageIndex <= 0) {
      return;
    }
    let c = currentImageIndex;
    goTo(--c);
  }

  function nextImage() {
    if (currentImageIndex >= images.length - 1) {
      ref.current?.close();
      return;
    }
    let c = currentImageIndex;
    goTo(++c);
  }

  return (
    <dialog
      ref={ref}
      className="story"
      onClose={() => {
        setCurrentImageIndex(0);
        setProgress(0);
        onClose();
      }}
    >
      <button
        type="button"
        className="close__story"
        aria-label="Close story"
        onClick={() => ref.current?.close()}
      >
        <svg aria-hidden="true" className="icon">
          <use href="icons.svg#close" />
        </svg>
      </button>

      <div className="duration__container">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className="duration"
            style={
              {
                "--progress":
                  currentImageIndex > index
                    ? "100%"
                    : currentImageIndex === index
                      ? `${progress}%`
                      : "0%",
              } as React.CSSProperties
            }
          ></button>
        ))}
      </div>

      <div className="main">
        <div className="controls">
          <button aria-label="Previous image" onClick={previousImage}></button>
          <button aria-label="Next image" onClick={nextImage}></button>
        </div>
        <figure>
          <img
            src={images[currentImageIndex].url}
            alt=""
            loading="lazy"
            onLoad={(e) => setLoadedUrl(e.currentTarget.getAttribute("src"))}
            // A failed image would otherwise pause the story forever
            onError={(e) => setLoadedUrl(e.currentTarget.getAttribute("src"))}
          />
          <figcaption>{images[currentImageIndex].caption}</figcaption>

          {imageLoading && (
            <div className="spinner__container">
              <BlocksShuffle3Icon className="icon" />
            </div>
          )}
        </figure>
      </div>
    </dialog>
  );
}
