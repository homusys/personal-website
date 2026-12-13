import type { MouseEvent } from "react";
import { Link } from "react-router";
import { useRouteTransition } from "@/app/components/route_transition/route_transition_context";

import "./navigation_button.css";

type NavigationButtonProps = {
  className?: string;
  label: string;
  to: string;
};

export default function NavigationButton({
  className = "",
  label,
  to,
}: NavigationButtonProps) {
  const transitionTo = useRouteTransition();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;

    e.preventDefault();
    transitionTo(to);
  }

  return (
    <Link
      to={to}
      onClick={handleClick}
      className={`navigation__button fs-body ${className}`}
    >
      {label}
      <svg className="icon icon--size-m icon__shadow" aria-hidden="true">
        <use href="icons.svg#arrow-up-right-small" />
      </svg>
    </Link>
  );
}
