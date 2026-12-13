import "./navigation_button.css";

type NavigationButtonProps = {
  className?: string;
  label: string;
};

export default function NavigationButton({
  className = "",
  label,
}: NavigationButtonProps) {
  return (
    <button type="button" className={`navigation__button fs-body ${className}`}>
      <span aria-live="polite" className="label">
        {label}
      </span>

      <svg className="icon icon--size-m icon__shadow" aria-hidden="true">
        <use href="icons.svg#arrow-up-right-small" />
      </svg>
    </button>
  );
}
