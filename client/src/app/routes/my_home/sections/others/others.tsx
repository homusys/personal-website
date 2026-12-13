import Eyebrow from "@/app/components/eyebrow/eyebrow";
import Heading from "@/app/components/heading/heading";
import NavigationButton from "@/app/components/navigation_button/navigation_button";

import "./others.css";

type OtherSectionProps = {
  eyebrow: string;
  heading: string;
};

export default function OtherSection({ eyebrow, heading }: OtherSectionProps) {
  return (
    <section className="others box__shadow">
      <hgroup>
        <Eyebrow text={eyebrow} />
        <Heading text={heading} />
        <p className="fs-body">
          Where I'm from, what I tinker with after hours, and what I'm into
          lately.
        </p>
      </hgroup>
      <NavigationButton label="Get to know me" to="/about" />
    </section>
  );
}
