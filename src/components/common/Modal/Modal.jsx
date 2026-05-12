import { useEffect } from "react";
import styles from "./Modal.module.css";

export default function Modal({ isOpen, onClose, title, children, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles["modal-overlay"]} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modal_header}>
          <h2 className={styles.modal_title}>{title}</h2>
        </div>

        <div className={styles.modal_body}>{children}</div>

        <div className={styles.modal_footer}>
          <button className={styles.submit} onClick={onConfirm}>
            확인
          </button>
          <button className={styles.cancel} onClick={onClose}>
            취소
          </button>
        </div>
      </div>
    </div>
  );
}
