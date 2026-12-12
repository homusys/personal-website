import { useEffect, useRef, useState } from "react";
import api from "@api/api";
import { getEmail } from "@/app/utils/get_email";
import "./copy_email.css";

export default function CopyEmail() {
  const domainName = api.contact.email_username;
  const email = getEmail();

  const [active, setActive] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      // Show "Copied!" feedback

      setActive(false);
      clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        setActive(true);
      }, 1000);
    } catch {
      // Copying was blocked. Tell the user to copy it manually
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="copy__email text__shadow fs-small"
    >
      <svg className="icon icon--size-m icon__shadow" aria-hidden="true">
        {active && <use href="icons.svg#copy" />}
        {!active && <use href="icons.svg#check" />}
      </svg>

      <span aria-live="polite" className="copy__label">
        <span className={active ? "main__text" : "main__text hidden"}>
          Copy email
        </span>
        <span className={active ? "alternate" : "alternate hidden"}>
          {[domainName, "(at)", "gmail", "(dot)", "com"].join(" ")}
        </span>
        <span className={active ? "hidden" : ""}>Copied!</span>
      </span>
    </button>
  );
}
