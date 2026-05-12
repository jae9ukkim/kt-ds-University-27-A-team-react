import Button from "../../common/button/Button";
import InputGroup from "../../common/inputGroup/InputGroup";

const ChangePassword = () => {
  return (
    <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "16px" }}>비밀번호 변경</h1>
      <div>
        <InputGroup
          label="현재 비밀번호"
          type="password"
          placeholder="현재 비밀번호를 입력하세요"
        />
        <InputGroup
          label="새 비밀번호"
          type="password"
          placeholder="새 비밀번호를 입력하세요"
        />
        <InputGroup
          label="새 비밀번호 확인"
          type="password"
          placeholder="새 비밀번호를 다시 입력하세요"
        />
      </div>
      <Button
        text="비밀번호 변경"
        onClick={() => alert("비밀번호가 변경되었습니다")}
      />
    </div>
  );
};

export default ChangePassword;
