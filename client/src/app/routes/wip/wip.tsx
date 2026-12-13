import "./wip.css";
import NavigationButton from "@/app/components/navigation_button/navigation_button";

export default function WIP() {
  return (
    <>
      <div id="wip">
        <span>
          <h1 className="font-header">Currently in development 🚧</h1>
        </span>
        <NavigationButton to="/" label="Go back" />
      </div>
    </>
  );
}
