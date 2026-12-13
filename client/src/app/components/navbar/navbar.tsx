import { Link } from "react-router";
import WorkStatus from "@/app/components/work_status/work_status";
import "./navbar.css";

type NavBarProps = {
  drawerOpen: boolean;
  onMenuClick: VoidFunction;
};

export default function NavBar({ drawerOpen, onMenuClick }: NavBarProps) {
  return (
    <div className="header__wrapper">
      <header className="header">
        <Link to="/" className="nav__link">
          <span id="navLogo" className="font-display fs-heading">
            Carl
          </span>
        </Link>
        <div className="spacer"></div>
        <nav className="nav">
          <ul className="nav__links fs-small">
            <li>
              <button
                onClick={() =>
                  document.querySelector("section#experience")?.scrollIntoView()
                }
              >
                Experience
              </button>
            </li>

            {/* <li>
              <a href="" className="strong">
                Message me
              </a>
            </li> */}
          </ul>

          <WorkStatus />

          <button
            id="navBurger"
            className="nav__burger icon__button icon__button--size-l"
            onClick={onMenuClick}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="navDrawer"
          >
            <svg className="icon icon--size-m" aria-hidden="true">
              <use href="icons.svg#burger" />
            </svg>
          </button>
        </nav>
      </header>
    </div>
  );
}
