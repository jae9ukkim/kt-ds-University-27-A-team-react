import { useRef } from "react";
import Button from "../../../components/common/button/Button.jsx";
import Modal from "../../../components/common/Modal/Modal.jsx";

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
    <div style={{ marginTop: "10px" }}>
      <Button onClick={onAdd} text="추가" />
      <Button onClick={() => dialogRef.current.showModal()} text="저장" />
      <Modal
        dialogRef={dialogRef}
        title="저장 확인"
        onConfirm={handleSaveConfirm}
        onClose={() => console.log("취소됨")}
      >
        <p>환경 변수를 저장하시겠습니까?</p>
      </Modal>
    </div>
  );
};
export default VariableAction;
