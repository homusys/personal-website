type HeadingProps = {
  className?: string;
  text: string;
};

export default function Heading({ className = "", text }: HeadingProps) {
  return <h2 className={`fs-heading font-display ${className}`}>{text}</h2>;
}
