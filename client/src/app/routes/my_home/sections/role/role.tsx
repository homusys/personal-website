import CopyEmail from "@/app/components/copy_email/copy_email";
import Heading from "@/app/components/heading/heading";
import Eyebrow from "@/app/components/eyebrow/eyebrow";
import { GITHUB_URL, LINKEDIN_URL } from "@/app/constants";
import { roleBodyBuilder } from "./role_body";

import "./role.css";

type RoleSectionProps = {
  eyebrow: string;
  heading: string;
  body: string;
};

export default function RoleSection({
  eyebrow,
  heading,
  body,
}: RoleSectionProps) {
  return (
    <section className="role">
      <hgroup>
        <Eyebrow text={eyebrow} className="text__shadow" />
        <Heading text={heading} className="text__shadow" />
      </hgroup>
      <blockquote className="fs-body text__shadow">
        {roleBodyBuilder("Full-stack developer", "a Fintech Company", body)}
      </blockquote>
      <span className="signature font-display fs-headline text__shadow">
        ~CARL
      </span>
      <div className="role__actions">
        <CopyEmail />

        <a className="has__tooltip" href={GITHUB_URL} target="_blank">
          <svg aria-hidden="true" className="icon icon--size-m icon__shadow">
            <use href="icons.svg#github" />
          </svg>
          <span className="tooltip">
            GitHub
            <span className="visually__hidden"> (opens in a new tab)</span>
            <svg aria-hidden="true" className="icon icon--size-s">
              <use href="icons.svg#arrow-up-right-small" />
            </svg>
          </span>
        </a>
        <a className="has__tooltip" href={LINKEDIN_URL} target="_blank">
          <svg aria-hidden="true" className="icon icon--size-m icon__shadow">
            <use href="icons.svg#linkedin" />
          </svg>
          <span className="tooltip">
            LinkedIn
            <span className="visually__hidden"> (opens in a new tab)</span>
            <svg aria-hidden="true" className="icon icon--size-s">
              <use href="icons.svg#arrow-up-right-small" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
