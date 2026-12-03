import "./others.css";

export default function OtherSection() {
  return (
    <section className="others box__shadow">
      <hgroup>
        <span className="eyebrows font-mono fs-small">THE OTHER STUFF</span>
        <h2 className="fs-heading font-display">Want to know me a bit more?</h2>
        <p className="fs-body">
          Where I'm from, what I tinker with after hours, and what I'm into
          lately.
        </p>
      </hgroup>
      <button className="fs-body">
        Get to know me
        <svg className="icon icon--size-m">
          <use href="icons.svg#arrow-right-small" />
        </svg>
      </button>
    </section>
  );
}
