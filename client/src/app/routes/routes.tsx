import { createHashRouter } from "react-router";
import Home from "./my_home/home";
import WIP from "./wip/wip";
import RootLayout from "@/app/layouts/root_layout/root_layout";

const router = createHashRouter([
  {
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      { path: "about", Component: WIP },
    ],
  },
]);

export default router;
