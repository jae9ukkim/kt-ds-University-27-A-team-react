import Button from "../../../components/common/button/Button.jsx";

/**
 * 환경 변수 관리
 * 각 변수 하단 버튼 관리 component
 */
const VariableAction = (onAdd, onSave) => {
  return (
    <div style={{ marginTop: "10px" }}>
      <Button onClick={onAdd} text="추가" />
      <Button onClick={onSave} text="저장" />
    </div>
  );
};
export default VariableAction;
