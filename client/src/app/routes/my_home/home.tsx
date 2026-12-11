import MouseGlow from "@/app/components/mouse_glow/mouse-glow";
import AppLayout from "@/app/layouts/app_layout/app_layout";
import ExperienceSection from "./sections/experience/experience";
import HeroSection from "./sections/hero/hero";
import OtherSection from "./sections/others/others";
import RoleSection from "./sections/role/role";
import {
  BIO,
  FULLNAME,
  HEADLINE,
  INTRO,
  OTHER_EYEBROW,
  OTHER_HEADING,
  QUICK_FACTS,
  ROLE_BODY_MAIN,
  ROLE_EYEBROW,
  ROLE_HEADING,
  SUB_HEADLINE,
} from "@/app/constants";

export default function Home() {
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
