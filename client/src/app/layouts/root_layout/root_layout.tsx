import { Outlet } from "react-router";

import IntroTransition from "../../components/intro_transition/intro_transition";
import { useState } from "react";

export default function RootLayout() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      const seen = sessionStorage.getItem("intro-seen") !== null;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      return !seen && !reduced;
    } catch {
      return false;
    }
  });

  /**
   * This function will be invoked once the intro finishes running.
   * If the user somehow did not see the intro on the first load,
   * That means the session storage has not been initialized yet
   * thus, on every load. the session storage will try to create
   * the intro-seen variable if it does not exist yet.
   */
  function finishIntro() {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      // Replay on next load since the user has not seen it yet.
    }
    setShowIntro(false);
  }

  return (
    <>
      {showIntro && <IntroTransition onDone={finishIntro} />}
      <div className="page">
        <Outlet />
      </div>
    </>
  );
}
