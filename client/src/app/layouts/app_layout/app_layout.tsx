import { type ReactNode } from "react";

import "./app_layout.css";
import NavBar from "../../components/navbar/navbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app__layout">
      <NavBar />

      <div className="layout__children">{children}</div>
      <footer>
        <span className="copyright">© 2026 Carl Arzadon</span>
        <button className="back__to__top font-mono">
          <svg className="icon icon--size-m">
            <use href="icons.svg#arrow-up-small" />
          </svg>
          back to top
        </button>
      </footer>
    </div>
  );
}
