import "./work_status.css";

export default function WorkStatus() {
  return (
    <div className="work__status">
      <svg aria-hidden="true" className="icon icon--size-xs">
        <use href="icons.svg#circle-bold" />
      </svg>
      <span className="font-mono">Open to part-time</span>
    </div>
  );
}
