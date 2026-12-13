import { useEffect, useRef, type MouseEvent } from "react";
import "./drawer.css";

type DrawerProps = {
  drawerOpen: boolean;
  onClose: VoidFunction;
};

export default function Drawer({ drawerOpen, onClose }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (drawerOpen) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [drawerOpen]);

  /**
   * When ::backdrop or padding is clicked, the <dialog> is the event target.
   * Thus, an inner <div> will store the actual content of the drawer while
   * the <dialog> element will be the target event for invoking `close()`.
   */
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      id="navDrawer"
      onClose={onClose}
      className="drawer"
      onClick={handleClick}
      aria-label="Site navigation"
    >
      <div className="wrapper">
        <header>
          <span className="font-display fs-heading">Carl</span>
          <button
            onClick={onClose}
            aria-label="Close Site Navigation"
            className="drawer__close icon__button icon__button--size-l"
          >
            <svg className="icon icon--size-m" aria-hidden="true">
              <use href="icons.svg#close" />
            </svg>
          </button>
        </header>
        <div className="contents"></div>
      </div>
    </dialog>
  );
}
