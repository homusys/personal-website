import React, { useEffect, useRef, useState, type ReactNode } from "react";
import BlocksShuffle3Icon from "@iconify-react/svg-spinners/blocks-shuffle-3";

import api, { type Experience } from "@api/api";
import "./experience.css";

type FilterType = "work" | "academic";

// Copy the array since sort mutates the original array
const sortedExperience = [...api.experience]
  .sort((a: Experience, b: Experience) => {
    const aStartYear = Number(a.start_date.substring(0, 4));
    const aStartDay = Number(a.start_date.substring(5));

    const bStartYear = Number(b.start_date.substring(0, 4));
    const bStartDay = Number(b.start_date.substring(5));

    let result = 0;
    result = aStartYear - bStartYear;

    if (result === 0) {
      result = aStartDay - bStartDay;
    }

    return result;
  })
  .reverse();

export default function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>("work");

  const experienceNode = sortedExperience.map(
    (data: Experience, _index: number) => {
      if (filter !== data.type) {
        return null;
      }

      return <ExperienceItem key={data.title + data.start_date} data={data} />;
    },
  );

  return (
    <section id="experience" className="experience">
      <ExperienceFilterButtonGroup
        filterState={filter}
        updateFilter={(newVal) => setFilter(newVal)}
      />
      <ExperienceList>{experienceNode}</ExperienceList>
    </section>
  );
}

type ExperienceFilterButtonGroupProps = {
  filterState: FilterType;
  updateFilter: (newVal: FilterType) => void;
};

function ExperienceFilterButtonGroup({
  filterState,
  updateFilter,
}: ExperienceFilterButtonGroupProps) {
  function onClickHandle(event: React.MouseEvent<HTMLButtonElement>) {
    const index = Number(event.currentTarget.dataset.index);
    updateFilter((["work", "academic"] as FilterType[])[index]);
  }

  return (
    <div className="experience__filter__button__group box__shadow">
      <button
        data-index={0}
        className={`${filterState === "work" ? "active" : ""} fs-small`}
        onClick={onClickHandle}
        aria-pressed={filterState === "work"}
      >
        Work
      </button>
      <button
        data-index={1}
        className={`${filterState === "academic" ? "active" : ""} fs-small`}
        onClick={onClickHandle}
        aria-pressed={filterState === "academic"}
      >
        Academic
      </button>
    </div>
  );
}

type ExperienceListProps = {
  children: (ReactNode | null)[];
};

function ExperienceList({ children }: ExperienceListProps) {
  return <div className="experience__list">{children}</div>;
}

type ExperienceItemProps = {
  data: Experience;
};

function ExperienceItem({ data }: ExperienceItemProps) {
  const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    // "2025-06" parses as UTC, so format in UTC too or western visitors see May
    timeZone: "UTC",
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const storiesModal = useRef<HTMLDialogElement>(null);

  function getExperienceDate(date: string) {
    if (!date.toLowerCase()) {
      return "Current";
    }

    return new Date(date).toLocaleString("default", DATE_OPTIONS);
  }

  function hasProjectLinks() {
    return data.project_links.length > 0;
  }

  function hasImages() {
    return data.image_links.length > 0;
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
    <div className="experience__item box__shadow">
      <h3 className="item__title fs-title">{data.title}</h3>
      <div className="item__group">
        <span className="icon__span">
          <svg aria-hidden="true" className="icon icon--size-s">
            <use href="icons.svg#calendar-1" />
          </svg>
          {getExperienceDate(data.start_date)}
        </span>

        <span className="icon__span">
          <svg aria-hidden="true" className="icon icon--size-s">
            <use href="icons.svg#calendar-2" />
          </svg>
          {getExperienceDate(data.end_date)}
        </span>
      </div>
      <span className="icon__span">
        <svg aria-hidden="true" className="icon icon--size-s">
          <use href="icons.svg#organization" />
        </svg>
        {data.organization}
      </span>
      <span className="icon__span">
        <svg aria-hidden="true" className="icon icon--size-s">
          <use href="icons.svg#map-pin" />
        </svg>
        {data.location}
      </span>

      {data.accomplishments.length > 0 && (
        <ul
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

      {data.accomplishments.length > 1 && (
        <button
          aria-expanded={isExpanded}
          className="expand__button fs-body"
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          {`Show ${isExpanded ? "Less" : `${data.accomplishments.length - 1} More`}`}
          <svg aria-hidden="true" className="icon icon--size-m">
            <use href="icons.svg#chevron-down" />
          </svg>
        </button>
      )}

      {(hasProjectLinks() || hasImages()) && (
        <div className="item__actions">
          {hasProjectLinks() &&
            data.project_links.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                className="action font-mono"
              >
                <svg aria-hidden="true" className="icon">
                  <use href="icons.svg#source-code" />
                </svg>
                {project.label}
              </a>
            ))}
          {hasImages() && (
            <button className="action font-mono" onClick={() => showStory()}>
              <svg aria-hidden="true" className="icon icon--size-s">
                <use href="icons.svg#images" />
              </svg>
              view story
            </button>
          )}

          {hasImages() && (
            <Story
              ref={storiesModal}
              images={data.image_links}
              storyVisible={storyVisible}
              onClose={() => closeStory()}
            />
          )}
        </div>
      )}

      <div className="item__technologies">
        {data.technologies.map((tech: string, index: number) => (
          <span key={index} className="technology__item font-mono">
            {tech}
          </span>
        ))}
      </div>
    </div>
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
