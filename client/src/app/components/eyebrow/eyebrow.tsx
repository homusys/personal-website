import "./eyebrow.css";

type EyebrowProp = {
  className?: string;
  text: string;
};

export default function Eyebrow({ className = "", text }: EyebrowProp) {
  return (
    <span className={`eyebrow font-mono fs-small ${className}`}>
      {text.toUpperCase()}
    </span>
  );
}
