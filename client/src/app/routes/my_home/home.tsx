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
        <RoleSection />
      </AppLayout>
    </>
  );
}
