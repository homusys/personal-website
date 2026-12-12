import React, { useEffect, useRef, useState } from "react";

import profileImg from "@/assets/profile.png";
import CopyEmail from "@/app/components/copy_email/copy_email";
import { GITHUB_URL, LINKEDIN_URL } from "@/app/constants";
import { getCurrentAge } from "@/app/utils/get_current_age";
import { getEmail } from "@/app/utils/get_email";

import "./hero.css";

type HeroLinkProps = {
  text: string;
  href: string;
  iconRef: string;
  emphasize: boolean;
  target?: string;
  ariaLabel?: string;
};

function HeroLink({
  text,
  href,
  iconRef,
  emphasize,
  target,
  ariaLabel,
}: HeroLinkProps) {
  return (
    <a
      aria-label={ariaLabel}
      href={href}
      className={
        emphasize ? "hero__link link--strong-true text__shadow" : "hero__link "
      }
      target={target}
    >
      {text && <span>{text}</span>}
      <svg className="icon icon--size-l icon__shadow" aria-hidden="true">
        <use href={iconRef} />
      </svg>
    </a>
  );
}

type HeroSectionProps = {
  heroFullname: string;
  heroHeadline: string;
  heroSubHeadline: string;
  heroBio: string;
  heroIntroduction: string;
  heroQuickFacts: string[];
};

export default function HeroSection({
  heroFullname,
  heroHeadline,
  heroSubHeadline,
  heroBio,
  heroIntroduction,
  heroQuickFacts,
}: HeroSectionProps) {
  const [isRunning, setIsRunning] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleAnimationEnd(event: React.AnimationEvent<HTMLHeadingElement>) {
    if (event.target !== event.currentTarget.lastElementChild) {
      return;
    }
    setIsRunning(false);
    timerRef.current = setTimeout(() => setIsRunning(true), 4000);
  }

  const heroAnimatedMainText = heroFullname.split("").map((value, index) => {
    return (
      <span
        aria-hidden="true"
        key={index}
        className="tippy__toes__lite"
        style={{ animationDelay: `${index * 180}ms` }}
      >
        {value === " " ? "\u00A0" : value}
      </span>
    );
  });

  return (
    <section className="hero">
      <div className="hero__pic">
        <img
          width={2880}
          height={2880}
          id="profilePic"
          src={profileImg}
          alt="Photo of a sapling art taken from GitHub"
        />
      </div>
      <div className="hero__fullname">
        <h1
          aria-label={heroFullname}
          className={`font-display animation-tippy_toes text__shadow ${isRunning ? "running" : ""}`}
          onAnimationEnd={handleAnimationEnd}
        >
          {heroAnimatedMainText}
        </h1>
      </div>
      <div className="hero__headline text__shadow fs-headline">
        {heroHeadline}
      </div>
      <div className="hero__subheadline text__shadow fs-small">
        {heroSubHeadline}
      </div>
      <div className="hero__bio text__shadow fs-body">
        {heroBio.replace("[currentAge]", String(getCurrentAge()))}
      </div>
      <div className="hero__intro text__shadow fs-body">{heroIntroduction}</div>
      <div className="hero__links">
        <CopyEmail />
        <HeroLink
          ariaLabel="GitHub"
          text=""
          href={GITHUB_URL}
          iconRef="icons.svg#github"
          emphasize={false}
          target="_blank"
        />
        <HeroLink
          ariaLabel="LinkedIn"
          text=""
          href={LINKEDIN_URL}
          iconRef="icons.svg#linkedin"
          emphasize={false}
          target="_blank"
        />
        <HeroLink
          ariaLabel="Email"
          text=""
          href={`mailto:${getEmail()}`}
          iconRef="icons.svg#email"
          emphasize={false}
        />
      </div>
      <ul className="hero__quick__facts text__shadow fs-meta">
        {heroQuickFacts.map((fact, index) => (
          <li key={`fact_${index}`}>{fact}</li>
        ))}
      </ul>
    </section>
  );
}
