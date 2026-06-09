import styles from "./VariablePanel.module.css";

import { useRef } from "react";

import Button from "@common/button/Button.jsx";
import Modal from "@common/Modal/Modal.jsx";

/**
 * 환경 변수 관리
 * 각 변수 하단 버튼 관리 component
 */
const VariableAction = ({ onAdd, onSave }) => {
  const dialogRef = useRef();
  const handleSaveConfirm = () => {
    if (typeof onSave === "function") {
      onSave();
    }
    dialogRef.current.close();
  };

  return (
    <>
      <div className={styles.clickButton}>
        <div className={styles.addButton}>
          <Button onClick={onAdd} text="추가" variant="success" />
        </div>
        <div className={styles.saveButton}>
          <Button
            onClick={() => dialogRef.current.showModal()}
            text="저장"
            variant="primary"
          />
        </div>
        <Modal
          dialogRef={dialogRef}
          title="저장 확인"
          onConfirm={handleSaveConfirm}
          onClose={() => console.log("취소됨")}
        >
          <p>환경 변수를 저장하시겠습니까?</p>
        </Modal>
      </div>
    </>
  );
};
export default VariableAction;
