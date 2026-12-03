import React, { useState } from "react";

import profileImg from "../../../../../assets/profile.png";
import "./hero.css";

type HeroLinkProps = {
  text: string;
  href: string;
  iconRef: string;
  emphasize: boolean;
};

function HeroLink({ text, href, iconRef, emphasize }: HeroLinkProps) {
  return (
    <a
      href={href}
      className={
        emphasize ? "hero__link link--strong-true text__shadow" : "hero__link "
      }
      target="_blank"
    >
      {text && <span>{text}</span>}
      <svg className="icon icon--size-l icon__shadow">
        <use href={iconRef} />
      </svg>
    </a>
  );
}

type HeroSectionProps = {
  heroFullname: string;
  heroRoles: string;
  heroIntroduction: string;
};

export default function HeroSection({
  heroFullname,
  heroRoles,
  heroIntroduction,
}: HeroSectionProps) {
  const [isRunning, setIsRunning] = useState(true);

  function handleAnimationEnd(event: React.AnimationEvent<HTMLHeadingElement>) {
    if (event.target !== event.currentTarget.lastElementChild) {
      return;
    }
    setIsRunning(false);
    setTimeout(() => setIsRunning(true), 4000);
  }

  const heroAnimatedMainText = heroFullname.split("").map((value, index) => {
    return (
      <span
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
        <img id="profilePic" src={profileImg} alt="My Profile Photo" />
      </div>
      <div className="hero__fullname">
        <h1
          className={`font-display animation-tippy_toes text__shadow ${isRunning ? "running" : ""}`}
          onAnimationEnd={handleAnimationEnd}
        >
          {heroAnimatedMainText}
        </h1>
      </div>
      <div className="hero__roles text__shadow">{heroRoles}</div>
      <div className="hero__intro text__shadow">{heroIntroduction}</div>
      <div className="hero__links">
        <HeroLink
          text="Resume"
          href=""
          iconRef="icons.svg#download"
          emphasize={true}
        />
        <HeroLink
          text=""
          href="https://github.com/homusys"
          iconRef="icons.svg#github"
          emphasize={false}
        />
        <HeroLink
          text=""
          href="https://www.linkedin.com/in/arzadoncarl/"
          iconRef="icons.svg#linkedin"
          emphasize={false}
        />
        <HeroLink
          text=""
          href="mailto:arzadoncarl@gmail.com"
          iconRef="icons.svg#email"
          emphasize={false}
        />
      </div>
    </section>
  );
}
