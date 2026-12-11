import CopyEmail from "@/app/components/copy_email/copy_email";

import Heading from "@/app/components/heading/heading";
import Eyebrow from "@/app/components/eyebrow/eyebrow";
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
        <div className="email__container">
          <CopyEmail />
        </div>
        <div className="links__container">
          <a href="https://github.com/homusys" target="_blank">
            <svg className="icon icon--size-m icon__shadow">
              <use href="icons.svg#github" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/arzadoncarl/" target="_blank">
            <svg className="icon icon--size-m icon__shadow">
              <use href="icons.svg#linkedin" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
