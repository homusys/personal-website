import { Outlet } from "react-router";

import Curtains from "../../components/curtains/curtains";

export default function RootLayout() {
  return (
    <>
      <Curtains />
      <div className="page">
        <Outlet />
      </div>
    </>
  );
}
