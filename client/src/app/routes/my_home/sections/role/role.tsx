import "./role.css";

export default function RoleSection() {
  return (
    <section className="role">
      <h2 className="fs-heading font-display text__shadow">
        Have a role in mind?
      </h2>
      <p className="fs-body text__shadow  ">
        I'm open to fullstack roles. Feel free to talk anytime.
      </p>

      <div className="role__actions">
        <div className="email__container">
          <span className="email fs-body text__shadow">
            <svg className="icon icon--size-s icon__shadow">
              <use href="icons.svg#email" />
            </svg>
            arzadoncarl (at) gmail (dot) com
          </span>
          <button className="email__copy">
            <svg className="icon icon--size-s icon__shadow">
              <use href="icons.svg#copy" />
            </svg>
          </button>
        </div>
        <div className="links__container">
          <button className="send__message fs-body box__shadow">
            Send me a message
          </button>
          <a href="https://github.com/homusys" target="_blank">
            <svg className="icon icon--size-m icon__shadow">
              <use href="icons.svg#github" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/arzadoncarl/" target="_blank">
            <svg className="icon icon--size-m icon__shadow">
              <use href="icons.svg#linkedin" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
