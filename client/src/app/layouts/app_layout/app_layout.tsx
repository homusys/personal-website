import { useState, type ReactNode } from "react";
import NavBar from "@/app/components/navbar/navbar";
import Drawer from "@/app/components/drawer/drawer";

import "./app_layout.css";

export default function AppLayout({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      left: 0,
    });
  }

  return (
    <>
      <div className={`app__layout ${drawerOpen ? "push" : ""}`}>
        <NavBar
          drawerOpen={drawerOpen}
          onMenuClick={() => setDrawerOpen(true)}
        />
        <div className="layout__children">{children}</div>
        <div className="footer__wrapper">
          <footer>
            <span className="copyright fs-micro text__shadow">
              © 2026 Carl Arzadon
            </span>
            <div className="spacer"></div>
            <button
              className="back__to__top font-mono text__shadow"
              onClick={scrollToTop}
            >
              <svg aria-hidden="true" className="icon icon--size-m icon__shadow">
                <use href="icons.svg#arrow-up-small" />
              </svg>
              back to top
            </button>
          </footer>
        </div>
      </div>
      <Drawer drawerOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
