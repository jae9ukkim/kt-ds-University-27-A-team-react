import Button from "../../../common/button/Button.jsx";

const VariableAction = (onAdd, onSave) => {
  return (
    <div style={{ marginTop: "10px" }}>
      <Button onClick={onAdd} text="추가" />
      <Button onClick={onSave} text="저장" />
    </div>
  );
};
export default VariableAction;
