import { type ReactNode } from "react";

import "./app_layout.css";
import NavBar from "../../components/navbar/navbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app__layout">
      <NavBar />

      <div className="layout__children">{children}</div>
    </div>
  );
}
