import { useEffect, useRef, type MouseEvent } from "react";
import { Link } from "react-router";

import { GITHUB_URL, LINKEDIN_URL } from "@/app/constants";
import { useRouteTransition } from "@/app/components/route_transition/route_transition_context";
import "./drawer.css";

type DrawerProps = {
  drawerOpen: boolean;
  onClose: VoidFunction;
};

export default function Drawer({ drawerOpen, onClose }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const transitionTo = useRouteTransition();

  useEffect(() => {
    if (drawerOpen) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [drawerOpen]);

  /**
   * When ::backdrop or padding is clicked, the <dialog> is the event target.
   * Thus, an inner <div> will store the actual content of the drawer while
   * the <dialog> element will be the target event for invoking `close()`.
   */
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  /**
   * close() removes [open] right away, which lifts the :has() scroll lock
   * before we scroll or navigate. The dialog's close event then syncs state.
   */
  function goToExperience() {
    dialogRef.current?.close();
    document.querySelector("section#experience")?.scrollIntoView();
  }

  function goToRoute(event: MouseEvent<HTMLAnchorElement>, to: string) {
    // Let the browser handle new-tab / new-window clicks.
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    dialogRef.current?.close();
    transitionTo(to);
  }

  return (
    <dialog
      ref={dialogRef}
      id="navDrawer"
      onClose={onClose}
      className="drawer"
      onClick={handleClick}
      aria-label="Site navigation"
    >
      <div className="wrapper">
        <header>
          <span className="font-display fs-heading">Carl</span>
          <button
            onClick={onClose}
            aria-label="Close Site Navigation"
            className="drawer__close icon__button icon__button--size-l"
          >
            <svg className="icon icon--size-m" aria-hidden="true">
              <use href="icons.svg#close" />
            </svg>
          </button>
        </header>
        <div className="contents">
          <nav className="drawer__nav fs-body">
            <ul>
              <li>
                <button type="button" onClick={goToExperience}>
                  Experience
                </button>
              </li>
              <li>
                <Link to="/about" onClick={(e) => goToRoute(e, "/about")}>
                  About me
                </Link>
              </li>
            </ul>
          </nav>

          <div className="drawer__socials">
            <p className="font-mono fs-micro">Find me on</p>
            <div className="drawer__social__links">
              <a className="has__tooltip" href={GITHUB_URL} target="_blank">
                <svg className="icon icon--size-m" aria-hidden="true">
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
                <svg className="icon icon--size-m" aria-hidden="true">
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
          </div>
        </div>
      </div>
    </dialog>
  );
}
