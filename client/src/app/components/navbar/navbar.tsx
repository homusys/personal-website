import { Link } from "react-router";
import WorkStatus from "@/app/components/work_status/work_status";
import "./navbar.css";

export default function NavBar() {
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
          >
            <svg className="icon icon--size-m">
              <use href="icons.svg#burger" />
            </svg>
          </button>
        </nav>
      </header>
    </div>
  );
}
