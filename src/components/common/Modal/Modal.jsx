import { useImperativeHandle, useRef } from "react";
import styles from "./Modal.module.css";
import Button from "../button/Button";

const Modal = ({
  dialogRef,
  title,
  onConfirm,
  onClose,
  children,
  isDisabled,
}) => {
  const modalRef = useRef();

  useImperativeHandle(dialogRef, () => ({
    showModal() {
      modalRef.current.showModal();
    },
    close() {
      modalRef.current.close();
    },
  }));

  const handleConfirm = () => {
    onConfirm?.();
    modalRef.current.close();
  };

  const handleClose = () => {
    onClose?.();
    modalRef.current.close();
  };
  // console.log("isDisabled", isDisabled);
  return (
    <dialog className={styles.modal} ref={modalRef} onClose={handleClose}>
      <div className={styles.modal_header}>
        <h2 className={styles.modal_title}>{title}</h2>
      </div>
      <div className={styles.modal_body}>{children}</div>
      <div className={styles.modal_footer}>
        <Button
          text="확인"
          onClick={handleConfirm}
          variant="primary"
          disabled={isDisabled}
        />
        <Button text="취소" onClick={handleClose} variant="primary" />
      </div>
    </dialog>
  );
};

export const InfoModal = ({
  dialogRef,
  title,
  onConfirm,
  onClose,
  children,
}) => {
  const modalRef = useRef();

  useImperativeHandle(dialogRef, () => ({
    showModal() {
      modalRef.current.showModal();
    },
    close() {
      modalRef.current.close();
    },
  }));

  const handleConfirm = () => {
    onConfirm?.();
    modalRef.current.close();
  };

  const handleClose = () => {
    onClose?.();
    modalRef.current.close();
  };

  return (
    <dialog className={styles.modal} ref={modalRef} onClose={handleClose}>
      <div className={styles.modal_header}>
        <h2 className={styles.modal_title}>{title}</h2>
      </div>
      <div className={styles.modal_body}>{children}</div>
      <div className={styles.modal_footer}>
        <Button text="확인" onClick={handleConfirm} variant="primary" />
      </div>
    </dialog>
  );
};

export default Modal;
