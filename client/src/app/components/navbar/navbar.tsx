import WorkStatus from "../work_status/work_status";
import "./navbar.css";

export default function NavBar() {
  return (
    <div className="header__wrapper">
      <header className="header">
        <a href="/" className="nav__link">
          <span className="font-display"> Carl </span>
        </a>
        <div className="spacer"></div>
        <nav className="nav">
          <ul className="nav__links">
            <li>
              <a href=""> About </a>
            </li>

            <li>
              <a href=""> Skills </a>
            </li>

            <li>
              <a href=""> Work Experience </a>
            </li>

            <li>
              <a href=""> </a>
            </li>

            <li>
              <a href=""> Others </a>
            </li>

            <li>
              <a href=""> Contact </a>
            </li>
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
