import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

import IntroTransition from "@/app/components/intro_transition/intro_transition";
import RouteTransition, {
  type TransitionState,
} from "@/app/components/route_transition/route_transition";
import { RouteTransitionContext } from "@/app/components/route_transition/route_transition_context";

export default function RootLayout() {
  const [showIntro, setShowIntro] = useState(() => {
    const INTRO_TTL_MS = 20 * 60 * 1000;

    try {
      const seenAt = Number(sessionStorage.getItem("intro-seen"));
      const recent = Date.now() - seenAt < INTRO_TTL_MS;

      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      return !recent && !reduced;
    } catch {
      return false;
    }
  });
  const [transitionState, setTransitionState] =
    useState<TransitionState>("idle");

  const navigate = useNavigate();
  const location = useLocation();
  const targetRef = useRef<string | null>(null);

  function transitionTo(to: string) {
    // One transition at a time, and never on top of the intro
    if (showIntro || transitionState !== "idle") return;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate(to);
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    targetRef.current = to;
    setTransitionState("covering");
  }

  function handleCovered() {
    setTransitionState("covered");
    if (targetRef.current) navigate(targetRef.current);
  }

  // Reveal only once the new route has committed under the cover.
  const onLocationChange = useEffectEvent(() => {
    if (transitionState !== "covered") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    setTransitionState("revealing");
  });

  useEffect(() => {
    onLocationChange();
  }, [location.key]);

  function handleRevealed() {
    targetRef.current = null;
    setTransitionState("idle");
  }

  /**
   * This function will be invoked once the intro finishes running.
   * If the user somehow did not see the intro on the first load,
   * That means the session storage has not been initialized yet
   * thus, on every load. the session storage will try to create
   * the intro-seen variable if it does not exist yet.
   */
  function finishIntro() {
    try {
      sessionStorage.setItem("intro-seen", String(Date.now()));
    } catch {
      // Replay on next load since the user has not seen it yet.
    }
    setShowIntro(false);
  }

  return (
    <RouteTransitionContext value={transitionTo}>
      {transitionState !== "idle" && (
        <RouteTransition
          state={transitionState}
          onCovered={handleCovered}
          onRevealed={handleRevealed}
        />
      )}
      {showIntro && <IntroTransition onDone={finishIntro} />}
      <div className="page">
        <Outlet />
      </div>
    </RouteTransitionContext>
  );
}
