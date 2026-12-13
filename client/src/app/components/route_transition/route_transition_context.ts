import { createContext, useContext } from "react";

export const RouteTransitionContext = createContext<(to: string) => void>(
  () => {},
);

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}
