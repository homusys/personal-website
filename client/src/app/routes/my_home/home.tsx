import MouseGlow from "@/app/components/mouse_glow/mouse-glow";
import AppLayout from "@/app/layouts/app_layout/app_layout";
import ExperienceSection from "./sections/experience/experience";
import HeroSection from "./sections/hero/hero";
import OtherSection from "./sections/others/others";
import RoleSection from "./sections/role/role";

export default function Home() {
  const FULLNAME = "Carl Arzadon";
  const HEADLINE =
    "Full-stack engineer with a strong focus on backend and database development";
  const SUB_HEADLINE = "with hands-on embedded programming experience";
  const BIO = `${getCurrentAge()} y/o computer engineering graduate from the Philippines.`;
  const INTRO =
    "I have a strong interest in both software and hardware and enjoy \
  integrating both into one system.";
  const QUICK_FACTS = [
    "Urdaneta City, PH",
    "BS CpE, 2026",
    "Open to part-time & remote roles",
  ];

  const OTHER_EYEBROW = "The Other Stuff";
  const OTHER_HEADING = "Want to know me a bit more?";

  const ROLE_EYEBROW = "Thanks for scrolling";
  const ROLE_HEADING = "Have a role in mind?";

  const ROLE_BODY_MAIN =
    "I'd like to hear about it. I'm currently a full-time [role] at [company], so I'm taking on part-time and project-based roles. I can give 10-15 hours a week, mostly evenings and weekends (UTC+8). Feel free to reach out on my Linkedin or via email.";
  const ROLE_BODY_ALTR =
    "I'd like to hear about it. I'm looking for a full-time full-stack role with a backend and database focus, and I'm available to start right away. Feel free to reach out on my Linkedin or via email.";

  /**
   * Calculate my current age. If either monthCompare or dayCompare are are false
   * (by having a negative value), then I still havent had my birthday for that
   * year. Otherwise both would be true.
   *
   * @returns the correct computed age
   */
  function getCurrentAge(): number {
    const dateOfBirth = new Date(2000, 12, 16);
    const currentDate = new Date(Date.now());

    const monthCompare = currentDate.getMonth() - dateOfBirth.getMonth() >= 0;
    const dayCompare = currentDate.getDay() - dateOfBirth.getDay() >= 0;
    const computedAge = currentDate.getFullYear() - dateOfBirth.getFullYear();

    let correctAge = computedAge;

    if (!monthCompare || !dayCompare) {
      --correctAge;
    }

    return correctAge;
  }

  return (
    <>
      <MouseGlow />
      <AppLayout>
        <HeroSection
          heroFullname={FULLNAME}
          heroHeadline={HEADLINE}
          heroSubHeadline={SUB_HEADLINE}
          heroBio={BIO}
          heroIntroduction={INTRO}
          heroQuickFacts={QUICK_FACTS}
        />
        <ExperienceSection />
        <OtherSection eyebrow={OTHER_EYEBROW} heading={OTHER_HEADING} />
        <RoleSection
          eyebrow={ROLE_EYEBROW}
          heading={ROLE_HEADING}
          body={ROLE_BODY_MAIN}
        />
      </AppLayout>
    </>
  );
}
